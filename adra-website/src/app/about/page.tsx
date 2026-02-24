import type { Metadata } from "next";
import FadeIn from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "About — ADRA | Applied Data and Research Advisory",
  description:
    "Learn about ADRA's mission, vision, and values. We deliver applied statistical expertise and research advisory services from Malawi to the world.",
};

const coreValues = [
  {
    title: "Integrity",
    description: "The highest ethical standards in data handling, analysis, and reporting. Transparency guides every engagement.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: "Excellence",
    description: "The highest quality in every analysis, model, and report. Methodological rigor is non-negotiable.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
  },
  {
    title: "Evidence",
    description: "Every recommendation is grounded in data and empirical evidence. We let the data guide the narrative.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    title: "Confidentiality",
    description: "All client data and research treated with strict confidentiality. Trust is the foundation of every relationship.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
  },
  {
    title: "Innovation",
    description: "At the forefront of statistical methodology and data science, continuously adopting modern approaches.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
];

export default function AboutPage() {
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
                About Us
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
              Who We Are
            </h1>
            <p className="mt-6 text-lg text-gray-400 max-w-2xl font-light">
              ADRA is a data science, statistical consulting, and research
              advisory firm based in Malawi, serving clients across Africa and
              globally.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-28 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <FadeIn>
              <div className="group gradient-border rounded-2xl h-full">
                <div className="relative bg-white rounded-2xl p-10 h-full hover:bg-gray-50/30 transition-colors">
                  <div className="w-12 h-12 bg-gradient-to-br from-accent-blue/10 to-accent-cyan/10 rounded-xl flex items-center justify-center text-accent-blue mb-7">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-extrabold text-navy-900">
                    Our Vision
                  </h2>
                  <p className="mt-5 text-gray-500 text-lg leading-relaxed">
                    To be the leading applied data science and research advisory
                    firm in Africa — empowering institutions, researchers, and
                    policymakers with evidence that transforms communities and
                    drives sustainable development.
                  </p>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={200}>
              <div className="group h-full rounded-2xl bg-navy-900 p-10 hover:bg-navy-800 transition-colors">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-accent-light mb-7">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-extrabold text-white">
                  Our Mission
                </h2>
                <p className="mt-5 text-gray-300 text-lg leading-relaxed">
                  To deliver rigorous, accessible, and ethical statistical
                  analysis and research advisory services that bridge the gap
                  between complex data and actionable insights — enabling
                  informed decision-making across academia, public health,
                  development, and policy.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-28 bg-gray-50/50 relative overflow-hidden">
        <div className="absolute inset-0 mesh-gradient opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto mb-20">
              <div className="inline-flex items-center gap-2 bg-accent-blue/5 rounded-full px-4 py-1.5 mb-6">
                <div className="w-1.5 h-1.5 bg-accent-blue rounded-full" />
                <span className="text-accent-blue text-xs font-semibold uppercase tracking-widest">
                  Our Foundation
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight">
                Core <span className="gradient-text">Values</span>
              </h2>
              <p className="mt-5 text-gray-500 text-lg">
                These values shape every engagement, every analysis, and every
                relationship we build.
              </p>
            </div>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((value, idx) => (
              <FadeIn key={value.title} delay={idx * 80}>
                <div className="group gradient-border rounded-2xl h-full">
                  <div className="relative bg-white rounded-2xl p-8 h-full hover:bg-gray-50/30 transition-all duration-300">
                    <div className="w-12 h-12 bg-gradient-to-br from-accent-blue/10 to-accent-cyan/10 rounded-xl flex items-center justify-center text-accent-blue group-hover:from-accent-blue group-hover:to-blue-600 group-hover:text-white transition-all duration-300">
                      {value.icon}
                    </div>
                    <h3 className="mt-6 text-xl font-bold text-navy-900">
                      {value.title}
                    </h3>
                    <p className="mt-3 text-gray-500 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-accent-blue/5 rounded-full px-4 py-1.5 mb-6">
                <div className="w-1.5 h-1.5 bg-accent-blue rounded-full" />
                <span className="text-accent-blue text-xs font-semibold uppercase tracking-widest">
                  Leadership
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight">
                Meet the <span className="gradient-text">Founder</span>
              </h2>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <div className="mt-14 max-w-2xl mx-auto">
              <div className="gradient-border rounded-2xl">
                <div className="relative bg-white rounded-2xl p-10 text-center">
                  <div className="relative w-28 h-28 mx-auto mb-8">
                    <div className="absolute inset-0 bg-gradient-to-br from-accent-blue to-accent-cyan rounded-full opacity-20 animate-pulse-glow" />
                    <div className="relative w-full h-full bg-navy-900 rounded-full flex items-center justify-center">
                      <svg className="w-14 h-14 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                  </div>
                  <h3 className="text-2xl font-extrabold text-navy-900">
                    [Founder Name]
                  </h3>
                  <p className="gradient-text font-semibold mt-1.5 text-lg">
                    Founder & Lead Consultant
                  </p>
                  <p className="mt-6 text-gray-500 leading-relaxed text-lg">
                    With extensive experience in biostatistics, epidemiology, and
                    data science, our founder established ADRA to bridge the gap
                    between advanced statistical methodology and the practical
                    research needs of African institutions. Combining global
                    training with deep local context, the vision is to make
                    world-class data analysis accessible across the continent.
                  </p>
                  <div className="mt-8">
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-10 h-10 rounded-full bg-gray-100 items-center justify-center text-gray-400 hover:bg-accent-blue hover:text-white transition-all duration-300"
                      aria-label="LinkedIn"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
