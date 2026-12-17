import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { whatsappLink } from "@/data/site";
import { getDictionary, getLocale } from "@/i18n/server";
import { coverImage, getProduct, localName, products, relatedProducts } from "@/lib/products";
import { breadcrumbSchema, graph, pageMetadata, productSchema } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import Container from "@/components/ui/Container";
import LocalLink from "@/components/ui/LocalLink";
import ProductShowcase from "@/components/products/ProductShowcase";
import Disclosure from "@/components/ui/Disclosure";
import Icon from "@/components/ui/Icon";
import FeaturedProducts from "@/components/sections/FeaturedProducts";
import ProcessSteps from "@/components/sections/ProcessSteps";
import CtaBanner from "@/components/sections/CtaBanner";

type Props = PageProps<"/[lang]/products/[slug]">;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { robots: { index: false } };
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  const name = localName(product.name, locale);
  return pageMetadata({
    locale,
    path: `/products/${slug}`,
    title: `${name} · ${product.code}`,
    description: describe(name, product.colours.length, t),
    image: coverImage(product),
    imageAlt: name,
  });
}

function describe(name: string, colours: number, t: Awaited<ReturnType<typeof getDictionary>>) {
  return `${name} — ${t.product.colourCount.replace("{count}", String(colours))}. ${t.product.privateLabelTitle}. ${t.product.moqNote}`;
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  const name = localName(product.name, locale);
  const category = t.categories.items[product.category];
  const fabric = product.fabric ? t.fabrics.items[product.fabric] : null;
  const colours = product.colours.map((c) => ({ key: c.key, name: localName(c.name, locale), hex: c.hex, images: c.images }));
  const whatsapp = whatsappLink(t.product.whatsappMessage.replace("{code}", product.code).replace("{name}", name));
  const path = `/products/${product.slug}`;
  const categoryPath = `/products/category/${product.category}`;

  const details: { label: string; value: string }[] = [
    { label: t.product.code, value: product.code },
    { label: t.product.collection, value: t.genders[product.gender] },
    { label: t.product.category, value: category.title },
    ...(fabric ? [{ label: t.product.fabric, value: fabric.title }] : []),
    { label: t.product.colours, value: t.product.colourCount.replace("{count}", String(colours.length)) },
  ];

  return (
    <>
      <JsonLd
        data={graph(
          productSchema({
            locale,
            slug: product.slug,
            code: product.code,
            name,
            description: describe(name, colours.length, t),
            category: category.title,
            images: product.colours.flatMap((c) => c.images.slice(0, 1)).slice(0, 8),
            colours: colours.map((c) => c.name),
            material: fabric?.title,
          }),
          breadcrumbSchema(locale, [
            { name: t.nav.home, path: "/" },
            { name: t.nav.products, path: "/products" },
            { name: category.title, path: categoryPath },
            { name, path },
          ]),
        )}
      />

      <section className="pb-12 pt-4 lg:pb-16 lg:pt-8">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-6 text-sm font-medium text-muted">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <LocalLink href="/" className="hover:text-ink">
                  {t.nav.home}
                </LocalLink>
              </li>
              <li aria-hidden>/</li>
              <li>
                <LocalLink href="/products" className="hover:text-ink">
                  {t.nav.products}
                </LocalLink>
              </li>
              <li aria-hidden>/</li>
              <li>
                <LocalLink href={categoryPath} className="hover:text-ink">
                  {category.title}
                </LocalLink>
              </li>
            </ol>
          </nav>

          <ProductShowcase
            slug={product.slug}
            code={product.code}
            name={name}
            colours={colours}
            labels={{
              colours: t.product.colours,
              photo: t.product.photo,
              add: t.product.addToQuote,
              added: t.product.inQuote,
              remove: t.quote.remove,
              previous: t.common.previous,
              next: t.common.next,
            }}
            header={
              <>
                <h1 className="text-2xl font-medium leading-tight">{name}</h1>
                <p className="mt-1 text-base font-medium text-muted">
                  {t.genders[product.gender]} · {category.title}
                </p>
                <p className="mt-5 text-base font-medium">
                  {t.product.code} {product.code}
                </p>
              </>
            }
          >
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="press inline-flex h-15 w-full items-center justify-center gap-2 rounded-full border border-hairline text-base font-medium hover:border-ink"
            >
              <Icon name="whatsapp" className="h-5 w-5" />
              {t.product.askWhatsapp}
            </a>

            <p className="mt-6 text-base leading-relaxed">{t.product.moqNote}</p>

            <div className="mt-6 border-b border-hairline">
              <Disclosure title={t.product.detailsTitle} open>
                <dl className="space-y-2">
                  {details.map((d) => (
                    <div key={d.label} className="flex justify-between gap-6">
                      <dt className="text-muted">{d.label}</dt>
                      <dd className="text-right font-medium">{d.value}</dd>
                    </div>
                  ))}
                </dl>
                {fabric && <p className="mt-4 text-muted">{fabric.text}</p>}
              </Disclosure>
              <Disclosure title={t.product.privateLabelTitle}>
                <ul className="list-disc space-y-1.5 pl-5">
                  {t.product.privateLabel.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </Disclosure>
            </div>
          </ProductShowcase>
        </Container>
      </section>

      <FeaturedProducts
        items={relatedProducts(product)}
        title={t.product.relatedTitle}
        limit={8}
      />
      <ProcessSteps />
      <CtaBanner />
    </>
  );
}
