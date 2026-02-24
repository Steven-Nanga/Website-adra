import Link from "next/link";
import FadeIn from "./FadeIn";

export default function CallToAction() {
  return (
    <section className="py-32 lg:py-40 bg-navy-950 relative overflow-hidden noise">
      {/* Animated gradient orbs */}
      <div className="absolute inset-0">
        <div className="absolute top-[-20%] left-[10%] w-[500px] h-[500px] bg-accent-blue/[0.08] rounded-full blur-[120px] animate-pulse-glow" />
        <div className="absolute bottom-[-20%] right-[10%] w-[400px] h-[400px] bg-accent-cyan/[0.06] rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: "2s" }} />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <FadeIn>
          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight">
            Let&apos;s Turn Your Data
            <br />
            <span className="gradient-text">Into Decisions</span>
          </h2>
        </FadeIn>

        <FadeIn delay={100}>
          <p className="mt-8 text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto font-light">
            Whether you&apos;re designing a study, analyzing complex datasets,
            or need expert statistical guidance — ADRA is ready to partner with you.
          </p>
        </FadeIn>

        <FadeIn delay={200}>
          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center bg-gradient-to-r from-accent-blue to-blue-600 text-white font-semibold px-10 py-4.5 rounded-full hover:shadow-2xl hover:shadow-accent-blue/30 hover:-translate-y-0.5 transition-all duration-300 text-lg"
            >
              Schedule a Consultation
              <svg
                className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
