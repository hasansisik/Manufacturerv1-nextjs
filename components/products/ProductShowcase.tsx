"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import AddToQuoteButton from "@/components/quote/AddToQuoteButton";
import Icon from "@/components/ui/Icon";

type Colour = { key: string; name: string; hex: string[]; images: string[] };

type Props = {
  slug: string;
  code: string;
  name: string;
  colours: Colour[];
  labels: {
    colours: string;
    photo: string;
    add: string;
    added: string;
    remove: string;
    previous: string;
    next: string;
  };
  /** Title block above the colour picker. */
  header: ReactNode;
  /** Secondary actions and disclosure rows under the primary CTA. */
  children?: ReactNode;
};

/**
 * PDP: vertical thumbnail rail + main photo on the left, product info on the
 * right. Colour picker uses photo thumbnails; the chosen colour drives the gallery.
 */
export default function ProductShowcase({ slug, code, name, colours, labels, header, children }: Props) {
  const [colourIndex, setColourIndex] = useState(0);
  const [photoIndex, setPhotoIndex] = useState(0);
  const colour = colours[colourIndex];
  const images = colour.images;
  const current = Math.min(photoIndex, images.length - 1);

  const pick = (i: number) => {
    setColourIndex(i);
    setPhotoIndex(0);
  };
  const step = (d: number) => setPhotoIndex((i) => (i + d + images.length) % images.length);

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-12 xl:grid-cols-[minmax(0,1fr)_440px] xl:gap-16">
      {/* Gallery */}
      <div className="flex w-full flex-col-reverse gap-3 md:flex-row md:items-start lg:max-w-[680px] lg:justify-self-end">
        <ul className="no-scrollbar flex gap-2 overflow-x-auto md:w-[60px] md:shrink-0 md:flex-col md:overflow-visible">
          {images.map((src, i) => (
            <li key={src} className="shrink-0">
              <button
                type="button"
                onMouseEnter={() => setPhotoIndex(i)}
                onClick={() => setPhotoIndex(i)}
                aria-label={labels.photo.replace("{n}", String(i + 1)).replace("{total}", String(images.length))}
                aria-current={i === current ? "true" : undefined}
                className="relative block aspect-[2/3] w-[60px] overflow-hidden rounded-[4px] bg-stone"
              >
                <Image src={src} alt="" fill sizes="60px" className="object-cover" />
                {i === current && <span className="absolute inset-0 bg-ink/15" aria-hidden />}
              </button>
            </li>
          ))}
        </ul>

        <div className="relative aspect-[2/3] w-full overflow-hidden rounded-[4px] bg-stone md:flex-1">
          <Image key={images[current]} src={images[current]} alt={`${name} — ${colour.name}`} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          {images.length > 1 && (
            <div className="absolute bottom-4 right-4 flex gap-2">
              <button type="button" onClick={() => step(-1)} aria-label={labels.previous} className="press flex h-10 w-10 items-center justify-center rounded-full bg-white">
                <Icon name="arrow-left" className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label={labels.next} className="press flex h-10 w-10 items-center justify-center rounded-full bg-white">
                <Icon name="arrow-right" className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="lg:sticky lg:top-24 lg:self-start">
        {header}

        <div className="mt-8">
          <p className="text-base font-medium">
            {labels.colours}: <span className="text-muted">{colour.name}</span>
          </p>
          <ul className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-6 lg:grid-cols-5">
            {colours.map((c, i) => (
              <li key={c.key}>
                <button
                  type="button"
                  onClick={() => pick(i)}
                  aria-pressed={i === colourIndex}
                  title={c.name}
                  className={`relative block aspect-[2/3] w-full overflow-hidden rounded-[4px] bg-stone ${
                    i === colourIndex ? "outline outline-2 outline-offset-0 outline-ink" : "hover:outline hover:outline-1 hover:outline-hairline"
                  }`}
                >
                  <Image src={c.images[0]} alt={c.name} fill sizes="72px" className="object-cover" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-col gap-3">
          <AddToQuoteButton
            item={{ slug, code, name, image: images[0], colour: colour.name }}
            labels={{ add: labels.add, added: labels.added, remove: labels.remove }}
            className="w-full"
          />
          {children}
        </div>
      </div>
    </div>
  );
}
