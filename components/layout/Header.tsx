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
  const [atTop, setAtTop] = useState(true);
  const lastY = useRef(0);
  const isHome = pathname === localizeHref("/", locale);
  // Transparent over the home video hero until the visitor scrolls.
  const overlay = isHome && atTop && !open;

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 160 && y > lastY.current);
      setAtTop(y < 24);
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
      <div
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,color] duration-300 ${hidden && !open ? "-translate-y-full" : ""} ${
          overlay ? "bg-transparent text-white" : "bg-white text-ink shadow-[inset_0_-1px_0_var(--color-line)]"
        }`}
      >
        {/* Utility bar */}
        <div className={`hidden text-xs font-medium md:block ${overlay ? "border-b border-white/15" : "bg-stone"}`}>
          <Container className="flex h-9 items-center justify-between gap-4">
            <p className={overlay ? "text-white/75" : "text-muted"}>
              {contact.address}, {contact.city}
            </p>
            <div className="flex items-center gap-4">
              <a href={contact.phoneHref} className="hover:opacity-70">
                {contact.phone}
              </a>
              {contact.email && (
                <a href={`mailto:${contact.email}`} className="hover:opacity-70">
                  {contact.email}
                </a>
              )}
              <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:opacity-70">
                WhatsApp
              </a>
            </div>
          </Container>
        </div>

        <header>
          <Container className="flex h-15 items-center gap-6 lg:h-16">
            <button
              type="button"
              onClick={() => dispatch(toggleMobileMenu())}
              className={`-ml-2 flex h-10 w-10 items-center justify-center rounded-full lg:hidden ${overlay ? "hover:bg-white/10" : "hover:bg-stone"}`}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? nav.closeMenu : nav.openMenu}
            >
              <Icon name={open ? "close" : "menu"} className="h-6 w-6" />
            </button>

            <Logo locale={locale} tone={overlay ? "white" : "ink"} className="lg:flex-1" />

            <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
              {items.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={item.active ? "page" : undefined}
                  className={`border-b-2 px-3 py-4 text-base font-medium transition-colors ${
                    item.active ? (overlay ? "border-white" : "border-ink") : "border-transparent hover:border-current/30"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="ml-auto flex items-center justify-end gap-2 lg:ml-0 lg:flex-1">
              <Link
                href={`${localizeHref("/contact", locale)}${quoteCount > 0 ? "#quote" : ""}`}
                className={`press hidden h-10 items-center gap-2 rounded-full px-5 text-sm font-medium sm:inline-flex ${
                  overlay ? "bg-white text-ink hover:bg-stone" : "bg-ink text-white hover:bg-charcoal"
                }`}
              >
                {quoteLabel}
                {quoteCount > 0 && (
                  <span
                    className={`flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-xs font-semibold ${overlay ? "bg-ink text-white" : "bg-white text-ink"}`}
                    aria-label={`${nav.quoteList}: ${quoteCount}`}
                  >
                    {quoteCount}
                  </span>
                )}
              </Link>
            </div>
          </Container>
        </header>
      </div>

      {/* Pages without a full-bleed hero start below the fixed header */}
      {!isHome && <div className="h-15 md:h-24 lg:h-[100px]" aria-hidden />}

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
        <div className="mt-10 space-y-2 text-sm text-muted">
          <a href={contact.phoneHref} className="block">
            {contact.phone}
          </a>
          {contact.email && (
            <a href={`mailto:${contact.email}`} className="block">
              {contact.email}
            </a>
          )}
        </div>
      </div>
    </>
  );
}
