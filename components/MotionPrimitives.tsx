"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { INTRO_EXIT_EVENT } from "@/lib/intro";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

/** Scroll reveal: visual only, the text is always in the server HTML. */
export function Reveal({ children, className, delay = 0, y = 28 }: RevealProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Hero entrance: a staggered lift. The text stays fully visible from the
 * first paint, so the hero never depends on JavaScript or motion to show.
 */
export function HeroReveal({ children, className, delay = 0 }: RevealProps) {
  const reduce = useReducedMotion();
  const [waiting, setWaiting] = useState(false);

  // If the logo intro is playing, hold the rise until it starts to exit.
  useEffect(() => {
    if (!document.documentElement.hasAttribute("data-intro")) return;
    setWaiting(true);
    const onExit = () => setWaiting(false);
    window.addEventListener(INTRO_EXIT_EVENT, onExit);
    return () => window.removeEventListener(INTRO_EXIT_EVENT, onExit);
  }, []);

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ y: 26, scale: 0.99 }}
      animate={
        waiting
          ? { opacity: 0, y: 30, scale: 0.99 }
          : { opacity: 1, y: 0, scale: 1 }
      }
      transition={{ duration: 0.9, delay: waiting ? 0 : delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
