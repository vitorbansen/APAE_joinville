// Formato do conteúdo editável pelo painel /admin.
// Tudo aqui é texto/JSON puro: imagens são referenciadas por chave (ver images.ts).

export interface IAddress {
  name: string;
  street: string;
  city: string;
  cep: string;
}

export interface IContactContent {
  phone: string;
  whatsapp: string;
  whatsappMessage: string;
  email: string;
  cnpj: string;
  foundedAt: string;
  about: string;
  instagramHandle: string;
  instagramUrl: string;
  facebookHandle: string;
  facebookUrl: string;
  youtubeName: string;
  youtubeUrl: string;
  addresses: IAddress[];
  departmentEmails: { label: string; email: string }[];
}

export interface IStat {
  prefix: string;
  value: number;
  decimals: number;
  suffix: string;
  label: string;
}

export interface IHomeContent {
  heroTag: string;
  heroTitle: string;
  heroHighlight: string;
  servicesTitle: string;
  servicesText: string;
  historyTitle: string;
  milestones: { year: string; text: string }[];
  newsTitle: string;
  donateTitle: string;
  donateText: string;
  stats: IStat[];
}

export interface IAboutContent {
  heading: string;
  missionTexts: string[];
  attendanceTitle: string;
  attendanceText: string;
  publicPolicies: string[];
  specialties: string[];
  programs: string[];
  professionals: string[];
  activities: string[];
  structure: string[];
}

export interface IHistoryChapter {
  year: string;
  title: string;
  paragraphs: string[];
  image: string; // chave em images.ts ("" = sem imagem)
  imageAlt: string;
}

export interface IHistoryContent {
  intro: string;
  chapters: IHistoryChapter[];
  today: string[];
}

export interface ITeamContent {
  founder: string;
  presidents: { period: string; name: string }[];
  boardPeriod: string;
  board: { role: string; name: string }[];
  councils: { title: string; members: string[] }[];
}

export interface IDonationContent {
  pixKey: string;
  pixKeyType: string;
  bank: string;
  agency: string;
  account: string;
}

export interface INewsPost {
  slug: string;
  title: string;
  date: string; // AAAA-MM-DD
  excerpt: string;
  cover: string; // chave em images.ts ("" = sem capa)
  paragraphs: string[];
  gallery: string[];
}

export interface IEvent {
  id: string;
  title: string;
  place: string;
  sessions: { date: string; time: string }[];
  description: string;
  organizers: string;
  newsSlug: string; // "" = sem notícia vinculada
}

export interface ISiteContent {
  contact: IContactContent;
  home: IHomeContent;
  about: IAboutContent;
  history: IHistoryContent;
  team: ITeamContent;
  donation: IDonationContent;
  news: INewsPost[];
  events: IEvent[];
}

// Seções de texto editadas como um formulário único (notícias e eventos têm telas próprias)
export type TextSection = "contact" | "home" | "about" | "history" | "team" | "donation";
