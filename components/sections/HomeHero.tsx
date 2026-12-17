import { contact } from "@/data/site";
import type { VideoKey } from "@/data/media";
import { getDictionary } from "@/i18n/server";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import HeroReel from "@/components/sections/HeroReel";

const REEL: VideoKey[] = ["knitting", "cutting", "sewing", "embroidery"];

/**
 * Home hero: full-screen production reel under the transparent header, the
 * headline and two pills on a soft gradient, chapter rail along the bottom.
 */
export default async function HomeHero() {
  const t = await getDictionary();
  const chapters = t.reel.items.map((c, i) => ({ ...c, video: REEL[i] }));

  return (
    <section className="relative isolate flex min-h-[640px] flex-col overflow-hidden bg-ink text-white md:min-h-[min(100svh,960px)]">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(0,0,0,0.85),rgba(0,0,0,0.35)_55%,rgba(0,0,0,0.45))]" aria-hidden />

      <Container className="flex flex-1 flex-col justify-end pb-8 pt-32 lg:pb-10">
        <p className="text-base font-medium text-white/80">{t.company.tagline}</p>
        <h1 className="display-campaign mt-3 max-w-3xl text-4xl md:text-5xl lg:text-[64px]">
          {t.hero.title} {t.hero.titleAccent}
        </h1>
        <p className="mt-5 max-w-xl text-base leading-normal text-white/85 lg:text-lg">{t.hero.text}</p>
        <div className="mt-7 flex flex-wrap gap-2">
          <Button href="/contact" variant="on-image">
            {t.common.getQuote}
          </Button>
          <a
            href={contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="press inline-flex h-12 items-center justify-center rounded-full border border-white/50 px-8 text-base font-medium text-white hover:border-white"
          >
            {t.common.whatsapp}
          </a>
        </div>

        <div className="mt-14 lg:mt-20">
          <HeroReel chapters={chapters} labels={{ pause: t.reel.pause, play: t.reel.play }} />
        </div>
      </Container>
    </section>
  );
}
