import Link from "next/link";
import { services, solutions } from "../data/seoPages";
import { site } from "../lib/site";

const softwareLinks = [
  { label: "Custom software development", href: "/services/custom-software" },
  { label: "Web app development", href: "/services/web-app-development" },
];

export default function Footer() {
  return (
    <footer className="bg-footer text-white">
      <div className="container-shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-5">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link className="font-display text-sm font-extrabold tracking-wide" href="/">AL AMANA <span className="text-leaf">TECHNOLOGIES</span></Link>
          <p className="mt-4 max-w-xs text-sm leading-7 text-white/65">
            Digital services and software, thoughtfully planned in Salalah, Oman.
          </p>
        </div>
        <FooterColumn heading="Core services" links={services.map((service) => ({ label: service.name, href: `/services/${service.slug}` }))} />
        <FooterColumn heading="E-commerce & platforms" links={solutions.slice(0, 2).map((solution) => ({ label: solution.name, href: `/solutions/${solution.slug}` }))} />
        <FooterColumn heading="Industries & software" links={[...solutions.slice(2), ...softwareLinks].map((item) => ("slug" in item ? { label: item.name, href: `/solutions/${item.slug}` } : item))} />
        <div>
          <h2 className="mb-4 text-sm font-bold text-white">Contact</h2>
          <ul className="grid gap-3 text-sm text-white/65">
            <li><a className="transition hover:text-leaf" href={`tel:${site.phone}`}>{site.phone}</a></li>
            <li><a className="transition hover:text-leaf" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a></li>
            <li><a className="transition hover:text-leaf" href={site.mapUrl} target="_blank" rel="noopener noreferrer">City Mall, Salalah ↗</a></li>
            <li><Link className="transition hover:text-leaf" href="/contact">Send a project brief</Link></li>
          </ul>
        </div>
      </div>
      <div className="container-shell flex flex-col gap-3 border-t border-white/15 py-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>Based in Salalah, Dhofar · Serving Oman and the GCC</span>
      </div>
    </footer>
  );
}

function FooterColumn({ heading, links }: { heading: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="mb-4 text-sm font-bold text-white">{heading}</h2>
      <ul className="grid gap-3 text-sm text-white/65">
        {links.map((link) => (
          <li key={`${heading}-${link.href}`}>
            <Link className="transition hover:text-leaf" href={link.href}>{link.label}</Link>
          </li>
        ))}
        {heading === "Core services" && <li><Link className="transition hover:text-leaf" href="/portfolio">Portfolio</Link></li>}
      </ul>
    </div>
  );
}
