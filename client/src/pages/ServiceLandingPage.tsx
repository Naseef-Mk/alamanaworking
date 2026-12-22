import { servicePages, type ServicePageData } from "../data/servicePages";

const whatsappNumber = "96892005361";
const mapUrl = "https://maps.app.goo.gl/dK4fcpmvWprRCM7MA";
const phoneNumber = "+96892005361";

type ServiceLandingPageProps = {
  page: ServicePageData;
};

export default function ServiceLandingPage({ page }: ServiceLandingPageProps) {
  const relatedPages = page.relatedSlugs
    .map((slug) => servicePages.find((servicePage) => servicePage.slug === slug))
    .filter((servicePage): servicePage is ServicePageData => Boolean(servicePage));
  const whatsappMessage = encodeURIComponent(
    `Hi Al Amana Technologies, I would like to discuss ${page.serviceName}.`,
  );
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <div className="site-shell service-page-shell">
      <header className="service-page-header">
        <div className="layout service-page-nav">
          <a className="brand-mark" href="/" aria-label="Al Amana Technologies home">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663563800651/ec43yeaTqevznf9xYAQ2YW/converted_image_643b23e1.png"
              alt=""
            />
            <span>AL AMANA <b>TECHNOLOGIES</b></span>
          </a>
          <nav aria-label="Service page navigation">
            <a href="/#services">All services</a>
            <a href="/#location">Location</a>
          </nav>
          <a className="button button-primary button-small" href={whatsappLink} target="_blank" rel="noopener noreferrer">
            Get a quote <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <main>
        <section className="service-page-hero">
          <div className="layout">
            <nav className="service-breadcrumbs" aria-label="Breadcrumb">
              <a href="/">Home</a><span aria-hidden="true">/</span>
              <a href="/#services">Services</a><span aria-hidden="true">/</span>
              <span aria-current="page">{page.serviceName}</span>
            </nav>
            <div className="eyebrow"><span className="eyebrow-dot" /> {page.eyebrow}</div>
            <h1>{page.h1}</h1>
            <p className="service-page-intro">{page.intro}</p>
            <div className="service-page-actions">
              <a className="button button-primary" href={whatsappLink} target="_blank" rel="noopener noreferrer">
                Discuss your project <span aria-hidden="true">↗</span>
              </a>
              <a className="button button-outline" href="/#services">
                Explore all services <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="service-page-location"><span className="status-dot" /> SALALAH, DHOFAR · SERVING OMAN</div>
          </div>
        </section>

        <div className="layout service-page-layout">
          <article className="service-page-content">
            <section className="service-page-overview">
              <div className="eyebrow"><span className="eyebrow-dot" /> AL AMANA TECHNOLOGIES</div>
              <h2>{page.overviewHeading}</h2>
              {page.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>

            <section className="service-page-deliverables">
              <div className="eyebrow"><span className="eyebrow-dot" /> PROJECT SCOPE</div>
              <h2>{page.deliverablesHeading}</h2>
              <div className="service-deliverables-grid">
                {page.deliverables.map((item, index) => (
                  <article className="service-deliverable-card" key={item.title}>
                    <span className="service-deliverable-number">0{index + 1}</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="service-page-faq" aria-labelledby="service-faq-heading">
              <div className="eyebrow"><span className="eyebrow-dot" /> COMMON QUESTIONS</div>
              <h2 id="service-faq-heading">About {page.serviceName.toLowerCase()}</h2>
              <div className="service-faq-list">
                {page.faqs.map((faq, index) => (
                  <details className="service-faq-item" key={faq.question}>
                    <summary>
                      <span className="service-faq-number">0{index + 1}</span>
                      {faq.question}
                      <span className="faq-toggle" aria-hidden="true" />
                    </summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          </article>

          <aside className="service-page-aside">
            <section className="service-aside-card service-aside-quote">
              <div className="eyebrow"><span className="eyebrow-dot" /> START A CONVERSATION</div>
              <h2>Planning a project?</h2>
              <p>Tell us what you are looking to build. We will discuss the requirements and a suitable scope.</p>
              <a className="button button-primary" href={whatsappLink} target="_blank" rel="noopener noreferrer">
                Message us on WhatsApp <span aria-hidden="true">↗</span>
              </a>
              <a className="service-aside-phone" href={`tel:${phoneNumber}`}>{phoneNumber}</a>
            </section>

            <section className="service-aside-card">
              <div className="eyebrow"><span className="eyebrow-dot" /> BASED IN SALALAH</div>
              <h2>Working across Oman</h2>
              <p>Visit Al Amana Technologies at City Mall, 211 Al Sadaah, Salalah 211.</p>
              <a className="service-aside-link" href={mapUrl} target="_blank" rel="noopener noreferrer">
                Get directions <span aria-hidden="true">↗</span>
              </a>
            </section>

            <nav className="service-related" aria-label="Related services">
              <h2>Related services</h2>
              {relatedPages.map((relatedPage) => (
                <a key={relatedPage.slug} href={`/${relatedPage.slug}/`}>
                  {relatedPage.serviceName}<span aria-hidden="true">↗</span>
                </a>
              ))}
            </nav>
          </aside>
        </div>
      </main>

      <footer className="site-footer service-page-footer">
        <div className="layout footer-bottom">
          <span>© {new Date().getFullYear()} Al Amana Technologies</span>
          <a href="/">Back to homepage</a>
          <span>BASED IN SALALAH, OMAN</span>
        </div>
      </footer>
    </div>
  );
}
