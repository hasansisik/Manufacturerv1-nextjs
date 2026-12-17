import { getDictionary, getLocale } from "@/i18n/server";
import { categoryCount, categoryKeys, genderKeys, toCard, type CategoryKey, type Product } from "@/lib/products";
import CatalogBrowser from "@/components/products/CatalogBrowser";

/** Server wrapper: prepares light card data + labels for the client catalogue. */
export default async function Catalog({ items, title, activeCategory }: { items: Product[]; title: string; activeCategory?: CategoryKey }) {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  const genders = genderKeys.filter((g) => items.some((p) => p.gender === g));
  const categoryTitles = Object.fromEntries(categoryKeys.map((k) => [k, t.categories.items[k].title])) as Record<CategoryKey, string>;

  return (
    <CatalogBrowser
      products={items.map((p) => toCard(p, locale))}
      locale={locale}
      title={title}
      activeCategory={activeCategory}
      categories={categoryKeys.map((key) => ({ key, label: categoryTitles[key], count: categoryCount(key) }))}
      categoryTitles={categoryTitles}
      genders={genders}
      t={{ catalog: t.catalog, genders: t.genders, colours: t.common.colours, code: t.common.code, all: t.common.allProducts }}
    />
  );
}
