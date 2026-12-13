import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/MotionPrimitives";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { GalleryGrid } from "@/components/GalleryGrid";
import { galleryPhotos } from "@/lib/images";
import { breadcrumbSchema } from "@/lib/schema";
import { baseUrl, bookingWhatsApp, site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Gallery | Garden Cafe & Restaurant in Ashiyana, Lucknow",
  description:
    "Photos of Brew The Heaven in Ashiyana, Lucknow: the mural room, garden seating, chai gate, signature plates and the reading corner. See the space before you book.",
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
      <section className="pb-12 pt-32 lg:pb-16 lg:pt-40">
        <div className="section-shell">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Gallery", path: "/gallery" },
            ]}
          />
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
              <div>
                <p className="eyebrow">Inside the House</p>
                <h1 className="mt-6 max-w-3xl font-serif text-[2.6rem] leading-[1.02] sm:text-[3.6rem] lg:text-[4.1rem]">
                  The gallery — coffee, garden{" "}
                  <em className="italic text-burgundy">&amp; quiet corners</em>
                </h1>
              </div>
              <p className="max-w-md text-[15px] leading-relaxed text-muted lg:pb-3">
                A walk through the mural room, the library corner, the chai gate
                and the garden. Tap any frame to open it full size.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-label="Photos of Brew The Heaven" className="pb-20">
        <div className="section-shell">
          <Reveal delay={0.05}>
            <GalleryGrid photos={galleryPhotos} />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass-card mt-12 flex flex-col items-start gap-6 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
              <p className="max-w-xl text-sm leading-relaxed text-muted">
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
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ImageGallery",
          name: "Brew The Heaven gallery",
          image: galleryPhotos.map((photo) =>
            new URL(photo.src, baseUrl).toString(),
          ),
        }}
        id="gallery-schema"
      />
    </>
  );
}
