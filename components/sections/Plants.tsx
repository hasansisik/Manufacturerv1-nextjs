import Image from "next/image";
import { plants } from "@/data/site";
import { formatNumber } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/server";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

/** The three production sites: photo, name, role, location and floor area. */
export default async function Plants({ title }: { title?: string }) {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);

  return (
    <Section>
      <SectionHeading title={title ?? t.plants.title} text={t.plants.text} />
      <ul className="grid gap-x-3 gap-y-10 md:grid-cols-3">
        {plants.map((p) => {
          const c = t.plants.items[p.key];
          return (
            <li key={p.key}>
              <div className="relative aspect-[4/5] overflow-hidden bg-stone">
                <Image src={p.image} alt={c.name} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                <span className="absolute left-4 top-4 rounded-full border border-hairline bg-white px-3 py-1 text-xs font-medium">{p.city}</span>
              </div>
              <h3 className="mt-4 text-xl font-medium leading-tight">{c.name}</h3>
              <p className="mt-1 text-sm font-medium text-muted">
                {c.role} · {formatNumber(p.area, locale)} {t.plants.areaLabel}
              </p>
              <p className="mt-3 text-base leading-normal text-charcoal">{c.text}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
