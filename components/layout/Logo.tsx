import Image from "next/image";
import Link from "next/link";
import { company } from "@/data/site";
import { localizeHref, type Locale } from "@/i18n/config";

/** Fore Sport logo: ink lettering with the red mark (or all-white for use on photos). */
export default function Logo({ locale, className = "", tone = "ink" }: { locale: Locale; className?: string; tone?: "ink" | "white" }) {
  return (
    <Link href={localizeHref("/", locale)} aria-label={company.name} className={`inline-flex items-center ${className}`}>
      <Image
        src={tone === "white" ? "/images/fore/logo-white.png" : "/images/fore/logo-ink.png"}
        alt={company.name}
        width={815}
        height={173}
        priority
        className="h-7 w-auto lg:h-8"
      />
    </Link>
  );
}
