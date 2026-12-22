import type { Metadata } from "next";
import { site } from "./site";

export const brandMetadata = {
  title: "Website Design Salalah | Al Amana Technologies",
  description: "Affordable, reliable website design and software development in Salalah, Dhofar and Oman. Build a website, web app or custom software around your needs.",
} as const;

type MetadataInput = {
  title: string;
  description: string;
  path: string;
};

export function pageMetadata({ title, description, path }: MetadataInput): Metadata {
  const canonical = path === "/" ? `${site.url}/` : `${site.url}${path}`;
  const image = `${site.url}${site.officeImage}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: site.name,
      locale: "en_OM",
      type: "website",
      images: [{ url: image, alt: `${site.name} office in Salalah, Oman` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: image, alt: `${site.name} office in Salalah, Oman` }],
    },
  };
}
