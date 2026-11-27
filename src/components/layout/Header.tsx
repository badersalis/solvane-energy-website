"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { ArrowChip } from "@/components/ui/ArrowChip";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";

type Props = { lang: Locale; nav: Dictionary["nav"]; a11y: Dictionary["a11y"] };

export function Header({ lang, nav, a11y }: Props) {
  const pathname = usePathname() || `/${lang}/`;
  const [condensed, setCondensed] = useState(false);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const other: Locale = lang === "en" ? "fr" : "en";
  const switchHref = pathname.replace(/^\/(en|fr)(?=\/|$)/, `/${other}`);

  const links = [
    { href: `/${lang}/solutions/`, label: nav.solutions },
    { href: `/${lang}/projects/`, label: nav.projects },
    { href: `/${lang}/estimator/`, label: nav.estimator },
    { href: `/${lang}/about/`, label: nav.about },
  ];
  const glass = condensed ? "glass-strong" : "glass";

  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  // Mobile menu: scroll lock, Esc to close, focus trap.
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const focusables = () => Array.from(panel?.querySelectorAll<HTMLElement>("a,button") ?? []);
    focusables()[0]?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key !== "Tab") return;
      const els = focusables();
      const first = els[0];
      const last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        condensed ? "bg-forest/90 shadow-[0_8px_30px_rgba(4,20,15,0.25)] backdrop-blur-xl" : ""
      }`}
    >
      <a
        href="#main"
        className="absolute left-4 top-3 -translate-y-24 rounded-full bg-white px-4 py-2 text-sm font-medium text-ink focus:translate-y-0"
      >
        {a11y.skip}
      </a>
      <div
        className={`mx-auto flex max-w-[1400px] items-center justify-between px-5 transition-all duration-500 sm:px-8 ${
          condensed ? "py-3" : "py-5 sm:py-7"
        }`}
      >
        <Link href={`/${lang}/`} className="rounded-full text-white" aria-label="Solvane Energy">
          <Logo />
        </Link>

        <nav aria-label={a11y.primaryNav} className="hidden lg:block">
          <ul className={`flex items-center gap-1 rounded-full p-1.5 transition-all duration-500 ${glass}`}>
            {links.map((l) => {
              const active = pathname.startsWith(l.href);
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-full px-4 py-2 text-[0.9rem] font-medium transition-colors duration-200 ${
                      active ? "bg-white text-ink" : "text-white/90 hover:bg-white/15 hover:text-white"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={switchHref}
            hrefLang={other}
            lang={other}
            aria-label={a11y.switchTo}
            className={`grid h-11 min-w-11 place-items-center rounded-full px-3 text-[0.8rem] font-semibold tracking-wider text-white transition-all ${glass}`}
          >
            {other.toUpperCase()}
          </Link>
          <Link
            href={`/${lang}/contact/`}
            className="group hidden items-center gap-3 rounded-full bg-white py-1.5 pl-5 pr-1.5 text-[0.9rem] font-semibold text-ink transition-transform duration-200 hover:-translate-y-0.5 sm:inline-flex"
          >
            {nav.quote}
            <ArrowChip />
          </Link>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={a11y.menuOpen}
            className={`h-11 rounded-full px-5 text-[0.9rem] font-medium text-white lg:hidden ${glass}`}
          >
            {nav.menu}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={nav.menu}
        hidden={!open}
        className="fixed inset-0 z-50 flex-col bg-forest/95 backdrop-blur-xl px-6 pb-10 pt-6 text-white data-[open=true]:flex lg:hidden"
        data-open={open}
      >
        <div className="flex items-center justify-between">
          <Logo />
          <button
            type="button"
            onClick={close}
            aria-label={a11y.menuClose}
            className="glass grid h-11 w-11 place-items-center rounded-full"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <ul className="mt-14 flex flex-col gap-2">
          {[...links, { href: `/${lang}/contact/`, label: nav.contact }].map((l, i) => (
            <li key={l.href} className={open ? "fade-up" : ""} style={{ ["--d" as string]: 60 + i * 70 }}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-2 text-[2.4rem] font-semibold leading-tight tracking-tight"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-center gap-3">
          <Link
            href={`/${lang}/contact/`}
            onClick={() => setOpen(false)}
            className="group inline-flex flex-1 items-center justify-between rounded-full bg-white py-2 pl-6 pr-2 font-semibold text-ink"
          >
            {nav.quote}
            <ArrowChip />
          </Link>
          <Link
            href={switchHref}
            hrefLang={other}
            lang={other}
            aria-label={a11y.switchTo}
            className="glass grid h-14 w-14 place-items-center rounded-full font-semibold"
          >
            {other.toUpperCase()}
          </Link>
        </div>
      </div>
    </header>
  );
}
