import Breadcrumbs from "../../components/Breadcrumbs";
import PortfolioGrid from "../../components/PortfolioGrid";
import { pageMetadata } from "../../lib/metadata";

export const metadata = pageMetadata({
  title: "Digital Project Types | Al Amana Technologies",
  description: "Explore example website, app, ERP, branding and e-commerce project scopes from Al Amana Technologies in Salalah, Oman.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container-shell py-12 sm:py-16">
          <Breadcrumbs currentPath="/portfolio" items={[{ label: "Home", href: "/" }, { label: "Portfolio" }]} />
          <p className="eyebrow"><span className="eyebrow-dot" />PROJECT CAPABILITIES · SALALAH, OMAN</p>
          <h1 className="mt-5 max-w-4xl font-display text-4xl font-semibold leading-tight tracking-[-0.05em] text-ink sm:text-5xl lg:text-6xl">Digital project scopes, shaped around your business.</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">
            Browse example project directions across web, mobile, ERP, branding and e-commerce. Each brief is scoped to the business and its users.
          </p>
        </div>
      </section>
      <section className="container-shell py-12 sm:py-16">
        <PortfolioGrid />
      </section>
    </main>
  );
}
