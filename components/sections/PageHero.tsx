import Image from "next/image";
import type { ReactNode } from "react";
import Container from "@/components/ui/Container";
import LocalLink from "@/components/ui/LocalLink";

type Props = {
  title: string;
  text?: string;
  /** Wide campaign photo above the headline. */
  image?: string;
  /** CSS object-position for the photo, e.g. "50% 30%". */
  imagePosition?: string;
  /** Short label above the title. */
  eyebrow?: string;
  /** Breadcrumb links (Home is implied). */
  crumbs?: { label: string; href: string }[];
  homeLabel?: string;
  children?: ReactNode;
};

/**
 * Top of an inner page: breadcrumb, optional wide campaign photo, then a tall
 * uppercase display headline with the intro text beneath — white, no overlays.
 */
export default function PageHero({ title, text, image, imagePosition, eyebrow, crumbs, homeLabel, children }: Props) {
  return (
    <section className="bg-white">
      {crumbs && crumbs.length > 0 && (
        <Container>
          <nav aria-label="Breadcrumb" className="py-4 text-sm font-medium text-muted">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <LocalLink href="/" className="hover:text-ink">
                  {homeLabel ?? "Home"}
                </LocalLink>
              </li>
              {crumbs.map((c) => (
                <li key={c.href} className="flex items-center gap-1.5">
                  <span aria-hidden>/</span>
                  <LocalLink href={c.href} className="hover:text-ink">
                    {c.label}
                  </LocalLink>
                </li>
              ))}
            </ol>
          </nav>
        </Container>
      )}
      {image && (
        <Container>
          <div className="relative aspect-[4/3] overflow-hidden bg-stone md:aspect-[21/8]">
            <Image
              src={image}
              alt=""
              fill
              priority
              sizes="(min-width: 1440px) 1344px, 100vw"
              className="object-cover"
              style={imagePosition ? { objectPosition: imagePosition } : undefined}
            />
          </div>
        </Container>
      )}
      <Container className="pb-12 pt-8 lg:pb-16 lg:pt-12">
        {eyebrow && <p className="text-base font-medium">{eyebrow}</p>}
        <h1 className="display-campaign mt-3 max-w-5xl text-5xl md:text-[64px] lg:text-[88px]">{title}</h1>
        {text && <p className="mt-6 max-w-2xl text-base leading-normal text-charcoal lg:text-lg">{text}</p>}
        {children}
      </Container>
    </section>
  );
}
