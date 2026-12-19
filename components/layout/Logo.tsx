import Link from "next/link";
import { company } from "@/data/site";
import { localizeHref, type Locale } from "@/i18n/config";

/** Wordmark: square GM mark + two-line name, set in the display and UI faces. */
export default function Logo({ locale, className = "", tone = "ink" }: { locale: Locale; className?: string; tone?: "ink" | "white" }) {
  const ink = tone === "white" ? "text-white" : "text-ink";
  return (
    <Link href={localizeHref("/", locale)} aria-label={company.name} className={`inline-flex items-center gap-2.5 ${ink} ${className}`}>
      <LogoMark className="h-9 w-9" inverted={tone === "white"} />
      <span className="flex flex-col leading-none">
        <span className="text-[19px] font-bold uppercase tracking-tight">Garment</span>
        <span className="mt-0.5 text-[9.5px] font-semibold uppercase tracking-[0.28em]">Manufacturer</span>
      </span>
    </Link>
  );
}

/** Square mark: a block G with a diagonal stripe cut into its bar. */
export function LogoMark({ className = "", inverted = false }: { className?: string; inverted?: boolean }) {
  const bg = inverted ? "#ffffff" : "#111111";
  const fg = inverted ? "#111111" : "#ffffff";
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect width="40" height="40" rx="6" fill={bg} />
      <path d="M10 11h20v4.5H14.5v11h11V24h-8l4.5-4.5H30V31H10z" fill={fg} />
    </svg>
  );
}
