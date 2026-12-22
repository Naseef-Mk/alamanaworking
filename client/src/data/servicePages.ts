import pageData from "./service-pages.json?raw";

export type ServicePageData = {
  slug: string;
  serviceName: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  overviewHeading: string;
  overview: string[];
  deliverablesHeading: string;
  deliverables: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
  relatedSlugs: string[];
};

export const servicePages = JSON.parse(pageData) as ServicePageData[];
