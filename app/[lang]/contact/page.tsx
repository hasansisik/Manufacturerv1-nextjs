import type { Metadata } from "next";
import { contact } from "@/data/site";
import { getDictionary, getLocale } from "@/i18n/server";
import { categoryKeys } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";
import PageSchema from "@/components/seo/PageSchema";
import PageHero from "@/components/sections/PageHero";
import ContactForm from "@/components/sections/ContactForm";
import ContactInfo from "@/components/sections/ContactInfo";
import Section from "@/components/ui/Section";
import QuoteListPanel from "@/components/quote/QuoteListPanel";

export async function generateMetadata(): Promise<Metadata> {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  return pageMetadata({
    locale,
    path: "/contact",
    title: t.pages.contact.metaTitle,
    description: t.pages.contact.metaDescription,
  });
}

export default async function ContactPage() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  const p = t.pages.contact;

  return (
    <>
      <PageSchema
        path="/contact"
        title={t.pages.contact.metaTitle}
        description={t.pages.contact.metaDescription}
        type="ContactPage"
        crumbs={[{ name: t.nav.contact, path: "/contact" }]}
      />
      <PageHero
        title={p.title}
        text={p.text}
        eyebrow={t.company.tagline}
        video="sewing"
        crumbs={[{ label: t.nav.contact, href: "/contact" }]}
        homeLabel={t.nav.home}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <ContactForm
              t={t.form}
              includesLabel={t.quote.includes}
              productGroups={categoryKeys.map((k) => t.categories.items[k].title)}
              locale={locale}
            />
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <QuoteListPanel t={t.quote} locale={locale} />
            <div className="mt-12">
              <ContactInfo />
            </div>
          </div>
        </div>
      </Section>

      <iframe
        title={p.mapTitle}
        src={contact.mapEmbed}
        className="block h-96 w-full border-0 grayscale"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </>
  );
}
