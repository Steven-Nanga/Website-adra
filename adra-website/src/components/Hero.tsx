"use client";

import Link from "next/link";
import FadeIn from "./FadeIn";

function DataViz() {
  return (
    <div className="relative w-full h-full min-h-[400px]">
      {/* Glowing backdrop */}
      <div className="absolute inset-0 bg-accent-blue/[0.03] rounded-3xl blur-xl" />

      <svg viewBox="0 0 400 360" fill="none" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        {/* Grid lines */}
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={`h-${i}`} x1="40" y1={60 + i * 60} x2="380" y2={60 + i * 60} stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
        ))}

        {/* Area chart fill */}
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
        </defs>

        <path
          d="M40 280 L100 230 L160 250 L220 180 L280 160 L340 100 L380 90 L380 300 L40 300 Z"
          fill="url(#areaGrad)"
          className="animate-fade-in"
          style={{ animationDelay: "0.5s" }}
        />

        {/* Line */}
        <path
          d="M40 280 L100 230 L160 250 L220 180 L280 160 L340 100 L380 90"
          stroke="url(#lineGrad)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-fade-in"
          style={{ animationDelay: "0.7s" }}
        />

        {/* Data points */}
        {[
          [40, 280], [100, 230], [160, 250], [220, 180], [280, 160], [340, 100], [380, 90],
        ].map(([cx, cy], i) => (
          <g key={i} className="animate-fade-in" style={{ animationDelay: `${0.8 + i * 0.1}s` }}>
            <circle cx={cx} cy={cy} r="6" fill="#060F1E" stroke="url(#lineGrad)" strokeWidth="2" />
            <circle cx={cx} cy={cy} r="3" fill="#2563EB" />
          </g>
        ))}

        {/* Bar chart overlay (smaller bars in the back) */}
        {[
          { x: 60, h: 80 },
          { x: 110, h: 120 },
          { x: 160, h: 60 },
          { x: 210, h: 140 },
          { x: 260, h: 170 },
          { x: 310, h: 190 },
          { x: 360, h: 210 },
        ].map((bar, i) => (
          <rect
            key={`bar-${i}`}
            x={bar.x - 8}
            y={300 - bar.h}
            width="16"
            height={bar.h}
            rx="3"
            fill="rgba(37, 99, 235, 0.06)"
            className="animate-fade-in"
            style={{ animationDelay: `${1.2 + i * 0.05}s` }}
          />
        ))}

        {/* Floating stat cards */}
        <g className="animate-fade-in" style={{ animationDelay: "1.5s" }}>
          <rect x="260" y="30" width="110" height="50" rx="12" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.08)" />
          <text x="275" y="52" fill="#06B6D4" fontSize="11" fontWeight="600">p-value</text>
          <text x="275" y="70" fill="white" fontSize="14" fontWeight="700">&lt; 0.001</text>
        </g>

        <g className="animate-fade-in" style={{ animationDelay: "1.7s" }}>
          <rect x="50" y="80" width="100" height="50" rx="12" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.08)" />
          <text x="65" y="102" fill="#06B6D4" fontSize="11" fontWeight="600">R&sup2;</text>
          <text x="65" y="120" fill="white" fontSize="14" fontWeight="700">0.947</text>
        </g>
      </svg>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-navy-950 overflow-hidden noise">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950" />
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-accent-blue/[0.07] rounded-full blur-[120px] animate-pulse-glow" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent-cyan/[0.05] rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: "2s" }} />
          <div className="absolute top-[40%] right-[20%] w-[30%] h-[30%] bg-accent-blue/[0.04] rounded-full blur-[80px] animate-pulse-glow" style={{ animationDelay: "4s" }} />
        </div>
      </div>

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-28 lg:py-0 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <div>
            <FadeIn>
              <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8">
                <div className="w-2 h-2 bg-accent-blue rounded-full animate-pulse" />
                <span className="text-white/70 text-xs sm:text-sm font-medium tracking-wide">
                  Data Science &middot; Research Advisory &middot; Statistical Consulting
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={100}>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-[0.95] tracking-tight">
                Transforming Data
                <br />
                into Evidence.
                <br />
                <span className="gradient-text">Evidence into Impact.</span>
              </h1>
            </FadeIn>

            <FadeIn delay={200}>
              <p className="mt-8 text-lg sm:text-xl text-gray-400 leading-relaxed max-w-xl font-light">
                Applied Data and Research Advisory (ADRA) delivers advanced
                statistical analysis, research consulting, and data-driven
                insights for academia, NGOs, and institutions.
              </p>
            </FadeIn>

            <FadeIn delay={300}>
              <div className="mt-12 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center bg-gradient-to-r from-accent-blue to-accent-green text-white font-semibold px-8 py-4 rounded-full hover:shadow-2xl hover:shadow-accent-blue/30 hover:-translate-y-0.5 transition-all duration-300"
                >
                  Book Consultation
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center glass text-white font-semibold px-8 py-4 rounded-full hover:bg-white/10 transition-all duration-300"
                >
                  View Services
                </Link>
              </div>
            </FadeIn>

            <FadeIn delay={450}>
              <div className="mt-16 flex flex-wrap items-center gap-x-10 gap-y-4">
                {["R, Python, Stata, SPSS", "Academic & NGO Focus", "Based in Malawi"].map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-sm text-gray-500">
                    <div className="w-1.5 h-1.5 bg-accent-blue rounded-full" />
                    {item}
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Data Visualization */}
          <FadeIn delay={400} className="hidden lg:block">
            <DataViz />
          </FadeIn>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
