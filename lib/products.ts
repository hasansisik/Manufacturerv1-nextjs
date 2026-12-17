import data from "@/data/products.json";
import type { FabricKey } from "@/data/site";
import type { Locale } from "@/i18n/config";

/**
 * Product catalogue. data/products.json is generated from the product photo
 * folders (one folder per stock code, one sub-folder per colour) and the
 * Trendyol stock export; images live in public/products/<slug>/.
 *
 * Product and colour names exist in Turkish and English; every other locale
 * shows the English name.
 */

export const categoryKeys = [
  "sets",
  "tops",
  "bottoms",
  "activewear",
  "outerwear",
  "plus-size",
  "kids",
  "footwear",
] as const;
export type CategoryKey = (typeof categoryKeys)[number];

export const genderKeys = ["men", "women", "kids", "unisex"] as const;
export type GenderKey = (typeof genderKeys)[number];

type Localized = { tr: string; en: string };

export type Colour = {
  key: string;
  name: Localized;
  /** Up to three swatch colours; empty for packs and sets. */
  hex: string[];
  images: string[];
};

export type Product = {
  code: string;
  slug: string;
  name: Localized;
  gender: GenderKey;
  category: CategoryKey;
  fabric: FabricKey | null;
  featured: boolean;
  colours: Colour[];
};

export const products = data as Product[];

/** Photo size of every generated product image (2:3 portrait). */
export const IMAGE_WIDTH = 800;
export const IMAGE_HEIGHT = 1200;

/** Product shown on each category tile. */
const categoryCover: Record<CategoryKey, string> = {
  sets: "TS-101",
  tops: "TP-101",
  bottoms: "JG-124",
  activewear: "AW-102",
  outerwear: "OW-101",
  "plus-size": "PS-102",
  kids: "KD-104",
  footwear: "FW-107",
};

export const isCategory = (value: string): value is CategoryKey => (categoryKeys as readonly string[]).includes(value);

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- kept for a future second locale
export const localName = (name: Localized, locale: Locale) => name.en;

export const coverImage = (p: Product) => p.colours[0]?.images[0] ?? "";

/** Second photo of the first colour (hover image on cards). */
export const altImage = (p: Product) => p.colours[0]?.images[1];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const productsIn = (category: CategoryKey) => products.filter((p) => p.category === category);

export const featuredProducts = () => products.filter((p) => p.featured);

export const categoryCount = (category: CategoryKey) => productsIn(category).length;

export function categoryImage(category: CategoryKey) {
  const p = products.find((x) => x.code === categoryCover[category]) ?? productsIn(category)[0];
  return p ? coverImage(p) : "";
}

export const totalColours = products.reduce((n, p) => n + p.colours.length, 0);

/** Same category first, preferring the same gender; never the product itself. */
export function relatedProducts(product: Product, count = 4) {
  const same = products.filter((p) => p.slug !== product.slug && p.category === product.category);
  const ranked = [...same.filter((p) => p.gender === product.gender), ...same.filter((p) => p.gender !== product.gender)];
  return ranked.slice(0, count);
}

/** Light-weight card data passed to client components. */
export type ProductCard = {
  slug: string;
  code: string;
  name: string;
  gender: GenderKey;
  category: CategoryKey;
  image: string;
  hoverImage?: string;
  swatches: string[][];
  colourCount: number;
};

export function toCard(p: Product, locale: Locale): ProductCard {
  return {
    slug: p.slug,
    code: p.code,
    name: localName(p.name, locale),
    gender: p.gender,
    category: p.category,
    image: coverImage(p),
    hoverImage: altImage(p),
    swatches: p.colours.map((c) => c.hex).filter((h) => h.length),
    colourCount: p.colours.length,
  };
}
