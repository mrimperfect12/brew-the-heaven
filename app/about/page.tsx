import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/MotionPrimitives";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SectionHeading } from "@/components/SectionHeading";
import { photos } from "@/lib/images";
import { breadcrumbSchema } from "@/lib/schema";
import { bookingWhatsApp, site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Our Story | Restaurant & Cafe in Ashiyana, Lucknow | Brew The Heaven",
  description:
    "The story of Brew The Heaven, an all-day restaurant and garden cafe near Khazana Market Chauraha, Ashiyana, Lucknow. Sourced coffee, a hygiene-first kitchen and rooms built for slow hours.",
  path: "/about",
});

const values = [
  {
    title: "Coffee with a source",
    detail:
      "We buy arabica from Chikmagalur and Coorg estates, roast in small batches every fortnight, and record the roast date on every bag that reaches the bar.",
  },
  {
    title: "Hygiene as a standard",
    detail:
      "Kitchen staff work to a daily cleaning checklist, dairy is stored at 4°C, and the dessert counter is sealed and date-labelled. FSSAI licensed kitchen.",
  },
  {
    title: "A room for everyone",
    detail:
      "Students, remote workers, families and late-evening groups share the same floor. We keep the library corner quiet and the garden open for conversation.",
  },
  {
    title: "Fair prices, real portions",
    detail:
      "A cafe in Ashiyana should be affordable for the neighbourhood that keeps it running. Plates are sized for sharing, not for photographs.",
  },
];

const preparation = [
  {
    title: "The bar",
    detail:
      "Espresso is dialled in twice a day because Lucknow humidity moves the grind. Filter and cold brew come from the same fresh crop, and decaf has its own grinder.",
  },
  {
    title: "The tandoor and wok",
    detail:
      "Paneer is cut fresh each morning. The wok runs on a high flame, one order at a time, so the capsicum stays crisp and the glaze never turns watery.",
  },
  {
    title: "The bake counter",
    detail:
      "Eggless bakes are mixed in a separate bowl and labelled on the counter. Celebration cakes need two days notice, because they are baked to order.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="pb-14 pt-32 lg:pb-20 lg:pt-40">
        <div className="section-shell">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "About", path: "/about" },
            ]}
          />
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
            <Reveal>
              <p className="eyebrow">Our Story</p>
              <h1 className="mt-6 max-w-2xl font-serif text-[2.6rem] leading-[1.02] sm:text-[3.6rem] lg:text-[4.1rem]">
                An old house in Sector L,{" "}
                <em className="italic text-burgundy">turned into a table for the neighbourhood.</em>
              </h1>
              <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-muted">
                Brew The Heaven is a garden cafe and all-day kitchen at 263, Plot
                1A, LDA Colony, near Khazana Market Chauraha. We kept the house,
                planted the garden and built a room that feels like a
                friend&rsquo;s verandah, at prices the neighbourhood can use
                every week.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/menu" className="btn-primary">
                  See the Menu
                </Link>
                <Link href="/gallery" className="btn-secondary">
                  View the Gallery
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="relative">
                <div className="overflow-hidden rounded-[2rem] border border-white/70 shadow-glass">
                  <Image
                    src={photos.ceiling.src}
                    alt={photos.ceiling.alt}
                    width={photos.ceiling.width}
                    height={photos.ceiling.height}
                    priority
                    sizes="(max-width: 1024px) 92vw, 520px"
                    className="h-[26rem] w-full object-cover sm:h-[34rem]"
                  />
                </div>
                <div className="glass-card absolute -bottom-6 -left-3 px-5 py-4 sm:-left-8">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.26em] text-sage">
                    The main hall
                  </p>
                  <p className="mt-1 font-serif text-lg italic">
                    Woven light over dark wood
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="philosophy-heading" className="py-16 lg:py-24">
        <div className="section-shell">
          <Reveal>
            <SectionHeading
              eyebrow="What We Hold To"
              title={
                <>
                  Four standards we{" "}
                  <em className="italic text-burgundy">do not trade away</em>
                </>
              }
              description="These are the rules the kitchen and the bar open with each morning."
              headingId="philosophy-heading"
            />
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.07}>
                <article className="glass-card h-full p-7 transition duration-700 hover:-translate-y-1 hover:border-gold/60 hover:shadow-gold">
                  <p className="font-serif text-sm italic text-gold">
                    0{index + 1}
                  </p>
                  <h3 className="mt-3 font-serif text-[1.5rem] tracking-editorial">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {value.detail}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="preparation-heading" className="py-16 lg:py-24">
        <div className="section-shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-[1.75rem] border border-white/70 shadow-glass">
                <Image
                  src={photos.latte.src}
                  alt={photos.latte.alt}
                  width={photos.latte.width}
                  height={photos.latte.height}
                  sizes="(max-width: 1024px) 45vw, 280px"
                  className="h-[20rem] w-full object-cover transition duration-700 hover:scale-105 sm:h-[25rem]"
                />
              </div>
              <div className="mt-10 overflow-hidden rounded-[1.75rem] border border-white/70 shadow-glass">
                <Image
                  src={photos.paneerTikka.src}
                  alt={photos.paneerTikka.alt}
                  width={photos.paneerTikka.width}
                  height={photos.paneerTikka.height}
                  sizes="(max-width: 1024px) 45vw, 280px"
                  className="h-[20rem] w-full object-cover transition duration-700 hover:scale-105 sm:h-[25rem]"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="eyebrow">In the Kitchen</p>
            <h2
              id="preparation-heading"
              className="mt-5 font-serif text-[2rem] leading-[1.06] sm:text-[2.8rem]"
            >
              Ground to order.{" "}
              <em className="italic text-burgundy">Cooked after you ask.</em>
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted">
              Nothing here is held under a lamp. The coffee is weighed and
              ground for each cup, the paneer is cut the same morning, and the
              wok only starts when the order reaches the pass.
            </p>
            <dl className="mt-8 space-y-5">
              {preparation.map((item) => (
                <div key={item.title} className="border-l border-gold/50 pl-5">
                  <dt className="font-serif text-xl">{item.title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-muted">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="atmosphere-heading" className="py-16 lg:py-24">
        <div className="section-shell">
          <Reveal>
            <SectionHeading
              eyebrow="The Space"
              title={
                <>
                  Work-friendly by day,{" "}
                  <em className="italic text-burgundy">hangout cafe by night</em>
                </>
              }
              description="Two rooms, a garden and a chai gate. Choose by mood: laptop and plug point inside, conversation and fairy lights outside."
              headingId="atmosphere-heading"
            />
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Reveal>
              <article className="glass-card h-full overflow-hidden">
                <Image
                  src={photos.interior.src}
                  alt={photos.interior.alt}
                  width={photos.interior.width}
                  height={photos.interior.height}
                  sizes="(max-width: 768px) 92vw, 560px"
                  className="h-64 w-full object-cover transition duration-700 hover:scale-105"
                />
                <div className="p-7">
                  <h3 className="font-serif text-[1.6rem] tracking-editorial">
                    The mural room
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    Air conditioned, wide tables, plug points along the wall and
                    the mural painted by a Lucknow artist. Best for laptop work
                    from 11 AM to 4 PM.
                  </p>
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.1}>
              <article className="glass-card h-full overflow-hidden">
                <Image
                  src={photos.chaiGate.src}
                  alt={photos.chaiGate.alt}
                  width={photos.chaiGate.width}
                  height={photos.chaiGate.height}
                  sizes="(max-width: 768px) 92vw, 560px"
                  className="h-64 w-full object-cover transition duration-700 hover:scale-105"
                />
                <div className="p-7">
                  <h3 className="font-serif text-[1.6rem] tracking-editorial">
                    The chai garden
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    Gravel paths, a swing seat, the Buddha statue and the bamboo
                    chai counter. Best after sunset, and for birthdays.
                  </p>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="chef-heading" className="py-16 lg:py-24">
        <div className="section-shell">
          <Reveal>
            <div className="glass-card grid gap-8 p-8 sm:p-12 lg:grid-cols-[auto_1fr] lg:items-center">
              <p
                aria-hidden="true"
                className="font-serif text-[5rem] leading-none text-gold"
              >
                &ldquo;
              </p>
              <div>
                <h2
                  id="chef-heading"
                  className="font-serif text-[1.8rem] leading-snug sm:text-[2.3rem]"
                >
                  &ldquo;A plate should taste of the hour it was cooked in,{" "}
                  <em className="italic text-burgundy">not the night before.</em>&rdquo;
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  A note from the kitchen team at Brew The Heaven. Our chef
                  profile is being written with the team; ask at the counter and
                  we will tell you who cooked your plate.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-8 lg:py-12">
        <div className="section-shell">
          <Reveal>
            <div className="flex flex-col items-start gap-6 rounded-[2rem] border border-espresso/10 bg-cream/70 p-8 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between sm:p-10">
              <div>
                <p className="eyebrow">Come In</p>
                <h2 className="mt-3 font-serif text-[1.8rem] tracking-editorial sm:text-[2.2rem]">
                  We are open every day, 11 AM to 11 PM
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                  {site.fullAddress}. Phone or WhatsApp {site.phoneDisplay}.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/menu" className="btn-primary">
                  See the Menu
                </Link>
                <a
                  href={bookingWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
        id="about-breadcrumb"
      />
    </>
  );
}
