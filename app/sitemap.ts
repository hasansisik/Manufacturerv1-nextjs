import type { MetadataRoute } from "next";
import { defaultLocale, locales, localeTags, localizeHref } from "@/i18n/config";
import { fetchCategoriesIn, fetchPostsIn } from "@/lib/blog";
import { absoluteUrl } from "@/lib/seo";
import { categoryKeys, coverImage, products } from "@/lib/products";

/** Static pages with their crawl priority. */
const PAGES: { path: string; priority: number; changeFrequency: "daily" | "weekly" | "monthly" }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/products", priority: 0.9, changeFrequency: "weekly" },
  { path: "/manufacturing", priority: 0.9, changeFrequency: "monthly" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.8, changeFrequency: "daily" },
];

/** Every page in all languages, each entry linking its translations (hreflang). */
function entry(path: string, options: Omit<MetadataRoute.Sitemap[number], "url" | "alternates">) {
  const languages = {
    ...Object.fromEntries(locales.map((l) => [localeTags[l], absoluteUrl(localizeHref(path, l))])),
    "x-default": absoluteUrl(localizeHref(path, defaultLocale)),
  };
  return locales.map((l) => ({ ...options, url: absoluteUrl(localizeHref(path, l)), alternates: { languages } }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, categories] = await Promise.all([fetchPostsIn(defaultLocale), fetchCategoriesIn(defaultLocale)]);
  const latest = posts[0]?.updatedAt ?? posts[0]?.publishedAt;

  return [
    ...PAGES.flatMap((p) =>
      entry(p.path, {
        priority: p.priority,
        changeFrequency: p.changeFrequency,
        ...(p.path === "/blog" && latest ? { lastModified: latest } : {}),
      }),
    ),
    ...categoryKeys.flatMap((c) => entry(`/products/category/${c}`, { priority: 0.8, changeFrequency: "weekly" })),
    ...products.flatMap((p) =>
      entry(`/products/${p.slug}`, { priority: 0.7, changeFrequency: "monthly", images: [absoluteUrl(coverImage(p))] }),
    ),
    ...categories.flatMap((c) => entry(`/blog/category/${c.slug}`, { priority: 0.6, changeFrequency: "weekly" })),
    ...posts.flatMap((p) =>
      entry(`/blog/${p.slug}`, {
        priority: 0.7,
        changeFrequency: "monthly",
        lastModified: p.updatedAt ?? p.publishedAt,
        images: [p.coverImage.startsWith("http") ? p.coverImage : absoluteUrl(p.coverImage)],
      }),
    ),
  ];
}
