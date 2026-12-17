import type { ReactNode } from "react";
import { company, contact, facilities, navigation, social } from "@/data/site";
import { getDictionary, getLocale } from "@/i18n/server";
import { categoryKeys } from "@/lib/products";
import Container from "@/components/ui/Container";
import LocalLink from "@/components/ui/LocalLink";
import Logo from "@/components/layout/Logo";

/** White footer: hairline top, four columns (ink headers, muted links), fine-print row. */
export default async function Footer() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  const link = "text-white/60 transition-colors hover:text-white";

  return (
    <footer className="bg-ink pb-20 text-white lg:pb-0">
      <Container className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <Logo locale={locale} tone="white" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">{t.company.description}</p>
        </div>

        <FooterColumn title={t.footer.products} className="lg:col-span-3">
          {categoryKeys.map((key) => (
            <li key={key}>
              <LocalLink href={`/products/category/${key}`} className={link}>
                {t.categories.items[key].title}
              </LocalLink>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title={t.footer.company} className="lg:col-span-2">
          {navigation.map((item) => (
            <li key={item.key}>
              <LocalLink href={item.href} className={link}>
                {t.nav[item.key]}
              </LocalLink>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title={t.footer.contact} className="lg:col-span-3">
          <li className="text-white/60">
            {contact.address}
            <br />
            {contact.city}
          </li>
          <li className="text-white/60">
            {t.contactInfo.production}: {facilities.join(" · ")}
          </li>
          <li>
            <a href={contact.phoneHref} className={link}>
              {contact.phone}
            </a>
          </li>
          <li>
            <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className={link}>
              {t.common.whatsapp}
            </a>
          </li>
          {contact.email && (
            <li>
              <a href={`mailto:${contact.email}`} className={link}>
                {contact.email}
              </a>
            </li>
          )}
          {social.map((s) => (
            <li key={s.name}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className={link}>
                {s.name}
              </a>
            </li>
          ))}
        </FooterColumn>
      </Container>

      <Container>
        <div className="flex flex-col gap-2 border-t border-white/15 py-6 text-xs font-medium text-white/50 md:flex-row md:justify-between">
          <p>
            © <CopyrightYear /> {company.legalName}
          </p>
          <p>{t.company.tagline}</p>
        </div>
      </Container>
    </footer>
  );
}

function FooterColumn({ title, className = "", children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <div className={className}>
      <h3 className="text-base font-medium">{title}</h3>
      <ul className="mt-4 space-y-2.5 text-sm font-medium">{children}</ul>
    </div>
  );
}

async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}
