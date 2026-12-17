import type { Metadata } from "next";
import Image from "next/image";
import { facilities, media } from "@/data/site";
import { getDictionary, getLocale } from "@/i18n/server";
import { products } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";
import PageSchema from "@/components/seo/PageSchema";
import PageHero from "@/components/sections/PageHero";
import StatsBar from "@/components/sections/StatsBar";
import Services from "@/components/sections/Services";
import ProcessSteps from "@/components/sections/ProcessSteps";
import Fabrics from "@/components/sections/Fabrics";
import Faq from "@/components/sections/Faq";
import CtaBanner from "@/components/sections/CtaBanner";
import Section from "@/components/ui/Section";
import Icon from "@/components/ui/Icon";

const HERO = media.factory;

export async function generateMetadata(): Promise<Metadata> {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  return pageMetadata({
    locale,
    path: "/manufacturing",
    title: t.pages.manufacturing.metaTitle,
    description: t.pages.manufacturing.metaDescription,
    image: HERO,
  });
}

export default async function ManufacturingPage() {
  const t = await getDictionary();
  const p = t.pages.manufacturing;
  const detailShot = products.find((x) => x.code === "2084-1")?.colours[0]?.images[2] ?? media.detail;

  return (
    <>
      <PageSchema
        path="/manufacturing"
        title={p.metaTitle}
        description={p.metaDescription}
        image={HERO}
        crumbs={[{ name: t.nav.manufacturing, path: "/manufacturing" }]}
        faqs={t.faq.items}
      />
      <PageHero
        title={p.title}
        text={p.text}
        eyebrow={t.company.tagline}
        image={HERO}
        crumbs={[{ label: t.nav.manufacturing, href: "/manufacturing" }]}
        homeLabel={t.nav.home}
      />
      <StatsBar />

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="grid grid-cols-2 gap-2 md:gap-3">
            <div className="relative aspect-[2/3] overflow-hidden bg-stone">
              <Image src={detailShot} alt="" fill sizes="(min-width: 1024px) 24vw, 50vw" className="object-cover" />
            </div>
            <div className="relative aspect-[2/3] overflow-hidden bg-stone">
              <Image src={media.detail} alt={p.imageAlt} fill sizes="(min-width: 1024px) 24vw, 50vw" className="object-cover" />
            </div>
          </div>
          <div>
            <p className="text-base font-medium text-muted">{p.label}</p>
            <h2 className="mt-2 text-2xl font-medium leading-tight lg:text-[2rem]">{p.sectionTitle}</h2>
            <p className="mt-5 text-base leading-relaxed text-charcoal">{p.sectionText}</p>
            <ul className="mt-8 border-t border-hairline">
              {p.checks.map((c) => (
                <li key={c} className="flex items-center gap-3 border-b border-hairline py-4 text-base font-medium">
                  <Icon name="check" className="h-5 w-5 shrink-0" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <ProcessSteps />
      <Services />
      <Fabrics />

      <Section>
        <div className="grid gap-8 bg-stone p-8 lg:grid-cols-2 lg:gap-20 lg:p-12">
          <div>
            <p className="text-base font-medium text-muted">{p.facilitiesLabel}</p>
            <h2 className="mt-2 text-2xl font-medium leading-tight lg:text-[2rem]">{p.facilitiesTitle}</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {facilities.map((f) => (
                <li key={f} className="inline-flex h-10 items-center rounded-full border border-hairline bg-white px-5 text-base font-medium">
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <p className="text-base leading-relaxed text-charcoal lg:pt-9">{p.facilitiesText}</p>
        </div>
      </Section>

      <Faq />
      <CtaBanner title={p.ctaTitle} />
    </>
  );
}
