import ContactForm from "../../components/ContactForm";
import Breadcrumbs from "../../components/Breadcrumbs";
import { pageMetadata } from "../../lib/metadata";
import { site } from "../../lib/site";

export const metadata = pageMetadata({
  title: "Contact Al Amana Technologies | Salalah, Oman",
  description: "Contact Al Amana Technologies in Salalah, Oman to discuss website design, software, mobile apps, branding and digital projects.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container-shell py-12 sm:py-16">
          <Breadcrumbs currentPath="/contact" items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
          <p className="eyebrow"><span className="eyebrow-dot" />START A CONVERSATION</p>
          <h1 className="mt-5 max-w-4xl font-display text-4xl font-semibold leading-tight tracking-[-0.05em] text-ink sm:text-5xl lg:text-6xl">Tell us what you are planning.</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">
            Share a few details about your project and we can continue the conversation on WhatsApp.
          </p>
        </div>
      </section>

      <section className="container-shell grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.1fr_0.9fr]">
        <ContactForm />
        <div className="grid content-start gap-7">
          <div>
            <p className="eyebrow"><span className="eyebrow-dot" />SALALAH, DHOFAR</p>
            <h2 className="mt-3 font-display text-2xl font-semibold text-ink">Visit Al Amana Technologies</h2>
            <p className="mt-3 text-sm leading-7 text-muted">City Mall, 211 Al Sadaah, Salalah 211, Oman. Please contact us before visiting to arrange a time.</p>
            <a className="mt-4 inline-flex font-bold text-forest underline underline-offset-4" href={site.mapUrl} rel="noopener noreferrer" target="_blank">Open directions in Google Maps ↗</a>
            <p className="mt-4"><a className="font-semibold text-forest" href={`tel:${site.phone}`}>{site.phone}</a></p>
          </div>
          <iframe
            allowFullScreen
            className="location-frame w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={site.mapEmbedUrl}
            title="Map showing Al Amana Technologies at City Mall, Salalah"
          />
        </div>
      </section>
    </main>
  );
}
