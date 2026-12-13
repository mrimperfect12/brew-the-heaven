"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { bookingWhatsApp, navLinks, site } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="glass-nav">
        <nav
          aria-label="Primary"
          className="section-shell flex h-16 items-center justify-between gap-4 md:h-20"
        >
          <Link
            href="/"
            aria-label="Brew The Heaven home, cafe in Ashiyana Lucknow"
            className="group flex items-center gap-3"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C8D1BE]/25 bg-[#1E251E]/70 font-serif text-lg font-semibold text-[#D88C5A] transition group-hover:border-[#D88C5A]/60">
              BTH
            </span>
            <span className="leading-tight">
              <span className="block font-serif text-lg tracking-editorial text-[#FAF6F0] sm:text-xl">
                Brew The Heaven
              </span>
              <span className="hidden text-[10px] uppercase tracking-[0.28em] text-[#B8C0B0] sm:block">
                Ashiyana, Lucknow
              </span>
            </span>
          </Link>

          <ul className="hidden items-center gap-8 md:flex">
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
                    className={`text-sm font-medium transition-colors duration-300 hover:text-[#D88C5A] ${
                      active
                        ? "text-[#D88C5A] underline decoration-[#D88C5A]/50 underline-offset-8"
                        : "text-[#FAF6F0]/85"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={site.phoneHref}
              className="text-sm font-medium text-[#C8D1BE] transition hover:text-[#D88C5A]"
            >
              {site.phoneDisplay}
            </a>
            <Link href="/contact" className="btn-primary px-5 py-2.5">
              Book a Table
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C8D1BE]/20 text-[#FAF6F0] transition active:scale-[0.98] md:hidden"
          >
            <span className="sr-only">Menu</span>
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
          className={`overflow-hidden border-t border-[#C8D1BE]/10 bg-[#141914]/95 transition-[max-height,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
            open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <ul className="section-shell flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="flex min-h-[44px] items-center justify-between rounded-xl px-3 text-base text-[#FAF6F0] transition hover:bg-[#1E251E]/70 hover:text-[#D88C5A]"
                >
                  {link.label}
                  <span aria-hidden="true" className="text-[#C8D1BE]/50">
                    →
                  </span>
                </Link>
              </li>
            ))}
            <li className="mt-2 flex gap-3 px-1 pb-2">
              <a href={bookingWhatsApp} className="btn-primary flex-1" rel="noopener" target="_blank">
                WhatsApp
              </a>
              <a href={site.phoneHref} className="btn-secondary flex-1">
                Call
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
