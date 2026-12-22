import Link from "next/link";

type ServiceCardProps = {
  number: string;
  eyebrow: string;
  title: string;
  description: string;
  href: string;
};

export default function ServiceCard({ number, eyebrow, title, description, href }: ServiceCardProps) {
  return (
    <article className="service-card group">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold tracking-[0.15em] text-forest">{number}</span>
        <span className="rounded-[3px] border border-[rgba(37,104,71,0.16)] px-2 py-[5px] text-[9px] font-medium uppercase tracking-[0.04em] text-brand">{eyebrow}</span>
      </div>
      <h3 className="mt-6 font-display text-[17px] font-bold tracking-[-0.035em] text-[#1d3126] lg:text-[19px]">{title}</h3>
      <p className="mt-2 min-h-[42px] text-[11px] leading-[1.7] text-muted">{description}</p>
      <Link className="mt-auto inline-flex items-center gap-2 pt-5 text-xs font-bold text-forest transition group-hover:gap-3" href={href}>
        Explore service <span aria-hidden="true">↗</span>
      </Link>
    </article>
  );
}
