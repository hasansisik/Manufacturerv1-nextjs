import { getDictionary } from "@/i18n/server";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

/** Company milestones: hairline-topped columns, year as a large medium number. */
export default async function Timeline() {
  const t = await getDictionary();

  return (
    <Section>
      <SectionHeading title={t.timeline.title} />
      <ol className="grid gap-x-6 md:grid-cols-5">
        {t.timeline.items.map((item) => (
          <li key={item.year} className="border-t border-hairline py-6">
            <p className="text-[2rem] font-medium leading-none">{item.year}</p>
            <h3 className="mt-4 text-base font-medium">{item.title}</h3>
            <p className="mt-2 text-sm leading-normal text-muted">{item.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
