import FadeIn from "./FadeIn";

const steps = [
  {
    number: "01",
    title: "Discovery & Scoping",
    description:
      "We begin with a deep-dive consultation to understand your research questions, data landscape, and objectives.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Design & Methodology",
    description:
      "We craft a rigorous analytical plan — selecting the right models, frameworks, and tools for your context.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Analysis & Modeling",
    description:
      "We execute the analysis with precision — from data cleaning through advanced modeling and validation.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Insights & Delivery",
    description:
      "We deliver clear, publication-ready outputs — tables, figures, reports, and actionable recommendations.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export default function HowWeWork() {
  return (
    <section className="py-28 lg:py-36 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center max-w-2xl mx-auto mb-20">
            <div className="inline-flex items-center gap-2 bg-accent-blue/5 rounded-full px-4 py-1.5 mb-6">
              <div className="w-1.5 h-1.5 bg-accent-blue rounded-full" />
              <span className="text-accent-blue text-xs font-semibold uppercase tracking-widest">
                Our Process
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight">
              How We <span className="gradient-text">Work</span>
            </h2>
            <p className="mt-5 text-gray-500 text-lg">
              A proven four-step process that turns complex data challenges
              into clear, actionable evidence.
            </p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-[52px] left-[12.5%] right-[12.5%] h-[2px]">
            <div className="w-full h-full bg-gradient-to-r from-accent-blue/20 via-accent-cyan/20 to-accent-blue/20" />
          </div>

          {steps.map((step, idx) => (
            <FadeIn key={step.number} delay={idx * 120}>
              <div className="relative text-center group">
                <div className="relative mx-auto w-[72px] h-[72px] mb-8">
                  <div className="absolute inset-0 bg-gradient-to-br from-accent-blue to-accent-cyan rounded-2xl opacity-10 group-hover:opacity-20 transition-opacity" />
                  <div className="relative w-full h-full bg-white border-2 border-gray-100 group-hover:border-accent-blue/30 rounded-2xl flex items-center justify-center text-accent-blue transition-all duration-300">
                    {step.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 w-7 h-7 bg-gradient-to-br from-accent-blue to-accent-cyan rounded-lg flex items-center justify-center">
                    <span className="text-white text-[10px] font-bold">{step.number}</span>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-navy-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
