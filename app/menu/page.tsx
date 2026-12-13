import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/MotionPrimitives";
import { JsonLd } from "@/components/JsonLd";
import { SectionHeading } from "@/components/SectionHeading";
import { menuCategories, menuNote } from "@/lib/menu";
import { breadcrumbSchema } from "@/lib/schema";
import { baseUrl, site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Menu | Cafe Food in Ashiyana, Lucknow",
  description:
    "Browse the Brew The Heaven menu in Ashiyana, Lucknow: specialty coffee, cold brews, breakfast, Indo-Chinese bites and eggless desserts. See prices.",
  path: "/menu",
  image: {
    url: "/images/signature-cappuccino-latte-art-brew-the-heaven.webp",
    width: 1080,
    height: 1479,
    alt: "Cappuccino with latte art at Brew The Heaven, Ashiyana, Lucknow",
  },
});

const menuSchema = {
  "@context": "https://schema.org",
  "@type": "Menu",
  name: "Brew The Heaven Menu",
  url: `${baseUrl}/menu`,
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

export default function MenuPage() {
  return (
    <>
      <section className="pb-12 pt-28 sm:pt-32 lg:pt-40">
        <div className="section-shell">
          <Reveal>
            <p className="eyebrow">Crafted Daily</p>
            <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.1] tracking-editorial sm:text-5xl">
              The Brew The Heaven Menu — Specialty Coffee &amp; Cafe Food in
              Ashiyana, Lucknow
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#B8C0B0]">
              Five sections, one kitchen. Coffee is ground to order, cold brew
              is steeped overnight, and every plate is cooked after you order.
              Dietary tags sit on each item so you can order quickly.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <nav aria-label="Menu categories" className="mt-8">
              <ul className="flex flex-wrap gap-2">
                {menuCategories.map((category) => (
                  <li key={category.id}>
                    <a
                      href={`#${category.id}`}
                      className="inline-flex min-h-[44px] items-center rounded-full border border-[#C8D1BE]/20 bg-[#1E251E]/55 px-4 text-xs font-medium uppercase tracking-[0.12em] text-[#C8D1BE] backdrop-blur-xl transition hover:border-[#D88C5A]/50 hover:text-[#D88C5A]"
                    >
                      {category.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="glass-card mt-8 flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm leading-relaxed text-[#B8C0B0]">
                Vegetarian kitchen. Eggless items are cooked separately, and the
                dessert counter labels every bake.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="tag-pill">Veg</span>
                <span className="tag-pill tag-pill-eggless">Eggless</span>
                <span className="tag-pill">Contains Egg</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {menuCategories.map((category, categoryIndex) => (
        <section
          key={category.id}
          id={category.id}
          aria-labelledby={`${category.id}-heading`}
          className="scroll-mt-24 py-10 lg:py-14"
        >
          <div className="section-shell">
            <Reveal>
              <div className="flex flex-col gap-3 border-b border-[#C8D1BE]/15 pb-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-script text-2xl text-[#D88C5A]">
                    {category.script}
                  </p>
                  <h2
                    id={`${category.id}-heading`}
                    className="mt-2 font-serif text-3xl tracking-editorial sm:text-4xl"
                  >
                    {category.title}
                  </h2>
                </div>
                <p className="max-w-md text-sm leading-relaxed text-[#B8C0B0]">
                  {category.intro}
                </p>
              </div>
            </Reveal>

            <ul className="mt-8 grid gap-4 md:grid-cols-2">
              {category.items.map((item, index) => (
                <li key={item.name}>
                  <Reveal delay={Math.min(index, 5) * 0.06}>
                    <article
                      className={`glass-card h-full p-5 transition duration-500 hover:-translate-y-1 hover:border-[#D88C5A]/50 hover:shadow-[0_12px_35px_rgba(216,140,90,0.16)] ${
                        item.highlight ? "border-[#D88C5A]/35" : ""
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-serif text-xl leading-snug tracking-editorial">
                          {item.name}
                          {item.highlight ? (
                            <span className="ml-2 align-middle text-[10px] font-sans uppercase tracking-[0.18em] text-[#D88C5A]">
                              House pick
                            </span>
                          ) : null}
                        </h3>
                        <p className="shrink-0 font-sans text-sm text-[#FAF6F0]">
                          {item.price}
                        </p>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#B8C0B0]">
                        {item.description}
                      </p>
                      <ul className="mt-3 flex flex-wrap gap-2">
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
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>

            {categoryIndex === menuCategories.length - 1 ? (
              <Reveal delay={0.1}>
                <p className="mt-8 max-w-3xl text-xs leading-relaxed text-[#B8C0B0]/80">
                  {menuNote}
                </p>
              </Reveal>
            ) : null}
          </div>
        </section>
      ))}

      <section className="py-16">
        <div className="section-shell">
          <Reveal>
            <div className="glass-card flex flex-col items-start gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-10">
              <div>
                <p className="eyebrow">Table for You</p>
                <h2 className="mt-3 font-serif text-2xl tracking-editorial sm:text-3xl">
                  Planning a birthday or a group lunch?
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#B8C0B0]">
                  We arrange eggless cakes, reserved garden tables and set menus
                  for groups of eight or more. Give us two days notice.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className="btn-primary">
                  Book an Event
                </Link>
                <a href={site.phoneHref} className="btn-secondary">
                  Call Us
                </a>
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
    </>
  );
}
