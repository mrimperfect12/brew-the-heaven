import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/MotionPrimitives";
import { JsonLd } from "@/components/JsonLd";
import { SectionHeading } from "@/components/SectionHeading";
import { photos } from "@/lib/images";
import { breadcrumbSchema } from "@/lib/schema";
import { bookingWhatsApp, site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Our Story | Specialty Cafe in Ashiyana, Lucknow",
  description:
    "The story of Brew The Heaven, a specialty cafe near Khazana Market Chauraha, Ashiyana, Lucknow. Locally roasted beans, hygiene first, work-friendly corners",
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

export default function AboutPage() {
  return (
    <>
      <section className="pb-12 pt-28 sm:pt-32 lg:pt-40">
        <div className="section-shell grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <p className="eyebrow">Our Story</p>
            <h1 className="mt-4 max-w-2xl font-serif text-4xl leading-[1.1] tracking-editorial sm:text-5xl">
              A specialty cafe in Ashiyana, built around one good cup
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#B8C0B0]">
              Brew The Heaven sits in Sector L, LDA Colony, a minute from
              Khazana Market Chauraha. It began as a small coffee counter inside
              a family property and grew into a full cafe with a garden, a chai
              gate and a reading corner.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#B8C0B0]">
              The idea never changed: serve coffee worth travelling for, in a
              room that feels like a friend’s verandah, at prices the
              neighbourhood can use every week.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="overflow-hidden rounded-2xl border border-[#C8D1BE]/15">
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
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="roast-heading" className="py-16 lg:py-24">
        <div className="section-shell grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-[#C8D1BE]/15">
              <Image
                src={photos.latte.src}
                alt={photos.latte.alt}
                width={photos.latte.width}
                height={photos.latte.height}
                sizes="(max-width: 1024px) 92vw, 520px"
                className="h-[24rem] w-full object-cover transition duration-700 hover:scale-105 sm:h-[30rem]"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="eyebrow">Locally Roasted</p>
            <h2
              id="roast-heading"
              className="mt-4 font-serif text-3xl leading-tight tracking-editorial sm:text-4xl"
            >
              Small batches, ground to order, never sitting in a hopper
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#B8C0B0]">
              Green beans arrive from two estates we visit each season. We roast
              fifteen kilos at a time, rest the beans for four days, then use
              them within three weeks. Espresso is dialled in twice a day,
              because Lucknow humidity moves the grind.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-[#B8C0B0]">
              {[
                "Single origin arabica, medium roast for milk drinks",
                "Separate grinder for decaf, so no cross-contamination",
                "Filter and cold brew from the same fresh crop",
                "Oat and lactose-free milk available on request",
              ].map((line) => (
                <li key={line} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D88C5A]" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="atmosphere-heading" className="py-16 lg:py-24">
        <div className="section-shell">
          <Reveal>
            <SectionHeading
              eyebrow="The Space"
              title="Work-friendly by day, hangout cafe by night"
              description="Two rooms, a garden and a chai gate. Choose by mood: laptop and plug point inside, conversation and fairy lights outside."
              headingId="atmosphere-heading"
            />
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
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
                <div className="p-6">
                  <h3 className="font-serif text-2xl tracking-editorial">
                    The mural room
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B8C0B0]">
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
                <div className="p-6">
                  <h3 className="font-serif text-2xl tracking-editorial">
                    The chai garden
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B8C0B0]">
                    Gravel paths, a swing seat, the Buddha statue and the bamboo
                    chai counter. Best after sunset, and for birthdays.
                  </p>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="values-heading" className="py-16 lg:py-24">
        <div className="section-shell">
          <Reveal>
            <SectionHeading
              eyebrow="What We Hold To"
              title="Four standards we do not trade away"
              headingId="values-heading"
            />
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.08}>
                <article className="glass-card h-full p-6 transition duration-500 hover:-translate-y-1 hover:border-[#D88C5A]/50 hover:shadow-[0_12px_35px_rgba(216,140,90,0.16)]">
                  <h3 className="font-serif text-xl tracking-editorial">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B8C0B0]">
                    {value.detail}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="section-shell">
          <Reveal>
            <div className="glass-card flex flex-col items-start gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-10">
              <div>
                <p className="eyebrow">Come In</p>
                <h2 className="mt-3 font-serif text-2xl tracking-editorial sm:text-3xl">
                  We are open every day, 11 AM to 11 PM
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#B8C0B0]">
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
