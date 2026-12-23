"use client";

import Link from "next/link";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="flex min-h-[80svh] items-center pb-20 pt-32">
      <div className="section-shell">
        <div className="glass-card mx-auto max-w-2xl p-9 text-center sm:p-14">
          <p className="eyebrow justify-center">Something went wrong</p>
          <h1 className="mt-5 font-serif text-[2.4rem] leading-tight sm:text-[3rem]">
            The kitchen is still open.{" "}
            <em className="italic text-burgundy">This page is not.</em>
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">
            Try the page again, or call +91 55500 00000 to book your table
            directly.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={reset} className="btn-primary">
              Try Again
            </button>
            <Link href="/" className="btn-secondary">
              Back Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
