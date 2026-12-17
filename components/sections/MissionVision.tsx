import { getDictionary } from "@/i18n/server";
import Section from "@/components/ui/Section";

export default async function MissionVision() {
  const t = await getDictionary();

  return (
    <Section>
      <div className="grid gap-2 md:gap-3 lg:grid-cols-2">
        <div className="flex flex-col justify-between bg-stone p-8 lg:p-12">
          <div>
            <p className="text-base font-medium text-muted">{t.mission.missionLabel}</p>
            <p className="mt-4 text-2xl font-medium leading-snug lg:text-[2rem]">{t.mission.mission}</p>
          </div>
          <p className="mt-10 text-sm font-medium text-muted">
            {t.mission.mottoLabel}: “{t.company.motto}”
          </p>
        </div>
        <div className="bg-stone p-8 lg:p-12">
          <p className="text-base font-medium text-muted">{t.mission.principlesLabel}</p>
          <ul className="mt-4">
            {t.mission.principles.map((v) => (
              <li key={v} className="border-b border-hairline py-4 text-base last:border-0">
                {v}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
