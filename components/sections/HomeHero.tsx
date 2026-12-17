import Image from "next/image";
import { contact } from "@/data/site";
import { getDictionary, getLocale } from "@/i18n/server";
import { localName, products } from "@/lib/products";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

/** Campaign strip: three studio shots edge to edge (one on mobile). */
const HERO_CODES = ["2298-1", "20-2008 B", "3138"];

/**
 * Campaign hero: full-bleed product photography, then a tall uppercase
 * display lockup centred beneath it with one primary and one secondary pill.
 */
export default async function HomeHero() {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  const shots = HERO_CODES.map((code) => products.find((p) => p.code === code)).filter((p) => p !== undefined);

  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-[1920px] grid-cols-1 gap-0 md:grid-cols-3">
        {shots.map((p, i) => (
          <div key={p.slug} className={`relative aspect-[4/5] bg-stone md:aspect-[2/3] ${i > 0 ? "hidden md:block" : ""}`}>
            <Image
              src={p.colours[0].images[0]}
              alt={localName(p.name, locale)}
              fill
              priority
              sizes="(min-width: 768px) 33vw, 100vw"
              className="object-cover object-top"
            />
          </div>
        ))}
      </div>

      <Container className="py-10 text-center lg:py-12">
        <p className="text-base font-medium">{t.company.tagline}</p>
        <h1 className="display-campaign mx-auto mt-4 max-w-5xl text-5xl md:text-[64px] lg:text-[96px]">
          {t.hero.title} {t.hero.titleAccent}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-normal">{t.hero.text}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-2">
          <Button href="/products">{t.common.viewCatalogue}</Button>
          <Button href={contact.whatsappHref} variant="secondary">
            {t.common.whatsapp}
          </Button>
        </div>
      </Container>
    </section>
  );
}
