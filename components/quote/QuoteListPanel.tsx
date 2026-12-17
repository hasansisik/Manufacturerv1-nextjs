"use client";

import Image from "next/image";
import Link from "next/link";
import { localizeHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { quoteActions, selectQuoteHydrated, selectQuoteItems } from "@/lib/store/slices/quoteSlice";

type Props = {
  t: Dictionary["quote"];
  locale: Locale;
};

/** The visitor's quote list on the contact page; the same items go out with the form. */
export default function QuoteListPanel({ t, locale }: Props) {
  const items = useAppSelector(selectQuoteItems);
  const hydrated = useAppSelector(selectQuoteHydrated);
  const dispatch = useAppDispatch();

  if (!hydrated) return <div className="h-24 animate-pulse bg-stone" aria-hidden />;

  return (
    <div id="quote" className="scroll-mt-28 bg-stone p-6 md:p-8">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-2xl font-medium leading-tight">{t.title}</h2>
        {items.length > 0 && (
          <button
            type="button"
            onClick={() => dispatch(quoteActions.clear())}
            className="text-sm font-medium underline underline-offset-4"
          >
            {t.clear}
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <p className="mt-4 text-sm leading-relaxed text-muted">
          {t.empty}{" "}
          <Link href={localizeHref("/products", locale)} className="font-medium text-ink underline underline-offset-4">
            {t.browse}
          </Link>
        </p>
      ) : (
        <>
          <p className="mt-1 text-sm text-muted">{t.count.replace("{count}", String(items.length))}</p>
          <ul className="mt-6 divide-y divide-hairline border-y border-hairline">
            {items.map((item) => (
              <li key={item.slug} className="flex items-center gap-4 py-3">
                <Link href={localizeHref(`/products/${item.slug}`, locale)} className="relative h-[72px] w-12 shrink-0 overflow-hidden bg-white">
                  {item.image && <Image src={item.image} alt="" fill sizes="48px" className="object-cover" />}
                </Link>
                <div className="min-w-0 flex-1">
                  <Link
                    href={localizeHref(`/products/${item.slug}`, locale)}
                    className="line-clamp-2 text-base font-medium leading-snug"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-0.5 text-sm font-medium text-muted">
                    {item.code}
                    {item.colour ? ` · ${item.colour}` : ""}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => dispatch(quoteActions.removeItem(item.slug))}
                  aria-label={`${t.remove}: ${item.name}`}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full hover:bg-white"
                >
                  <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden>
                    <path d="M5 5l10 10M15 5L5 15" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
