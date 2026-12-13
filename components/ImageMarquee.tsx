import Image from "next/image";
import type { Photo } from "@/lib/images";

type ImageMarqueeProps = {
  photos: Photo[];
  label?: string;
};

/**
 * A slow, continuous photo strip. The list is duplicated once so the
 * loop has no visible seam; the copy is hidden from assistive tech.
 */
export function ImageMarquee({ photos, label = "A look inside" }: ImageMarqueeProps) {
  return (
    <section aria-label={label} className="relative overflow-hidden py-10 lg:py-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ivory to-transparent sm:w-32"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ivory to-transparent sm:w-32"
      />
      <div className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1 ? "true" : undefined}
            className="flex shrink-0 gap-4 pr-4 sm:gap-5 sm:pr-5"
          >
            {photos.map((photo) => (
              <li
                key={`${copy}-${photo.src}`}
                className="group relative h-52 w-40 shrink-0 overflow-hidden rounded-2xl border border-white/70 shadow-glass-soft sm:h-64 sm:w-52"
              >
                <Image
                  src={photo.src}
                  alt={copy === 1 ? "" : photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(max-width: 640px) 160px, 208px"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/85 to-transparent p-4 pt-12 opacity-0 transition duration-500 group-hover:opacity-100">
                  <p className="font-serif text-base italic text-ivory">
                    {photo.caption}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
