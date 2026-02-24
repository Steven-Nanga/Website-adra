import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-navy-950 relative overflow-hidden noise">
      <div className="absolute inset-0">
        <div className="absolute top-[30%] left-[20%] w-[400px] h-[400px] bg-accent-blue/[0.06] rounded-full blur-[120px] animate-pulse-glow" />
        <div className="absolute bottom-[20%] right-[20%] w-[300px] h-[300px] bg-accent-cyan/[0.04] rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: "2s" }} />
      </div>
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="relative z-10 text-center px-4">
        <div className="text-[120px] sm:text-[180px] font-black leading-none gradient-text mb-4">
          404
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-4">
          Page Not Found
        </h1>
        <p className="text-gray-400 text-lg max-w-md mx-auto mb-10">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="group inline-flex items-center bg-gradient-to-r from-accent-blue to-blue-600 text-white font-semibold px-8 py-4 rounded-full hover:shadow-2xl hover:shadow-accent-blue/30 hover:-translate-y-0.5 transition-all duration-300"
        >
          Back to Home
          <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
