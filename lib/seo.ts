import type { Metadata } from "next";
import { baseUrl, site } from "./site";
import { ogImage } from "./images";

type PageSeo = {
  title: string;
  description: string;
  path: string;
  image?: { url: string; width: number; height: number; alt: string };
};

export function pageMetadata({
  title,
  description,
  path,
  image = ogImage,
}: PageSeo): Metadata {
  const url = new URL(path, baseUrl).toString();

  return {
    title,
    description,
    keywords: site.keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url,
      siteName: site.name,
      title,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}
