"use client";

import FadeIn from "./FadeIn";
import Counter from "./Counter";

export default function AboutSection() {
  return (
    <section className="py-28 lg:py-36 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-blue/[0.02] rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <FadeIn direction="left">
            <div>
              <div className="inline-flex items-center gap-2 bg-accent-blue/5 rounded-full px-4 py-1.5 mb-6">
                <div className="w-1.5 h-1.5 bg-accent-blue rounded-full" />
                <span className="text-accent-blue text-xs font-semibold uppercase tracking-widest">
                  About ADRA
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 leading-tight tracking-tight">
                Applied Statistical
                <br />
                <span className="gradient-text">Expertise for Africa</span>
              </h2>
              <p className="mt-8 text-gray-500 text-lg leading-relaxed">
                ADRA provides applied statistical expertise and research
                advisory services tailored to African research and policy
                environments, with global methodological standards. We bridge
                the gap between complex data and actionable evidence.
              </p>
              <p className="mt-4 text-gray-500 leading-relaxed">
                From research design to advanced modeling and publication
                support, we partner with universities, NGOs, government
                institutions, and private sector organizations to deliver
                rigorous, evidence-based solutions.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                { end: 4, suffix: "+", label: "Statistical Platforms", sub: "R, Python, Stata, SPSS" },
                { end: 10, suffix: "+", label: "Analytical Methods", sub: "Bayesian, HLM, Survival..." },
                { end: 6, suffix: "", label: "Client Sectors", sub: "Universities, NGOs, Gov..." },
                { end: 100, suffix: "%", label: "Confidential", sub: "Data ethics guaranteed" },
              ].map((stat) => (
                <div key={stat.label} className="group gradient-border rounded-2xl">
                  <div className="relative bg-white rounded-2xl p-6 hover:bg-gray-50/50 transition-colors text-center">
                    <div className="text-4xl font-extrabold gradient-text mb-2">
                      <Counter end={stat.end} suffix={stat.suffix} />
                    </div>
                    <div className="font-semibold text-navy-900 text-sm">
                      {stat.label}
                    </div>
                    <div className="text-gray-400 text-xs mt-1">{stat.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* Trusted by */}
        <FadeIn delay={300}>
          <div className="mt-24 pt-16 border-t border-gray-100">
            <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-gray-400 mb-10">
              Trusted by researchers & institutions
            </p>
            <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6">
              {["Universities", "PhD & MSc Students", "NGOs", "Government", "Research Orgs", "Private Sector"].map((client) => (
                <span
                  key={client}
                  className="text-gray-300 font-semibold text-lg hover:text-gray-500 transition-colors cursor-default"
                >
                  {client}
                </span>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
