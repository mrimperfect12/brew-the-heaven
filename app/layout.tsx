import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileActionBar } from "@/components/MobileActionBar";
import { AmbientMesh } from "@/components/AmbientMesh";
import { JsonLd } from "@/components/JsonLd";
import { Analytics } from "@/components/Analytics";
import { LogoIntro } from "@/components/LogoIntro";
import { cafeSchema, organizationSchema } from "@/lib/schema";
import { baseUrl, site } from "@/lib/site";
import { ogImage } from "@/lib/images";
import { INTRO_BOOTSTRAP_SCRIPT } from "@/lib/intro";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Best Restaurant in Green Park, Pune | Cafe",
    template: "%s",
  },
  description:
    "Cafe is an all-day cafe and kitchen in Green Park, Pune serving specialty coffee, North Indian and Indo-Chinese plates and eggless desserts. Open daily 11 AM to 11 PM. Call +91 55500 00000 to reserve.",
  applicationName: site.name,
  generator: "Next.js",
  keywords: site.keywords,
  authors: [{ name: site.name, url: baseUrl }],
  creator: site.name,
  publisher: site.name,
  alternates: { canonical: "/" },
  category: "Restaurant",
  formatDetection: { telephone: true, address: true, email: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: baseUrl,
    siteName: site.name,
    title: "Best Restaurant in Green Park, Pune | Cafe",
    description:
      "Specialty coffee, North Indian plates, Indo-Chinese wok dishes and eggless bakes in a garden cafe near Fountain Circle, Green Park. Open daily 11 AM to 11 PM.",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Restaurant in Green Park, Pune | Cafe",
    description:
      "An all-day cafe and kitchen in Green Park, Pune. Specialty coffee, North Indian plates and eggless desserts. Open daily 11 AM to 11 PM.",
    images: [ogImage.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon.svg", type: "image/svg+xml" }],
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = {
  themeColor: "#F5EFE5",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IN"
      className={`${cormorant.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: INTRO_BOOTSTRAP_SCRIPT }}
        />
      </head>
      <body
        className="min-h-screen bg-ivory pb-[4.5rem] text-ink antialiased md:pb-0"
        suppressHydrationWarning
      >
        <AmbientMesh />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-burgundy focus:px-5 focus:py-2 focus:text-sm focus:font-semibold focus:text-ivory"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <MobileActionBar />
        <LogoIntro />
        <JsonLd data={cafeSchema} id="cafe-schema" />
        <JsonLd data={organizationSchema} id="organization-schema" />
        <Analytics />
      </body>
    </html>
  );
}
