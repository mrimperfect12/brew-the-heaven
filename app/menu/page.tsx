import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/MotionPrimitives";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SectionHeading } from "@/components/SectionHeading";
import { menuCategories, menuNote, signatureDishes } from "@/lib/menu";
import { photos } from "@/lib/images";
import { breadcrumbSchema } from "@/lib/schema";
import { baseUrl, bookingWhatsApp, site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Menu & Prices | Restaurant in Ashiyana, Lucknow | Brew The Heaven",
  description:
    "See the Brew The Heaven menu: specialty coffee, cold brews, all-day breakfast, chilli paneer, Indo-Chinese plates and eggless desserts in Ashiyana, Lucknow. Veg and eggless tags on every item.",
  path: "/menu",
  image: {
    url: "/images/chilli-paneer-wok-brew-the-heaven-lucknow.webp",
    width: 1184,
    height: 880,
    alt: "Chilli paneer served at Brew The Heaven, Ashiyana, Lucknow",
  },
});

const menuSchema = {
  "@context": "https://schema.org",
  "@type": "Menu",
  name: "Brew The Heaven Menu",
  url: `${baseUrl}/menu`,
  inLanguage: "en-IN",
  hasMenuSection: menuCategories.map((category) => ({
    "@type": "MenuSection",
    name: category.title,
    description: category.intro,
    hasMenuItem: category.items.map((item) => ({
      "@type": "MenuItem",
      name: item.name,
      description: item.description,
      suitableForDiet:
        item.tags.includes("Veg") || item.tags.includes("Eggless")
          ? "https://schema.org/VegetarianDiet"
          : undefined,
    })),
  })),
};

function DietMark({ tags }: { tags: string[] }) {
  const eggless = tags.includes("Eggless");
  const containsEgg = tags.includes("Contains Egg");

  return (
    <span
      aria-label={containsEgg ? "Contains egg" : eggless ? "Eggless" : "Vegetarian"}
      className={`inline-block h-3.5 w-3.5 shrink-0 rounded-[2px] border p-[2px] ${
        containsEgg ? "border-burgundy" : "border-sage"
      }`}
    >
      <span
        className={`block h-full w-full rounded-full ${
          containsEgg ? "bg-burgundy" : "bg-sage"
        }`}
      />
    </span>
  );
}

export default function MenuPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-espresso pb-16 pt-36 text-ivory lg:pb-20 lg:pt-44">
        <Image
          src={photos.chilliPaneer.src}
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 -z-10 object-cover opacity-25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-br from-espresso via-espresso/90 to-burgundy/60"
        />
        <div className="section-shell">
          <div className="[&_a]:text-ivory/60 [&_a:hover]:text-gold [&_ol]:text-ivory/50 [&_span]:text-ivory">
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                { name: "Menu", path: "/menu" },
              ]}
            />
          </div>
          <Reveal>
            <p className="eyebrow eyebrow-dark">Crafted Daily</p>
            <h1 className="mt-6 max-w-4xl font-serif text-[2.6rem] leading-[1.02] text-ivory sm:text-[3.6rem] lg:text-[4.25rem]">
              The menu at Brew The Heaven,{" "}
              <em className="italic text-gold">Ashiyana, Lucknow</em>
            </h1>
            <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-ivory/65">
              Five sections, one kitchen. Coffee is ground to order, cold brew
              is steeped overnight, and every plate is cooked after you order.
              Dietary tags sit on each item so you can order quickly.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory/50">
              <span className="inline-flex items-center gap-2">
                <span className="inline-block h-3.5 w-3.5 rounded-[2px] border border-sage/70 p-[2px]">
                  <span className="block h-full w-full rounded-full bg-sage" />
                </span>
                Vegetarian
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="inline-block h-3.5 w-3.5 rounded-[2px] border border-gold p-[2px]">
                  <span className="block h-full w-full rounded-full bg-gold" />
                </span>
                Eggless bake
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="inline-block h-3.5 w-3.5 rounded-[2px] border border-burgundy p-[2px]">
                  <span className="block h-full w-full rounded-full bg-burgundy" />
                </span>
                Contains egg
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="sticky top-[4.25rem] z-30 border-b border-espresso/10 bg-ivory/85 backdrop-blur-xl md:top-[4.75rem]">
        <div className="section-shell flex gap-2 overflow-x-auto py-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {menuCategories.map((category) => (
            <a
              key={category.id}
              href={`#${category.id}`}
              className="inline-flex min-h-[40px] shrink-0 items-center whitespace-nowrap rounded-full border border-espresso/10 bg-white/50 px-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-espresso/70 transition hover:border-burgundy/40 hover:text-burgundy"
            >
              {category.title}
            </a>
          ))}
        </div>
      </div>

      <section aria-label="Signature dishes" className="py-16 lg:py-20">
        <div className="section-shell">
          <Reveal>
            <SectionHeading
              eyebrow="House Signatures"
              title={
                <>
                  Start with{" "}
                  <em className="italic text-burgundy">these four</em>
                </>
              }
              description="The plates and pours the kitchen sends out most often. Each one is on the menu below."
              align="left"
            />
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {signatureDishes.map((dish, index) => {
              const photo = photos[dish.imageKey];
              return (
                <Reveal key={dish.name} delay={index * 0.06}>
                  <article className="group glass-card h-full overflow-hidden transition duration-700 hover:-translate-y-1 hover:shadow-lift">
                    <div className="overflow-hidden">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 300px"
                        className="h-44 w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-sage">
                        {dish.category}
                      </p>
                      <h3 className="mt-2 font-serif text-xl leading-snug">
                        {dish.name}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-muted">
                        {dish.detail}
                      </p>
                      <p className="mt-3 text-sm font-medium text-burgundy">
                        {dish.price}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {menuCategories.map((category, categoryIndex) => (
        <section
          key={category.id}
          id={category.id}
          aria-labelledby={`${category.id}-heading`}
          className="scroll-mt-40 py-10 lg:py-14"
        >
          <div className="section-shell">
            <Reveal>
              <div className="grid gap-4 border-t border-espresso/15 pt-8 sm:grid-cols-[1fr_auto] sm:items-end">
                <div>
                  <p className="font-serif text-xl italic text-gold">
                    {category.script}
                  </p>
                  <h2
                    id={`${category.id}-heading`}
                    className="mt-2 font-serif text-[2rem] tracking-editorial sm:text-[2.6rem]"
                  >
                    {category.title}
                  </h2>
                </div>
                <p className="max-w-md text-[13px] leading-relaxed text-muted sm:text-right">
                  {category.intro}
                </p>
              </div>
            </Reveal>

            <ul className="mt-8 grid gap-x-10 gap-y-0 md:grid-cols-2">
              {category.items.map((item, index) => (
                <li key={item.name}>
                  <Reveal delay={Math.min(index, 5) * 0.04}>
                    <article className="group border-b border-espresso/10 py-5 transition duration-500 hover:border-gold/60">
                      <div className="flex items-start justify-between gap-6">
                        <div className="flex items-start gap-3">
                          <span className="mt-2.5">
                            <DietMark tags={item.tags} />
                          </span>
                          <div>
                            <h3 className="font-serif text-[1.4rem] leading-snug transition group-hover:text-burgundy">
                              {item.name}
                              {item.highlight ? (
                                <span className="ml-2 align-middle font-sans text-[9px] font-semibold uppercase tracking-[0.18em] text-gold">
                                  House pick
                                </span>
                              ) : null}
                            </h3>
                            <p className="mt-1.5 max-w-lg text-[13px] leading-relaxed text-muted">
                              {item.description}
                            </p>
                            <ul className="mt-2 flex flex-wrap gap-2">
                              {item.tags.map((tag) => (
                                <li
                                  key={tag}
                                  className={`tag-pill ${
                                    tag === "Eggless" ? "tag-pill-eggless" : ""
                                  }`}
                                >
                                  {tag}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                        <p className="shrink-0 pt-1 text-sm font-medium text-espresso">
                          {item.price}
                        </p>
                      </div>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>

            {categoryIndex === menuCategories.length - 1 ? (
              <Reveal delay={0.1}>
                <p className="mt-8 max-w-3xl text-xs leading-relaxed text-muted/80">
                  {menuNote}
                </p>
              </Reveal>
            ) : null}
          </div>
        </section>
      ))}

      <section className="py-16 lg:py-20">
        <div className="section-shell">
          <Reveal>
            <div className="relative isolate overflow-hidden rounded-[2rem] bg-espresso p-8 text-ivory sm:p-12">
              <Image
                src={photos.breakfast.src}
                alt=""
                aria-hidden="true"
                fill
                sizes="100vw"
                className="absolute inset-0 -z-10 object-cover opacity-20"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-gradient-to-r from-espresso/95 via-espresso/85 to-burgundy/50"
              />
              <div className="flex flex-col items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="eyebrow eyebrow-dark">Plan a Table</p>
                  <h2 className="mt-4 max-w-xl font-serif text-[1.9rem] leading-tight text-ivory sm:text-[2.6rem]">
                    A birthday, a group lunch or{" "}
                    <em className="italic text-gold">all eight of you?</em>
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-ivory/60">
                    We arrange eggless cakes, reserved garden tables and set
                    menus for groups of eight or more. Two days notice please.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="btn-primary bg-gold text-espresso hover:bg-ivory"
                  >
                    Book an Event
                  </Link>
                  <a href={site.phoneHref} className="btn-ghost-light">
                    Call Us
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Menu", path: "/menu" },
        ])}
        id="menu-breadcrumb"
      />
      <JsonLd data={menuSchema} id="menu-schema" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Menu — Brew The Heaven",
          url: `${baseUrl}/menu`,
          isPartOf: { "@id": `${baseUrl}/#restaurant` },
          about: { "@id": `${baseUrl}/#restaurant` },
          speakable: {
            "@type": "SpeakableSpecification",
            cssSelector: ["h1", "#artisanal-bites-heading"],
          },
          potentialAction: {
            "@type": "ReserveAction",
            target: `${baseUrl}/contact`,
          },
        }}
        id="menu-page-schema"
      />
      <p className="sr-only">
        <a href={bookingWhatsApp}>Book a table on WhatsApp</a>
      </p>
    </>
  );
}
