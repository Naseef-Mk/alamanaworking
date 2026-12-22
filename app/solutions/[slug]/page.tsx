import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SeoLandingPage from "../../../components/SeoLandingPage";
import { solutions } from "../../../data/seoPages";
import { pageMetadata } from "../../../lib/metadata";

type SolutionPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return solutions.map((solution) => ({ slug: solution.slug }));
}

export async function generateMetadata({ params }: SolutionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const solution = solutions.find((page) => page.slug === slug);
  if (!solution) return {};

  return pageMetadata({
    title: solution.title,
    description: solution.description,
    path: `/solutions/${solution.slug}`,
  });
}

export default async function SolutionDetailPage({ params }: SolutionPageProps) {
  const { slug } = await params;
  const solution = solutions.find((page) => page.slug === slug);
  if (!solution) notFound();

  return <SeoLandingPage page={solution} section="Solutions" />;
}
