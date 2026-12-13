import Link from "next/link";

type Crumb = { name: string; path: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="text-espresso">
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.path}
                  className="transition hover:text-burgundy"
                >
                  {item.name}
                </Link>
              )}
              {last ? null : (
                <span aria-hidden="true" className="text-gold">
                  /
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
