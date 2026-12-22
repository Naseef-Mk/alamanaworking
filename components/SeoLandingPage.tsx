import Link from "next/link";
import type { SeoPage } from "../data/seoPages";
import { site } from "../lib/site";
import Breadcrumbs from "./Breadcrumbs";
import FaqAccordion from "./FaqAccordion";
import SchemaMarkup from "./SchemaMarkup";

type SeoLandingPageProps = {
  page: SeoPage;
  section: "Services" | "Solutions";
};

export default function SeoLandingPage({ page, section }: SeoLandingPageProps) {
  const path = `/${section.toLowerCase()}/${page.slug}`;
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${site.url}${path}#service`,
    name: page.name,
    description: page.description,
    serviceType: page.name,
    url: `${site.url}${path}`,
    provider: { "@id": `${site.url}/#business` },
    areaServed: [
      { "@type": "City", name: "Salalah" },
      { "@type": "AdministrativeArea", name: "Dhofar" },
      { "@type": "Country", name: "Oman" },
    ],
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <>
      <SchemaMarkup data={serviceSchema} />
      <SchemaMarkup data={faqSchema} />
      <main>
        <section className="page-hero">
          <div className="container-shell py-12 sm:py-16">
            <Breadcrumbs
              currentPath={path}
              items={[
                { label: "Home", href: "/" },
                { label: section, href: `/${section.toLowerCase()}` },
                { label: page.name },
              ]}
            />
            <p className="eyebrow"><span className="eyebrow-dot" />{page.name} · SALALAH, OMAN</p>
            <h1 className="mt-5 max-w-4xl font-display text-4xl font-semibold leading-tight tracking-[-0.05em] text-ink sm:text-5xl lg:text-6xl">{page.h1}</h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">{page.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link className="button button-dark" href="/contact">Discuss your project <span aria-hidden="true">↗</span></Link>
              <a className="button button-outline" href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hello, I'd like to discuss ${page.name}.`)}`} rel="noopener noreferrer" target="_blank">
                WhatsApp us <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <div className="container-shell grid gap-14 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-20">
          <article>
            {page.sections.map((sectionContent, index) => (
              <section className={index > 0 ? "mt-12" : ""} key={sectionContent.heading}>
                <p className="eyebrow"><span className="eyebrow-dot" />{index === 0 ? "THE APPROACH" : "PROJECT SCOPE"}</p>
                <h2 className="section-title mt-3">{sectionContent.heading}</h2>
                <p className="mt-4 max-w-3xl text-base leading-8 text-muted">{sectionContent.body}</p>
              </section>
            ))}

            <section className="mt-12">
              <h2 className="section-title">What this project can include</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {page.features.map((feature, index) => (
                  <article className="feature-card" key={feature.title}>
                    <span className="text-xs font-bold tracking-widest text-forest">0{index + 1}</span>
                    <h3 className="mt-3 font-display text-lg font-bold text-ink">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{feature.description}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="mt-14">
              <FaqAccordion heading={`${page.name}: common questions`} items={page.faqs} />
            </section>
          </article>

          <aside className="grid content-start gap-5">
            <section className="rounded-[6px] bg-forest p-6 text-white">
              <p className="eyebrow eyebrow-on-dark"><span className="eyebrow-dot" />SALALAH · OMAN</p>
              <h2 className="mt-4 font-display text-2xl font-semibold">Let's plan a useful next step.</h2>
              <p className="mt-3 text-sm leading-6 text-white/70">Share your requirements and we can discuss scope, priorities and a suitable approach.</p>
              <Link className="button button-light mt-5 w-full" href="/contact">Start a conversation <span aria-hidden="true">↗</span></Link>
            </section>
            <section className="rounded-[6px] border border-line bg-surface p-6">
              <h2 className="font-display text-lg font-bold text-ink">Related pages</h2>
              <ul className="mt-4 grid gap-3">
                {page.related.map((related) => (
                  <li key={related.href}>
                    <Link className="flex items-center justify-between gap-3 text-sm text-muted transition hover:text-forest" href={related.href}>
                      {related.label}<span aria-hidden="true">↗</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
      </main>
    </>
  );
}
