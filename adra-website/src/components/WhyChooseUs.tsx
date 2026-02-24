import FadeIn from "./FadeIn";

const reasons = [
  {
    title: "Evidence-Based Solutions",
    description: "Every recommendation is grounded in robust statistical methodology and empirical evidence.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    number: "01",
  },
  {
    title: "Advanced Statistical Expertise",
    description: "Proficiency in multilevel modeling, Bayesian inference, survival analysis, and complex frameworks.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    number: "02",
  },
  {
    title: "Ethical & Confidential",
    description: "The highest standards of data ethics, privacy, and confidentiality in all engagements.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    number: "03",
  },
  {
    title: "Tailored Advisory",
    description: "Personalized consulting adapted to your unique research context and institutional needs.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    number: "04",
  },
  {
    title: "Public Health & Epidemiology",
    description: "Deep experience in health systems research, epidemiological studies, and program evaluation.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    number: "05",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-28 lg:py-36 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-20">
          <div className="lg:col-span-2 lg:sticky lg:top-32 lg:self-start">
            <FadeIn direction="left">
              <div className="inline-flex items-center gap-2 bg-accent-blue/5 rounded-full px-4 py-1.5 mb-6">
                <div className="w-1.5 h-1.5 bg-accent-blue rounded-full" />
                <span className="text-accent-blue text-xs font-semibold uppercase tracking-widest">
                  Why ADRA
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 leading-tight tracking-tight">
                Why Choose
                <br />
                <span className="gradient-text">ADRA?</span>
              </h2>
              <p className="mt-6 text-gray-500 text-lg leading-relaxed">
                We combine methodological rigor with contextual understanding to
                deliver insights that drive real decisions.
              </p>
            </FadeIn>
          </div>

          <div className="lg:col-span-3 space-y-6">
            {reasons.map((reason, idx) => (
              <FadeIn key={reason.title} delay={idx * 100}>
                <div className="group gradient-border rounded-2xl">
                  <div className="relative bg-white rounded-2xl p-8 hover:bg-gray-50/50 transition-all duration-300">
                    <div className="flex gap-6">
                      <div className="hidden sm:block">
                        <span className="text-5xl font-black text-gray-100 group-hover:text-accent-blue/10 transition-colors">
                          {reason.number}
                        </span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start gap-4">
                          <div className="w-11 h-11 bg-gradient-to-br from-accent-blue/10 to-accent-cyan/10 rounded-xl flex items-center justify-center text-accent-blue flex-shrink-0 group-hover:from-accent-blue group-hover:to-blue-600 group-hover:text-white transition-all duration-300">
                            {reason.icon}
                          </div>
                          <div>
                            <h3 className="text-lg font-bold text-navy-900">
                              {reason.title}
                            </h3>
                            <p className="mt-2 text-gray-500 leading-relaxed">
                              {reason.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
