import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/server";
import { categoryKeys } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";
import PageSchema from "@/components/seo/PageSchema";
import HomeHero from "@/components/sections/HomeHero";
import CategoryGrid from "@/components/sections/CategoryGrid";
import FeaturedProducts from "@/components/sections/FeaturedProducts";
import Services from "@/components/sections/Services";
import ProcessSteps from "@/components/sections/ProcessSteps";
import AboutStrip from "@/components/sections/AboutStrip";
import Fabrics from "@/components/sections/Fabrics";
import Faq from "@/components/sections/Faq";
import CtaBanner from "@/components/sections/CtaBanner";

export async function generateMetadata(): Promise<Metadata> {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  return pageMetadata({
    locale,
    path: "/",
    title: t.meta.title,
    description: t.meta.description,
    keywords: [...categoryKeys.map((k) => t.categories.items[k].title), t.company.motto],
  });
}

export default async function HomePage() {
  const t = await getDictionary();

  return (
    <>
      {/* The FAQ section is visible on this page → FAQPage rich result */}
      <PageSchema path="/" title={t.meta.title} description={t.meta.description} faqs={t.faq.items} />
      <HomeHero />
      <CategoryGrid />
      <FeaturedProducts />
      <AboutStrip />
      <Services limit={4} />
      <ProcessSteps />
      <Fabrics />
      <Faq />
      <CtaBanner />
    </>
  );
}
