import type { Metadata, Viewport } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import SchemaMarkup from "../components/SchemaMarkup";
import WhatsAppFloat from "../components/WhatsAppFloat";
import { brandMetadata } from "../lib/metadata";
import { site } from "../lib/site";
import "./globals.css";

const dmSans = DM_Sans({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
});
const manrope = Manrope({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: brandMetadata.title,
    template: "%s",
  },
  description: brandMetadata.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_OM",
    siteName: site.name,
    title: brandMetadata.title,
    description: brandMetadata.description,
    url: site.url,
    images: [{ url: site.officeImage, alt: "Al Amana Technologies office in Salalah, Oman" }],
  },
  twitter: {
    card: "summary_large_image",
    title: brandMetadata.title,
    description: brandMetadata.description,
    images: [site.officeImage],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7f7f2",
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["ProfessionalService", "LocalBusiness"],
  "@id": `${site.url}/#business`,
  name: site.name,
  url: site.url,
  logo: `${site.url}${site.logoImage}`,
  telephone: site.phone,
  contactPoint: {
    "@type": "ContactPoint",
    telephone: site.phone,
    contactType: "customer service",
    areaServed: "OM",
    availableLanguage: ["English"],
  },
  image: `${site.url}${site.officeImage}`,
  description: "Website design, web applications, custom software, mobile apps, branding and digital services in Salalah, Oman.",
  address: {
    "@type": "PostalAddress",
    ...site.address,
  },
  geo: {
    "@type": "GeoCoordinates",
    ...site.coordinates,
  },
  areaServed: [
    { "@type": "City", name: "Salalah" },
    { "@type": "AdministrativeArea", name: "Dhofar" },
    { "@type": "Country", name: "Oman" },
    { "@type": "Place", name: "Gulf Cooperation Council" },
  ],
  hasMap: site.mapUrl,
  sameAs: [site.mapUrl],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-OM" dir="ltr">
      <body className={`${dmSans.variable} ${manrope.variable}`}>
        <SchemaMarkup data={localBusinessSchema} />
        <Navbar />
        {children}
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
