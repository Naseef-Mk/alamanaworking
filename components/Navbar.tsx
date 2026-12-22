"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { services, solutions } from "../data/seoPages";
import { site } from "../lib/site";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-background/95 backdrop-blur">
      <div className="container-shell flex min-h-[76px] items-center justify-between gap-5">
        <Link className="flex items-center gap-2 sm:gap-3" href="/" onClick={closeMenu} aria-label={`${site.name} home`}>
          <Image
            alt=""
            className="h-9 w-9 object-contain sm:h-11 sm:w-11"
            height={44}
            priority
            src="/images/al-amana-logo.png"
            width={44}
          />
          <span className="whitespace-nowrap font-display text-[11px] font-extrabold tracking-wide text-ink sm:text-sm">
            AL AMANA <span className="text-forest">TECHNOLOGIES</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          <details className="nav-dropdown">
            <summary>Services <span aria-hidden="true">⌄</span></summary>
            <div className="nav-dropdown-panel">
              <Link href="/services">All services</Link>
              {services.map((service) => (
                <Link href={`/services/${service.slug}`} key={service.slug}>{service.name}</Link>
              ))}
            </div>
          </details>
          <details className="nav-dropdown">
            <summary>Solutions <span aria-hidden="true">⌄</span></summary>
            <div className="nav-dropdown-panel nav-dropdown-panel-wide">
              <Link href="/solutions">All solutions</Link>
              {solutions.map((solution) => (
                <Link href={`/solutions/${solution.slug}`} key={solution.slug}>{solution.name}</Link>
              ))}
            </div>
          </details>
          <Link className="nav-link" href="/portfolio">Portfolio</Link>
          <Link className="nav-link" href="/contact">Contact</Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a className="button button-outline button-nav" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">
            Let's talk <span aria-hidden="true">↗</span>
          </a>
        </div>

        <button
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="grid h-11 w-11 place-items-center rounded-[4px] border border-line text-ink md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          <span aria-hidden="true" className="text-xl">{menuOpen ? "×" : "☰"}</span>
        </button>
      </div>

      <nav
        aria-label="Mobile navigation"
        className={`mobile-navigation ${menuOpen ? "mobile-navigation-open" : ""}`}
        id="mobile-navigation"
        aria-hidden={!menuOpen}
      >
        <div className="container-shell grid gap-2 py-4">
          <Link href="/services" onClick={closeMenu}>Services</Link>
          <Link href="/solutions" onClick={closeMenu}>Solutions</Link>
          <Link href="/portfolio" onClick={closeMenu}>Portfolio</Link>
          <Link href="/contact" onClick={closeMenu}>Contact</Link>
          <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>WhatsApp us ↗</a>
        </div>
      </nav>
    </header>
  );
}
