import { getDictionary } from "@/i18n/server";
import Section from "@/components/ui/Section";
import Disclosure from "@/components/ui/Disclosure";

/** FAQ accordion: hairline rows, works without JS. */
export default async function Faq() {
  const t = await getDictionary();

  return (
    <Section>
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="text-2xl font-medium leading-tight lg:text-[2rem]">{t.faq.title}</h2>
          <p className="mt-3 text-base leading-normal text-muted">{t.faq.text}</p>
        </div>
        <div className="border-b border-hairline lg:col-span-8">
          {t.faq.items.map((f) => (
            <Disclosure key={f.q} title={f.q}>
              <p className="max-w-2xl text-charcoal">{f.a}</p>
            </Disclosure>
          ))}
        </div>
      </div>
    </Section>
  );
}
