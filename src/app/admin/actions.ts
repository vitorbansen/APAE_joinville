"use server";
import { updateTag } from "next/cache";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { checkCredentials, createSessionToken, isAdminConfigured, SESSION_COOKIE, verifySessionToken } from "@/lib/admin/session";
import { eventFields, isTextSection, newsFields, sanitize, sectionSchemas, slugify, ValidationError } from "@/lib/content/schemas";
import { CONTENT_TAG, readContentFresh, updateContent } from "@/lib/content/store";
import type { IEvent, INewsPost } from "@/lib/content/types";

export type ActionState = { ok: boolean; message: string } | null;

async function requireAdmin() {
  if (!(await verifySessionToken((await cookies()).get(SESSION_COOKIE)?.value))) redirect("/admin/login");
}

function parsePayload(formData: FormData): unknown {
  try {
    return JSON.parse(String(formData.get("payload") ?? "{}"));
  } catch {
    throw new ValidationError("Não foi possível ler os dados do formulário.");
  }
}

// Executa a alteração e devolve uma mensagem amigável para o formulário
async function save(change: () => Promise<unknown>, successMessage = "Alterações salvas! Já estão no site."): Promise<ActionState> {
  try {
    await change();
  } catch (error) {
    if (error instanceof ValidationError) return { ok: false, message: error.message };
    console.error("[admin] Falha ao salvar:", error);
    return { ok: false, message: "Não foi possível salvar. Tente novamente." };
  }
  updateTag(CONTENT_TAG);
  return { ok: true, message: successMessage };
}

// ---------- Login ----------

// Limite simples de tentativas por IP (em memória: zera quando o servidor reinicia)
const failedLogins = new Map<string, { count: number; firstAt: number }>();
const MAX_FAILS = 8;
const FAIL_WINDOW_MS = 15 * 60 * 1000;

async function clientIp() {
  const list = await headers();
  return list.get("cf-connecting-ip") ?? list.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
}

export async function login(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isAdminConfigured()) {
    return { ok: false, message: "O painel ainda não foi configurado: defina ADMIN_PASSWORD no servidor." };
  }

  const ip = await clientIp();
  const fails = failedLogins.get(ip);
  if (fails && Date.now() - fails.firstAt < FAIL_WINDOW_MS && fails.count >= MAX_FAILS) {
    return { ok: false, message: "Muitas tentativas. Aguarde 15 minutos e tente de novo." };
  }

  if (!(await checkCredentials(String(formData.get("username") ?? ""), String(formData.get("password") ?? "")))) {
    const current = fails && Date.now() - fails.firstAt < FAIL_WINDOW_MS ? fails : { count: 0, firstAt: Date.now() };
    failedLogins.set(ip, { ...current, count: current.count + 1 });
    await new Promise((resolve) => setTimeout(resolve, 800));
    return { ok: false, message: "Usuário ou senha incorretos." };
  }

  failedLogins.delete(ip);
  const { token, expiresAt } = await createSessionToken();
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(expiresAt),
  });
  redirect("/admin");
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/admin/login");
}

// ---------- Textos das páginas ----------

export async function saveSection(section: string, _prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  if (!isTextSection(section)) return { ok: false, message: "Seção desconhecida." };
  const schema = sectionSchemas[section];
  return save(async () => {
    const data = sanitize(schema.fields, parsePayload(formData));
    await updateContent((content) => {
      (content as unknown as Record<string, unknown>)[section] = { ...content[section], ...data };
    });
  });
}

// ---------- Notícias ----------

function uniqueSlug(base: string, taken: Set<string>) {
  const root = base || "noticia";
  let slug = root;
  for (let index = 2; taken.has(slug); index++) slug = `${root}-${index}`;
  return slug;
}

export async function saveNews(originalSlug: string | null, _prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  let createdSlug = "";
  const result = await save(async () => {
    const data = sanitize(newsFields, parsePayload(formData)) as Pick<INewsPost, "title" | "date" | "excerpt" | "paragraphs">;
    await updateContent((content) => {
      if (originalSlug) {
        const index = content.news.findIndex((post) => post.slug === originalSlug);
        if (index === -1) throw new ValidationError("Esta notícia não existe mais.");
        // O endereço (slug) e as fotos são mantidos
        content.news[index] = { ...content.news[index], ...data };
      } else {
        createdSlug = uniqueSlug(slugify(data.title), new Set(["nova", ...content.news.map((post) => post.slug)]));
        content.news.unshift({ ...data, slug: createdSlug, cover: "", gallery: [] });
      }
    });
  });
  if (result?.ok && createdSlug) redirect(`/admin/noticias/${createdSlug}`);
  return result;
}

export async function deleteNews(slug: string) {
  await requireAdmin();
  await updateContent((content) => {
    content.news = content.news.filter((post) => post.slug !== slug);
  });
  updateTag(CONTENT_TAG);
  redirect("/admin/noticias");
}

// ---------- Eventos ----------

async function newsOptions() {
  const { news } = await readContentFresh();
  return news.map((post) => ({ value: post.slug, label: post.title }));
}

export async function saveEvent(originalId: string | null, _prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireAdmin();
  let createdId = "";
  const fields = eventFields(await newsOptions());
  const result = await save(async () => {
    const data = sanitize(fields, parsePayload(formData)) as Omit<IEvent, "id">;
    if (data.sessions.length === 0) throw new ValidationError("Adicione pelo menos uma data ao evento.");
    await updateContent((content) => {
      if (originalId) {
        const index = content.events.findIndex((event) => event.id === originalId);
        if (index === -1) throw new ValidationError("Este evento não existe mais.");
        content.events[index] = { ...content.events[index], ...data };
      } else {
        createdId = uniqueSlug(slugify(data.title) || "evento", new Set(["novo", ...content.events.map((event) => event.id)]));
        content.events.unshift({ ...data, id: createdId });
      }
    });
  });
  if (result?.ok && createdId) redirect(`/admin/eventos/${createdId}`);
  return result;
}

export async function deleteEvent(id: string) {
  await requireAdmin();
  await updateContent((content) => {
    content.events = content.events.filter((event) => event.id !== id);
  });
  updateTag(CONTENT_TAG);
  redirect("/admin/eventos");
}
