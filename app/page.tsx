import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HeroReveal, Reveal } from "@/components/MotionPrimitives";
import { SectionHeading } from "@/components/SectionHeading";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { heroImage, photos } from "@/lib/images";
import { signatureHighlights } from "@/lib/menu";
import { faqSchema, homeFaqs } from "@/lib/schema";
import { bookingWhatsApp, site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Best Cafe in Ashiyana Lucknow | Brew The Heaven",
  description:
    "Specialty coffee, all-day breakfast and a quiet garden in Ashiyana, Lucknow. Open daily 11 AM to 11 PM near Khazana Market. Book a table today.",
  path: "/",
});

const promises = [
  {
    title: "Locally roasted beans",
    detail:
      "Arabica from Chikmagalur and Coorg, roasted in small batches every fortnight and ground to order.",
  },
  {
    title: "Open 11 AM to 11 PM",
    detail:
      "All seven days, through the afternoon lull and the late evening chai rush. Kitchen closes at 10:30 PM.",
  },
  {
    title: "Built for slow hours",
    detail:
      "Free Wi-Fi, charging points, wide tables and a reading corner that stays quiet until four.",
  },
  {
    title: "Eggless options marked",
    detail:
      "Every item carries a Veg, Eggless or Contains Egg tag, so your table orders without a second guess.",
  },
];

const testimonials = [
  {
    quote:
      "Found this place while looking for a cafe near Khazana Market and stayed three hours. The cold coffee is genuinely thick, not watery like most places in Ashiyana.",
    name: "Rohit Verma",
    meta: "Google review · Sector L resident",
  },
  {
    quote:
      "The garden with the Buddha statue and the fairy lights is the calmest corner in LDA Colony. We booked it for a small birthday and the team arranged the eggless cake.",
    name: "Sanya Kapoor",
    meta: "Google review · Birthday booking",
  },
  {
    quote:
      "I work from here twice a week. Good tables, plug points that actually work, and the staff never rush you. The cappuccino is the best I have had in Lucknow.",
    name: "Ankit Srivastava",
    meta: "Google review · Remote work regular",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-40">
        <div className="section-shell grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <HeroReveal>
              <p className="eyebrow">Artisanal Roastery</p>
            </HeroReveal>

            <HeroReveal delay={0.1}>
              <h1 className="mt-5 max-w-2xl font-serif text-4xl leading-[1.08] tracking-editorial sm:text-5xl lg:text-[3.4rem]">
                Brew The Heaven — Artisanal Coffee &amp; Cozy Hangout Cafe in
                Ashiyana, Lucknow
              </h1>
            </HeroReveal>

            <HeroReveal delay={0.2}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#B8C0B0] sm:text-lg">
                A quiet specialty cafe near Khazana Market Chauraha. Hand-poured
                coffee, all-day breakfast, wok-fired Indo-Chinese plates and
                eggless bakes, served in a garden that feels far from the road.
              </p>
            </HeroReveal>

            <HeroReveal delay={0.3}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn-primary">
                  Reserve a Table
                </Link>
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  Get Directions
                </a>
                <a
                  href={bookingWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2 py-3 text-sm font-medium text-[#C8D1BE] underline decoration-[#C8D1BE]/30 underline-offset-4 transition hover:text-[#D88C5A]"
                >
                  WhatsApp {site.phoneDisplay}
                </a>
              </div>
            </HeroReveal>

            <HeroReveal delay={0.4}>
              <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-[#C8D1BE]/15 pt-6 text-sm">
                <div>
                  <dt className="text-[#B8C0B0]/70">Google rating</dt>
                  <dd className="mt-1 font-serif text-2xl text-[#FAF6F0]">
                    {site.rating.value}
                    <span className="ml-1 text-sm text-[#D88C5A]">/ 5</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-[#B8C0B0]/70">Reviews</dt>
                  <dd className="mt-1 font-serif text-2xl text-[#FAF6F0]">
                    {site.rating.count}+
                  </dd>
                </div>
                <div>
                  <dt className="text-[#B8C0B0]/70">Open daily</dt>
                  <dd className="mt-1 font-serif text-2xl text-[#FAF6F0]">
                    11 – 23
                  </dd>
                </div>
              </dl>
            </HeroReveal>
          </div>

          <HeroReveal delay={0.25} className="relative">
            <div className="relative overflow-hidden rounded-2xl border border-[#C8D1BE]/15 shadow-[0_8px_32px_rgba(20,25,20,0.55)]">
              <Image
                src={heroImage.src}
                alt={heroImage.alt}
                width={heroImage.width}
                height={heroImage.height}
                priority
                sizes="(max-width: 1024px) 92vw, 520px"
                className="h-[26rem] w-full object-cover transition duration-700 hover:scale-105 sm:h-[32rem]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141914] via-[#141914]/40 to-transparent p-5">
                <p className="font-script text-2xl text-[#D88C5A]">
                  Mural Room
                </p>
                <p className="mt-1 text-sm text-[#FAF6F0]/90">
                  Hand-painted walls, dark wood tables, morning light from the
                  garden windows.
                </p>
              </div>
            </div>

            <div className="glass-card absolute -bottom-6 left-4 right-4 p-4 sm:left-8 sm:right-auto sm:w-64">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8D1BE]/80">
                Find us
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#FAF6F0]">
                Sector L, LDA Colony, near Khazana Market Chauraha, Ashiyana
              </p>
              <p className="mt-2 text-xs text-[#B8C0B0]">
                {site.hours.label}
              </p>
            </div>
          </HeroReveal>
        </div>
      </section>

      <section aria-labelledby="promise-heading" className="py-16 lg:py-20">
        <div className="section-shell">
          <h2 id="promise-heading" className="sr-only">
            Why Brew The Heaven is the best cafe in Ashiyana Lucknow
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {promises.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <article className="glass-card h-full p-6 transition duration-500 hover:-translate-y-1 hover:border-[#D88C5A]/50 hover:shadow-[0_12px_35px_rgba(216,140,90,0.16)]">
                  <p className="font-serif text-sm text-[#D88C5A]">
                    0{index + 1}
                  </p>
                  <h3 className="mt-3 font-serif text-xl tracking-editorial">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B8C0B0]">
                    {item.detail}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="signatures-heading" className="py-16 lg:py-24">
        <div className="section-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Crafted Daily"
              title="Signature Menu Highlights"
              description="Four plates and cups our regulars order again. The full list covers specialty coffee, cold brews, breakfast, Indo-Chinese and desserts."
              headingId="signatures-heading"
            />
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {signatureHighlights.map((item, index) => (
              <Reveal key={item.name} delay={index * 0.08}>
                <article className="group glass-card flex h-full items-start gap-5 p-6 transition duration-500 hover:-translate-y-1 hover:border-[#D88C5A]/50 hover:shadow-[0_12px_35px_rgba(216,140,90,0.16)]">
                  <div className="flex-1">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8D1BE]/80">
                      {item.category}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl tracking-editorial">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#B8C0B0]">
                      {item.detail}
                    </p>
                  </div>
                  <Link
                    href="/menu"
                    aria-label={`See ${item.name} on the Brew The Heaven menu`}
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#C8D1BE]/20 text-[#D88C5A] transition duration-500 group-hover:border-[#D88C5A]/60 group-hover:bg-[#D88C5A]/10"
                  >
                    <span aria-hidden="true">→</span>
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="mt-8 text-center">
            <Link href="/menu" className="btn-secondary">
              View the Full Menu
            </Link>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="story-heading" className="py-16 lg:py-24">
        <div className="section-shell grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-2xl border border-[#C8D1BE]/15">
                <Image
                  src={photos.latte.src}
                  alt={photos.latte.alt}
                  width={photos.latte.width}
                  height={photos.latte.height}
                  sizes="(max-width: 1024px) 45vw, 260px"
                  className="h-64 w-full object-cover transition duration-700 hover:scale-105 sm:h-80"
                />
              </div>
              <div className="mt-8 overflow-hidden rounded-2xl border border-[#C8D1BE]/15">
                <Image
                  src={photos.garden.src}
                  alt={photos.garden.alt}
                  width={photos.garden.width}
                  height={photos.garden.height}
                  sizes="(max-width: 1024px) 45vw, 260px"
                  className="h-64 w-full object-cover transition duration-700 hover:scale-105 sm:h-80"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="eyebrow">Our Story</p>
            <h2
              id="story-heading"
              className="mt-4 font-serif text-3xl leading-tight tracking-editorial sm:text-4xl"
            >
              A neighbourhood cafe built for the hours between work and home
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#B8C0B0]">
              Brew The Heaven opened in Sector L, LDA Colony, with one simple
              idea: give Ashiyana a room where the coffee is serious and the
              pace is not. The old house was kept, the garden was planted, and
              the grain store became the library corner.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#B8C0B0]">
              Morning light fills the mural room. By evening the chai gate is
              strung with fairy lights and the wok section takes over. Between
              the two, students, remote workers and families share the same
              tables.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/about" className="btn-primary">
                Read Our Story
              </Link>
              <Link href="/gallery" className="btn-secondary">
                See the Space
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="reviews-heading" className="py-16 lg:py-24">
        <div className="section-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Kind Words"
              title="What Our Regulars Say"
              description={`${site.rating.value} stars from ${site.rating.count}+ Google reviews, written by people who walk in from Sector L, Sector M and Khazana Market.`}
              headingId="reviews-heading"
            />
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {testimonials.map((review, index) => (
              <Reveal key={review.name} delay={index * 0.08}>
                <figure className="glass-card flex h-full flex-col p-6 transition duration-500 hover:-translate-y-1 hover:border-[#D88C5A]/50 hover:shadow-[0_12px_35px_rgba(216,140,90,0.16)]">
                  <div aria-label="Rated 5 out of 5" className="flex gap-1 text-[#D88C5A]">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <svg
                        key={starIndex}
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z" />
                      </svg>
                    ))}
                  </div>
                  <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-[#B8C0B0]">
                    “{review.quote}”
                  </blockquote>
                  <figcaption className="mt-5 border-t border-[#C8D1BE]/15 pt-4">
                    <p className="font-serif text-lg text-[#FAF6F0]">
                      {review.name}
                    </p>
                    <p className="text-xs text-[#B8C0B0]/80">{review.meta}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="visit-heading" className="py-16 lg:py-24">
        <div className="section-shell">
          <Reveal>
            <div className="glass-card grid gap-8 p-6 sm:p-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <p className="eyebrow">Visit Us</p>
                <h2
                  id="visit-heading"
                  className="mt-4 font-serif text-3xl leading-tight tracking-editorial sm:text-4xl"
                >
                  Location &amp; Hours in Ashiyana, Lucknow
                </h2>
                <address className="mt-5 not-italic text-base leading-relaxed text-[#B8C0B0]">
                  {site.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
                <dl className="mt-6 space-y-3 text-sm">
                  <div className="flex justify-between gap-4 border-b border-[#C8D1BE]/10 pb-3">
                    <dt className="text-[#B8C0B0]">Monday to Sunday</dt>
                    <dd className="text-[#FAF6F0]">11:00 AM – 11:00 PM</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#C8D1BE]/10 pb-3">
                    <dt className="text-[#B8C0B0]">Kitchen last order</dt>
                    <dd className="text-[#FAF6F0]">10:30 PM</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#B8C0B0]">Phone / WhatsApp</dt>
                    <dd>
                      <a href={site.phoneHref} className="text-[#D88C5A]">
                        {site.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="flex flex-col justify-between gap-5">
                <div className="overflow-hidden rounded-xl border border-[#C8D1BE]/15">
                  <iframe
                    title="Map to Brew The Heaven, Sector L LDA Colony, Ashiyana, Lucknow"
                    src={site.mapEmbedUrl}
                    width="100%"
                    height="240"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-[240px] w-full border-0"
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <a
                    href={site.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Get Directions
                  </a>
                  <a
                    href={bookingWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    Book on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="py-16 lg:py-24">
        <div className="section-shell max-w-4xl">
          <Reveal>
            <SectionHeading
              eyebrow="Good to Know"
              title="Local Questions About Brew The Heaven"
              description="Address, hours, bookings, eggless desserts, work-friendly seating and parking — answered plainly."
              headingId="faq-heading"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <FaqAccordion faqs={homeFaqs} />
          </Reveal>
          <Reveal delay={0.15} className="mt-10 text-center">
            <p className="text-sm text-[#B8C0B0]">
              Still deciding? Call{" "}
              <a href={site.phoneHref} className="prose-link">
                {site.phoneDisplay}
              </a>{" "}
              or read more on our{" "}
              <Link href="/contact" className="prose-link">
                contact page
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="cta-heading" className="pb-8 pt-4">
        <div className="section-shell">
          <Reveal>
            <div className="glass-card relative overflow-hidden px-6 py-12 text-center sm:px-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#D88C5A]/15 blur-3xl"
              />
              <p className="eyebrow">Reserve Your Corner</p>
              <h2
                id="cta-heading"
                className="mx-auto mt-4 max-w-2xl font-serif text-3xl leading-tight tracking-editorial sm:text-4xl"
              >
                Your table in Ashiyana is waiting
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#B8C0B0]">
                Walk in any day between 11 AM and 11 PM, or send a booking
                request and our team will confirm on WhatsApp.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link href="/contact" className="btn-primary">
                  Book a Table
                </Link>
                <a href={site.phoneHref} className="btn-secondary">
                  Call {site.phoneDisplay}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <JsonLd data={faqSchema(homeFaqs)} id="faq-schema" />
    </>
  );
}
