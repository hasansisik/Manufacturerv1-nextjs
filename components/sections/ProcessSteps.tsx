import Image from "next/image";
import { getDictionary } from "@/i18n/server";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

/** One photo per step, in dictionary order. */
const PHOTOS = [
  "/images/site/pattern.webp",
  "/images/site/fabric-store.webp",
  "/images/site/sewing-line.webp",
  "/images/site/quality.webp",
  "/images/site/embroidery-heads.webp",
  "/images/site/packing.webp",
];

/** Six production steps as a numbered photo strip, joined by a hairline rail. */
export default async function ProcessSteps({ tone = "white" }: { tone?: "white" | "stone" }) {
  const t = await getDictionary();

  return (
    <Section tone={tone} id="process">
      <SectionHeading
        title={t.process.title}
        text={t.process.text}
        action={
          <Button href="/contact" variant="outline" size="sm" className="hidden sm:inline-flex">
            {t.common.sendRequest}
          </Button>
        }
      />
      <ol className="no-scrollbar -mx-5 flex snap-x gap-3 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-3 md:gap-x-3 md:gap-y-10 md:overflow-visible md:px-0 xl:grid-cols-6">
        {t.process.items.map((step, i) => (
          <li key={step.title} className="w-[72%] shrink-0 snap-start md:w-auto">
            <div className="relative aspect-[3/4] overflow-hidden bg-stone">
              <Image src={PHOTOS[i]} alt="" fill sizes="(min-width: 1280px) 16vw, (min-width: 768px) 33vw, 72vw" className="object-cover" />
              <span className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-sm font-semibold">{i + 1}</span>
            </div>
            <div className="relative mt-4 border-t border-hairline pt-4">
              <h3 className="text-base font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-normal text-charcoal">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
