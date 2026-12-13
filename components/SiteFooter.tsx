import Link from "next/link";
import { baseUrl, bookingWhatsApp, navLinks, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-[#C8D1BE]/10 bg-[#141914]/70">
      <div className="section-shell grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="eyebrow">Crafted Daily</p>
          <h2 className="mt-3 font-serif text-3xl tracking-editorial">
            Brew The Heaven
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#B8C0B0]">
            A specialty cafe in Ashiyana, Lucknow. Locally roasted coffee,
            all-day breakfast, Indo-Chinese plates and eggless bakes, served
            from a quiet garden near Khazana Market Chauraha.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary px-4 py-2 text-xs"
            >
              Instagram
            </a>
            <a
              href={bookingWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary px-4 py-2 text-xs"
            >
              WhatsApp Us
            </a>
          </div>
        </div>

        <div>
          <h2 className="font-serif text-xl tracking-editorial">Visit</h2>
          <address className="mt-4 not-italic text-sm leading-relaxed text-[#B8C0B0]">
            {site.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <a href={site.phoneHref} className="mt-4 block text-sm text-[#FAF6F0] transition hover:text-[#D88C5A]">
            {site.phoneDisplay}
          </a>
          <p className="mt-1 text-sm text-[#B8C0B0]">{site.hours.label}</p>
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="prose-link mt-3 inline-block text-sm"
          >
            Get directions
          </a>
        </div>

        <div>
          <h2 className="font-serif text-xl tracking-editorial">Explore</h2>
          <ul className="mt-4 space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-[#B8C0B0] transition hover:text-[#D88C5A]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-[#C8D1BE]/10">
        <div className="section-shell flex flex-col gap-3 py-6 text-xs text-[#B8C0B0]/80 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Brew The Heaven, Ashiyana, Lucknow.
            All rights reserved.
          </p>
          <p className="text-[#B8C0B0]/70">
            Best cafe in Ashiyana Lucknow · Specialty coffee · Artisanal bakery
            and cafe
          </p>
        </div>
      </div>
      <p className="sr-only">{baseUrl}</p>
    </footer>
  );
}
