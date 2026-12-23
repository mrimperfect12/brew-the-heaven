"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { INTRO_EXIT_EVENT, INTRO_STORAGE_KEY } from "@/lib/intro";
import { CafeLogo } from "./CafeLogo";

declare global {
  interface Window {
    __cafeIntroFailsafe?: number;
  }
}

type IntroMode = "play" | "reduced";

/**
 * Cinematic logo intro for the homepage. Shows once per browsing session.
 * The overlay is hidden by CSS unless the bootstrap script sets
 * data-intro on <html>, so the site is fully usable without JavaScript.
 */
export function LogoIntro() {
  const pathname = usePathname();
  const rootRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (pathname !== "/") return;
    const html = document.documentElement;
    const mode = html.getAttribute("data-intro") as IntroMode | null;
    const root = rootRef.current;
    if (!mode || !root) return;

    let cancelled = false;
    let started = false;
    let ctx: { revert: () => void } | undefined;
    let reducedTimer = 0;

    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      /* storage can be blocked; the intro still runs for this page view */
    }

    const revealPage = () => {
      window.dispatchEvent(new Event(INTRO_EXIT_EVENT));
    };

    const finish = () => {
      if (cancelled) return;
      window.clearTimeout(window.__cafeIntroFailsafe);
      html.removeAttribute("data-intro");
      setDone(true);
    };

    // Reduced motion: show the finished logo briefly, then reveal the page.
    if (mode === "reduced") {
      reducedTimer = window.setTimeout(() => {
        if (cancelled) return;
        revealPage();
        finish();
      }, 1200);
      return () => {
        cancelled = true;
        window.clearTimeout(reducedTimer);
      };
    }

    const boot = async () => {
      if (cancelled || started) return;
      started = true;

      let gsapLib: typeof import("gsap").gsap;
      try {
        ({ gsap: gsapLib } = await import("gsap"));
      } catch {
        revealPage();
        finish();
        return;
      }
      if (cancelled) return;

      ctx = gsapLib.context(() => {
        const q = gsapLib.utils.selector(root);
        const mask = root.querySelector<HTMLElement>('[data-part="mask"]');
        const hole = { r: 0 };
        const paintMask = () => {
          if (!mask) return;
          const soft = Math.max(48, hole.r * 0.14);
          const image = `radial-gradient(circle at 50% 50%, transparent ${hole.r}px, #000 ${hole.r + soft}px)`;
          mask.style.maskImage = image;
          mask.style.webkitMaskImage = image;
        };
        const farthest =
          Math.hypot(window.innerWidth / 2, window.innerHeight / 2) + 110;

        const tl = gsapLib.timeline({
          defaults: { ease: "power3.out" },
          onComplete: finish,
        });

        // Wordmark is hidden by CSS until now; its letters stay masked.
        tl.set(q('[data-part="wordmark"]'), { opacity: 1 }, 0);

        // Scene 1 + 2: ambient glow, circular arch, steam, cup.
        tl.fromTo(
          q('[data-part="glow"]'),
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, duration: 0.9, ease: "power2.out" },
          0,
        )
          .to(
            q('[data-part="arch-outer"]'),
            { strokeDashoffset: 0, duration: 0.95, ease: "power2.inOut" },
            0.36,
          )
          .to(
            q('[data-part="arch-inner"]'),
            { strokeDashoffset: 0, duration: 1.05, ease: "power2.inOut" },
            0.46,
          )
          .fromTo(
            q('[data-part="saucer"]'),
            { opacity: 0, scaleX: 0.6, svgOrigin: "160 246" },
            { opacity: 1, scaleX: 1, duration: 0.55, ease: "power3.out" },
            0.56,
          )
          .fromTo(
            q('[data-part="cup"]'),
            { opacity: 0, scale: 0.84, y: 12, svgOrigin: "160 238" },
            { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: "power3.out" },
            0.6,
          )
          .to(
            q('[data-part="handle"]'),
            { strokeDashoffset: 0, duration: 0.55, ease: "power2.inOut" },
            0.78,
          )
          .fromTo(
            q('[data-part="steam"] path'),
            { y: 10 },
            { y: 0, duration: 0.8, stagger: 0.09 },
            0.82,
          )
          .to(
            q('[data-part="steam"] path'),
            {
              strokeDashoffset: 0,
              duration: 0.7,
              ease: "power2.inOut",
              stagger: 0.09,
            },
            0.82,
          )
          .fromTo(
            q('[data-part="star"]'),
            { opacity: 0, scale: 0.4, svgOrigin: "160 23" },
            { opacity: 1, scale: 1, duration: 0.55, ease: "power2.out" },
            0.95,
          )

          // Scene 3: serif wordmark, masked letters with a gentle stagger.
          .fromTo(
            q(".intro-letter-inner"),
            { yPercent: 112 },
            { yPercent: 0, duration: 0.8, ease: "power4.out", stagger: 0.07 },
            1.05,
          )
          .fromTo(
            q('[data-part="rule"]'),
            { scaleX: 0, opacity: 0 },
            { scaleX: 1, opacity: 1, duration: 0.85, ease: "power2.inOut" },
            1.32,
          )
          .fromTo(
            q('[data-part="caption"]'),
            { opacity: 0, y: 8 },
            { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
            1.45,
          )

          // Scene 4: hold, light sheen, soft breathing glow.
          .set(q('[data-part="sheen"]'), { xPercent: -170, opacity: 0 }, 1.7)
          .to(
            q('[data-part="sheen"]'),
            { xPercent: 40, opacity: 0.6, duration: 0.5, ease: "power1.in" },
            1.72,
          )
          .to(
            q('[data-part="sheen"]'),
            { xPercent: 240, opacity: 0, duration: 0.55, ease: "power1.out" },
            2.22,
          )
          .to(
            q('[data-part="glow"]'),
            { scale: 1.06, opacity: 0.8, duration: 1, ease: "sine.inOut" },
            1.78,
          )
          .to(
            q('[data-part="steam"] path'),
            { y: -4, duration: 0.85, ease: "sine.inOut", stagger: 0.08 },
            1.78,
          )

          // Scene 5: logo fades out, a circular mask opens onto the homepage.
          .call(revealPage, undefined, 2.46)
          .to(
            q('[data-part="lockup"]'),
            { opacity: 0, y: -10, scale: 1.015, duration: 0.42, ease: "power2.in" },
            2.38,
          )
          .to(
            q('[data-part="glow"]'),
            { opacity: 0, duration: 0.45, ease: "power2.in" },
            2.44,
          )
          .to(
            hole,
            {
              r: farthest,
              duration: 0.8,
              ease: "power3.inOut",
              onStart: () => {
                hole.r = 0;
                paintMask();
              },
              onUpdate: paintMask,
            },
            2.54,
          );
      }, root);
    };

    const waitForFonts = async () => {
      try {
        if (document.fonts?.ready) {
          await Promise.race([
            document.fonts.ready,
            new Promise((resolve) => window.setTimeout(resolve, 220)),
          ]);
        }
      } catch {
        /* font loading API unavailable: start anyway */
      }
      boot();
    };
    waitForFonts();

    return () => {
      cancelled = true;
      window.clearTimeout(reducedTimer);
      ctx?.revert();
    };
  }, [pathname]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      className="intro-overlay"
      data-part="overlay"
      aria-hidden="true"
    >
      <div className="intro-mask" data-part="mask">
        <div className="intro-backdrop" />
        <div className="intro-glow" data-part="glow" />
        <CafeLogo className="intro-lockup" />
      </div>
    </div>
  );
}
