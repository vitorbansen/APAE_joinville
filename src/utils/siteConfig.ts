// Navegação do site — retirada do site atual (apaejoinville.com.br).
// Contato, endereços e redes sociais são editáveis em /admin (src/lib/content).
export const siteConfig = {
  name: "APAE de Joinville",
  fullName: "Associação de Pais e Amigos dos Excepcionais de Joinville",
  region: "Joinville – SC",
  year: 2026,
};

export const institutionalLinks = [
  { name: "Institucional", href: "/sobre" },
  { name: "História da APAE", href: "/historia-da-apae" },
  { name: "Galeria dos Presidentes", href: "/galeria-dos-presidentes" },
  { name: "Equipe APAE", href: "/equipe-apae" },
  { name: "Parceiros", href: "/parceiros" },
];

export const navItems = [
  { name: "A APAE", href: "/sobre", children: institutionalLinks },
  { name: "Notícias", href: "/noticias" },
  { name: "Eventos", href: "/eventos" },
  { name: "Transparência", href: "/transparencia" },
  { name: "Contato", href: "/contato" },
];

export const sitemapLinks = [
  ...institutionalLinks,
  { name: "Notícias", href: "/noticias" },
  { name: "Eventos", href: "/eventos" },
  { name: "Contato", href: "/contato" },
  { name: "Transparência", href: "/transparencia" },
  { name: "Doe Agora!", href: "/doe-agora" },
];
