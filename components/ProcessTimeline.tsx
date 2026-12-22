const steps = [
  { number: "01", title: "Understand", description: "We listen to your goals, users, business context and constraints." },
  { number: "02", title: "Plan", description: "We define the requirements, priorities, scope and a practical direction." },
  { number: "03", title: "Design", description: "We shape the content, interface and visual system around your audience." },
  { number: "04", title: "Build & test", description: "We develop the agreed solution and review key screens and workflows." },
  { number: "05", title: "Launch & support", description: "We prepare for launch and discuss any ongoing support you need." },
];

export default function ProcessTimeline() {
  return (
    <ol className="grid gap-5 md:grid-cols-5">
      {steps.map((step) => (
        <li className="process-card" key={step.number}>
          <span className="font-display text-xs font-extrabold tracking-[0.16em] text-forest">{step.number}</span>
          <h3 className="mt-5 font-display text-lg font-bold text-ink">{step.title}</h3>
          <p className="mt-2 text-sm leading-6 text-muted">{step.description}</p>
        </li>
      ))}
    </ol>
  );
}
