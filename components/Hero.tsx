import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

type HeroProps = {
  eyebrow: string;
  heading: ReactNode;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  imageAlt: string;
};

export default function Hero({
  eyebrow,
  heading,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  imageAlt,
}: HeroProps) {
  return (
    <section className="hero-surface overflow-hidden">
      <div className="container-shell grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.05fr_.95fr] lg:gap-16 lg:py-24">
        <div className="relative z-10">
          <p className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</p>
          <h1 className="hero-heading">
            {heading}
          </h1>
          <p className="hero-description">{description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="button button-dark" href={primaryHref}>{primaryLabel}<span aria-hidden="true">↗</span></Link>
            <Link className="button button-outline" href={secondaryHref}>{secondaryLabel}<span aria-hidden="true">↓</span></Link>
          </div>
          <div className="mt-9 flex items-center gap-3 text-sm text-muted">
            <span className="status-dot" />
            <span>Salalah, Dhofar · Oman</span>
          </div>
        </div>
        <div className="hero-image-frame">
          <div className="hero-image-content">
            <Image
              alt={imageAlt}
              className="object-cover"
              fill
              priority
              sizes="(min-width: 1024px) 48vw, 100vw"
              src="/images/office-front.jpeg"
            />
            <div className="hero-image-caption">
              <span className="text-xs font-semibold tracking-[0.16em]">AL AMANA TECHNOLOGIES</span>
              <span className="text-xs text-white/70">SALALAH, OMAN</span>
            </div>
            <div aria-hidden="true" className="hero-image-stamp">AAT <span>✳</span> 01</div>
          </div>
        </div>
      </div>
    </section>
  );
}
