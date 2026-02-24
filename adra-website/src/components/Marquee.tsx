const items = [
  "Statistical Analysis",
  "Bayesian Modeling",
  "Survival Analysis",
  "Research Design",
  "Data Governance",
  "Impact Evaluation",
  "Hierarchical Models",
  "M&E Advisory",
  "Academic Support",
  "Public Health Analytics",
];

export default function Marquee() {
  const repeated = [...items, ...items];

  return (
    <section className="py-6 bg-navy-950 border-y border-white/[0.04] overflow-hidden">
      <div className="marquee-track">
        {repeated.map((item, i) => (
          <span key={i} className="flex items-center gap-8 px-4 whitespace-nowrap">
            <span className="text-white/20 font-semibold text-sm uppercase tracking-widest hover:text-white/50 transition-colors cursor-default">
              {item}
            </span>
            <span className="w-1.5 h-1.5 bg-accent-blue/30 rounded-full flex-shrink-0" />
          </span>
        ))}
      </div>
    </section>
  );
}
