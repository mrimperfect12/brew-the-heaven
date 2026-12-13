import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Pinyon_Script, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileActionBar } from "@/components/MobileActionBar";
import { AmbientMesh } from "@/components/AmbientMesh";
import { JsonLd } from "@/components/JsonLd";
import { cafeSchema } from "@/lib/schema";
import { baseUrl, site } from "@/lib/site";
import { ogImage } from "@/lib/images";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const pinyon = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Best Cafe in Ashiyana Lucknow | Brew The Heaven",
    template: "%s",
  },
  description:
    "Brew The Heaven is a specialty cafe in Ashiyana, Lucknow serving artisanal coffee, all-day breakfast and eggless desserts. Open daily 11 AM to 11 PM. Book a table today.",
  applicationName: site.name,
  generator: "Next.js",
  keywords: site.keywords,
  authors: [{ name: site.name, url: baseUrl }],
  creator: site.name,
  publisher: site.name,
  alternates: { canonical: "/" },
  category: "Cafe",
  formatDetection: { telephone: true, address: true, email: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: baseUrl,
    siteName: site.name,
    title: "Best Cafe in Ashiyana Lucknow | Brew The Heaven",
    description:
      "Artisanal coffee, all-day breakfast and a quiet garden in Ashiyana, Lucknow. Open daily 11 AM to 11 PM near Khazana Market Chauraha.",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Cafe in Ashiyana Lucknow | Brew The Heaven",
    description:
      "Specialty coffee, eggless desserts and a cozy garden cafe in Ashiyana, Lucknow. Open daily 11 AM to 11 PM.",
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
};

export const viewport: Viewport = {
  themeColor: "#141914",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${bodoni.variable} ${pinyon.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-olive pb-24 text-taupe antialiased md:pb-0">
        <AmbientMesh />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#D88C5A] focus:px-5 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#141914]"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <MobileActionBar />
        <JsonLd data={cafeSchema} id="cafe-schema" />
      </body>
    </html>
  );
}
