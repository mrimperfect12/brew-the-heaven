import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/MotionPrimitives";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { breadcrumbSchema } from "@/lib/schema";
import { bookingWhatsApp, site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact & Table Booking | Brew The Heaven, Ashiyana Lucknow",
  description:
    "Book a table at Brew The Heaven, Ashiyana, Lucknow. Call or WhatsApp +91 87557 00409, find our Sector L address near Khazana Market, parking and daily 11 AM to 11 PM hours.",
  path: "/contact",
});

const directions = [
  {
    title: "From Khazana Market",
    detail:
      "One minute from Khazana Market Chauraha, on the Sector L service lane in LDA Colony.",
  },
  {
    title: "By two-wheeler",
    detail:
      "Free parking along the cafe front on the LDA Colony service lane.",
  },
  {
    title: "By car",
    detail:
      "Use the paid four-wheeler lot near Khazana Market, about a one minute walk from the gate.",
  },
  {
    title: "Nearest metro",
    detail: "Bhootnath Market metro station, about 3 km by auto.",
  },
];

export default function ContactPage() {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY ?? "";

  return (
    <>
      <section className="pb-12 pt-32 lg:pb-16 lg:pt-40">
        <div className="section-shell">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Contact", path: "/contact" },
            ]}
          />
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
              <div>
                <p className="eyebrow">Reservations</p>
                <h1 className="mt-6 max-w-3xl font-serif text-[2.6rem] leading-[1.02] sm:text-[3.6rem] lg:text-[4.1rem]">
                  Book a table at Brew The Heaven,{" "}
                  <em className="italic text-burgundy">Ashiyana</em>
                </h1>
              </div>
              <p className="max-w-md text-[15px] leading-relaxed text-muted lg:pb-3">
                Send the form for a table, a birthday or a private event. For
                same-day plans, WhatsApp {site.phoneDisplay} is the fastest way
                to reach the counter.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="book-heading" className="pb-20">
        <div className="section-shell grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <div className="glass-card p-6 sm:p-9">
              <h2
                id="book-heading"
                className="font-serif text-[1.9rem] tracking-editorial sm:text-[2.3rem]"
              >
                Table &amp; Event Request
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Fill this in and our team confirms on WhatsApp. Fields marked
                with an asterisk are required.
              </p>
              <ContactForm accessKey={accessKey} />
            </div>
          </Reveal>

          <div className="space-y-6">
            <Reveal delay={0.08}>
              <div className="glass-card p-6 sm:p-8">
                <p className="eyebrow">Visit Us</p>
                <h2 className="mt-4 font-serif text-[1.8rem] tracking-editorial">
                  Sector L, LDA Colony
                </h2>
                <address className="mt-4 not-italic text-sm leading-relaxed text-muted">
                  {site.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>

                <dl className="mt-6 space-y-4 text-sm">
                  <div className="border-b border-espresso/10 pb-3">
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-sage">
                      Phone / WhatsApp
                    </dt>
                    <dd className="mt-1.5">
                      <a
                        href={site.phoneHref}
                        className="font-medium text-espresso transition hover:text-burgundy"
                      >
                        {site.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                  <div className="border-b border-espresso/10 pb-3">
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-sage">
                      Opening hours
                    </dt>
                    <dd className="mt-1.5 text-espresso">{site.hours.label}</dd>
                    <dd className="mt-1 text-xs leading-relaxed text-muted">
                      {site.hours.note}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-sage">
                      Instagram
                    </dt>
                    <dd className="mt-1.5">
                      <a
                        href={site.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-espresso transition hover:text-burgundy"
                      >
                        {site.instagramHandle}
                      </a>
                    </dd>
                  </div>
                </dl>

                <div className="mt-7 grid gap-3">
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
                <h2 className="font-serif text-[1.8rem] tracking-editorial">
                  Finding Us
                </h2>
                <dl className="mt-4 space-y-4">
                  {directions.map((item) => (
                    <div key={item.title}>
                      <dt className="font-serif text-lg">{item.title}</dt>
                      <dd className="mt-1 text-[13px] leading-relaxed text-muted">
                        {item.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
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
              <div className="flex flex-col gap-2 border-b border-espresso/10 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                <h2
                  id="map-heading"
                  className="font-serif text-[1.7rem] tracking-editorial"
                >
                  Find Brew The Heaven
                </h2>
                <p className="text-xs text-muted">
                  Sector L, LDA Colony, Ashiyana, Lucknow 226012
                </p>
              </div>
              <iframe
                title="Google Map showing Brew The Heaven, 263 Plot 1A, LDA Colony Sector L, Ashiyana, Lucknow"
                src={site.mapEmbedUrl}
                width="100%"
                height="440"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[360px] w-full border-0 sm:h-[440px]"
              />
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <p className="max-w-xl text-sm leading-relaxed text-muted">
                Planning a larger group? Read the{" "}
                <Link href="/menu" className="prose-link">
                  menu
                </Link>{" "}
                or send the form above with your date and group size.
              </p>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Get Directions
              </a>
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
