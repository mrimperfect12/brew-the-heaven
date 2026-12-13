import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  headingId?: string;
  tone?: "light" | "dark";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  headingId,
  tone = "light",
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "items-center text-center" : "items-start text-left";
  const dark = tone === "dark";

  return (
    <div className={`flex flex-col gap-4 ${alignment}`}>
      <p className={`eyebrow ${dark ? "eyebrow-dark" : ""}`}>{eyebrow}</p>
      <h2
        id={headingId}
        className={`max-w-3xl font-serif text-[2rem] font-normal leading-[1.08] tracking-editorial sm:text-[2.75rem] md:text-[3.25rem] ${
          dark ? "text-ivory" : ""
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`max-w-2xl text-[15px] leading-relaxed ${
            dark ? "text-ivory/65" : "text-muted"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
