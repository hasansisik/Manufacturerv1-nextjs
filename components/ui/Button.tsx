import Link from "next/link";
import type { ReactNode } from "react";
import { localizeHref } from "@/i18n/config";
import { getLocale } from "@/i18n/server";

/**
 * Pill CTAs — the only button shape in the system (plus circular icon buttons).
 * primary:   ink pill, one per viewport
 * secondary: soft-gray pill, the quiet alternative next to a primary
 * outline:   hairline pill on white
 * on-image:  white pill anchored on photography
 */
export type ButtonVariant = "primary" | "secondary" | "outline" | "on-image";

type Props = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: "md" | "sm";
  className?: string;
};

export const buttonVariants: Record<ButtonVariant, string> = {
  primary: "bg-ink text-white hover:bg-charcoal",
  secondary: "bg-stone text-ink hover:bg-line",
  outline: "border border-hairline bg-white text-ink hover:border-ink",
  "on-image": "bg-white text-ink hover:bg-stone",
};

export const buttonSizes = {
  md: "h-12 px-8 text-base",
  sm: "h-10 px-5 text-sm",
};

export const buttonBase = "press inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap";

/** Internal hrefs are automatically prefixed with the current locale. */
export default async function Button({ href, children, variant = "primary", size = "md", className = "" }: Props) {
  const classes = `${buttonBase} ${buttonSizes[size]} ${buttonVariants[variant]} ${className}`;

  if (/^(https?:|mailto:|tel:)/.test(href)) {
    const external = href.startsWith("http");
    return (
      <a href={href} className={classes} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
        {children}
      </a>
    );
  }

  const locale = await getLocale();
  return (
    <Link href={localizeHref(href, locale)} className={classes}>
      {children}
    </Link>
  );
}
