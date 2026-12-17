import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

/**
 * Quote list: catalogue styles a visitor wants prices for. Saved in
 * localStorage (components/quote/QuoteSync.tsx) and sent with the contact form.
 */
export type QuoteItem = {
  slug: string;
  code: string;
  name: string;
  image: string;
  /** Colour the visitor was looking at when adding, if any. */
  colour?: string;
};

type QuoteState = {
  items: QuoteItem[];
  /** True once the saved list has been read from localStorage. */
  hydrated: boolean;
};

const initialState: QuoteState = { items: [], hydrated: false };

const MAX_ITEMS = 50;

const quoteSlice = createSlice({
  name: "quote",
  initialState,
  reducers: {
    hydrate(state, action: PayloadAction<QuoteItem[]>) {
      // Items added before hydration win over the stored copy of the same style.
      const added = new Set(state.items.map((i) => i.slug));
      state.items = [...state.items, ...action.payload.filter((i) => !added.has(i.slug))].slice(0, MAX_ITEMS);
      state.hydrated = true;
    },
    addItem(state, action: PayloadAction<QuoteItem>) {
      const existing = state.items.find((i) => i.slug === action.payload.slug);
      if (existing) {
        existing.colour = action.payload.colour ?? existing.colour;
        return;
      }
      if (state.items.length < MAX_ITEMS) state.items.push(action.payload);
    },
    removeItem(state, action: PayloadAction<string>) {
      state.items = state.items.filter((i) => i.slug !== action.payload);
    },
    clear(state) {
      state.items = [];
    },
  },
  selectors: {
    selectQuoteItems: (state) => state.items,
    selectQuoteCount: (state) => state.items.length,
    selectQuoteHydrated: (state) => state.hydrated,
  },
});

export const quoteActions = quoteSlice.actions;
export const { selectQuoteItems, selectQuoteCount, selectQuoteHydrated } = quoteSlice.selectors;
export default quoteSlice;
