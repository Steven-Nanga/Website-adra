import Link from "next/link";
import Image from "next/image";

const footerSections = [
  {
    title: "Services",
    links: [
      { label: "Statistical Analysis", href: "/services" },
      { label: "Research Design", href: "/services" },
      { label: "Advanced Modeling", href: "/services" },
      { label: "M&E Advisory", href: "/services" },
      { label: "Data Governance", href: "/services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About ADRA", href: "/about" },
      { label: "Our Mission", href: "/about" },
      { label: "Core Values", href: "/about" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "info@adra-consult.com", href: "mailto:info@adra-consult.com" },
      { label: "Call: +265980809925", href: "tel:+265980809925" },
      { label: "WhatsApp: +265980809925", href: "https://wa.me/265980809925" },
      { label: "Book Consultation", href: "/contact" },
      { label: "LinkedIn", href: "https://linkedin.com" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white relative overflow-hidden">
      {/* Gradient accent line */}
      <div className="h-px bg-gradient-to-r from-transparent via-accent-green/60 to-accent-gold/60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="bg-white rounded-xl px-2 py-1">
                <Image
                  src="/adra-logo-primary-mark.png"
                  alt="ADRA logo"
                  width={210}
                  height={94}
                  className="h-10 w-auto"
                />
              </div>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Applied Data and Research Advisory. Delivering advanced statistical
              analysis, research consulting, and data-driven insights.
            </p>
            <div className="mt-6 flex items-center gap-2 text-gray-600 text-sm">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Malawi &middot; Remote & International
            </div>
          </div>

          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold text-xs uppercase tracking-[0.15em] text-gray-400 mb-5">
                {section.title}
              </h3>
              <ul className="space-y-3.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-gray-500 hover:text-white text-sm transition-colors duration-300 break-all"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/[0.06] mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm">
            &copy; {new Date().getFullYear()} ADRA — Applied Data and Research
            Advisory. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-white/[0.05] flex items-center justify-center text-gray-500 hover:bg-accent-blue hover:text-white transition-all duration-300"
              aria-label="LinkedIn"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
