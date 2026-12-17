import Image from "next/image";
import type { ReactNode } from "react";
import Container from "@/components/ui/Container";

type Props = {
  image: string;
  imageAlt?: string;
  /** Short label above the headline. */
  kicker?: string;
  title: string;
  text?: string;
  /** Pills under the text. */
  children?: ReactNode;
  /** Put the photo on the right on desktop. */
  reverse?: boolean;
};

/**
 * Editorial split tile: one full-bleed photo next to an ink panel carrying the
 * display headline, burned into the composition rather than floated on top.
 */
export default function CampaignTile({ image, imageAlt = "", kicker, title, text, children, reverse }: Props) {
  return (
    <section className="py-12 lg:py-16">
      <Container>
        <div className={`grid overflow-hidden md:grid-cols-2 ${reverse ? "md:[&>*:first-child]:order-2" : ""}`}>
          <div className="relative aspect-[4/5] bg-stone md:aspect-auto md:min-h-[560px]">
            <Image src={image} alt={imageAlt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-top" />
          </div>
          <div className="flex flex-col justify-end bg-ink p-8 text-white md:p-12 lg:p-16">
            {kicker && <p className="text-base font-medium text-ash-gray">{kicker}</p>}
            <h2 className="display-campaign mt-3 text-5xl lg:text-[80px]">{title}</h2>
            {text && <p className="mt-6 max-w-md text-base leading-normal text-ash-gray">{text}</p>}
            {children && <div className="mt-8 flex flex-wrap gap-2">{children}</div>}
          </div>
        </div>
      </Container>
    </section>
  );
}
