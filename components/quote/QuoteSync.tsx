"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { quoteActions, selectQuoteHydrated, selectQuoteItems, type QuoteItem } from "@/lib/store/slices/quoteSlice";

const KEY = "fore_quote_v1";

/** Loads the quote list from localStorage once, then saves every change. Renders nothing. */
export default function QuoteSync() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectQuoteItems);
  const hydrated = useAppSelector(selectQuoteHydrated);

  useEffect(() => {
    let saved: QuoteItem[] = [];
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) ?? "[]");
      if (Array.isArray(raw)) saved = raw.filter((i) => i && typeof i.slug === "string" && typeof i.code === "string");
    } catch {
      /* private mode or corrupt value: start empty */
    }
    dispatch(quoteActions.hydrate(saved));
  }, [dispatch]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {
      /* storage full or blocked */
    }
  }, [items, hydrated]);

  return null;
}
