"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

type ParallaxImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  sizes?: string;
};

/** Gentle image parallax. Falls back to a still image when motion is reduced. */
export function ParallaxImage({
  src,
  alt,
  width,
  height,
  className,
  imageClassName,
  priority = false,
  sizes,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.06, 1.14]);

  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ""}`}>
      {reduce ? (
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          sizes={sizes}
          className={`h-full w-full object-cover ${imageClassName ?? ""}`}
        />
      ) : (
        <motion.div style={{ y, scale }} className="h-full w-full">
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            priority={priority}
            sizes={sizes}
            className={`h-full w-full object-cover ${imageClassName ?? ""}`}
          />
        </motion.div>
      )}
    </div>
  );
}
