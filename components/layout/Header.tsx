"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { contact, navigation } from "@/data/site";
import { localizeHref, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import Logo from "@/components/layout/Logo";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { selectMobileMenuOpen, setMobileMenuOpen, toggleMobileMenu } from "@/lib/store/slices/uiSlice";
import { selectQuoteCount } from "@/lib/store/slices/quoteSlice";

type Props = {
  locale: Locale;
  nav: Dictionary["nav"];
  quoteLabel: string;
};

/**
 * Utility bar (soft gray, scrolls away) + sticky white primary nav that hides
 * while scrolling down and returns on scroll up. Logo left, links centred,
 * search pill and quote-list bag on the right.
 */
export default function Header({ locale, nav, quoteLabel }: Props) {
  const pathname = usePathname();
  const router = useRouter();
  const open = useAppSelector(selectMobileMenuOpen);
  const quoteCount = useAppSelector(selectQuoteCount);
  const dispatch = useAppDispatch();
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 160 && y > lastY.current);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    dispatch(setMobileMenuOpen(false));
  }, [pathname, dispatch]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const items = navigation.map((item) => {
    const href = localizeHref(item.href, locale);
    const active = item.href === "/" ? pathname === href : pathname.startsWith(href);
    return { ...item, href, active, label: nav[item.key] };
  });

  const search = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const q = String(new FormData(e.currentTarget).get("q") ?? "").trim();
    router.push(`${localizeHref("/products", locale)}${q ? `?q=${encodeURIComponent(q)}` : ""}`);
  };

  return (
    <>
      {/* Utility bar */}
      <div className="hidden bg-stone text-xs font-medium md:block">
        <Container className="flex h-9 items-center justify-end gap-4">
          <a href={contact.phoneHref} className="hover:text-muted">
            {contact.phone}
          </a>
          <span className="text-hairline" aria-hidden>
            |
          </span>
          <a href={`mailto:${contact.email}`} className="hover:text-muted">
            {contact.email}
          </a>
          <span className="text-hairline" aria-hidden>
            |
          </span>
          <Link href={localizeHref("/contact", locale)} className="hover:text-muted">
            {quoteLabel}
          </Link>
          <span className="text-hairline" aria-hidden>
            |
          </span>
          <LanguageSwitcher locale={locale} label={nav.language} />
        </Container>
      </div>

      <header
        className={`sticky top-0 z-50 bg-white shadow-[inset_0_-1px_0_var(--color-line)] transition-transform duration-300 ${
          hidden && !open ? "-translate-y-full" : ""
        }`}
      >
        <Container className="flex h-15 items-center gap-6 lg:h-16">
          <button
            type="button"
            onClick={() => dispatch(toggleMobileMenu())}
            className="-ml-2 flex h-10 w-10 items-center justify-center rounded-full hover:bg-stone lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? nav.closeMenu : nav.openMenu}
          >
            <Icon name={open ? "close" : "menu"} className="h-6 w-6" />
          </button>

          <Logo locale={locale} className="lg:flex-1" />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {items.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                className={`border-b-2 px-3 py-4 text-base font-medium transition-colors ${
                  item.active ? "border-ink" : "border-transparent hover:border-hairline"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center justify-end gap-2 lg:ml-0 lg:flex-1">
            <form role="search" onSubmit={search} className="relative hidden md:block">
              <label className="sr-only" htmlFor="header-search">
                {nav.search}
              </label>
              <button type="submit" className="absolute left-1 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full hover:bg-line" aria-label={nav.search}>
                <Icon name="search" className="h-5 w-5" />
              </button>
              <input
                id="header-search"
                name="q"
                type="search"
                placeholder={nav.search}
                className="h-10 w-44 rounded-3xl bg-stone pl-11 pr-4 text-base outline-none ring-ink transition-[width,background-color] placeholder:text-muted focus:w-60 focus:bg-white focus:ring-2 xl:w-48"
              />
            </form>
            <Link
              href={localizeHref("/products", locale)}
              className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-stone md:hidden"
              aria-label={nav.search}
            >
              <Icon name="search" className="h-6 w-6" />
            </Link>
            <Link
              href={`${localizeHref("/contact", locale)}#quote`}
              aria-label={`${nav.quoteList} (${quoteCount})`}
              className="relative flex h-10 w-10 items-center justify-center rounded-full hover:bg-stone"
            >
              <Icon name="bag" className="h-6 w-6" />
              {quoteCount > 0 && (
                <span className="absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2 text-[10px] font-medium">{quoteCount}</span>
              )}
            </Link>
          </div>
        </Container>
      </header>

      {/* Mobile drawer: slides in from the left */}
      <div
        className={`fixed inset-0 z-[60] bg-ink/40 transition-opacity lg:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`}
        onClick={() => dispatch(setMobileMenuOpen(false))}
        aria-hidden
      />
      <div
        id="mobile-menu"
        className={`fixed inset-y-0 left-0 z-[70] flex w-[min(22rem,88vw)] flex-col overflow-y-auto bg-white px-6 pb-10 pt-4 transition-transform duration-300 lg:hidden ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => dispatch(setMobileMenuOpen(false))}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-stone"
            aria-label={nav.closeMenu}
          >
            <Icon name="close" className="h-5 w-5" />
          </button>
        </div>
        <nav className="mt-6 flex flex-col" aria-label="Mobile">
          {items.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className="flex items-center justify-between py-3 text-2xl font-medium"
            >
              {item.label}
              <Icon name="arrow-right" className="h-5 w-5" />
            </Link>
          ))}
        </nav>
        <form role="search" onSubmit={search} className="relative mt-8">
          <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2" />
          <input
            name="q"
            type="search"
            placeholder={nav.search}
            aria-label={nav.search}
            className="h-12 w-full rounded-3xl bg-stone pl-12 pr-4 text-base outline-none focus:bg-white focus:ring-2 focus:ring-ink"
          />
        </form>
        <div className="mt-10 border-t border-hairline pt-8">
          <LanguageSwitcher locale={locale} label={nav.language} variant="list" />
        </div>
        <div className="mt-10 space-y-2 text-sm text-muted">
          <a href={contact.phoneHref} className="block">
            {contact.phone}
          </a>
          <a href={`mailto:${contact.email}`} className="block">
            {contact.email}
          </a>
        </div>
      </div>
    </>
  );
}
