import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const clientDirectory = join(projectRoot, "client");
const pagesPath = join(clientDirectory, "src", "data", "service-pages.json");
const pages = JSON.parse(readFileSync(pagesPath, "utf8"));
const websiteUrl = "https://www.alamanatech.com";
const officeImage = `${websiteUrl}/images/office-front.jpeg`;

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function jsonLd(value) {
  return JSON.stringify(value).replaceAll("<", "\\u003c");
}

function createServiceSchema(page, canonicalUrl) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${canonicalUrl}#service`,
    name: page.serviceName,
    description: page.description,
    serviceType: page.serviceName,
    url: canonicalUrl,
    image: officeImage,
    provider: {
      "@type": "LocalBusiness",
      "@id": `${websiteUrl}/#business`,
      name: "Al Amana Technologies",
      url: `${websiteUrl}/`,
      telephone: "+96892005361",
      address: {
        "@type": "PostalAddress",
        streetAddress: "City Mall, 211 Al Sadaah",
        addressLocality: "Salalah",
        addressRegion: "Dhofar",
        postalCode: "211",
        addressCountry: "OM",
      },
    },
    areaServed: [
      { "@type": "City", name: "Salalah" },
      { "@type": "Country", name: "Oman" },
    ],
  };
}

function createFaqSchema(page) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

function createStaticContent(page) {
  const overview = page.overview.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("\n");
  const deliverables = page.deliverables
    .map((item) => `<li><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p></li>`)
    .join("\n");
  const faqs = page.faqs
    .map((faq) => `<details><summary>${escapeHtml(faq.question)}</summary><p>${escapeHtml(faq.answer)}</p></details>`)
    .join("\n");
  const relatedLinks = page.relatedSlugs
    .map((slug) => {
      const relatedPage = pages.find((candidate) => candidate.slug === slug);
      return relatedPage
        ? `<li><a href="/${relatedPage.slug}/">${escapeHtml(relatedPage.serviceName)}</a></li>`
        : "";
    })
    .join("\n");

  return `<main>
      <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/#services">Services</a> / ${escapeHtml(page.serviceName)}</nav>
      <p>${escapeHtml(page.eyebrow)}</p>
      <h1>${escapeHtml(page.h1)}</h1>
      <p>${escapeHtml(page.intro)}</p>
      <p>Al Amana Technologies is based in Salalah and serves businesses across Oman.</p>
      <a href="https://wa.me/96892005361?text=${encodeURIComponent(`Hi Al Amana Technologies, I would like to discuss ${page.serviceName}.`)}">Discuss your project on WhatsApp</a>
      <section>
        <h2>${escapeHtml(page.overviewHeading)}</h2>
        ${overview}
      </section>
      <section>
        <h2>${escapeHtml(page.deliverablesHeading)}</h2>
        <ul>${deliverables}</ul>
      </section>
      <section>
        <h2>About ${escapeHtml(page.serviceName.toLowerCase())}</h2>
        ${faqs}
      </section>
      <nav aria-label="Related services"><h2>Related services</h2><ul>${relatedLinks}</ul></nav>
    </main>`;
}

function createHtml(page) {
  const canonicalUrl = `${websiteUrl}/${page.slug}/`;
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const staticContent = createStaticContent(page);
  const serviceSchema = jsonLd(createServiceSchema(page, canonicalUrl));
  const faqSchema = jsonLd(createFaqSchema(page));

  return `<!doctype html>
<html lang="en-OM">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <meta name="theme-color" content="#f7f7f2" />
    <link rel="canonical" href="${canonicalUrl}" />
    <link rel="alternate" hreflang="en-OM" href="${canonicalUrl}" />
    <link rel="alternate" hreflang="x-default" href="${canonicalUrl}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:locale" content="en_OM" />
    <meta property="og:image" content="${officeImage}" />
    <meta property="og:image:alt" content="Al Amana Technologies office in Salalah, Oman" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${officeImage}" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <script type="application/ld+json">${serviceSchema}</script>
    <script type="application/ld+json">${faqSchema}</script>
  </head>
  <body>
    <div id="root">${staticContent}</div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`;
}

for (const page of pages) {
  const pageDirectory = join(clientDirectory, page.slug);
  mkdirSync(pageDirectory, { recursive: true });
  writeFileSync(join(pageDirectory, "index.html"), createHtml(page), "utf8");
}

console.log(`Generated ${pages.length} SEO landing pages.`);
