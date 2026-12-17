import { cacheLife, cacheTag } from "next/cache";
import { localeTags, type Locale } from "@/i18n/config";
import { getLocale } from "@/i18n/server";
import { apiFetch } from "@/lib/api";

/*
 * Blog posts and categories come from the API (MongoDB), managed in the admin
 * panel. Responses are cached under BLOG_TAG; the admin actions call
 * updateTag(BLOG_TAG) after every change, so edits appear on the site at once.
 * Without an admin change the cache refreshes on its own every hour.
 */

export const BLOG_TAG = "blogs";

/** Post as the blog components consume it (the API's localized view). */
export type Post = {
  id: string;
  slug: string;
  category: string;
  coverImage: string;
  publishedAt: string;
  readingMinutes: number;
  summaryCount: number;
  updatedAt?: string;
  locale: string;
  title: string;
  excerpt: string;
  metaTitle: string;
  metaDescription: string;
  content?: string;
};

export type Category = {
  id: string;
  slug: string;
  name: string;
  description: string;
};

/* ------------------------------------------------------------------ */
/* Cached API reads. They throw when the API is unreachable, so a      */
/* failure is never cached; the wrappers below fall back instead.      */
/* ------------------------------------------------------------------ */

async function cachedPosts(locale: Locale, category?: string) {
  "use cache";
  cacheTag(BLOG_TAG);
  cacheLife("hours");
  const query = new URLSearchParams({ locale });
  if (category) query.set("category", category);
  const { blogs } = await apiFetch<{ blogs: Post[] }>(`/blogs?${query}`);
  return blogs;
}

async function cachedPost(locale: Locale, slug: string) {
  "use cache";
  cacheTag(BLOG_TAG);
  cacheLife("hours");
  try {
    const { blog } = await apiFetch<{ blog: Post }>(`/blogs/slug/${encodeURIComponent(slug)}?locale=${locale}`);
    return blog;
  } catch (error) {
    if ((error as { status?: number }).status === 404) return null;
    throw error;
  }
}

async function cachedCategories(locale: Locale) {
  "use cache";
  cacheTag(BLOG_TAG);
  cacheLife("hours");
  const { categories } = await apiFetch<{ categories: Category[] }>(`/categories?locale=${locale}`);
  return categories;
}

async function cachedSlugs() {
  "use cache";
  cacheTag(BLOG_TAG);
  cacheLife("hours");
  const { slugs } = await apiFetch<{ slugs: string[] }>("/blogs/slugs");
  return slugs;
}

/** Runs an API read; if the API is down the blog renders empty instead of crashing the page. */
async function safe<T>(read: () => Promise<T>, fallback: T, what: string): Promise<T> {
  try {
    return await read();
  } catch (error) {
    console.error(`Blog API (${what}) okunamadı:`, (error as Error).message);
    return fallback;
  }
}

/* ------------------------------------------------------------------ */
/* Public helpers                                                      */
/* ------------------------------------------------------------------ */

/** Slugs for generateStaticParams. */
export const fetchSlugs = () => safe(cachedSlugs, [], "slugs");
export const fetchCategorySlugs = async () =>
  (await safe(() => cachedCategories("en"), [], "categories")).map((c) => c.slug);

export async function getPosts(category?: string): Promise<Post[]> {
  const locale = await getLocale();
  return safe(() => cachedPosts(locale, category), [], "posts");
}

export async function getPost(slug: string): Promise<Post | null> {
  const locale = await getLocale();
  return safe(() => cachedPost(locale, slug), null, `post ${slug}`);
}

export async function getCategories(): Promise<Category[]> {
  const locale = await getLocale();
  return safe(() => cachedCategories(locale), [], "categories");
}

export async function getCategory(slug: string): Promise<Category | undefined> {
  return (await getCategories()).find((c) => c.slug === slug);
}

export async function formatDate(iso: string) {
  const locale = await getLocale();
  return new Intl.DateTimeFormat(localeTags[locale], { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(iso),
  );
}

/** Locale-explicit readers for metadata routes (sitemap, llms.txt) that run outside [lang]. */
export const fetchPostsIn = (locale: Locale) => safe(() => cachedPosts(locale), [], "posts");
export const fetchCategoriesIn = (locale: Locale) => safe(() => cachedCategories(locale), [], "categories");
