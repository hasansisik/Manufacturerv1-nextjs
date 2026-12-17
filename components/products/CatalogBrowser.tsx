"use client";

import Link from "next/link";
import { useDeferredValue, useMemo, useState, useSyncExternalStore } from "react";
import { localizeHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { CategoryKey, GenderKey, ProductCard as Card } from "@/lib/products";
import ProductCard from "@/components/products/ProductCard";
import Icon from "@/components/ui/Icon";

type Props = {
  products: Card[];
  locale: Locale;
  /** Page title, e.g. "Product catalogue" or a category name. */
  title: string;
  /** Category of the current page; links switch category, the rest filters in place. */
  activeCategory?: CategoryKey;
  categories: { key: CategoryKey; label: string; count: number }[];
  categoryTitles: Record<CategoryKey, string>;
  genders: GenderKey[];
  t: {
    catalog: Dictionary["catalog"];
    genders: Dictionary["genders"];
    colours: string;
    code: string;
    all: string;
  };
};

const subscribeNever = () => () => {};
const readUrlQuery = () => new URLSearchParams(window.location.search).get("q") ?? "";

const normalize = (s: string) =>
  s
    .toLocaleLowerCase("tr")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i");

/**
 * Product listing: title row with "Hide filters" + search pill, a 220px filter
 * rail (categories as links, collection as toggles), and a 3-up flat card grid.
 * Server-rendered with every product, so the full catalogue is in the HTML.
 */
export default function CatalogBrowser({ products, locale, title, activeCategory, categories, categoryTitles, genders, t }: Props) {
  const [gender, setGender] = useState<GenderKey | "all">("all");
  // Header search sends ?q=…; typing in the field takes over from it.
  const urlQuery = useSyncExternalStore(subscribeNever, readUrlQuery, () => "");
  const [typed, setQuery] = useState<string | null>(null);
  const query = typed ?? urlQuery;
  const [showFilters, setShowFilters] = useState(true);
  const deferredQuery = useDeferredValue(query);

  const filtered = useMemo(() => {
    const q = normalize(deferredQuery.trim());
    return products.filter((p) => (gender === "all" || p.gender === gender) && (!q || normalize(`${p.name} ${p.code}`).includes(q)));
  }, [products, gender, deferredQuery]);

  const genderCount = (g: GenderKey) => products.filter((p) => p.gender === g).length;
  const reset = () => {
    setGender("all");
    setQuery("");
  };

  const pill = (active: boolean) =>
    `press inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-medium ${
      active ? "bg-ink text-white" : "border border-hairline bg-white text-ink hover:border-ink"
    }`;

  return (
    <div>
      {/* Title row */}
      <div className="sticky top-0 z-30 -mx-5 flex flex-wrap items-center justify-between gap-4 bg-white px-5 py-4 md:-mx-12 md:px-12 lg:py-5">
        <h1 className="text-xl font-medium lg:text-2xl">
          {title} <span className="text-muted">({filtered.length})</span>
        </h1>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setShowFilters((v) => !v)}
            aria-expanded={showFilters}
            className="hidden items-center gap-2 text-base font-medium lg:flex"
          >
            {showFilters ? t.catalog.hideFilters : t.catalog.showFilters}
            <Icon name="filter" className="h-6 w-6" />
          </button>
          <label className="relative block w-full sm:w-64">
            <span className="sr-only">{t.catalog.search}</span>
            <Icon name="search" className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.catalog.search}
              className="h-10 w-full rounded-3xl bg-stone pl-11 pr-4 text-base outline-none placeholder:text-muted focus:bg-white focus:ring-2 focus:ring-ink"
            />
          </label>
        </div>
      </div>

      {/* Mobile / tablet: filter chips */}
      <div className="lg:hidden">
        <nav aria-label={t.catalog.filterCategory} className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-3 md:-mx-12 md:px-12">
          <Link href={localizeHref("/products", locale)} className={pill(!activeCategory)}>
            {t.all}
          </Link>
          {categories.map((c) => (
            <Link key={c.key} href={localizeHref(`/products/category/${c.key}`, locale)} className={pill(activeCategory === c.key)}>
              {c.label}
            </Link>
          ))}
        </nav>
        {genders.length > 1 && (
          <div role="group" aria-label={t.catalog.filterGender} className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-4 md:-mx-12 md:px-12">
            {(["all", ...genders] as const).map((g) => (
              <button key={g} type="button" onClick={() => setGender(g)} aria-pressed={gender === g} className={pill(gender === g)}>
                {t.genders[g]}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex gap-8">
        {/* Filter rail */}
        {showFilters && (
          <aside className="sticky top-20 hidden max-h-[calc(100vh-6rem)] w-[220px] shrink-0 self-start overflow-y-auto pb-8 lg:block">
            <nav aria-label={t.catalog.filterCategory}>
              <ul className="space-y-3 text-base font-medium">
                <li>
                  <Link
                    href={localizeHref("/products", locale)}
                    aria-current={!activeCategory ? "page" : undefined}
                    className={!activeCategory ? "underline underline-offset-4" : "hover:text-muted"}
                  >
                    {t.all}
                  </Link>
                </li>
                {categories.map((c) => (
                  <li key={c.key}>
                    <Link
                      href={localizeHref(`/products/category/${c.key}`, locale)}
                      aria-current={activeCategory === c.key ? "page" : undefined}
                      className={activeCategory === c.key ? "underline underline-offset-4" : "hover:text-muted"}
                    >
                      {c.label} <span className="text-muted">({c.count})</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {genders.length > 1 && (
              <div className="mt-6 border-t border-hairline pt-5">
                <p className="text-base font-medium">{t.catalog.filterGender}</p>
                <ul role="group" aria-label={t.catalog.filterGender} className="mt-4 space-y-3">
                  {(["all", ...genders] as const).map((g) => (
                    <li key={g}>
                      <button type="button" onClick={() => setGender(g)} aria-pressed={gender === g} className="flex items-center gap-3 text-base">
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-[5px] border ${
                            gender === g ? "border-ink bg-ink text-white" : "border-hairline"
                          }`}
                          aria-hidden
                        >
                          {gender === g && <Icon name="check" className="h-3.5 w-3.5" />}
                        </span>
                        {t.genders[g]}
                        {g !== "all" && <span className="text-muted">({genderCount(g)})</span>}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        )}

        {/* Grid */}
        <div className="min-w-0 flex-1">
          {filtered.length ? (
            <ul className={`grid grid-cols-2 gap-x-2 gap-y-8 md:gap-x-3 md:gap-y-12 ${showFilters ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
              {filtered.map((p, i) => (
                <li key={p.slug}>
                  <ProductCard
                    product={p}
                    locale={locale}
                    subtitle={`${t.genders[p.gender]} · ${categoryTitles[p.category]}`}
                    coloursLabel={t.colours}
                    codeLabel={t.code}
                    priority={i < 3}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <div className="py-24 text-center">
              <p className="text-base text-muted">{t.catalog.empty}</p>
              <button type="button" onClick={reset} className="press mt-6 inline-flex h-12 items-center rounded-full bg-ink px-8 text-base font-medium text-white">
                {t.catalog.reset}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
