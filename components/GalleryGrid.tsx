"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Photo } from "@/lib/images";

type GalleryGridProps = {
  photos: Photo[];
};

export function GalleryGrid({ photos }: GalleryGridProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = activeIndex !== null;

  const close = useCallback(() => setActiveIndex(null), []);

  const step = useCallback(
    (direction: number) => {
      setActiveIndex((current) => {
        if (current === null) return current;
        return (current + direction + photos.length) % photos.length;
      });
    },
    [photos.length],
  );

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  const active = activeIndex === null ? null : photos[activeIndex];

  return (
    <>
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
        {photos.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Open photo: ${photo.caption}`}
            className="group relative block w-full break-inside-avoid overflow-hidden rounded-[1.5rem] border border-white/70 bg-white/40 text-left shadow-glass-soft transition duration-700 hover:-translate-y-1 hover:shadow-lift focus-visible:outline-offset-4"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 360px"
              className="w-full object-cover transition duration-700 group-hover:scale-[1.03]"
            />
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/70 via-espresso/0 to-espresso/0 opacity-0 transition duration-500 group-hover:opacity-100" />
            <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 opacity-0 transition duration-500 group-hover:opacity-100">
              <span className="font-serif text-lg text-ivory">
                {photo.caption}
              </span>
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-gold/70 text-gold">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M12 5v14M5 12h14"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </span>
          </button>
        ))}
      </div>

      {open && active ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo: ${active.caption}`}
          className="fixed inset-0 z-[70] flex flex-col bg-espresso/95 p-4 backdrop-blur-md sm:p-8"
          onClick={close}
        >
          <div className="flex items-center justify-between gap-4 text-ivory">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-ivory/60">
              {(activeIndex ?? 0) + 1} / {photos.length}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close photo"
              className="grid h-11 w-11 place-items-center rounded-full border border-ivory/25 text-ivory transition hover:border-gold hover:text-gold"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <div
            className="relative mx-auto mt-4 flex w-full max-w-5xl flex-1 items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative h-full max-h-[78svh] w-full">
              <Image
                src={active.src}
                alt={active.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photo"
              className="absolute left-0 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-espresso/60 text-ivory transition hover:text-gold"
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next photo"
              className="absolute right-0 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-espresso/60 text-ivory transition hover:text-gold"
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>

          <p className="mt-4 text-center font-serif text-xl text-ivory/85">
            {active.caption}
          </p>
        </div>
      ) : null}
    </>
  );
}
