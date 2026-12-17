import { fabricKeys } from "@/data/site";
import { getDictionary } from "@/i18n/server";
import { products } from "@/lib/products";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

/** Fabric groups as a hairline-divided spec list, with the number of catalogue styles in each. */
export default async function Fabrics() {
  const t = await getDictionary();
  const count = (k: string) => products.filter((p) => p.fabric === k).length;

  return (
    <Section>
      <SectionHeading title={t.fabrics.title} text={t.fabrics.text} />
      <ul className="grid border-t border-hairline md:grid-cols-2 md:gap-x-12">
        {fabricKeys.map((key) => {
          const f = t.fabrics.items[key];
          const n = count(key);
          return (
            <li key={key} className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-b border-hairline py-5">
              <h3 className="text-base font-medium">{f.title}</h3>
              <span className="text-sm font-medium text-muted">{n > 0 ? `${n}` : ""}</span>
              <p className="col-span-2 text-sm leading-normal text-muted">{f.text}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
