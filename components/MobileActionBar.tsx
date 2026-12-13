import Link from "next/link";
import { bookingWhatsApp, site } from "@/lib/site";

const actions = [
  {
    label: "View Menu",
    href: "/menu",
    icon: (
      <path
        d="M7 4v9a2 2 0 002 2h0V4m-2 0h2m-2 0v16M16 4c-1.5 2-2 3.5-2 6s.5 3 2 4v6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    ),
  },
  {
    label: "Directions",
    href: site.mapsUrl,
    external: true,
    icon: (
      <path
        d="M12 21s7-5.5 7-11a7 7 0 10-14 0c0 5.5 7 11 7 11zm0-8.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    ),
  },
  {
    label: "Book a Table",
    href: bookingWhatsApp,
    external: true,
    icon: (
      <path
        d="M5 5h4l1.5 4-2 1.5a12 12 0 005 5l1.5-2 4 1.5v4a1 1 0 01-1 1A16 16 0 014 6a1 1 0 011-1z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    ),
  },
];

export function MobileActionBar() {
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-espresso/10 bg-ivory/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
    >
      <ul className="grid grid-cols-3">
        {actions.map((action) => {
          const content = (
            <>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="text-burgundy"
              >
                {action.icon}
              </svg>
              <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-espresso">
                {action.label}
              </span>
            </>
          );

          return (
            <li
              key={action.label}
              className="border-r border-espresso/10 last:border-r-0"
            >
              {action.external ? (
                <a
                  href={action.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[58px] flex-col items-center justify-center gap-1.5 transition active:scale-[0.98] active:bg-white/60"
                >
                  {content}
                </a>
              ) : (
                <Link
                  href={action.href}
                  className="flex min-h-[58px] flex-col items-center justify-center gap-1.5 transition active:scale-[0.98] active:bg-white/60"
                >
                  {content}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
