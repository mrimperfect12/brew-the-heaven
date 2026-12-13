"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { bookingWhatsApp, navLinks, site } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`glass-nav transition-[box-shadow,background-color] duration-500 ${
          scrolled ? "bg-ivory/90 shadow-[0_18px_40px_-32px_rgba(33,22,19,0.6)]" : ""
        }`}
      >
        <nav
          aria-label="Primary"
          className={`section-shell flex items-center justify-between gap-4 transition-all duration-500 ${
            scrolled ? "h-[4.25rem] md:h-[4.75rem]" : "h-[4.75rem] md:h-[5.5rem]"
          }`}
        >
          <Link
            href="/"
            aria-label="Brew The Heaven home, cafe and kitchen in Ashiyana, Lucknow"
            className="group flex items-center gap-3"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/70 bg-espresso font-serif text-base font-semibold text-gold transition duration-500 group-hover:bg-burgundy">
              BTH
            </span>
            <span className="leading-tight">
              <span className="block font-serif text-[1.35rem] tracking-editorial text-espresso sm:text-[1.5rem]">
                Brew The Heaven
              </span>
              <span className="block text-[9px] font-semibold uppercase tracking-[0.3em] text-sage">
                Cafe &amp; Kitchen · Lucknow
              </span>
            </span>
          </Link>

          <ul className="hidden items-center gap-9 lg:flex">
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors duration-300 hover:text-burgundy ${
                      active ? "text-burgundy" : "text-espresso/75"
                    }`}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={`absolute -bottom-2 left-0 h-px w-full origin-left bg-gold transition-transform duration-500 ${
                        active ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-5 lg:flex">
            <a
              href={site.phoneHref}
              className="text-[12px] font-medium tracking-wide text-espresso/70 transition hover:text-burgundy"
            >
              {site.phoneDisplay}
            </a>
            <Link
              href="/contact"
              className="btn-primary px-6 py-3 text-[11px] tracking-[0.18em]"
            >
              Reserve
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-espresso/15 bg-white/50 text-espresso backdrop-blur-md transition active:scale-[0.98] lg:hidden"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {open ? (
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </nav>

        <div
          id="mobile-navigation"
          className={`overflow-hidden border-t border-espresso/10 bg-ivory/95 transition-[max-height,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
            open ? "max-h-[28rem] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <ul className="section-shell flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="flex min-h-[48px] items-center justify-between border-b border-espresso/[0.06] px-1 font-serif text-2xl text-espresso transition hover:text-burgundy"
                >
                  {link.label}
                  <span aria-hidden="true" className="text-sm text-gold">
                    →
                  </span>
                </Link>
              </li>
            ))}
            <li className="mt-3 flex gap-3 pb-4">
              <a
                href={site.phoneHref}
                className="btn-secondary flex-1 px-5 text-[10px]"
              >
                Call
              </a>
              <a
                href={bookingWhatsApp}
                className="btn-primary flex-1 px-5 text-[10px]"
                rel="noopener"
                target="_blank"
              >
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
