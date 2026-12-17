import Image from "next/image";
import Link from "next/link";
import { localizeHref, type Locale } from "@/i18n/config";
import type { ProductCard as Card } from "@/lib/products";

type Props = {
  product: Card;
  locale: Locale;
  /** e.g. "Women · Tracksuits & Sets" */
  subtitle: string;
  coloursLabel: string;
  codeLabel: string;
  /** Small white pill on the photo, e.g. "Featured". */
  badge?: string;
  priority?: boolean;
  sizes?: string;
};

/**
 * Flat product card: full-bleed photo on the soft-gray stage, no padding, no
 * shadow. Below: swatch dots, name, subtitle, then the style code where a
 * retail card would show the price.
 */
export default function ProductCard({ product, locale, subtitle, coloursLabel, codeLabel, badge, priority, sizes }: Props) {
  const dots = product.swatches.slice(0, 5);
  const imgSizes = sizes ?? "(min-width: 1024px) 30vw, 50vw";

  return (
    <Link href={localizeHref(`/products/${product.slug}`, locale)} className="group block">
      <div className="relative aspect-[2/3] overflow-hidden bg-stone">
        <Image src={product.image} alt={product.name} fill priority={priority} sizes={imgSizes} className="object-cover" />
        {product.hoverImage && (
          <Image
            src={product.hoverImage}
            alt=""
            fill
            sizes={imgSizes}
            className="object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        )}
        {badge && (
          <span className="absolute left-3 top-3 rounded-full border border-hairline bg-white px-3 py-1 text-xs font-medium">{badge}</span>
        )}
      </div>
      <div className="space-y-1 pt-3">
        {dots.length > 0 && (
          <div className="flex items-center gap-1.5 pb-1">
            {dots.map((hexes, i) => (
              <span key={i} className="h-3 w-3 rounded-full ring-1 ring-hairline" style={{ background: swatchBackground(hexes) }} aria-hidden />
            ))}
          </div>
        )}
        <h3 className="line-clamp-2 text-base font-medium leading-snug">{product.name}</h3>
        <p className="text-sm font-medium text-muted">{subtitle}</p>
        <p className="text-sm font-medium text-muted">
          {product.colourCount} {coloursLabel}
        </p>
        <p className="pt-1 text-base font-medium">
          {codeLabel} {product.code}
        </p>
      </div>
    </Link>
  );
}

/** One colour → solid; two or three → hard split so combos (e.g. navy/red) read clearly. */
export function swatchBackground(hexes: string[]) {
  if (hexes.length <= 1) return hexes[0] ?? "#ddd";
  const step = 100 / hexes.length;
  return `linear-gradient(135deg, ${hexes.map((h, i) => `${h} ${i * step}% ${(i + 1) * step}%`).join(", ")})`;
}
