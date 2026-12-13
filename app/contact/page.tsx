import type { Metadata } from "next";
import { Reveal } from "@/components/MotionPrimitives";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { bookingWhatsApp, site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact & Table Booking | Brew The Heaven",
  description:
    "Book a table at Brew The Heaven, Ashiyana, Lucknow. Call or WhatsApp +91 87557 00409, find our Sector L address, parking and daily 11 AM to 11 PM hours.",
  path: "/contact",
});

export default function ContactPage() {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY ?? "";

  return (
    <>
      <section className="pb-12 pt-28 sm:pt-32 lg:pt-40">
        <div className="section-shell">
          <Reveal>
            <p className="eyebrow">Table Inquiries</p>
            <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.1] tracking-editorial sm:text-5xl">
              Book a Table at Brew The Heaven, Ashiyana, Lucknow
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#B8C0B0]">
              Send the form for a table, a birthday or a private event. For
              same-day plans, WhatsApp {site.phoneDisplay} is the fastest way to
              reach the counter.
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="book-heading" className="pb-16">
        <div className="section-shell grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <div className="glass-card p-6 sm:p-8">
              <h2
                id="book-heading"
                className="font-serif text-2xl tracking-editorial sm:text-3xl"
              >
                Table &amp; Event Request
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#B8C0B0]">
                Fill this in and our team confirms on WhatsApp. Fields marked
                with an asterisk are required.
              </p>
              <ContactForm accessKey={accessKey} />
            </div>
          </Reveal>

          <div className="space-y-6">
            <Reveal delay={0.08}>
              <div className="glass-card p-6 sm:p-8">
                <h2 className="font-serif text-2xl tracking-editorial">
                  Visit Us
                </h2>
                <address className="mt-4 not-italic text-sm leading-relaxed text-[#B8C0B0]">
                  {site.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
                <dl className="mt-5 space-y-3 text-sm">
                  <div>
                    <dt className="text-[#C8D1BE]/80">Phone / WhatsApp</dt>
                    <dd className="mt-1">
                      <a
                        href={site.phoneHref}
                        className="text-[#FAF6F0] transition hover:text-[#D88C5A]"
                      >
                        {site.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#C8D1BE]/80">Opening hours</dt>
                    <dd className="mt-1 text-[#FAF6F0]">{site.hours.label}</dd>
                    <dd className="mt-1 text-xs text-[#B8C0B0]/80">
                      {site.hours.note}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#C8D1BE]/80">Instagram</dt>
                    <dd className="mt-1">
                      <a
                        href={site.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#FAF6F0] transition hover:text-[#D88C5A]"
                      >
                        {site.instagramHandle}
                      </a>
                    </dd>
                  </div>
                </dl>
                <div className="mt-6 grid gap-3">
                  <a
                    href={bookingWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Chat on WhatsApp
                  </a>
                  <a href={site.phoneHref} className="btn-secondary">
                    Call the Cafe
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="glass-card p-6 sm:p-8">
                <h2 className="font-serif text-2xl tracking-editorial">
                  Parking &amp; Finding Us
                </h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#B8C0B0]">
                  <li>
                    Landmark: one minute from Khazana Market Chauraha, on the
                    Sector L service lane in LDA Colony.
                  </li>
                  <li>
                    Two-wheelers park free along the cafe front. Four-wheelers
                    use the paid lot near Khazana Market.
                  </li>
                  <li>
                    Step-free entry from the gate to the indoor hall. The garden
                    path is gravel.
                  </li>
                  <li>
                    Nearest metro: Bhootnath Market, about 3 km by auto.
                  </li>
                </ul>
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="prose-link mt-4 inline-block text-sm"
                >
                  Open Brew The Heaven in Google Maps →
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="map-heading" className="pb-20">
        <div className="section-shell">
          <Reveal>
            <div className="glass-card overflow-hidden">
              <div className="flex flex-col gap-2 border-b border-[#C8D1BE]/10 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                <h2
                  id="map-heading"
                  className="font-serif text-2xl tracking-editorial"
                >
                  Find Brew The Heaven
                </h2>
                <p className="text-xs text-[#B8C0B0]/80">
                  Sector L, LDA Colony, Ashiyana, Lucknow 226012
                </p>
              </div>
              <iframe
                title="Google Map showing Brew The Heaven, 263 Plot 1A, LDA Colony Sector L, Ashiyana, Lucknow"
                src={site.mapEmbedUrl}
                width="100%"
                height="420"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[420px] w-full border-0"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
        id="contact-breadcrumb"
      />
    </>
  );
}
