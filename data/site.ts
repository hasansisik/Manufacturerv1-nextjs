/**
 * Language-independent site data: contact details, media paths, numbers and
 * route structure. All translatable copy lives in i18n/dictionaries/<locale>.ts.
 *
 * Source: https://foreoffical.com (Fore Sport — private-label sportswear manufacturer)
 */
import type { Dictionary } from "@/i18n/dictionaries/en";

export const company = {
  name: "Fore Sport",
  fullName: "Fore Sport",
  legalName: "Fore Offical",
  founded: 1989,
  /** Second brand of the group. */
  sisterBrand: "Elloks Sport",
} as const;

export const contact = {
  address: "İsmetpaşa Mah. Ordu Cad. No: 329/A",
  city: "Sultangazi / İstanbul / Türkiye",
  phone: "+90 535 480 08 62",
  phoneHref: "tel:+905354800862",
  whatsapp: "+90 535 480 08 62",
  whatsappHref: "https://wa.me/905354800862",
  email: "info@foreoffical.com",
  mapEmbed: "https://www.google.com/maps?q=%C4%B0smetpa%C5%9Fa+Mah.+Ordu+Cad.+No+329%2FA+Sultangazi+%C4%B0stanbul&output=embed",
} as const;

/** WhatsApp deep link with a prefilled message. */
export const whatsappLink = (text: string) => `${contact.whatsappHref}?text=${encodeURIComponent(text)}`;

/** No public social accounts yet — add them here and they appear in the footer, contact page and schema. */
export const social: { name: string; href: string }[] = [];

/** Languages the sales team works in (shown in the contact schema and llms.txt). */
export const teamLanguages = ["Turkish", "English"] as const;

/** Production sites. */
export const facilities = ["İstanbul", "Adıyaman"] as const;

export type NavKey = keyof Pick<Dictionary["nav"], "home" | "products" | "manufacturing" | "about" | "blog" | "contact">;

export const navigation: { key: NavKey; href: string }[] = [
  { key: "home", href: "/" },
  { key: "products", href: "/products" },
  { key: "manufacturing", href: "/manufacturing" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
];

/** Numbers are formatted per locale at render time. */
export const stats: { key: keyof Dictionary["stats"]; value: number; suffix?: string; raw?: boolean }[] = [
  { key: "founded", value: 1989, raw: true },
  { key: "area", value: 8850, suffix: " m²" },
  { key: "workforce", value: 225, suffix: "+" },
  { key: "facilities", value: facilities.length },
];

/** The four process / service photos are product shots; the factory and label photos come from foreoffical.com. */
export const media = {
  factory: "/images/fore/factory.jpg",
  detail: "/images/fore/detail.jpg",
  logo: "/images/fore/logo.png",
  mark: "/images/fore/mark.png",
  /** Open Graph fallback. */
  og: "/products/mens-three-thread-mesh-lined-varsity-jacket-2298-1/bordo-siyah-1.webp",
} as const;

export const fabricKeys = [
  "raschel",
  "frenchTerry",
  "brushed",
  "fleece",
  "softshell",
  "waffle",
  "scuba",
  "cotton",
  "interlock",
  "polyElastane",
] as const;
export type FabricKey = (typeof fabricKeys)[number];
