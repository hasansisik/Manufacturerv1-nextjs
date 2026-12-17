import Image from "next/image";
import type { ReactNode } from "react";
import type { VideoKey } from "@/data/media";
import Container from "@/components/ui/Container";
import LoopVideo from "@/components/ui/LoopVideo";
import LocalLink from "@/components/ui/LocalLink";

type Props = {
  title: string;
  text?: string;
  /** Wide campaign photo above the headline. */
  image?: string;
  /** Production clip behind the headline (dark variant); takes precedence over `image`. */
  video?: VideoKey;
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
export default function PageHero({ title, text, image, video, imagePosition, eyebrow, crumbs, homeLabel, children }: Props) {
  if (video) {
    return (
      <section className="relative isolate flex min-h-[420px] items-end overflow-hidden bg-ink text-white lg:min-h-[520px]">
        <div className="absolute inset-0 -z-20">
          <LoopVideo video={video} lazy={false} />
        </div>
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(0,0,0,0.8),rgba(0,0,0,0.35))]" aria-hidden />
        <Container className="pb-12 pt-16 lg:pb-16">
          {crumbs && crumbs.length > 0 && <Crumbs crumbs={crumbs} homeLabel={homeLabel} tone="light" />}
          {eyebrow && <p className="mt-6 text-base font-medium text-white/80">{eyebrow}</p>}
          <h1 className="display-campaign mt-2 max-w-4xl text-4xl md:text-5xl lg:text-[56px]">{title}</h1>
          {text && <p className="mt-5 max-w-2xl text-lg leading-normal text-white/85">{text}</p>}
          {children}
        </Container>
      </section>
    );
  }

  return (
    <section className="bg-white">
      {crumbs && crumbs.length > 0 && (
        <Container>
          <div className="py-4">
            <Crumbs crumbs={crumbs} homeLabel={homeLabel} tone="dark" />
          </div>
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
        <h1 className="display-campaign mt-3 max-w-4xl text-4xl md:text-5xl lg:text-[56px]">{title}</h1>
        {text && <p className="mt-6 max-w-2xl text-base leading-normal text-charcoal lg:text-lg">{text}</p>}
        {children}
      </Container>
    </section>
  );
}

function Crumbs({ crumbs, homeLabel, tone }: { crumbs: { label: string; href: string }[]; homeLabel?: string; tone: "light" | "dark" }) {
  const base = tone === "light" ? "text-white/70" : "text-muted";
  const hover = tone === "light" ? "hover:text-white" : "hover:text-ink";
  return (
    <nav aria-label="Breadcrumb" className={`text-sm font-medium ${base}`}>
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <LocalLink href="/" className={hover}>
            {homeLabel ?? "Home"}
          </LocalLink>
        </li>
        {crumbs.map((c) => (
          <li key={c.href} className="flex items-center gap-1.5">
            <span aria-hidden>/</span>
            <LocalLink href={c.href} className={hover}>
              {c.label}
            </LocalLink>
          </li>
        ))}
      </ol>
    </nav>
  );
}
