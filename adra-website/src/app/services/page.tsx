import type { Metadata } from "next";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Services — ADRA | Statistical Consulting & Research Advisory",
  description:
    "Explore ADRA's full range of statistical consulting, research advisory, and data science services including Bayesian modeling, survival analysis, and M&E.",
};

const services = [
  {
    title: "Research Data Analysis",
    description:
      "Comprehensive quantitative and qualitative data analysis for academic research, program evaluations, and institutional studies. We work with R, Python, Stata, and SPSS to deliver rigorous, reproducible analysis across disciplines.",
    capabilities: [
      "Descriptive and inferential statistics",
      "Regression analysis (linear, logistic, multinomial)",
      "Factor analysis and structural equation modeling",
      "Time series analysis",
      "Data cleaning and transformation",
    ],
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    number: "01",
  },
  {
    title: "Hierarchical & Mixed Models",
    description:
      "Expert modeling of nested and clustered data structures commonly found in educational, health, and social science research. We handle multi-level data with precision.",
    capabilities: [
      "Random intercept and random slope models",
      "Cross-classified models",
      "Growth curve modeling",
      "Generalized linear mixed models (GLMMs)",
      "Model selection and diagnostics",
    ],
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    ),
    number: "02",
  },
  {
    title: "Survival Analysis",
    description:
      "Time-to-event analysis for clinical trials, epidemiological studies, and program impact assessments. From Kaplan-Meier curves to advanced Cox models.",
    capabilities: [
      "Kaplan-Meier survival estimation",
      "Cox proportional hazards models",
      "Competing risks analysis",
      "Parametric survival models",
      "Frailty models for clustered data",
    ],
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    number: "03",
  },
  {
    title: "Bayesian Modeling",
    description:
      "Bayesian statistical approaches for incorporating prior knowledge, handling uncertainty, and providing probabilistic inference for complex research problems.",
    capabilities: [
      "Bayesian regression models",
      "Markov Chain Monte Carlo (MCMC) methods",
      "Bayesian hierarchical models",
      "Prior specification and sensitivity analysis",
      "Model comparison (WAIC, LOO-CV)",
    ],
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.871 4A17.926 17.926 0 003 12c0 2.874.673 5.59 1.871 8m14.258 0A17.926 17.926 0 0021 12c0-2.874-.673-5.59-1.871-8M9 9h1.246a1 1 0 01.961.725l1.586 5.55a1 1 0 00.961.725H15m1-7h-.08a2 2 0 00-1.519.698L9.6 15.302A2 2 0 018.08 16H8" />
      </svg>
    ),
    number: "04",
  },
  {
    title: "Grant & Proposal Support",
    description:
      "Statistical methodology sections for grant proposals, research protocols, and ethical review submissions. We help you articulate and justify your analytical approach.",
    capabilities: [
      "Sample size and power calculations",
      "Statistical analysis plan (SAP) development",
      "Methodology writing for proposals",
      "Ethics committee submission support",
      "Data management plan development",
    ],
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    number: "05",
  },
  {
    title: "Impact Evaluation",
    description:
      "Rigorous impact evaluation for development programs, public health interventions, and policy initiatives using experimental and quasi-experimental designs.",
    capabilities: [
      "Randomized controlled trials (RCTs)",
      "Difference-in-differences (DiD)",
      "Propensity score matching",
      "Regression discontinuity design",
      "Instrumental variable approaches",
    ],
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    number: "06",
  },
  {
    title: "Data Governance Advisory",
    description:
      "Comprehensive data governance frameworks and compliance advisory for organizations managing sensitive research and operational data.",
    capabilities: [
      "Data governance framework design",
      "Data quality assessment",
      "Privacy and compliance advisory",
      "Data sharing agreements",
      "Institutional data policy development",
    ],
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    number: "07",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Page Header */}
      <section className="relative pt-32 pb-20 lg:pt-44 lg:pb-28 bg-navy-950 overflow-hidden noise">
        <div className="absolute inset-0">
          <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] bg-accent-blue/[0.07] rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] left-[10%] w-[300px] h-[300px] bg-accent-cyan/[0.05] rounded-full blur-[100px]" />
        </div>
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-6">
              <div className="w-1.5 h-1.5 bg-accent-blue rounded-full" />
              <span className="text-white/70 text-xs font-semibold uppercase tracking-widest">
                Our Services
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
              Comprehensive Data &
              <br />
              <span className="gradient-text">Research Solutions</span>
            </h1>
            <p className="mt-6 text-lg text-gray-400 max-w-2xl font-light">
              From foundational data analysis to advanced Bayesian modeling, we
              provide the full spectrum of statistical consulting and research
              advisory services.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Services List */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {services.map((service, idx) => (
              <FadeIn key={service.title} delay={100}>
                <div className="group gradient-border rounded-2xl">
                  <div className="relative bg-white rounded-2xl p-8 lg:p-10 hover:bg-gray-50/30 transition-all duration-300">
                    <div className="grid lg:grid-cols-2 gap-10 items-start">
                      <div>
                        <div className="flex items-center gap-4 mb-6">
                          <span className="text-4xl font-black text-gray-100 group-hover:text-accent-blue/10 transition-colors">
                            {service.number}
                          </span>
                          <div className="w-12 h-12 bg-gradient-to-br from-accent-blue/10 to-accent-cyan/10 rounded-xl flex items-center justify-center text-accent-blue group-hover:from-accent-blue group-hover:to-blue-600 group-hover:text-white transition-all duration-300">
                            {service.icon}
                          </div>
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-bold text-navy-900">
                          {service.title}
                        </h2>
                        <p className="mt-4 text-gray-500 text-lg leading-relaxed">
                          {service.description}
                        </p>
                      </div>

                      <div className="bg-gray-50/80 rounded-xl p-7 border border-gray-100/80">
                        <h3 className="text-xs font-bold text-navy-900 uppercase tracking-[0.15em] mb-5">
                          Key Capabilities
                        </h3>
                        <ul className="space-y-3.5">
                          {service.capabilities.map((cap) => (
                            <li key={cap} className="flex items-start gap-3 text-gray-600 text-[15px]">
                              <div className="w-5 h-5 rounded-full bg-accent-blue/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <svg className="w-3 h-3 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                </svg>
                              </div>
                              {cap}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gray-50/50 relative overflow-hidden">
        <div className="absolute inset-0 mesh-gradient opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight">
              Need a <span className="gradient-text">Custom Solution</span>?
            </h2>
            <p className="mt-5 text-gray-500 text-lg max-w-xl mx-auto">
              Every research project is unique. Contact us to discuss your
              specific data analysis and consulting needs.
            </p>
            <Link
              href="/contact"
              className="mt-10 group inline-flex items-center bg-gradient-to-r from-accent-blue to-blue-600 text-white font-semibold px-8 py-4 rounded-full hover:shadow-2xl hover:shadow-accent-blue/25 hover:-translate-y-0.5 transition-all duration-300"
            >
              Get in Touch
              <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
