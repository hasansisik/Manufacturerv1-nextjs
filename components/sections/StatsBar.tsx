import { stats } from "@/data/site";
import { getDictionary, getLocale } from "@/i18n/server";
import { formatNumber } from "@/i18n/config";
import Container from "@/components/ui/Container";

/** Key figures: large medium-weight numbers over muted captions, hairline separated. */
export default async function StatsBar() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);

  return (
    <section className="bg-white">
      <Container>
        <dl className="grid grid-cols-2 border-y border-hairline md:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.key} className={`py-8 md:px-8 md:first:pl-0 ${i > 0 ? "md:border-l md:border-hairline" : ""}`}>
              <dd className="whitespace-nowrap text-4xl font-medium tracking-tight lg:text-5xl">
                {s.raw ? s.value : formatNumber(s.value, locale)}
                {s.suffix}
              </dd>
              <dt className="mt-2 text-sm font-medium text-muted">{t.stats[s.key]}</dt>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
