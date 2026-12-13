import Link from "next/link";
import { site } from "@/lib/site";

export const metadata = {
  title: "Page not found | Brew The Heaven, Ashiyana Lucknow",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center pb-20 pt-32">
      <div className="section-shell">
        <div className="glass-card mx-auto max-w-2xl p-9 text-center sm:p-14">
          <p className="eyebrow justify-center">404</p>
          <h1 className="mt-5 font-serif text-[2.4rem] leading-tight sm:text-[3.2rem]">
            This page left the{" "}
            <em className="italic text-burgundy">table.</em>
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">
            The link may be old or mistyped. The menu, the gallery and the
            booking form are all one tap away.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn-primary">
              Back Home
            </Link>
            <Link href="/menu" className="btn-secondary">
              View the Menu
            </Link>
            <a href={site.phoneHref} className="btn-secondary">
              Call {site.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
