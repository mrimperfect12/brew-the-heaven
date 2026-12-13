import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/MotionPrimitives";
import { JsonLd } from "@/components/JsonLd";
import { galleryPhotos } from "@/lib/images";
import { breadcrumbSchema } from "@/lib/schema";
import { bookingWhatsApp, site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Gallery | Cafe in Ashiyana, Lucknow",
  description:
    "Photos of Brew The Heaven in Ashiyana, Lucknow: the mural room, garden seating, chai gate, latte art and the reading corner. See the space first",
  path: "/gallery",
  image: {
    url: "/images/garden-seating-buddha-cafe-lucknow.webp",
    width: 1080,
    height: 1452,
    alt: "Garden seating with a Buddha statue at Brew The Heaven, Lucknow",
  },
});

export default function GalleryPage() {
  return (
    <>
      <section className="pb-10 pt-28 sm:pt-32 lg:pt-40">
        <div className="section-shell">
          <Reveal>
            <p className="eyebrow">Inside Brew The Heaven</p>
            <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.1] tracking-editorial sm:text-5xl">
              The Gallery — Coffee, Garden &amp; Quiet Corners in Ashiyana
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#B8C0B0]">
              A walk through the mural room, the library corner, the chai gate
              and the garden. Every frame is our own cafe, photographed through
              the week at different hours.
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-label="Photos of Brew The Heaven" className="pb-16">
        <div className="section-shell">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {galleryPhotos.map((photo, index) => (
              <li key={photo.src} className={index === 0 ? "sm:col-span-2" : ""}>
                <Reveal delay={Math.min(index, 5) * 0.08}>
                  <figure className="group glass-card h-full overflow-hidden transition duration-500 hover:-translate-y-1 hover:border-[#D88C5A]/50 hover:shadow-[0_12px_35px_rgba(216,140,90,0.16)]">
                    <div className="overflow-hidden">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        sizes={
                          index === 0
                            ? "(max-width: 640px) 92vw, (max-width: 1024px) 90vw, 720px"
                            : "(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 360px"
                        }
                        className={`w-full object-cover transition duration-500 group-hover:scale-105 ${
                          index === 0 ? "h-80 sm:h-[26rem]" : "h-72"
                        }`}
                      />
                    </div>
                    <figcaption className="flex items-center justify-between gap-4 px-5 py-4">
                      <span className="font-serif text-lg text-[#FAF6F0]">
                        {photo.caption}
                      </span>
                      <span className="text-[11px] uppercase tracking-[0.18em] text-[#C8D1BE]/70">
                        Ashiyana
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal delay={0.1}>
            <div className="glass-card mt-10 flex flex-col items-start gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xl text-sm leading-relaxed text-[#B8C0B0]">
                More of the week, the specials and the garden evenings go up on
                Instagram{" "}
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="prose-link"
                >
                  {site.instagramHandle}
                </a>
                .
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={bookingWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Book a Table
                </a>
                <Link href="/menu" className="btn-secondary">
                  View the Menu
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ])}
        id="gallery-breadcrumb"
      />
    </>
  );
}
