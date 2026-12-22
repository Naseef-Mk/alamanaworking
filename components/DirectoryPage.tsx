import Link from "next/link";
import type { SeoPage } from "../data/seoPages";
import Breadcrumbs from "./Breadcrumbs";
import ServiceCard from "./ServiceCard";

type DirectoryPageProps = {
  title: string;
  intro: string;
  label: string;
  path: string;
  pages: SeoPage[];
  cardType: string;
};

export default function DirectoryPage({ title, intro, label, path, pages, cardType }: DirectoryPageProps) {
  return (
    <main>
      <section className="page-hero">
        <div className="container-shell py-12 sm:py-16">
          <Breadcrumbs currentPath={path} items={[{ label: "Home", href: "/" }, { label }]} />
          <p className="eyebrow"><span className="eyebrow-dot" />AL AMANA TECHNOLOGIES · SALALAH, OMAN</p>
          <h1 className="mt-5 max-w-4xl font-display text-4xl font-semibold leading-tight tracking-[-0.05em] text-ink sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">{intro}</p>
          <Link className="button button-dark mt-7" href="/contact">Talk through a project <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
      <section className="container-shell py-14 sm:py-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pages.map((page, index) => (
            <ServiceCard
              description={page.description}
              eyebrow={cardType}
              href={`${path}${page.slug}`}
              key={page.slug}
              number={`0${index + 1}`}
              title={page.name}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
