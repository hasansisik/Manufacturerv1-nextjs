import { getDictionary, getLocale } from "@/i18n/server";
import { featuredProducts, toCard, type Product } from "@/lib/products";
import Section from "@/components/ui/Section";
import Rail from "@/components/ui/Rail";
import Button from "@/components/ui/Button";
import ProductCard from "@/components/products/ProductCard";

type Props = {
  /** Defaults to the featured styles. */
  items?: Product[];
  title?: string;
  limit?: number;
  tone?: "white" | "stone";
};

/** Product rail: flat cards, paddles, "view all" pill. */
export default async function FeaturedProducts({ items, title, limit = 12, tone = "white" }: Props) {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  const list = (items ?? featuredProducts()).slice(0, limit);

  return (
    <Section tone={tone}>
      <Rail
        title={title ?? t.catalog.featuredTitle}
        labels={{ previous: t.common.previous, next: t.common.next }}
        action={
          <Button href="/products" variant="outline" size="sm" className="hidden sm:inline-flex">
            {t.common.viewCatalogue}
          </Button>
        }
      >
        {list.map((p) => (
          <li key={p.slug} className="w-[64%] shrink-0 snap-start sm:w-[40%] md:w-[31%] lg:w-[calc((100%-24px)/3)]">
            <ProductCard
              product={toCard(p, locale)}
              locale={locale}
              subtitle={`${t.genders[p.gender]} · ${t.categories.items[p.category].title}`}
              coloursLabel={t.common.colours}
              codeLabel={t.common.code}
              sizes="(min-width: 1024px) 31vw, 64vw"
            />
          </li>
        ))}
      </Rail>
    </Section>
  );
}
