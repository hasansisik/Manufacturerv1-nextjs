import { stats } from "@/data/site";
import { formatNumber } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/server";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import LoopVideo from "@/components/ui/LoopVideo";

/** Who we are: text, checklist and key figures beside a portrait production clip. */
export default async function IntroSplit() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);

  return (
    <Section>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="relative aspect-[4/3] overflow-hidden bg-stone lg:col-span-5 lg:aspect-[4/5]">
          <LoopVideo video="sewingDetail" className="absolute inset-0" />
        </div>
        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="text-base font-medium text-muted">{t.intro.label}</p>
          <h2 className="display-campaign mt-2 text-3xl lg:text-[44px]">{t.intro.title}</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-charcoal">{t.intro.text}</p>
          <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {t.intro.points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-base font-medium">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink text-white">
                  <Icon name="check" className="h-3.5 w-3.5" />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-hairline pt-8 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.key}>
                <dd className="whitespace-nowrap text-2xl font-semibold tracking-tight lg:text-3xl">
                  {s.raw ? s.value : formatNumber(s.value, locale)}
                  {s.suffix}
                </dd>
                <dt className="mt-1 text-sm font-medium text-muted">{t.stats[s.key]}</dt>
              </div>
            ))}
          </dl>
          <div className="mt-10">
            <Button href="/about" variant="secondary">
              {t.common.moreAboutUs}
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
