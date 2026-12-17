import { contact, company, facilities, social } from "@/data/site";
import { getDictionary } from "@/i18n/server";

export default async function ContactInfo() {
  const t = await getDictionary();
  const items = [
    { label: t.contactInfo.address, value: `${contact.address}, ${contact.city}` },
    { label: t.contactInfo.production, value: facilities.join(" · ") },
    { label: t.contactInfo.phone, value: contact.phone, href: contact.phoneHref },
    { label: t.contactInfo.whatsapp, value: contact.whatsapp, href: contact.whatsappHref },
    ...(contact.email ? [{ label: t.contactInfo.email, value: contact.email, href: `mailto:${contact.email}` }] : []),
  ];

  return (
    <div>
      <h2 className="text-2xl font-medium leading-tight">{t.contactInfo.title}</h2>
      <p className="mt-3 text-muted">
        {company.legalName} — {t.contactInfo.office}
      </p>
      <dl className="mt-6 border-t border-hairline">
        {items.map((i) => (
          <div key={i.label} className="border-b border-hairline py-4">
            <dt className="text-sm font-medium text-muted">{i.label}</dt>
            <dd className="mt-1 font-medium">
              {i.href ? (
                <a
                  href={i.href}
                  target={i.href.startsWith("http") ? "_blank" : undefined}
                  rel={i.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="break-words underline underline-offset-4"
                >
                  {i.value}
                </a>
              ) : (
                i.value
              )}
            </dd>
          </div>
        ))}
        {social.length > 0 && (
        <div className="border-b border-hairline py-4">
          <dt className="text-sm text-muted">{t.contactInfo.social}</dt>
          <dd className="mt-1 flex flex-wrap gap-x-6 gap-y-1">
            {social.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                {s.name}
              </a>
            ))}
          </dd>
        </div>
        )}
      </dl>
    </div>
  );
}
