import Image from "next/image";
import Link from "next/link";
import ContactForm from "../components/ContactForm";
import FaqAccordion from "../components/FaqAccordion";
import Hero from "../components/Hero";
import ProcessTimeline from "../components/ProcessTimeline";
import SchemaMarkup from "../components/SchemaMarkup";
import ServiceCard from "../components/ServiceCard";
import { services, solutions } from "../data/seoPages";
import { brandMetadata, pageMetadata } from "../lib/metadata";
import { site } from "../lib/site";

export const metadata = pageMetadata({
  ...brandMetadata,
  path: "/",
});

const homeFaqs = [
  {
    question: "What digital services does Al Amana Technologies provide?",
    answer: "We discuss website design, web apps, custom software, mobile apps, logo and brand design, and graphic design, along with selected industry and platform solutions.",
  },
  {
    question: "Do you work with businesses outside Salalah?",
    answer: "We are based in Salalah and can discuss projects in Dhofar, Muscat and elsewhere in Oman. Remote collaboration across the GCC can be considered for suitable work.",
  },
  {
    question: "Can you create an online store or Shopify website?",
    answer: "We can scope an e-commerce website, including Shopify or WooCommerce where appropriate. Platform, payment and delivery requirements are checked before implementation.",
  },
  {
    question: "Can you build software for restaurant or salon bookings?",
    answer: "Restaurant menus, ordering requests, salon service pages and appointment workflows can be discussed. Integrations depend on the chosen provider and operational requirements.",
  },
  {
    question: "Can you develop ERP software for laundry, schools or travel agencies?",
    answer: "We can scope laundry management, school administration and travel agency booking workflows. Any airline or GDS integration depends on authorized provider access and agreed technical requirements.",
  },
  {
    question: "How do I get a project estimate?",
    answer: "Share your goals, users, key requirements and timeframe. We will discuss an appropriate scope before preparing a project estimate.",
  },
];

const homeFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function HomePage() {
  return (
    <main>
      <SchemaMarkup data={homeFaqSchema} />
      <Hero
        description="Reliable website design, web apps, and software for businesses in Salalah and across Oman. Thoughtful digital work, made around your goals and budget."
        eyebrow="DIGITAL STUDIO · SALALAH, OMAN"
        heading={<>Website Design, Software Development &amp; Digital Solutions in <span>Salalah, Oman</span></>}
        imageAlt="Wide view of the Al Amana Technologies office, with its sign and meeting table."
        primaryHref="/contact"
        primaryLabel="Tell us what you need"
        secondaryHref="#services"
        secondaryLabel="Explore services"
      />

      <section className="bg-surface py-16 sm:py-24" id="services">
        <div className="container-shell">
        <div className="mb-9 grid gap-5 md:grid-cols-[1fr_0.65fr] md:items-end">
          <div>
            <p className="eyebrow"><span className="eyebrow-dot" />WHAT WE DO</p>
            <h2 className="section-title mt-4">Digital services built around real business needs.</h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-muted">
            From a clear business website to a custom workflow, find the right starting point for your next project.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCard
              description={service.description}
              eyebrow={index < 4 ? "Development" : "Design"}
              href={`/services/${service.slug}`}
              key={service.slug}
              number={`0${index + 1}`}
              title={service.name}
            />
          ))}
        </div>
        <Link className="button button-outline mt-7" href="/services">Explore all services <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-24">
        <div className="container-shell">
          <div className="mb-9 max-w-3xl">
            <p className="eyebrow"><span className="eyebrow-dot" />INDUSTRY & PLATFORM SOLUTIONS</p>
            <h2 className="section-title mt-4">Digital experiences for the way your industry works.</h2>
            <p className="mt-4 text-sm leading-7 text-muted">
              Explore focused starting points for commerce, hospitality, education, travel and business operations.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((solution, index) => (
              <ServiceCard
                description={solution.description}
                eyebrow={index < 2 ? "Platforms" : index < 4 ? "Industry" : "Business software"}
                href={`/solutions/${solution.slug}`}
                key={solution.slug}
                number={`0${index + 1}`}
                title={solution.name}
              />
            ))}
          </div>
          <Link className="button button-outline mt-7" href="/solutions">Explore all solutions <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="bg-[#edf1e8] py-16 sm:py-24">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div className="relative min-h-[310px] overflow-hidden rounded-[9px] bg-[#e8eee6] sm:min-h-[420px]">
          <Image
            alt="Inside the Al Amana Technologies office in Salalah"
            className="object-cover"
            fill
            loading="lazy"
            sizes="(min-width: 1024px) 42vw, 100vw"
            src="/images/office-wide.jpeg"
          />
        </div>
        <div>
          <p className="eyebrow"><span className="eyebrow-dot" />A PRACTICAL PARTNER</p>
          <h2 className="section-title mt-4">Good digital work begins with understanding your business.</h2>
          <p className="mt-5 text-sm leading-7 text-muted">
            Al Amana Technologies is based in Salalah, Dhofar. We take time to understand the people, process and priorities behind a project before agreeing on the work.
          </p>
          <ul className="mt-7 grid gap-4">
            {[
              ["Clear scope", "Priorities, assumptions and deliverables are discussed before work begins."],
              ["Built for your audience", "Content and interactions are shaped around the people using the service."],
              ["Local, collaborative communication", "Meet in Salalah or coordinate remotely across Oman and the GCC."],
            ].map(([title, description]) => (
              <li className="flex gap-4" key={title}>
                <span aria-hidden="true" className="mt-1 grid h-6 w-6 flex-none place-items-center rounded-full bg-leaf text-xs font-bold text-ink">✓</span>
                <div>
                  <h3 className="font-bold text-ink">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-24" id="process">
        <div className="container-shell">
          <div className="mb-10 max-w-3xl">
            <p className="eyebrow"><span className="eyebrow-dot" />HOW WE WORK</p>
            <h2 className="section-title mt-4">A clear path from first conversation to launch.</h2>
          </div>
          <ProcessTimeline />
        </div>
      </section>

      <section className="bg-[#f0f3ea] py-16 sm:py-24" id="faq">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="eyebrow"><span className="eyebrow-dot" />GOOD TO KNOW</p>
          <h2 className="section-title mt-4">Questions, answered.</h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-muted">A few details about working with a digital agency in Salalah, Oman.</p>
          <Link className="mt-6 inline-flex font-bold text-forest underline underline-offset-4" href="/contact">Ask us about your project ↗</Link>
        </div>
        <FaqAccordion heading="Frequently asked questions" items={homeFaqs} />
        </div>
      </section>

      <section className="contact-surface py-16 text-white sm:py-24" id="contact">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="eyebrow eyebrow-on-dark"><span className="eyebrow-dot" />YOUR NEXT STEP</p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-[-0.05em] sm:text-5xl">Have an idea? Let's make a plan.</h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-white/70">Tell us a little about your project. We will review the brief and continue the conversation with you on WhatsApp.</p>
            <p className="mt-8 text-sm text-white/60">Prefer a quick chat?</p>
            <a className="mt-2 inline-flex font-semibold text-leaf underline underline-offset-4" href={`https://wa.me/${site.whatsapp}`} rel="noopener noreferrer" target="_blank">Message Al Amana Technologies ↗</a>
          </div>
          <ContactForm />
        </div>
      </section>

      <section className="bg-[#f8f8f3] py-16 sm:py-20" id="location">
        <div className="container-shell grid gap-9 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <p className="eyebrow"><span className="eyebrow-dot" />COME SAY HELLO</p>
          <h2 className="section-title mt-4">Rooted in Salalah. Ready to work across Oman.</h2>
          <p className="mt-4 text-sm leading-7 text-muted">
            Visit Al Amana Technologies at City Mall, 211 Al Sadaah, Salalah 211, Oman. Contact us before your visit if you need directions or want to arrange a meeting.
          </p>
          <a className="button button-outline mt-6" href={site.mapUrl} rel="noopener noreferrer" target="_blank">Get directions <span aria-hidden="true">↗</span></a>
          <p className="mt-5 text-sm text-muted"><a className="font-semibold text-forest" href={`tel:${site.phone}`}>{site.phone}</a></p>
        </div>
        <iframe
          allowFullScreen
          className="location-frame w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src={site.mapEmbedUrl}
          title="Map showing Al Amana Technologies in Salalah, Oman"
        />
        </div>
      </section>
    </main>
  );
}
