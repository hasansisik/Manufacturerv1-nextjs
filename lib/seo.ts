import type { Metadata } from "next";
import { company, contact, media, social, teamLanguages } from "@/data/site";
import { defaultLocale, locales, localeTags, localizeHref, type Locale } from "@/i18n/config";

/**
 * SEO helpers: page metadata (canonical, hreflang, Open Graph, Twitter) and
 * schema.org JSON-LD builders. Pages render the JSON-LD through the
 * components in components/seo — nothing is written by hand per page.
 */

/** Set NEXT_PUBLIC_SITE_URL when the site runs on another domain. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://foreoffical.com").replace(/\/$/, "");
export const DEFAULT_OG_IMAGE = media.og;

const ogLocale = (locale: Locale) => localeTags[locale].replace("-", "_");
export const absoluteUrl = (path: string) => `${SITE_URL}${path}`;

/** Canonical + hreflang links for a locale-independent path such as "/about". */
export function alternates(path: string, locale: Locale) {
  return {
    canonical: localizeHref(path, locale),
    languages: {
      ...Object.fromEntries(locales.map((l) => [localeTags[l], localizeHref(path, l)])),
      "x-default": localizeHref(path, defaultLocale),
    },
  };
}

type PageMetadataInput = {
  locale: Locale;
  /** Path without locale, e.g. "/about" or "/blog/my-post". */
  path: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  keywords?: string[];
};

/** Complete metadata for a page: title, description, canonical, hreflang, Open Graph and Twitter card. */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  image = DEFAULT_OG_IMAGE,
  imageAlt,
  type = "website",
  publishedTime,
  modifiedTime,
  keywords,
}: PageMetadataInput): Metadata {
  const url = localizeHref(path, locale);
  return {
    title,
    description,
    keywords,
    alternates: alternates(path, locale),
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: company.fullName,
      locale: ogLocale(locale),
      alternateLocale: locales.filter((l) => l !== locale).map(ogLocale),
      images: [{ url: image, alt: imageAlt ?? title }],
      ...(type === "article" ? { publishedTime, modifiedTime, authors: [company.name] } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

/* ------------------------------------------------------------------ */
/* JSON-LD builders                                                    */
/* ------------------------------------------------------------------ */

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

type Json = Record<string, unknown>;

/** The company: identity, address, contact and what it offers (used site-wide). */
export function organizationSchema({
  description,
  productGroups,
}: {
  description: string;
  productGroups: string[];
}): Json {
  return {
    "@type": ["Organization", "LocalBusiness", "ClothingStore"],
    "@id": ORGANIZATION_ID,
    name: company.fullName,
    alternateName: company.name,
    legalName: company.legalName,
    slogan: "Built for movement. Made for your brand.",
    foundingDate: String(company.founded),
    numberOfEmployees: { "@type": "QuantitativeValue", minValue: 225 },
    url: SITE_URL,
    logo: absoluteUrl(media.logo),
    image: absoluteUrl(DEFAULT_OG_IMAGE),
    description,
    email: contact.email,
    telephone: contact.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.address,
      addressLocality: "Sultangazi",
      addressRegion: "İstanbul",
      addressCountry: "TR",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: contact.phone,
        email: contact.email,
        availableLanguage: [...teamLanguages],
        areaServed: "Worldwide",
      },
      { "@type": "ContactPoint", contactType: "customer support", telephone: contact.whatsapp, contactOption: "WhatsApp" },
    ],
    areaServed: "Worldwide",
    sameAs: social.map((s) => s.href),
    knowsAbout: [
      "Sportswear manufacturing",
      "Private label clothing production",
      "Tracksuit manufacturing",
      "Activewear and leggings production",
      "Garment pattern-making and quality control",
      "Textile manufacturing in Turkey",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Product range",
      itemListElement: productGroups.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Product", name } })),
    },
  };
}

export function websiteSchema(locale: Locale, description: string): Json {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: company.fullName,
    description,
    inLanguage: locales.map((l) => localeTags[l]),
    publisher: { "@id": ORGANIZATION_ID },
    potentialAction: { "@type": "ReadAction", target: absoluteUrl(localizeHref("/blog", locale)) },
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbSchema(locale: Locale, crumbs: Crumb[]): Json {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(localizeHref(c.path, locale)),
    })),
  };
}

export function webPageSchema({
  locale,
  path,
  title,
  description,
  type = "WebPage",
  image,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage" | "ItemPage";
  image?: string;
}): Json {
  const url = absoluteUrl(localizeHref(path, locale));
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: localeTags[locale],
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
    ...(image ? { primaryImageOfPage: { "@type": "ImageObject", url: absoluteUrl(image) } } : {}),
  };
}

export function faqSchema(items: { q: string; a: string }[]): Json {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function itemListSchema(locale: Locale, items: { name: string; path: string }[]): Json {
  return {
    "@type": "ItemList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: absoluteUrl(localizeHref(item.path, locale)),
    })),
  };
}

export function blogPostingSchema({
  locale,
  slug,
  title,
  description,
  image,
  publishedAt,
  updatedAt,
  wordCount,
  section,
  headings,
}: {
  locale: Locale;
  slug: string;
  title: string;
  description: string;
  image: string;
  publishedAt: string;
  updatedAt?: string;
  wordCount: number;
  section?: string;
  headings: string[];
}): Json {
  const url = absoluteUrl(localizeHref(`/blog/${slug}`, locale));
  const imageUrl = image.startsWith("http") ? image : absoluteUrl(image);
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    headline: title.slice(0, 110),
    description,
    image: [imageUrl],
    inLanguage: localeTags[locale],
    datePublished: publishedAt,
    dateModified: updatedAt ?? publishedAt,
    wordCount,
    ...(section ? { articleSection: section } : {}),
    ...(headings.length ? { about: headings.slice(0, 8) } : {}),
    author: { "@id": ORGANIZATION_ID },
    publisher: { "@id": ORGANIZATION_ID },
    isPartOf: { "@id": WEBSITE_ID },
  };
}

/** Wraps nodes into one JSON-LD document. */
export const graph = (...nodes: Json[]) => ({ "@context": "https://schema.org", "@graph": nodes });

/** A catalogue style. No offers: prices are quoted per order (B2B). */
export function productSchema({
  locale,
  slug,
  code,
  name,
  description,
  category,
  images,
  colours,
  material,
}: {
  locale: Locale;
  slug: string;
  code: string;
  name: string;
  description: string;
  category: string;
  images: string[];
  colours: string[];
  material?: string;
}): Json {
  const url = absoluteUrl(localizeHref(`/products/${slug}`, locale));
  return {
    "@type": "ProductGroup",
    "@id": `${url}#product`,
    url,
    name,
    description,
    productGroupID: code,
    sku: code,
    category,
    ...(material ? { material } : {}),
    image: images.map(absoluteUrl),
    color: colours.join(", "),
    variesBy: "https://schema.org/color",
    brand: { "@type": "Brand", name: company.name },
    manufacturer: { "@id": ORGANIZATION_ID },
    inLanguage: localeTags[locale],
  };
}
