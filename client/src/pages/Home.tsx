import { FormEvent, useEffect, useState } from "react";

type ServiceCategory = "Development" | "Design";
type ServiceFilter = "All" | ServiceCategory;

const whatsappNumber = "96892005361";
const mapUrl = "https://maps.app.goo.gl/dK4fcpmvWprRCM7MA";

const navItems = [
  { id: "services", label: "Services" },
  { id: "process", label: "Our process" },
  { id: "location", label: "Location" },
  { id: "faq", label: "FAQs" },
  { id: "contact", label: "Contact" },
];

const services: {
  title: string;
  category: ServiceCategory;
  description: string;
  items: string[];
  number: string;
  slug: string;
}[] = [
  {
    number: "01",
    slug: "website-design-salalah",
    category: "Development",
    title: "Website design",
    description: "Affordable, reliable website design and web development for businesses in Salalah and across Oman.",
    items: ["Business websites", "Landing pages", "Responsive layouts", "SEO-ready structure"],
  },
  {
    number: "02",
    slug: "web-development-oman",
    category: "Development",
    title: "Web applications",
    description: "Custom web app development for useful online tools, portals, and everyday business workflows.",
    items: ["Dashboards and portals", "Booking systems", "Customer workflows", "API integrations"],
  },
  {
    number: "03",
    slug: "software-development-oman",
    category: "Development",
    title: "Custom software",
    description: "Business software and computer solutions shaped around the way your team actually works.",
    items: ["Workflow tools", "Inventory systems", "Business reports", "Process automation"],
  },
  {
    number: "04",
    slug: "mobile-app-development-oman",
    category: "Development",
    title: "Mobile apps",
    description: "Mobile experiences designed to feel at home on iOS and Android.",
    items: ["iOS and Android", "Cross-platform apps", "Real-time features", "App launch support"],
  },
  {
    number: "05",
    slug: "logo-design-oman",
    category: "Design",
    title: "Brand identity",
    description: "A distinctive visual identity that helps people recognize your business.",
    items: ["Logo design", "Brand guidelines", "Marketing materials", "Visual direction"],
  },
  {
    number: "06",
    slug: "graphic-design-salalah",
    category: "Design",
    title: "Graphic design",
    description: "Clear, polished visuals for your campaigns, social channels, and print.",
    items: ["Posters and banners", "Social media graphics", "Packaging design", "Print collateral"],
  },
  {
    number: "07",
    slug: "ecommerce-development-oman",
    category: "Development",
    title: "E-commerce websites",
    description: "Online stores planned around your products, customers, and day-to-day operations.",
    items: ["Storefront design", "Product pages", "Mobile shopping", "Checkout planning"],
  },
];

const processSteps = [
  { number: "01", title: "Start with a conversation", description: "We learn about your business, goals, and what you need to make possible." },
  { number: "02", title: "Plan the right approach", description: "We map out the scope, key screens, and a clear direction for the work." },
  { number: "03", title: "Design and build", description: "We bring the idea to life, sharing progress and refining the details with you." },
  { number: "04", title: "Test and launch", description: "We check the experience, launch your project, and help you move forward." },
];

const deliverables = [
  "Company websites",
  "E-commerce stores",
  "Booking systems",
  "Business dashboards",
  "Restaurant menus",
  "Brand launch kits",
  "Campaign graphics",
  "Mobile-first apps",
];

const faqItems = [
  {
    question: "Do you offer affordable website design in Salalah?",
    answer: "We tailor each project to its goals and scope. Tell us what you need and the budget you have in mind, and we can discuss a suitable approach and estimate.",
  },
  {
    question: "Can you build a web app or custom software for my business?",
    answer: "Yes. We develop business websites, web applications, custom software, mobile apps, and digital design. Get in touch to talk through your requirements.",
  },
  {
    question: "What computer and IT services do you provide?",
    answer: "Our focus is software and digital work for businesses, including websites, web apps, custom software, mobile apps, branding, and graphic design.",
  },
  {
    question: "Where is Al Amana Technologies located?",
    answer: "We are based at City Mall, 211 Al Sadaah, Salalah 211, Oman. Use the map on this page for directions or contact us before visiting.",
  },
];

const officePhotos = [
  {
    src: "/images/office-front.jpeg",
    alt: "Wide view of the Al Amana Technologies office, with its sign and meeting table.",
  },
  {
    src: "/images/office-wide.jpeg",
    alt: "A second wide view of the Al Amana Technologies office interior.",
  },
  {
    src: "/images/office-desk.jpeg",
    alt: "Closer view of the Al Amana Technologies office sign and workstations.",
  },
];

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [officeSlide, setOfficeSlide] = useState(0);
  const [serviceFilter, setServiceFilter] = useState<ServiceFilter>("All");
  const [name, setName] = useState("");
  const [projectService, setProjectService] = useState("");
  const [projectBrief, setProjectBrief] = useState("");
  const [messageReady, setMessageReady] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add("motion-ready");
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    const sections = document.querySelectorAll<HTMLElement>("#home, #services, #process, #location, #faq, #contact");
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visibleSection) setActiveSection(visibleSection.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.25, 0.5] },
    );
    sections.forEach((section) => observer.observe(section));

    const revealObserver = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const intervalId = window.setInterval(() => {
      setOfficeSlide((current) => (current + 1) % officePhotos.length);
    }, 6500);

    return () => window.clearInterval(intervalId);
  }, []);

  const visibleServices = services.filter(
    (service) => serviceFilter === "All" || service.category === serviceFilter,
  );
  const whatsappMessage = [
    `Hi Al Amana Technologies, my name is ${name.trim()}.`,
    `I'm interested in ${projectService}.`,
    projectBrief.trim(),
  ].join(" ");
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  function prepareMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessageReady(true);
  }

  function clearPreparedMessage() {
    setMessageReady(false);
  }

  return (
    <div className="site-shell">
      <header className={`site-header${isScrolled ? " site-header--scrolled" : ""}`}>
        <nav className="layout nav-row" aria-label="Main navigation">
          <a className="brand-mark" href="#home" aria-label="Al Amana Technologies home">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663563800651/ec43yeaTqevznf9xYAQ2YW/converted_image_643b23e1.png"
              alt=""
            />
            <span>AL AMANA <b>TECHNOLOGIES</b></span>
          </a>

          <div className={`nav-links${mobileMenuOpen ? " nav-links--open" : ""}`}>
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSection === item.id ? "nav-link--active" : ""}
                aria-current={activeSection === item.id ? "location" : undefined}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>

          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="button button-small button-light nav-contact"
          >
            <span>Let's talk</span>
            <span aria-hidden="true">↗</span>
          </a>

          <button
            className={`menu-toggle${mobileMenuOpen ? " menu-toggle--open" : ""}`}
            type="button"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </nav>
        <div
          id="mobile-navigation"
          className={`mobile-nav-wrap${mobileMenuOpen ? " mobile-nav-wrap--open" : ""}`}
        >
          <div className={`mobile-nav${mobileMenuOpen ? " mobile-nav--open" : ""}`}>
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`} onClick={() => setMobileMenuOpen(false)}>
                {item.label}<span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-glow hero-glow--one" />
          <div className="hero-glow hero-glow--two" />
          <div className="layout hero-grid">
            <div className="hero-copy reveal">
              <div className="eyebrow"><span className="eyebrow-dot" /> DIGITAL STUDIO · SALALAH, OMAN</div>
              <h1>Website Design, Software Development &amp; Digital Solutions <span>in Salalah, Oman</span></h1>
              <p className="hero-description">
                Reliable website design, web apps, and software for businesses in Salalah and across Oman.
                Thoughtful digital work, made around your goals and budget.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#contact">
                  Tell us what you need <span aria-hidden="true">↗</span>
                </a>
                <a className="button button-quiet" href="#services">
                  Explore services <span aria-hidden="true">↓</span>
                </a>
              </div>
              <div className="hero-proof">
                <div className="proof-mark" aria-hidden="true">A</div>
                <p><strong>From first idea to final launch.</strong><span>One friendly team for your digital work.</span></p>
              </div>
            </div>

            <div className="hero-art reveal">
              <div className="hero-art-glow" />
              <div className="hero-photo">
                {officePhotos.map((photo, index) => (
                  <img
                    className={`hero-art-image${officeSlide === index ? " hero-art-image--active" : ""}`}
                    key={photo.src}
                    src={photo.src}
                    alt={photo.alt}
                    aria-hidden={officeSlide !== index}
                    loading={index === 0 ? "eager" : "lazy"}
                  />
                ))}
              </div>
              <div className="floating-card floating-card--top">
                <span className="floating-icon" aria-hidden="true">✳</span>
                <span><strong>Built around you</strong><small>Design · Development · Support</small></span>
              </div>
              <div className="floating-card floating-card--bottom">
                <span className="status-dot" />
                <span><strong>Salalah, Oman</strong><small>Ideas made into useful things</small></span>
              </div>
              <div className="office-photo-controls" role="group" aria-label="Office photo gallery">
                {officePhotos.map((photo, index) => (
                  <button
                    className={officeSlide === index ? "office-photo-dot office-photo-dot--active" : "office-photo-dot"}
                    key={photo.src}
                    type="button"
                    aria-label={`Show office photo ${index + 1} of ${officePhotos.length}`}
                    aria-pressed={officeSlide === index}
                    onClick={() => setOfficeSlide(index)}
                  />
                ))}
                <span aria-hidden="true">{`0${officeSlide + 1} / 0${officePhotos.length}`}</span>
              </div>
              <span className="art-index">AAT / 01</span>
            </div>
          </div>
          <div className="hero-bottom layout">
            <span>SCROLL TO EXPLORE</span>
            <div className="scroll-line" />
            <span>01 — 06</span>
          </div>
        </section>

        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            <span>WEBSITE DESIGN</span><i>✳</i><span>WEB APP DEVELOPMENT</span><i>✳</i><span>BUSINESS SOFTWARE</span><i>✳</i><span>MOBILE APPS</span><i>✳</i><span>BRAND & GRAPHIC DESIGN</span><i>✳</i>
            <span>WEBSITE DESIGN</span><i>✳</i><span>WEB APP DEVELOPMENT</span><i>✳</i><span>BUSINESS SOFTWARE</span><i>✳</i><span>MOBILE APPS</span><i>✳</i><span>BRAND & GRAPHIC DESIGN</span><i>✳</i>
          </div>
        </div>

        <section className="services-section section-pad" id="services">
          <div className="layout">
            <div className="section-heading reveal">
              <div>
                <div className="eyebrow"><span className="eyebrow-dot" /> WHAT WE DO</div>
                <h2>Web design, apps, and software <span>for real business needs.</span></h2>
              </div>
              <p>Looking for a reliable website designer or web app developer in Salalah? Explore practical digital services for your next step.</p>
            </div>

            <div className="service-toolbar">
              <p><span className="toolbar-count">0{visibleServices.length}</span> ways we can help</p>
              <div className="filter-tabs" role="group" aria-label="Filter services">
                {(["All", "Development", "Design"] as ServiceFilter[]).map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    className={serviceFilter === filter ? "filter-tab filter-tab--active" : "filter-tab"}
                    aria-pressed={serviceFilter === filter}
                    onClick={() => setServiceFilter(filter)}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            <div className="services-grid reveal" aria-live="polite">
              {visibleServices.map((service) => (
                <article className="service-card" key={service.title}>
                  <div className="service-card-top">
                    <span className="service-number">{service.number}</span>
                    <span className="service-category">{service.category}</span>
                  </div>
                  <h3><a href={`/${service.slug}/`}>{service.title}</a></h3>
                  <p>{service.description}</p>
                  <ul>
                    {service.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <a
                    href="#contact"
                    className="service-link"
                    onClick={() => {
                      setProjectService(service.title);
                      setMessageReady(false);
                    }}
                    aria-label={`Ask us about ${service.title}`}
                  >
                    Discuss this service <span aria-hidden="true">↗</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="work-section section-pad" id="work">
          <div className="layout work-grid reveal">
            <div className="work-visual">
              <img
                src="/images/office-desk.jpeg"
                alt="Al Amana Technologies office interior with the company sign and workstations."
                loading="lazy"
              />
              <div className="work-caption"><span>AL AMANA TECHNOLOGIES</span><span>SALALAH, OMAN</span></div>
            </div>
            <div className="work-copy">
              <div className="eyebrow"><span className="eyebrow-dot" /> MADE FOR YOUR BUSINESS</div>
              <h2>Not just a pretty screen. <span>A better way to work.</span></h2>
              <p>Every project should solve something real. We pair considered design with reliable web development and practical computer software to make digital experiences people enjoy using.</p>
              <div className="deliverables-grid">
                {deliverables.map((item, index) => (
                  <div className="deliverable" key={item}>
                    <span>0{index + 1}</span>{item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="process-section section-pad" id="process">
          <div className="layout">
            <div className="section-heading section-heading--process reveal">
              <div>
                <div className="eyebrow"><span className="eyebrow-dot" /> HOW WE WORK</div>
                <h2>A clear path from <span>hello to launch.</span></h2>
              </div>
              <p>No mystery process. Just good communication, careful work, and a team that keeps you in the loop.</p>
            </div>
            <div className="process-grid reveal">
              {processSteps.map((step) => (
                <article className="process-step" key={step.number}>
                  <span className="process-number">{step.number}</span>
                  <span className="process-marker" />
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="faq-section section-pad" id="faq">
          <div className="layout faq-grid reveal">
            <div className="faq-heading">
              <div className="eyebrow"><span className="eyebrow-dot" /> GOOD TO KNOW</div>
              <h2>Questions, <span>answered.</span></h2>
              <p>Some quick details about working with Al Amana Technologies.</p>
            </div>
            <div className="faq-list">
              {faqItems.map((item, index) => (
                <details className="faq-item" key={item.question}>
                  <summary><span className="faq-number">0{index + 1}</span>{item.question}<span className="faq-toggle" aria-hidden="true" /></summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="location-section section-pad" id="location">
          <div className="layout location-grid reveal">
            <div className="location-copy">
              <div className="eyebrow"><span className="eyebrow-dot" /> COME SAY HELLO</div>
              <h2>Rooted in <span>Salalah.</span> Ready to work anywhere.</h2>
              <p>Al Amana Technologies is based at City Mall, 211 Al Sadaah, Salalah 211, Oman. Get directions or message us to discuss your next website, web app, or software project.</p>
              <a className="button button-outline" href={mapUrl} target="_blank" rel="noopener noreferrer">
                Get directions <span aria-hidden="true">↗</span>
              </a>
              <div className="location-note"><span className="status-dot" /> SALALAH, DHOFAR GOVERNORATE · OMAN</div>
            </div>
            <div className="map-frame">
              <iframe
                title="Al Amana Technologies location in Salalah, Oman"
                src="https://maps.google.com/maps?q=17.0525906%2C54.1674621&z=15&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="map-label">
                <span className="map-pin" aria-hidden="true">●</span>
                <span><strong>Al Amana Technologies</strong><small>Open in Google Maps ↗</small></span>
              </a>
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="layout contact-grid reveal">
            <div className="contact-copy">
              <div className="eyebrow"><span className="eyebrow-dot" /> YOUR NEXT STEP</div>
              <h2>Have an idea? <span>Let's make it happen.</span></h2>
              <p>Tell us a little about what you need. We’ll help you figure out a good place to start.</p>
              <a className="contact-direct" href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer">
                <span className="direct-icon" aria-hidden="true">↗</span>
                <span><small>PREFER A QUICK CHAT?</small><strong>Message us on WhatsApp</strong></span>
              </a>
              <a className="contact-phone" href={`tel:+${whatsappNumber}`}>+968 92005361</a>
            </div>

            <div className="contact-form-card">
              <form onSubmit={prepareMessage} onChange={clearPreparedMessage}>
                <label htmlFor="contact-name">Your name</label>
                <input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  placeholder="What should we call you?"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                />
                <label htmlFor="contact-service">What can we help with?</label>
                <select
                  id="contact-service"
                  name="service"
                  value={projectService}
                  onChange={(event) => setProjectService(event.target.value)}
                  required
                >
                  <option value="" disabled>Select a service</option>
                  {services.map((service) => <option key={service.title} value={service.title}>{service.title}</option>)}
                  <option value="Something else">Something else</option>
                </select>
                <label htmlFor="contact-brief">A little about your project</label>
                <textarea
                  id="contact-brief"
                  name="brief"
                  placeholder="What are you hoping to build?"
                  rows={3}
                  value={projectBrief}
                  onChange={(event) => setProjectBrief(event.target.value)}
                  required
                />
                {messageReady ? (
                  <a className="button button-primary form-submit" href={whatsappLink} target="_blank" rel="noopener noreferrer">
                    Continue in WhatsApp <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <button className="button button-primary form-submit" type="submit">
                    Prepare my message <span aria-hidden="true">↗</span>
                  </button>
                )}
                <p className="form-note">Your message opens in WhatsApp so you can review it before sending.</p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="layout footer-main">
          <div className="footer-brand">
            <a className="brand-mark" href="#home">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663563800651/ec43yeaTqevznf9xYAQ2YW/converted_image_643b23e1.png"
                alt=""
                loading="lazy"
              />
              <span>AL AMANA <b>TECHNOLOGIES</b></span>
            </a>
            <p>Digital ideas, thoughtfully made.<br />Salalah, Oman · Working everywhere.</p>
          </div>
          <div className="footer-column">
            <h3>Explore</h3>
            <a href="#services">Services</a>
            <a href="#process">Our process</a>
            <a href="#faq">FAQs</a>
            <a href="#location">Location</a>
          </div>
          <div className="footer-column">
            <h3>Say hello</h3>
            <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
            <a href={`tel:+${whatsappNumber}`}>+968 92005361</a>
            <a href={mapUrl} target="_blank" rel="noopener noreferrer">Find us in Salalah ↗</a>
          </div>
        </div>
        <div className="layout footer-bottom">
          <span>© {new Date().getFullYear()} Al Amana Technologies</span>
          <a href="#home">Back to top ↑</a>
          <span>OFFICE PHOTOS PROVIDED BY AL AMANA TECHNOLOGIES · MADE WITH CARE IN OMAN</span>
        </div>
      </footer>
    </div>
  );
}
