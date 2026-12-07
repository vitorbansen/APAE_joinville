// Descrição dos formulários do painel. A mesma descrição desenha o formulário (SchemaForm)
// e limpa os dados recebidos no servidor (sanitize), então os dois nunca ficam fora de sincronia.
import type { TextSection } from "./types";

export type Field =
  | { type: "text"; key: string; label: string; help?: string; multiline?: boolean; required?: boolean }
  | { type: "number"; key: string; label: string; help?: string }
  | { type: "date"; key: string; label: string; required?: boolean }
  | { type: "lines"; key: string; label: string; help?: string }
  | { type: "paragraphs"; key: string; label: string; help?: string }
  | { type: "select"; key: string; label: string; options: { value: string; label: string }[] }
  | { type: "keep"; key: string } // valor preservado sem aparecer no formulário (ex.: imagens)
  | { type: "list"; key: string; label: string; itemLabel: string; fields: Field[]; help?: string };

const MAX_TEXT = 10_000;
const MAX_ITEMS = 500;

const cleanText = (value: unknown) => (typeof value === "string" ? value.replace(/\r\n/g, "\n").trim().slice(0, MAX_TEXT) : "");

const toLines = (value: unknown) =>
  (Array.isArray(value) ? value : typeof value === "string" ? value.split("\n") : [])
    .map(cleanText)
    .filter(Boolean)
    .slice(0, MAX_ITEMS);

const toParagraphs = (value: unknown) =>
  (Array.isArray(value) ? value : typeof value === "string" ? value.split(/\n\s*\n/) : [])
    .map(cleanText)
    .filter(Boolean)
    .slice(0, MAX_ITEMS);

export class ValidationError extends Error {}

// Mantém só os campos conhecidos e converte cada um para o tipo certo
export function sanitize(fields: Field[], input: unknown): Record<string, unknown> {
  const source = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const output: Record<string, unknown> = {};

  for (const field of fields) {
    const raw = source[field.key];
    switch (field.type) {
      case "text":
      case "keep": {
        const value = cleanText(raw);
        if (field.type === "text" && field.required && !value) throw new ValidationError(`Preencha o campo “${field.label}”.`);
        output[field.key] = value;
        break;
      }
      case "date": {
        const value = cleanText(raw);
        if (value && !/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new ValidationError(`Data inválida em “${field.label}”.`);
        if (field.required && !value) throw new ValidationError(`Preencha o campo “${field.label}”.`);
        output[field.key] = value;
        break;
      }
      case "number": {
        const value = Number(String(raw ?? "").replace(",", "."));
        if (!Number.isFinite(value)) throw new ValidationError(`Número inválido em “${field.label}”.`);
        output[field.key] = value;
        break;
      }
      case "select": {
        const value = cleanText(raw);
        output[field.key] = field.options.some((option) => option.value === value) ? value : (field.options[0]?.value ?? "");
        break;
      }
      case "lines":
        output[field.key] = toLines(raw);
        break;
      case "paragraphs":
        output[field.key] = toParagraphs(raw);
        break;
      case "list":
        output[field.key] = (Array.isArray(raw) ? raw : []).slice(0, MAX_ITEMS).map((item) => sanitize(field.fields, item));
        break;
    }
  }
  return output;
}

// ---------- Seções de texto ----------

export const sectionSchemas: Record<TextSection, { title: string; description: string; preview: string; fields: Field[] }> = {
  home: {
    title: "Página inicial",
    description: "Destaque principal, contadores e chamadas da home.",
    preview: "/",
    fields: [
      { type: "text", key: "heroTag", label: "Etiqueta acima do título" },
      { type: "text", key: "heroTitle", label: "Título principal", required: true },
      { type: "text", key: "heroHighlight", label: "Final do título (com destaque amarelo)" },
      {
        type: "list",
        key: "stats",
        label: "Contadores",
        itemLabel: "Contador",
        help: "Ex.: prefixo “+”, número 36.2, casas decimais 1, sufixo “ mil” → +36,2 mil",
        fields: [
          { type: "text", key: "label", label: "Descrição", required: true },
          { type: "text", key: "prefix", label: "Prefixo" },
          { type: "number", key: "value", label: "Número" },
          { type: "number", key: "decimals", label: "Casas decimais" },
          { type: "text", key: "suffix", label: "Sufixo" },
        ],
      },
      { type: "text", key: "servicesTitle", label: "“O que fazemos” — título" },
      { type: "text", key: "servicesText", label: "“O que fazemos” — texto", multiline: true },
      { type: "text", key: "historyTitle", label: "“Nossa história” — título" },
      {
        type: "list",
        key: "milestones",
        label: "“Nossa história” — marcos",
        itemLabel: "Marco",
        fields: [
          { type: "text", key: "year", label: "Ano" },
          { type: "text", key: "text", label: "Texto" },
        ],
      },
      { type: "text", key: "newsTitle", label: "“Notícias” — título" },
      { type: "text", key: "donateTitle", label: "Faixa de doação — título" },
      { type: "text", key: "donateText", label: "Faixa de doação — texto", multiline: true },
    ],
  },
  about: {
    title: "Institucional",
    description: "Página “A APAE / Institucional” (os textos de missão também aparecem em “Doe Agora!”).",
    preview: "/sobre",
    fields: [
      { type: "text", key: "heading", label: "Título “Quem somos”" },
      { type: "paragraphs", key: "missionTexts", label: "Textos de missão", help: "Deixe uma linha em branco entre os parágrafos." },
      { type: "text", key: "attendanceTitle", label: "Título “Atendimento”" },
      { type: "text", key: "attendanceText", label: "Texto “Atendimento”", multiline: true },
      { type: "lines", key: "publicPolicies", label: "Políticas públicas", help: "Uma por linha." },
      { type: "lines", key: "specialties", label: "Especialidades", help: "Uma por linha." },
      { type: "lines", key: "programs", label: "Programas e serviços", help: "Um por linha." },
      { type: "lines", key: "professionals", label: "Equipe de profissionais", help: "Um por linha." },
      { type: "lines", key: "activities", label: "Aulas e cursos", help: "Um por linha." },
      { type: "lines", key: "structure", label: "Estrutura", help: "Um item por linha." },
    ],
  },
  history: {
    title: "História da APAE",
    description: "Introdução, linha do tempo e “A APAE nos dias de hoje”.",
    preview: "/historia-da-apae",
    fields: [
      { type: "text", key: "intro", label: "Introdução", multiline: true },
      {
        type: "list",
        key: "chapters",
        label: "Linha do tempo",
        itemLabel: "Capítulo",
        help: "As fotos já existentes continuam no mesmo capítulo.",
        fields: [
          { type: "text", key: "year", label: "Ano", required: true },
          { type: "text", key: "title", label: "Título" },
          { type: "paragraphs", key: "paragraphs", label: "Texto", help: "Deixe uma linha em branco entre os parágrafos." },
          { type: "keep", key: "image" },
          { type: "keep", key: "imageAlt" },
        ],
      },
      { type: "paragraphs", key: "today", label: "A APAE nos dias de hoje", help: "Deixe uma linha em branco entre os parágrafos." },
    ],
  },
  team: {
    title: "Equipe e presidentes",
    description: "Diretoria, conselhos e Galeria dos Presidentes.",
    preview: "/equipe-apae",
    fields: [
      { type: "text", key: "boardPeriod", label: "Gestão (período)" },
      {
        type: "list",
        key: "board",
        label: "Diretoria",
        itemLabel: "Membro",
        fields: [
          { type: "text", key: "role", label: "Cargo" },
          { type: "text", key: "name", label: "Nome", required: true },
        ],
      },
      {
        type: "list",
        key: "councils",
        label: "Conselhos",
        itemLabel: "Conselho",
        fields: [
          { type: "text", key: "title", label: "Nome do conselho" },
          { type: "lines", key: "members", label: "Membros", help: "Um por linha." },
        ],
      },
      { type: "text", key: "founder", label: "Fundadora" },
      {
        type: "list",
        key: "presidents",
        label: "Galeria dos Presidentes",
        itemLabel: "Presidente",
        fields: [
          { type: "text", key: "period", label: "Período" },
          { type: "text", key: "name", label: "Nome", required: true },
        ],
      },
    ],
  },
  donation: {
    title: "Doações",
    description: "Chave PIX e conta bancária (página “Doe Agora!”, contato e faixa da home).",
    preview: "/doe-agora",
    fields: [
      { type: "text", key: "pixKey", label: "Chave PIX", required: true, help: "Atenção: o QR Code da página é uma imagem e não muda sozinho." },
      { type: "text", key: "pixKeyType", label: "Tipo da chave (CNPJ, e-mail…)" },
      { type: "text", key: "bank", label: "Banco" },
      { type: "text", key: "agency", label: "Agência" },
      { type: "text", key: "account", label: "Conta corrente" },
    ],
  },
  contact: {
    title: "Contato e redes sociais",
    description: "Telefones, e-mails, endereços e redes (topo, rodapé e página de contato).",
    preview: "/contato",
    fields: [
      { type: "text", key: "phone", label: "Telefone", required: true },
      { type: "text", key: "whatsapp", label: "WhatsApp", required: true },
      { type: "text", key: "whatsappMessage", label: "Mensagem inicial do WhatsApp" },
      { type: "text", key: "email", label: "E-mail principal" },
      { type: "text", key: "cnpj", label: "CNPJ" },
      { type: "text", key: "foundedAt", label: "Data de fundação" },
      { type: "text", key: "about", label: "Texto “sobre a APAE” (home, rodapé, institucional)", multiline: true },
      {
        type: "list",
        key: "addresses",
        label: "Endereços",
        itemLabel: "Endereço",
        fields: [
          { type: "text", key: "name", label: "Nome", required: true },
          { type: "text", key: "street", label: "Rua, número e bairro" },
          { type: "text", key: "city", label: "Cidade" },
          { type: "text", key: "cep", label: "CEP" },
        ],
      },
      {
        type: "list",
        key: "departmentEmails",
        label: "E-mails por setor",
        itemLabel: "Setor",
        fields: [
          { type: "text", key: "label", label: "Setor" },
          { type: "text", key: "email", label: "E-mail", required: true },
        ],
      },
      { type: "text", key: "instagramHandle", label: "Instagram — nome" },
      { type: "text", key: "instagramUrl", label: "Instagram — link" },
      { type: "text", key: "facebookHandle", label: "Facebook — nome" },
      { type: "text", key: "facebookUrl", label: "Facebook — link" },
      { type: "text", key: "youtubeName", label: "YouTube — nome" },
      { type: "text", key: "youtubeUrl", label: "YouTube — link" },
    ],
  },
};

export const textSections = Object.keys(sectionSchemas) as TextSection[];

export function isTextSection(value: string): value is TextSection {
  return value in sectionSchemas;
}

// ---------- Notícias e eventos ----------

export const newsFields: Field[] = [
  { type: "text", key: "title", label: "Título", required: true },
  { type: "date", key: "date", label: "Data", required: true },
  { type: "text", key: "excerpt", label: "Resumo (aparece nos cartões)", multiline: true },
  { type: "paragraphs", key: "paragraphs", label: "Texto da notícia", help: "Deixe uma linha em branco entre os parágrafos." },
];

export function eventFields(newsOptions: { value: string; label: string }[]): Field[] {
  return [
    { type: "text", key: "title", label: "Nome do evento", required: true },
    { type: "text", key: "place", label: "Local" },
    {
      type: "list",
      key: "sessions",
      label: "Datas e horários",
      itemLabel: "Data",
      fields: [
        { type: "date", key: "date", label: "Data", required: true },
        { type: "text", key: "time", label: "Horário (ex.: 8h às 10h30)" },
      ],
    },
    { type: "text", key: "description", label: "Descrição", multiline: true },
    { type: "text", key: "organizers", label: "Promoção / organizadores" },
    { type: "select", key: "newsSlug", label: "Notícia relacionada", options: [{ value: "", label: "Nenhuma" }, ...newsOptions] },
  ];
}

// "2º Encontro de Mães!" → "2o-encontro-de-maes"
export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/º/g, "o")
    .replace(/ª/g, "a")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}
