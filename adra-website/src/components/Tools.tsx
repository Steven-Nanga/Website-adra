import FadeIn from "./FadeIn";

const tools = [
  { name: "R", category: "Statistical Computing" },
  { name: "Python", category: "Data Science" },
  { name: "Stata", category: "Econometrics" },
  { name: "SPSS", category: "Survey Analysis" },
  { name: "Stan", category: "Bayesian Modeling" },
  { name: "JASP", category: "Open Statistics" },
  { name: "REDCap", category: "Data Capture" },
  { name: "LaTeX", category: "Academic Publishing" },
];

const methods = [
  "Multilevel Models",
  "Bayesian Inference",
  "Survival Analysis",
  "Causal Inference",
  "SEM",
  "Meta-Analysis",
  "Time Series",
  "Machine Learning",
  "GIS Mapping",
  "Power Analysis",
];

export default function Tools() {
  return (
    <section className="py-28 lg:py-36 bg-gray-50/50 relative overflow-hidden">
      <div className="absolute inset-0 mesh-gradient opacity-30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center max-w-2xl mx-auto mb-20">
            <div className="inline-flex items-center gap-2 bg-accent-blue/5 rounded-full px-4 py-1.5 mb-6">
              <div className="w-1.5 h-1.5 bg-accent-blue rounded-full" />
              <span className="text-accent-blue text-xs font-semibold uppercase tracking-widest">
                Tools & Methods
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight">
              Powered by <span className="gradient-text">Best-in-Class</span> Tools
            </h2>
            <p className="mt-5 text-gray-500 text-lg">
              We leverage industry-standard statistical platforms and
              cutting-edge methodologies to deliver rigorous results.
            </p>
          </div>
        </FadeIn>

        {/* Tools grid */}
        <FadeIn delay={100}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-16">
            {tools.map((tool) => (
              <div key={tool.name} className="tool-badge rounded-2xl p-6 text-center cursor-default">
                <div className="text-2xl font-extrabold text-navy-900 mb-1">
                  {tool.name}
                </div>
                <div className="text-xs text-gray-400 font-medium uppercase tracking-wider">
                  {tool.category}
                </div>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Methods tags */}
        <FadeIn delay={200}>
          <div className="flex flex-wrap justify-center gap-3">
            {methods.map((method) => (
              <span
                key={method}
                className="px-5 py-2.5 rounded-full bg-white border border-gray-100 text-sm font-medium text-gray-600 hover:border-accent-blue/30 hover:text-accent-blue hover:-translate-y-0.5 transition-all duration-300 cursor-default"
              >
                {method}
              </span>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
