/**
 * The site is English-only. The `[lang]` route segment and dictionary setup are
 * kept so another language can be added later by extending `locales`.
 */
export const locales = ["en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Native language names (for a language switcher, should more locales be added). */
export const localeNames: Record<Locale, string> = {
  en: "English",
};

/** BCP 47 tags used for <html lang> and date formatting. */
export const localeTags: Record<Locale, string> = {
  en: "en",
};

/** Locale prefixes the site used to serve; old links are redirected to English. */
export const retiredLocales = ["tr", "fr", "es", "it", "nl", "az", "de", "zh"] as const;

export const isLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** Prefix an internal path with the locale: ("/about", "en") → "/en/about". */
export function localizeHref(href: string, locale: Locale) {
  if (/^(https?:|mailto:|tel:|#)/.test(href)) return href;
  return href === "/" ? `/${locale}` : `/${locale}${href}`;
}

export function formatNumber(value: number, locale: Locale) {
  return new Intl.NumberFormat(localeTags[locale]).format(value);
}
