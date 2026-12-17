import type { Metadata } from "next";
import Image from "next/image";
import { media } from "@/data/site";
import { getDictionary, getLocale } from "@/i18n/server";
import { products } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";
import PageSchema from "@/components/seo/PageSchema";
import PageHero from "@/components/sections/PageHero";
import StatsBar from "@/components/sections/StatsBar";
import Plants from "@/components/sections/Plants";
import Timeline from "@/components/sections/Timeline";
import MissionVision from "@/components/sections/MissionVision";
import WhyUs from "@/components/sections/WhyUs";
import CtaBanner from "@/components/sections/CtaBanner";
import Section from "@/components/ui/Section";

export async function generateMetadata(): Promise<Metadata> {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  return pageMetadata({
    locale,
    path: "/about",
    title: t.pages.about.metaTitle,
    description: t.pages.about.metaDescription,
    image: media.factory,
  });
}

export default async function AboutPage() {
  const t = await getDictionary();
  const p = t.pages.about;
  const shot = products.find((x) => x.code === "TS-105")?.colours[0]?.images[0];

  return (
    <>
      <PageSchema
        path="/about"
        title={p.metaTitle}
        description={p.metaDescription}
        type="AboutPage"
        image={media.factory}
        crumbs={[{ name: t.nav.about, path: "/about" }]}
      />
      <PageHero
        title={p.title}
        text={t.company.motto}
        eyebrow={t.nav.about}
        video="productionLine"
        crumbs={[{ label: t.nav.about, href: "/about" }]}
        homeLabel={t.nav.home}
      />
      <StatsBar />

      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="text-base font-medium text-muted">{p.storyLabel}</p>
            <h2 className="mt-2 text-2xl font-medium leading-tight lg:text-[2rem]">{p.storyTitle}</h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-charcoal">
              {p.paragraphs.map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 md:gap-3">
            <div className="relative col-span-2 aspect-[16/9] overflow-hidden bg-stone">
              <Image src={media.factory} alt={p.photoAlts[0]} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden bg-stone">
              <Image src={media.pattern} alt={p.photoAlts[1]} fill sizes="(min-width: 1024px) 20vw, 50vw" className="object-cover" />
            </div>
            {shot && (
              <div className="relative aspect-square overflow-hidden bg-stone">
                <Image src={shot} alt="" fill sizes="(min-width: 1024px) 20vw, 50vw" className="object-cover object-top" />
              </div>
            )}
          </div>
        </div>
      </Section>

      <Timeline />
      <Plants />
      <MissionVision />
      <WhyUs />
      <CtaBanner />
    </>
  );
}
