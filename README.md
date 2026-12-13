# Brew The Heaven — Ashiyana, Lucknow

Marketing site for Brew The Heaven, a specialty cafe at 263, Plot 1A, LDA Colony, Sector L, near Khazana Market Chauraha, Ashiyana, Lucknow 226012.

Built with Next.js (App Router), Tailwind CSS, `next/font` and `framer-motion`. Deploys to Vercel with no extra configuration.

## Local development

```bash
npm install
npm run dev
```

Open http://127.0.0.1:3000.

## Build check

```bash
npm run build
```

## Environment variables

| Name | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Base URL for canonical tags, Open Graph, JSON-LD, `sitemap.xml` and `robots.txt`. Defaults to `https://brewtheheaven.in`. |
| `WEB3FORMS_ACCESS_KEY` | Web3Forms key for the table booking form. Get a free key at https://web3forms.com. Without it the form shows a call / WhatsApp fallback message. |

Set both in Vercel → Project → Settings → Environment Variables. Set `NEXT_PUBLIC_SITE_URL` to `https://<project>.vercel.app` for the preview launch, and change it once when the custom domain is live. No code change is needed.

## Deploy

1. Push this folder to GitHub.
2. Import the repository in Vercel. The default Next.js preset is correct; `output: 'export'` is intentionally not set.
3. Add the environment variables above, then deploy.

## Where to edit content

- Business details, hours, phone, address, map link: `lib/site.ts`
- Menu categories, items, tags and prices: `lib/menu.ts`
- Photos and alt text: `lib/images.ts` (files in `public/images`)
- FAQs and schema: `lib/schema.ts`
- Colours, fonts and glass utilities: `tailwind.config.ts`, `app/globals.css`

Menu prices are placeholders (`₹ —`). Replace them in `lib/menu.ts` before launch.
