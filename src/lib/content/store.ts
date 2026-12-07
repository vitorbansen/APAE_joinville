// Leitura e gravação do conteúdo editável.
// O que for salvo pelo painel fica em data/site-content.json (ou em CONTENT_DIR);
// enquanto o arquivo não existir, o site usa o conteúdo padrão de defaults.ts.
import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import { cacheLife, cacheTag } from "next/cache";
import { defaultContent } from "./defaults";
import type { ISiteContent } from "./types";

export const CONTENT_TAG = "site-content";

const contentDir = () => process.env.CONTENT_DIR || path.join(process.cwd(), "data");
const contentFile = () => path.join(contentDir(), "site-content.json");

const isObject = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === "object" && !Array.isArray(value);

// Seções salvas por cima do padrão; campos novos que ainda não existem no arquivo vêm do padrão
function mergeWithDefaults(saved: unknown): ISiteContent {
  if (!isObject(saved)) return defaultContent;
  const merged: Record<string, unknown> = { ...defaultContent };
  for (const [key, defaultValue] of Object.entries(defaultContent)) {
    const value = saved[key];
    if (value === undefined) continue;
    if (Array.isArray(defaultValue)) merged[key] = Array.isArray(value) ? value : defaultValue;
    else if (isObject(value)) merged[key] = { ...(defaultValue as object), ...value };
  }
  return merged as unknown as ISiteContent;
}

export async function readContentFresh(): Promise<ISiteContent> {
  try {
    const raw = await fs.readFile(contentFile(), "utf8");
    return mergeWithDefaults(JSON.parse(raw));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") console.error("[conteúdo] Falha ao ler o arquivo:", error);
    return defaultContent;
  }
}

// Usado pelas páginas: fica em cache até o painel salvar algo (updateTag(CONTENT_TAG))
export async function getSiteContent(): Promise<ISiteContent> {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("max");
  return readContentFresh();
}

// Gravação atômica (arquivo temporário + rename) com cópia da versão anterior
export async function writeContent(content: ISiteContent) {
  const file = contentFile();
  await fs.mkdir(path.dirname(file), { recursive: true });
  try {
    await fs.copyFile(file, `${file}.bak`);
  } catch {
    // primeira gravação: ainda não há versão anterior
  }
  const tmp = `${file}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(content, null, 2), "utf8");
  await fs.rename(tmp, file);
}

// Lê, altera e grava em sequência, para duas gravações simultâneas não se sobrescreverem
let queue: Promise<unknown> = Promise.resolve();

export function updateContent(change: (content: ISiteContent) => ISiteContent | void): Promise<ISiteContent> {
  const run = queue.then(async () => {
    const current = structuredClone(await readContentFresh());
    const next = change(current) ?? current;
    await writeContent(next);
    return next;
  });
  queue = run.catch(() => undefined);
  return run;
}
