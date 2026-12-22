import type { FaqItem } from "../data/seoPages";

type FaqAccordionProps = {
  items: FaqItem[];
  heading?: string;
};

export default function FaqAccordion({ items, heading = "Frequently asked questions" }: FaqAccordionProps) {
  return (
    <div className="max-w-3xl">
      <h2 className="section-title">{heading}</h2>
      <div className="mt-8 divide-y divide-line-strong border-y border-line-strong">
        {items.map((item, index) => (
          <details className="faq-item group" key={item.question}>
            <summary className="flex cursor-pointer list-none items-center gap-4 py-5 font-display text-sm font-bold text-[#24392c] marker:hidden">
              <span className="text-xs font-bold tracking-widest text-forest">0{index + 1}</span>
              <span className="flex-1">{item.question}</span>
              <span aria-hidden="true" className="faq-plus transition group-open:rotate-45">+</span>
            </summary>
            <p className="pb-5 pl-10 text-sm leading-7 text-muted">{item.answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
