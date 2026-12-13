import Link from "next/link";
import { baseUrl, bookingWhatsApp, navLinks, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="relative mt-28 overflow-hidden bg-espresso text-ivory/70">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(197,164,109,0.18),transparent_55%),radial-gradient(ellipse_at_85%_100%,rgba(100,31,50,0.4),transparent_55%)]"
      />
      <div className="section-shell relative grid gap-12 py-20 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 font-serif text-lg font-semibold text-gold">
              BTH
            </span>
            <div>
              <p className="font-serif text-[1.6rem] leading-none text-ivory">
                Brew The Heaven
              </p>
              <p className="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.3em] text-ivory/50">
                Cafe &amp; Kitchen · Ashiyana
              </p>
            </div>
          </div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/60">
            A garden cafe and all-day kitchen near Khazana Market Chauraha.
            Locally roasted coffee, North Indian plates, wok-fired Indo-Chinese
            and eggless bakes, served from eleven to eleven.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-light px-5 py-2.5 text-[10px]"
            >
              Instagram
            </a>
            <a
              href={bookingWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-gold px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-espresso transition duration-500 hover:bg-ivory"
            >
              WhatsApp Us
            </a>
          </div>
        </div>

        <div>
          <h2 className="font-serif text-xl text-ivory">Visit</h2>
          <address className="mt-5 not-italic text-sm leading-relaxed text-ivory/60">
            {site.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <a
            href={site.phoneHref}
            className="mt-5 block text-sm text-ivory transition hover:text-gold"
          >
            {site.phoneDisplay}
          </a>
          <p className="mt-2 text-sm text-ivory/50">{site.hours.label}</p>
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-sm text-gold underline decoration-gold/40 underline-offset-4 transition hover:decoration-gold"
          >
            Get directions
          </a>
        </div>

        <div>
          <h2 className="font-serif text-xl text-ivory">Explore</h2>
          <ul className="mt-5 space-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-ivory/60 transition hover:text-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-ivory/60 transition hover:text-gold"
              >
                Google Maps listing
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="section-shell flex flex-col gap-3 py-6 text-[11px] text-ivory/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Brew The Heaven, Ashiyana, Lucknow. All
            rights reserved.
          </p>
          <p>
            Best cafe in Ashiyana · Specialty coffee · North Indian kitchen
          </p>
        </div>
      </div>
      <p className="sr-only">{baseUrl}</p>
    </footer>
  );
}
