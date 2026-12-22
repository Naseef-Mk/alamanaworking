import type { Metadata } from "next";
import { site } from "./site";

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
