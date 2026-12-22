"use client";

import { useState } from "react";

const projects = [
  { title: "Business website", category: "Web", description: "A clear company presence with service pages, location information and a customer inquiry path." },
  { title: "Mobile app experience", category: "Mobile", description: "A scoped mobile product concept organized around audience needs and priority workflows." },
  { title: "Operations and POS software", category: "ERP", description: "A sample scope connecting sales, stock records and useful operational reporting." },
  { title: "Visual identity", category: "Branding", description: "A logo and brand direction designed to work across digital and printed materials." },
  { title: "Online store", category: "E-commerce", description: "An e-commerce structure for product discovery, mobile browsing and checkout planning." },
];
const categories = ["All", "Web", "Mobile", "ERP", "Branding", "E-commerce"];

export default function PortfolioGrid() {
  const [activeCategory, setActiveCategory] = useState("All");
  const visibleProjects = activeCategory === "All"
    ? projects
    : projects.filter((project) => project.category === activeCategory);

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter project examples">
        {categories.map((category) => (
          <button
            aria-pressed={activeCategory === category}
            className={`filter-pill ${activeCategory === category ? "filter-pill-active" : ""}`}
            key={category}
            onClick={() => setActiveCategory(category)}
            type="button"
          >
            {category}
          </button>
        ))}
      </div>
      <p className="mb-7 text-sm leading-6 text-muted">
        These are representative project scopes, not published client case studies. Specific work is shared only with permission.
      </p>
      <div aria-live="polite" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project, index) => (
          <article className="portfolio-card" key={project.title}>
            <span className="eyebrow"><span className="eyebrow-dot" />{project.category} · EXAMPLE SCOPE</span>
            <span aria-hidden="true" className="portfolio-number">0{index + 1}</span>
            <h2 className="mt-8 font-display text-2xl font-semibold text-ink">{project.title}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">{project.description}</p>
          </article>
        ))}
      </div>
    </>
  );
}
