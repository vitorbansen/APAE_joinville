// Valores calculados a partir do conteúdo editável (links de telefone, WhatsApp e redes)
import type { IContactContent } from "./types";

const digits = (value: string) => value.replace(/\D/g, "");

// Números brasileiros sem o 55 recebem o código do país
const withCountryCode = (value: string) => {
  const only = digits(value);
  return only.startsWith("55") && only.length > 11 ? only : `55${only}`;
};

export const phoneHref = (phone: string) => `tel:+${withCountryCode(phone)}`;

export const whatsappHref = (contact: IContactContent) =>
  `https://api.whatsapp.com/send?phone=${withCountryCode(contact.whatsapp)}${
    contact.whatsappMessage ? `&text=${encodeURIComponent(contact.whatsappMessage)}` : ""
  }`;

export type SocialName = "Instagram" | "Facebook" | "WhatsApp" | "YouTube";

export function getSocialLinks(contact: IContactContent): { name: SocialName; handle: string; href: string }[] {
  const links: { name: SocialName; handle: string; href: string }[] = [
    { name: "Instagram", handle: contact.instagramHandle, href: contact.instagramUrl },
    { name: "Facebook", handle: contact.facebookHandle, href: contact.facebookUrl },
    { name: "WhatsApp", handle: contact.whatsapp, href: whatsappHref(contact) },
    { name: "YouTube", handle: contact.youtubeName, href: contact.youtubeUrl },
  ];
  // Rede sem link fica de fora
  return links.filter((link) => link.href);
}
