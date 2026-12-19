/**
 * Language-independent site data: contact details, media paths, numbers and
 * route structure. All copy lives in i18n/dictionaries/en.ts.
 *
 * PLACEHOLDER CONTENT: the founding year, figures and the Bağcılar / Adıyaman
 * plants below are sample content, and their photos are free stock images
 * (Pexels). Replace them with real data and photos before going live.
 */
import type { Dictionary } from "@/i18n/dictionaries/en";

export const company = {
  name: "Tracksuit Manufacturer",
  fullName: "Tracksuit Manufacturer",
  legalName: "Tracksuit Manufacturer",
  founded: 2009,
} as const;

export const contact = {
  address: "Oruçreis Mah. Vadi Cad. No: 170, İç Kapı No: 408",
  city: "Esenler / İstanbul / Türkiye",
  phone: "+90 535 480 08 62",
  phoneHref: "tel:+905354800862",
  whatsapp: "+90 535 480 08 62",
  whatsappHref: "https://wa.me/905354800862",
  /** No public email address yet — leave empty to hide it everywhere. */
  email: "" as string,
  mapEmbed: "https://www.google.com/maps?q=Oru%C3%A7reis+Mah.+Vadi+Cad.+No+170+Esenler+%C4%B0stanbul&output=embed",
} as const;

/** WhatsApp deep link with a prefilled message. */
export const whatsappLink = (text: string) => `${contact.whatsappHref}?text=${encodeURIComponent(text)}`;

/** No public social accounts yet — add them here and they appear in the footer, contact page and schema. */
export const social: { name: string; href: string }[] = [];

/** Languages the sales team works in (shown in the contact schema and llms.txt). */
export const teamLanguages = ["English", "Turkish"] as const;

export type PlantKey = keyof Dictionary["plants"]["items"];

/** Production sites (copy in dictionary `plants.items`). */
export const plants: { key: PlantKey; city: string; area: number; image: string }[] = [
  { key: "esenler", city: "Esenler, Istanbul", area: 1400, image: "/images/site/office-esenler.webp" },
  { key: "bagcilar", city: "Bağcılar, Istanbul", area: 5200, image: "/images/site/sewing-floor.webp" },
  { key: "adiyaman", city: "Adıyaman", area: 5800, image: "/images/site/plant-adiyaman.webp" },
];

/** Short list of production locations. */
export const facilities = plants.map((p) => p.city);

export type NavKey = keyof Pick<Dictionary["nav"], "home" | "products" | "manufacturing" | "about" | "blog" | "contact">;

export const navigation: { key: NavKey; href: string }[] = [
  { key: "home", href: "/" },
  { key: "products", href: "/products" },
  { key: "manufacturing", href: "/manufacturing" },
  { key: "about", href: "/about" },
  { key: "blog", href: "/blog" },
  { key: "contact", href: "/contact" },
];

/** Numbers are formatted per locale at render time. */
export const stats: { key: keyof Dictionary["stats"]; value: number; suffix?: string; raw?: boolean }[] = [
  { key: "founded", value: company.founded, raw: true },
  { key: "area", value: plants.reduce((sum, p) => sum + p.area, 0), suffix: " m²" },
  { key: "capacity", value: 150000, suffix: "" },
  { key: "facilities", value: plants.length },
];

/** Stock photography (Pexels, free licence) used for the manufacturing story. */
export const media = {
  factory: "/images/site/sewing-floor.webp",
  sewing: "/images/site/sewing-line.webp",
  embroidery: "/images/site/embroidery.webp",
  pattern: "/images/site/pattern.webp",
  logo: "/images/site/logo.png",
  /** Open Graph fallback. */
  og: "/images/site/sewing-floor.webp",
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
