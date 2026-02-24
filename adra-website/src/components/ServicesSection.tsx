import Link from "next/link";
import FadeIn from "./FadeIn";

const services = [
  {
    title: "Statistical Data Analysis",
    description: "Comprehensive data analysis using R, Python, Stata, and SPSS for quantitative and qualitative research.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    featured: true,
  },
  {
    title: "Research Design & Methodology",
    description: "Expert guidance on study design, sampling, questionnaire development, and methodological rigor.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
  {
    title: "Advanced Modeling",
    description: "Hierarchical models, Bayesian analysis, survival analysis, and multilevel modeling for complex questions.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.871 4A17.926 17.926 0 003 12c0 2.874.673 5.59 1.871 8m14.258 0A17.926 17.926 0 0021 12c0-2.874-.673-5.59-1.871-8M9 9h1.246a1 1 0 01.961.725l1.586 5.55a1 1 0 00.961.725H15m1-7h-.08a2 2 0 00-1.519.698L9.6 15.302A2 2 0 018.08 16H8" />
      </svg>
    ),
    featured: true,
  },
  {
    title: "Monitoring & Evaluation",
    description: "M&E framework design, indicator development, and impact assessment for programs and interventions.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Data Protection & Governance",
    description: "Data privacy compliance, governance frameworks, and ethical handling for sensitive research data.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: "Academic Collaboration",
    description: "Co-authorship support, MSc and PhD data analysis collaboration, and publication guidance.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
];

export default function ServicesSection() {
  return (
    <section className="py-28 lg:py-36 bg-gray-50/50 relative overflow-hidden">
      <div className="absolute inset-0 mesh-gradient opacity-50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-accent-blue/5 rounded-full px-4 py-1.5 mb-6">
              <div className="w-1.5 h-1.5 bg-accent-blue rounded-full" />
              <span className="text-accent-blue text-xs font-semibold uppercase tracking-widest">
                Our Services
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight">
              End-to-End Research
              <br />
              <span className="gradient-text">& Data Solutions</span>
            </h2>
            <p className="mt-6 text-gray-500 text-lg">
              From study design to publication-ready analysis, we deliver
              rigorous solutions across the entire research lifecycle.
            </p>
          </div>
        </FadeIn>

        <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <FadeIn key={service.title} delay={idx * 80}>
              <div
                className={`group relative rounded-2xl p-8 h-full transition-all duration-500 hover:-translate-y-1 ${
                  service.featured
                    ? "bg-navy-900 text-white hover:shadow-2xl hover:shadow-navy-900/20"
                    : "bg-white border border-gray-100 hover:border-gray-200 hover:shadow-xl hover:shadow-gray-200/50"
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500 ${
                    service.featured
                      ? "bg-white/10 text-accent-light group-hover:bg-white/20"
                      : "bg-gradient-to-br from-accent-blue/10 to-accent-cyan/10 text-accent-blue group-hover:from-accent-blue group-hover:to-blue-600 group-hover:text-white"
                  }`}
                >
                  {service.icon}
                </div>
                <h3
                  className={`mt-6 text-lg font-bold ${
                    service.featured ? "text-white" : "text-navy-900"
                  }`}
                >
                  {service.title}
                </h3>
                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    service.featured ? "text-gray-300" : "text-gray-500"
                  }`}
                >
                  {service.description}
                </p>
                <div
                  className={`mt-6 inline-flex items-center gap-1.5 text-sm font-semibold transition-all group-hover:gap-2.5 ${
                    service.featured ? "text-accent-light" : "text-accent-blue"
                  }`}
                >
                  Learn more
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={500}>
          <div className="mt-16 text-center">
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 text-accent-blue font-semibold hover:text-blue-700 transition-colors text-lg"
            >
              Explore all services
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
