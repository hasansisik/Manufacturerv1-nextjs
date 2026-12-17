import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/server";
import { categoryKeys, products, localName } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";
import PageSchema from "@/components/seo/PageSchema";
import Catalog from "@/components/products/Catalog";
import CtaBanner from "@/components/sections/CtaBanner";
import Container from "@/components/ui/Container";

export async function generateMetadata(): Promise<Metadata> {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  return pageMetadata({
    locale,
    path: "/products",
    title: t.pages.products.metaTitle,
    description: t.pages.products.metaDescription,
    keywords: categoryKeys.map((k) => t.categories.items[k].title),
  });
}

export default async function ProductsPage() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  const p = t.pages.products;

  return (
    <>
      <PageSchema
        path="/products"
        title={p.metaTitle}
        description={p.metaDescription}
        type="CollectionPage"
        crumbs={[{ name: t.nav.products, path: "/products" }]}
        items={products.map((x) => ({ name: localName(x.name, locale), path: `/products/${x.slug}` }))}
      />
      <Container className="pb-12 lg:pb-16">
        <Catalog items={products} title={p.title} />
      </Container>
      <CtaBanner title={p.ctaTitle} text={p.ctaText} />
    </>
  );
}
