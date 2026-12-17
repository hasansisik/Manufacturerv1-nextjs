import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, getLocale } from "@/i18n/server";
import { categoryImage, categoryKeys, isCategory, localName, productsIn } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";
import PageSchema from "@/components/seo/PageSchema";
import Catalog from "@/components/products/Catalog";
import CtaBanner from "@/components/sections/CtaBanner";
import Container from "@/components/ui/Container";

type Props = PageProps<"/[lang]/products/category/[category]">;

export function generateStaticParams() {
  return categoryKeys.map((category) => ({ category }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  if (!isCategory(category)) return { robots: { index: false } };
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  const c = t.categories.items[category];
  return pageMetadata({
    locale,
    path: `/products/category/${category}`,
    title: c.title,
    description: `${c.text} ${t.pages.products.categoryText.replace("{count}", String(productsIn(category).length))}`,
    image: categoryImage(category),
  });
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  if (!isCategory(category)) notFound();
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  const c = t.categories.items[category];
  const items = productsIn(category);
  const path = `/products/category/${category}`;

  return (
    <>
      <PageSchema
        path={path}
        title={c.title}
        description={c.text}
        type="CollectionPage"
        crumbs={[
          { name: t.nav.products, path: "/products" },
          { name: c.title, path },
        ]}
        items={items.map((x) => ({ name: localName(x.name, locale), path: `/products/${x.slug}` }))}
      />
      <Container className="pb-12 lg:pb-16">
        <Catalog items={items} title={c.title} activeCategory={category} />
      </Container>
      <CtaBanner title={t.pages.products.ctaTitle} text={t.pages.products.ctaText} />
    </>
  );
}
