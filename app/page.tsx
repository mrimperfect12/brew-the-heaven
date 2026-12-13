import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HeroReveal, Reveal } from "@/components/MotionPrimitives";
import { ParallaxImage } from "@/components/ParallaxImage";
import { SectionHeading } from "@/components/SectionHeading";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ImageMarquee } from "@/components/ImageMarquee";
import { JsonLd } from "@/components/JsonLd";
import { heroImage, photos } from "@/lib/images";
import { menuCategories, signatureDishes } from "@/lib/menu";
import { faqSchema, homeFaqs } from "@/lib/schema";
import { bookingWhatsApp, site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Best Restaurant in Ashiyana, Lucknow | Brew The Heaven",
  description:
    "Brew The Heaven is an all-day restaurant and garden cafe near Khazana Market, Ashiyana, Lucknow. Specialty coffee, North Indian plates, Indo-Chinese wok dishes and eggless desserts. Open daily 11 AM to 11 PM. Call +91 87557 00409.",
  path: "/",
});

const promises = [
  {
    title: "Coffee with a source",
    detail:
      "Arabica from Chikmagalur and Coorg, roasted in small batches and ground to order.",
  },
  {
    title: "Open 11 AM to 11 PM",
    detail:
      "Every day of the week. The kitchen closes at 10:30 PM, so the last order lands hot.",
  },
  {
    title: "A table for any hour",
    detail:
      "Quiet corners with plug points by day, a garden with fairy lights after sunset.",
  },
  {
    title: "Eggless, clearly marked",
    detail:
      "Every plate carries a Veg, Eggless or Contains Egg tag. Cakes need two days notice.",
  },
];

const experiences = [
  {
    title: "The mural room",
    detail:
      "Air conditioned, wide tables and plug points along the wall. Best for laptop work from 11 AM to 4 PM.",
  },
  {
    title: "The chai garden",
    detail:
      "Gravel paths, a swing seat, the Buddha statue and the bamboo chai counter. Best after sunset.",
  },
  {
    title: "The library corner",
    detail:
      "A boat-shaped bookshelf and a quiet green wall. The calmest seat in the house, all afternoon.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <ParallaxImage
            src={heroImage.src}
            alt={heroImage.alt}
            width={heroImage.width}
            height={heroImage.height}
            priority
            sizes="100vw"
            className="h-full w-full"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-espresso/90 via-espresso/60 to-espresso/95" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(100,31,50,0.5),transparent_60%)]" />
        </div>

        <div className="section-shell flex w-full flex-col gap-12 pb-16 pt-36 lg:pb-24 lg:pt-40">
          <div className="grid items-end gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <HeroReveal>
                <p className="eyebrow eyebrow-dark">Cafe &amp; Kitchen · Ashiyana</p>
              </HeroReveal>

              <HeroReveal delay={0.1}>
                <h1 className="mt-6 max-w-3xl font-serif text-[2.9rem] leading-[0.98] text-ivory sm:text-[4rem] lg:text-[4.75rem]">
                  A garden table in Ashiyana,{" "}
                  <em className="italic text-gold">set for the slow hours.</em>
                </h1>
              </HeroReveal>

              <HeroReveal delay={0.2}>
                <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-ivory/70 sm:text-base">
                  Brew The Heaven is the all-day restaurant and garden cafe near
                  Khazana Market Chauraha. Specialty coffee, North Indian
                  plates, wok-fired Indo-Chinese and eggless bakes, served in a
                  room that feels far from the road.
                </p>
              </HeroReveal>

              <HeroReveal delay={0.3}>
                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact"
                    className="btn-primary bg-gold text-espresso hover:bg-ivory hover:text-espresso"
                  >
                    Reserve a Table
                  </Link>
                  <Link href="/menu" className="btn-ghost-light">
                    Explore the Menu
                  </Link>
                  <a
                    href={site.phoneHref}
                    className="px-2 py-3 text-[12px] font-medium uppercase tracking-[0.16em] text-ivory/60 underline decoration-ivory/25 underline-offset-4 transition hover:text-gold"
                  >
                    Call {site.phoneDisplay}
                  </a>
                </div>
              </HeroReveal>
            </div>

            <HeroReveal delay={0.4}>
              <div className="glass-card-dark max-w-sm p-7 lg:ml-auto">
                <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-gold">
                  Today at the cafe
                </p>
                <p className="mt-4 font-serif text-[2rem] leading-none text-ivory">
                  11:00 <span className="text-ivory/40">—</span> 23:00
                </p>
                <p className="mt-2 text-sm text-ivory/60">
                  Open all seven days · Kitchen till 10:30 PM
                </p>
                <div className="my-5 h-px w-full bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
                <address className="not-italic text-sm leading-relaxed text-ivory/70">
                  {site.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
                <div className="mt-5 flex items-center justify-between gap-4">
                  <p className="text-sm text-ivory/70">
                    <span className="font-serif text-xl text-gold">
                      {site.rating.value}
                    </span>{" "}
                    / 5 · {site.rating.count} Google reviews
                  </p>
                  <a
                    href={site.googleReviewsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Read Brew The Heaven reviews on Google"
                    className="grid h-10 w-10 place-items-center rounded-full border border-gold/50 text-gold transition hover:bg-gold hover:text-espresso"
                  >
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </HeroReveal>
          </div>

          <div className="grid gap-4 border-t border-white/15 pt-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-ivory/50 sm:grid-cols-3">
            <p>Specialty coffee · North Indian · Indo-Chinese</p>
            <p className="sm:text-center">Vegetarian &amp; eggless options marked</p>
            <p className="sm:text-right">Near Khazana Market, Sector L</p>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-8 hidden justify-center lg:flex"
        >
          <div className="flex flex-col items-center gap-3 text-ivory/50">
            <span className="text-[9px] font-semibold uppercase tracking-[0.32em]">
              Scroll
            </span>
            <span className="relative block h-12 w-px overflow-hidden bg-ivory/20">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2.4s_ease-in-out_infinite] bg-gold" />
            </span>
          </div>
        </div>
      </section>

      <section aria-labelledby="intro-heading" className="py-20 lg:py-28">
        <div className="section-shell grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">The House</p>
            <h2
              id="intro-heading"
              className="mt-5 max-w-xl font-serif text-[2.1rem] leading-[1.05] tracking-editorial sm:text-[2.9rem]"
            >
              Coffee in the morning.{" "}
              <em className="italic text-burgundy">Tandoor and wok</em> after
              sunset.
            </h2>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted">
              Brew The Heaven opened in Sector L, LDA Colony, with one idea:
              give Ashiyana a room where the coffee is serious and the pace is
              not. The old house stayed, the garden was planted, and the grain
              store became the library corner.
            </p>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
              Morning light fills the mural room. By evening the chai gate is
              strung with fairy lights and the wok takes over. Between the two,
              students, remote workers and families share the same tables.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/about" className="btn-primary">
                Our Story
              </Link>
              <Link href="/gallery" className="btn-secondary">
                See the Space
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative">
              <div className="grid grid-cols-5 gap-4">
                <div className="col-span-3 overflow-hidden rounded-[1.75rem] border border-white/70 shadow-glass">
                  <Image
                    src={photos.latte.src}
                    alt={photos.latte.alt}
                    width={photos.latte.width}
                    height={photos.latte.height}
                    sizes="(max-width: 1024px) 55vw, 300px"
                    className="h-[22rem] w-full object-cover transition duration-700 hover:scale-105 sm:h-[28rem]"
                  />
                </div>
                <div className="col-span-2 mt-12 overflow-hidden rounded-[1.75rem] border border-white/70 shadow-glass">
                  <Image
                    src={photos.garden.src}
                    alt={photos.garden.alt}
                    width={photos.garden.width}
                    height={photos.garden.height}
                    sizes="(max-width: 1024px) 38vw, 210px"
                    className="h-[18rem] w-full object-cover transition duration-700 hover:scale-105 sm:h-[23rem]"
                  />
                </div>
              </div>
              <div className="glass-card absolute -bottom-6 left-4 right-8 flex items-center justify-between gap-4 px-5 py-4 sm:left-8 sm:right-auto sm:w-[19rem]">
                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-sage">
                    The garden
                  </p>
                  <p className="mt-1 font-serif text-lg italic text-espresso">
                    Open till eleven, every night
                  </p>
                </div>
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Brew The Heaven in Google Maps"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/60 text-burgundy transition hover:bg-burgundy hover:text-ivory"
                >
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="promise-heading" className="pb-20 lg:pb-24">
        <div className="section-shell">
          <h2 id="promise-heading" className="sr-only">
            Why Brew The Heaven is a preferred restaurant in Ashiyana, Lucknow
          </h2>
          <div className="grid gap-px overflow-hidden rounded-[1.75rem] border border-espresso/10 bg-espresso/10 sm:grid-cols-2 lg:grid-cols-4">
            {promises.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.07}>
                <article className="h-full bg-cream/80 p-7 backdrop-blur-sm transition duration-500 hover:bg-white/70">
                  <p className="font-serif text-sm italic text-gold">
                    0{index + 1}
                  </p>
                  <h3 className="mt-4 font-serif text-[1.35rem] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">
                    {item.detail}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ImageMarquee
        photos={[photos.interior, photos.latte, photos.paneerTikka, photos.garden, photos.brownie, photos.chaiGate, photos.breakfast, photos.library]}
        label="A look inside Brew The Heaven, Ashiyana"
      />

      <section aria-labelledby="signatures-heading" className="py-20 lg:py-28">
        <div className="section-shell">
          <Reveal>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading
                eyebrow="Signatures"
                title={
                  <>
                    The plates people come back{" "}
                    <em className="italic text-burgundy">for</em>
                  </>
                }
                description="Four orders our regulars repeat. The full menu runs across five sections, from espresso to the dessert counter."
                align="left"
                headingId="signatures-heading"
              />
              <Link
                href="/menu"
                className="btn-secondary shrink-0 self-start lg:self-auto"
              >
                Full Menu
              </Link>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {signatureDishes.map((dish, index) => {
              const photo = photos[dish.imageKey];
              const wide = index === 0 || index === signatureDishes.length - 1;
              return (
                <Reveal
                  key={dish.name}
                  delay={index * 0.08}
                  className={wide ? "md:col-span-2" : ""}
                >
                  <article
                    className={`group glass-card flex h-full flex-col overflow-hidden transition duration-700 hover:-translate-y-1 hover:shadow-lift ${
                      wide ? "md:flex-row" : ""
                    }`}
                  >
                    <div
                      className={`relative overflow-hidden ${
                        wide ? "md:w-[54%]" : ""
                      }`}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        sizes={
                          wide
                            ? "(max-width: 768px) 92vw, 620px"
                            : "(max-width: 768px) 92vw, 480px"
                        }
                        className={`w-full object-cover transition duration-700 group-hover:scale-[1.04] ${
                          wide ? "h-64 md:h-full" : "h-56 sm:h-64"
                        }`}
                      />
                      <span className="absolute left-5 top-5 rounded-full bg-espresso/70 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-ivory backdrop-blur-md">
                        {dish.category}
                      </span>
                    </div>
                    <div
                      className={`flex flex-1 flex-col justify-between gap-5 p-6 sm:p-8 ${
                        wide ? "md:max-w-[26rem]" : ""
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <h3 className="font-serif text-[1.7rem] leading-tight tracking-editorial">
                            {dish.name}
                          </h3>
                          <p className="shrink-0 pt-2 text-sm font-medium text-burgundy">
                            {dish.price}
                          </p>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-muted">
                          {dish.detail}
                        </p>
                      </div>
                      <Link
                        href="/menu"
                        className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-espresso transition group-hover:text-burgundy"
                      >
                        On the menu
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-500 group-hover:translate-x-1"
                        >
                          →
                        </span>
                      </Link>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="menu-heading"
        className="relative overflow-hidden bg-espresso py-20 text-ivory lg:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_10%_10%,rgba(197,164,109,0.14),transparent_55%),radial-gradient(ellipse_at_90%_90%,rgba(100,31,50,0.35),transparent_55%)]"
        />
        <div className="section-shell relative grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="The Menu"
              title={
                <>
                  Five sections.{" "}
                  <em className="italic text-gold">One kitchen.</em>
                </>
              }
              description="Ground to order, steeped overnight, wok-fired on request. Start with a coffee, stay for the paneer."
              align="left"
              tone="dark"
              headingId="menu-heading"
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/menu"
                className="btn-primary bg-gold text-espresso hover:bg-ivory"
              >
                Browse the Menu
              </Link>
              <a
                href={bookingWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-light"
              >
                Order on WhatsApp
              </a>
            </div>
          </Reveal>

          <div>
            {menuCategories.map((category, index) => (
              <Reveal key={category.id} delay={index * 0.05}>
                <Link
                  href={`/menu#${category.id}`}
                  className="group flex items-center justify-between gap-6 border-b border-white/10 py-5 transition first:border-t first:border-white/10 hover:border-gold/50"
                >
                  <div className="flex items-baseline gap-5">
                    <span className="font-serif text-sm italic text-gold/70">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-serif text-[1.55rem] leading-snug text-ivory transition group-hover:text-gold">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-[12px] uppercase tracking-[0.18em] text-ivory/40">
                        {category.items.length} plates &amp; pours
                      </p>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="text-gold transition-transform duration-500 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="picks-heading" className="py-20 lg:py-28">
        <div className="section-shell">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <Reveal>
              <SectionHeading
                eyebrow="From the Pass"
                title={
                  <>
                    Recommended{" "}
                    <em className="italic text-burgundy">tonight</em>
                  </>
                }
                description="Three orders the kitchen sends out most often after six. Ask for them together and the table shares well."
                align="left"
                headingId="picks-heading"
              />
              <p className="mt-8 font-serif text-lg italic text-muted">
                — The kitchen at Brew The Heaven
              </p>
            </Reveal>

            <div className="grid gap-4">
              {[
                {
                  name: "Chilli Paneer",
                  note: "High flame, soy-chilli glaze, sesame on top. Order it with the garlic bread.",
                  price: "₹ —",
                },
                {
                  name: "BTH Special Cold Coffee",
                  note: "Blended thick with ice cream, cocoa rim. The reason the afternoon rush starts at four.",
                  price: "₹ —",
                },
                {
                  name: "Eggless Belgian Brownie",
                  note: "Warm centre, vanilla scoop. Add a second scoop for a table of three.",
                  price: "₹ —",
                },
              ].map((pick, index) => (
                <Reveal key={pick.name} delay={index * 0.08}>
                  <div className="glass-card group flex items-center justify-between gap-5 p-6 transition duration-500 hover:border-gold/60 hover:shadow-gold">
                    <div className="flex items-baseline gap-5">
                      <span className="font-serif text-lg italic text-gold">
                        0{index + 1}
                      </span>
                      <div>
                        <h3 className="font-serif text-[1.45rem] leading-snug">
                          {pick.name}
                        </h3>
                        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                          {pick.note}
                        </p>
                      </div>
                    </div>
                    <p className="shrink-0 text-sm font-medium text-burgundy">
                      {pick.price}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="space-heading" className="py-20 lg:py-28">
        <div className="section-shell">
          <Reveal>
            <SectionHeading
              eyebrow="The Space"
              title={
                <>
                  Two rooms, a garden and a chai gate.{" "}
                  <em className="italic text-burgundy">Pick by mood.</em>
                </>
              }
              description="Laptop and plug point inside, conversation and fairy lights outside. The same kitchen serves both."
              headingId="space-heading"
            />
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <Reveal>
              <figure className="group relative overflow-hidden rounded-[1.75rem] border border-white/70 shadow-glass">
                <Image
                  src={photos.interior.src}
                  alt={photos.interior.alt}
                  width={photos.interior.width}
                  height={photos.interior.height}
                  sizes="(max-width: 1024px) 92vw, 640px"
                  className="h-[24rem] w-full object-cover transition duration-700 group-hover:scale-[1.03] sm:h-[32rem]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/90 to-transparent p-7 pt-16">
                  <p className="font-serif text-2xl text-ivory">
                    The mural room, by day
                  </p>
                  <p className="mt-1 text-sm text-ivory/60">
                    Warm light, wide tables, the quiet sound of the grinder.
                  </p>
                </figcaption>
              </figure>
            </Reveal>

            <div className="flex flex-col gap-6">
              <Reveal delay={0.08}>
                <div className="overflow-hidden rounded-[1.75rem] border border-white/70 shadow-glass">
                  <Image
                    src={photos.chaiGate.src}
                    alt={photos.chaiGate.alt}
                    width={photos.chaiGate.width}
                    height={photos.chaiGate.height}
                    sizes="(max-width: 1024px) 92vw, 440px"
                    className="h-56 w-full object-cover transition duration-700 hover:scale-[1.03] sm:h-64"
                  />
                </div>
              </Reveal>
              <Reveal delay={0.14}>
                <div className="glass-card flex-1 p-7">
                  <dl className="space-y-5">
                    {experiences.map((room) => (
                      <div key={room.title} className="border-b border-espresso/10 pb-4 last:border-b-0 last:pb-0">
                        <dt className="font-serif text-xl">{room.title}</dt>
                        <dd className="mt-1 text-[13px] leading-relaxed text-muted">
                          {room.detail}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="reviews-heading" className="pb-20 lg:pb-28">
        <div className="section-shell">
          <Reveal>
            <div className="glass-card grid gap-10 p-8 sm:p-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
              <div>
                <p className="eyebrow">Guest Reviews</p>
                <p className="mt-5 font-serif text-[5rem] leading-none text-espresso">
                  {site.rating.value}
                  <span className="ml-2 text-xl text-muted">/ 5</span>
                </p>
                <div
                  aria-label={`Rated ${site.rating.value} out of 5`}
                  className="mt-3 flex gap-1 text-gold"
                >
                  {Array.from({ length: 5 }).map((_, index) => (
                    <svg
                      key={index}
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z" />
                    </svg>
                  ))}
                </div>
                <p className="mt-3 text-sm text-muted">
                  From {site.rating.count} reviews on the Google Business
                  Profile.
                </p>
              </div>

              <div>
                <h2
                  id="reviews-heading"
                  className="max-w-lg font-serif text-[1.9rem] leading-tight sm:text-[2.4rem]"
                >
                  Read what Ashiyana says before you book.
                </h2>
                <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted">
                  We do not publish rewritten reviews here. Every rating and
                  comment lives on our Google listing, written by guests who
                  walked in from Sector L, Sector M and Khazana Market.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={site.googleReviewsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Read Reviews on Google
                  </a>
                  <a
                    href={site.googleReviewsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    Write a Review
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="visit-heading" className="pb-20 lg:pb-28">
        <div className="section-shell">
          <Reveal>
            <div className="glass-card grid gap-10 overflow-hidden p-6 sm:p-10 lg:grid-cols-[1fr_1fr]">
              <div>
                <p className="eyebrow">Visit Us</p>
                <h2
                  id="visit-heading"
                  className="mt-4 font-serif text-[2rem] leading-tight sm:text-[2.6rem]"
                >
                  Find us in Sector L,{" "}
                  <em className="italic text-burgundy">one turn from Khazana Market.</em>
                </h2>
                <address className="mt-6 not-italic text-[15px] leading-relaxed text-muted">
                  {site.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>

                <dl className="mt-7 space-y-3 text-sm">
                  <div className="flex justify-between gap-4 border-b border-espresso/10 pb-3">
                    <dt className="text-muted">Monday to Sunday</dt>
                    <dd className="font-medium text-espresso">11:00 AM – 11:00 PM</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-espresso/10 pb-3">
                    <dt className="text-muted">Kitchen last order</dt>
                    <dd className="font-medium text-espresso">10:30 PM</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">Phone / WhatsApp</dt>
                    <dd>
                      <a href={site.phoneHref} className="font-medium text-burgundy">
                        {site.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </dl>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  <a
                    href={site.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Get Directions
                  </a>
                  <a href={site.phoneHref} className="btn-secondary">
                    Call the Cafe
                  </a>
                </div>
              </div>

              <div className="overflow-hidden rounded-[1.25rem] border border-white/80">
                <iframe
                  title="Google Map showing Brew The Heaven at 263 Plot 1A, LDA Colony Sector L, Ashiyana, Lucknow"
                  src={site.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[22rem] w-full border-0 lg:h-full lg:min-h-[28rem]"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="pb-20 lg:pb-28">
        <div className="section-shell max-w-4xl">
          <Reveal>
            <SectionHeading
              eyebrow="Good to Know"
              title={
                <>
                  Questions before{" "}
                  <em className="italic text-burgundy">you arrive</em>
                </>
              }
              description="Address, hours, bookings, eggless desserts, work-friendly seating and parking, answered plainly."
              headingId="faq-heading"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <FaqAccordion faqs={homeFaqs} />
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-10 text-center text-sm text-muted">
              Still deciding? Call{" "}
              <a href={site.phoneHref} className="prose-link">
                {site.phoneDisplay}
              </a>{" "}
              or read the{" "}
              <Link href="/contact" className="prose-link">
                contact page
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="cta-heading" className="pb-6">
        <div className="section-shell">
          <Reveal>
            <div className="relative isolate overflow-hidden rounded-[2rem] bg-espresso px-6 py-16 text-center sm:px-12 lg:py-20">
              <Image
                src={photos.garden.src}
                alt=""
                aria-hidden="true"
                fill
                sizes="100vw"
                className="absolute inset-0 -z-10 object-cover opacity-25"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-gradient-to-br from-espresso/95 to-burgundy/60"
              />
              <p className="eyebrow eyebrow-dark sm:justify-center">Reserve Your Corner</p>
              <h2
                id="cta-heading"
                className="mx-auto mt-5 max-w-2xl font-serif text-[2.1rem] leading-[1.05] text-ivory sm:text-[3rem]"
              >
                Your table in Ashiyana is{" "}
                <em className="italic text-gold">waiting.</em>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-ivory/65">
                Walk in any day between 11 AM and 11 PM, or send a booking
                request and our team confirms your table on WhatsApp.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <Link
                  href="/contact"
                  className="btn-primary bg-gold text-espresso hover:bg-ivory"
                >
                  Book a Table
                </Link>
                <a
                  href={bookingWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-light"
                >
                  WhatsApp {site.phoneDisplay}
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
