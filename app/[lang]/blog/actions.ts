"use server";

import { apiFetch } from "@/lib/api";

/** Counts a "Summarize with AI" click on a post (shown in the admin panel). */
export async function recordSummary(slug: string): Promise<{ ok: true; data: number } | { ok: false; error: string }> {
  if (!/^[a-z0-9-]{1,200}$/.test(slug)) return { ok: false, error: "invalid-slug" };
  try {
    const { summaryCount } = await apiFetch<{ summaryCount: number }>(`/blogs/slug/${slug}/summary`, { method: "POST" });
    return { ok: true, data: summaryCount };
  } catch (error) {
    return { ok: false, error: (error as Error).message };
  }
}
