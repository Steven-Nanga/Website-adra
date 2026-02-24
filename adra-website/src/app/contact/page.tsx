"use client";

import { useState, type FormEvent } from "react";
import FadeIn from "@/components/FadeIn";

export default function ContactPage() {
  const phoneNumber = "+265980809925";
  const whatsappLink = "https://wa.me/265980809925";
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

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
                Contact Us
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
              Get in Touch
            </h1>
            <p className="mt-6 text-lg text-gray-400 max-w-2xl font-light">
              Ready to turn your data into actionable insights? Reach out to
              discuss your research and analysis needs.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-28 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-16">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <FadeIn direction="left">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-900">
                  Let&apos;s Start a
                  <br />
                  <span className="gradient-text">Conversation</span>
                </h2>
                <p className="mt-5 text-gray-500 leading-relaxed text-lg">
                  Whether you need statistical consulting for a research
                  project, academic support, or data governance advisory —
                  we&apos;re here to help.
                </p>

                <div className="mt-12 space-y-6">
                  <div className="group gradient-border rounded-2xl">
                    <div className="relative bg-white rounded-2xl p-5 hover:bg-gray-50/30 transition-colors flex gap-4 items-start">
                      <div className="w-11 h-11 bg-gradient-to-br from-accent-blue/10 to-accent-cyan/10 rounded-xl flex items-center justify-center text-accent-blue flex-shrink-0">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-semibold text-navy-900 text-sm">Email</h3>
                        <a href="mailto:info@adra-consult.com" className="text-accent-blue hover:text-blue-700 transition-colors font-medium break-all">
                          info@adra-consult.com
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="group gradient-border rounded-2xl">
                    <div className="relative bg-white rounded-2xl p-5 hover:bg-gray-50/30 transition-colors flex gap-4 items-start">
                      <div className="w-11 h-11 bg-gradient-to-br from-accent-blue/10 to-accent-cyan/10 rounded-xl flex items-center justify-center text-accent-blue flex-shrink-0">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a2 2 0 011.96 1.608l.74 3.698a2 2 0 01-.55 1.77l-1.2 1.2a16 16 0 006.57 6.57l1.2-1.2a2 2 0 011.77-.55l3.698.74A2 2 0 0121 18.72V22a2 2 0 01-2 2h-1C8.611 24 0 15.389 0 5V4a2 2 0 012-2z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-semibold text-navy-900 text-sm">Call</h3>
                        <a href={`tel:${phoneNumber}`} className="text-accent-blue hover:text-blue-700 transition-colors font-medium break-all">
                          {phoneNumber}
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="group gradient-border rounded-2xl">
                    <div className="relative bg-white rounded-2xl p-5 hover:bg-gray-50/30 transition-colors flex gap-4 items-start">
                      <div className="w-11 h-11 bg-gradient-to-br from-accent-blue/10 to-accent-cyan/10 rounded-xl flex items-center justify-center text-accent-blue flex-shrink-0">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20.52 3.48A11.84 11.84 0 0012.05 0C5.53 0 .25 5.28.25 11.8c0 2.08.54 4.1 1.57 5.89L0 24l6.5-1.7a11.75 11.75 0 005.55 1.42h.01c6.52 0 11.8-5.28 11.8-11.8 0-3.15-1.23-6.12-3.34-8.44zM12.06 21.7h-.01a9.83 9.83 0 01-5-1.37l-.36-.22-3.86 1.01 1.03-3.76-.23-.39a9.84 9.84 0 0115.43-12.2 9.78 9.78 0 012.88 6.95c0 5.43-4.42 9.86-9.88 9.86zm5.41-7.39c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.66.15-.2.3-.76.97-.93 1.17-.17.2-.34.22-.64.07-.3-.15-1.24-.46-2.37-1.46-.88-.79-1.48-1.76-1.65-2.05-.17-.3-.02-.46.13-.61.14-.14.3-.34.44-.5.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.66-1.6-.9-2.2-.24-.57-.48-.5-.66-.5h-.56c-.2 0-.5.07-.76.37-.26.3-1 1-.97 2.43.03 1.42 1 2.8 1.15 2.99.15.2 1.98 3.02 4.8 4.24.67.29 1.19.46 1.6.58.67.21 1.28.18 1.77.11.54-.08 1.76-.72 2-1.41.25-.69.25-1.28.17-1.4-.08-.12-.28-.2-.58-.35z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-semibold text-navy-900 text-sm">WhatsApp</h3>
                        <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="text-accent-blue hover:text-blue-700 transition-colors font-medium">
                          Chat on WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="group gradient-border rounded-2xl">
                    <div className="relative bg-white rounded-2xl p-5 hover:bg-gray-50/30 transition-colors flex gap-4 items-start">
                      <div className="w-11 h-11 bg-gradient-to-br from-accent-blue/10 to-accent-cyan/10 rounded-xl flex items-center justify-center text-accent-blue flex-shrink-0">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-semibold text-navy-900 text-sm">Location</h3>
                        <p className="text-gray-600">Malawi</p>
                        <p className="text-gray-400 text-sm mt-0.5">Remote & International Services Available</p>
                      </div>
                    </div>
                  </div>

                  <div className="group gradient-border rounded-2xl">
                    <div className="relative bg-white rounded-2xl p-5 hover:bg-gray-50/30 transition-colors flex gap-4 items-start">
                      <div className="w-11 h-11 bg-gradient-to-br from-accent-blue/10 to-accent-cyan/10 rounded-xl flex items-center justify-center text-accent-blue flex-shrink-0">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-semibold text-navy-900 text-sm">LinkedIn</h3>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-accent-blue hover:text-blue-700 transition-colors font-medium">
                          Connect with us
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <FadeIn delay={200}>
                <div className="gradient-border rounded-2xl">
                  <div className="relative bg-white rounded-2xl p-8 sm:p-10">
                    {submitted ? (
                      <div className="text-center py-16">
                        <div className="relative w-20 h-20 mx-auto mb-8">
                          <div className="absolute inset-0 bg-green-400/20 rounded-full animate-pulse-glow" />
                          <div className="relative w-full h-full bg-green-50 rounded-full flex items-center justify-center">
                            <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                        </div>
                        <h3 className="text-2xl font-extrabold text-navy-900">Message Sent</h3>
                        <p className="mt-3 text-gray-500 text-lg">
                          Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                        </p>
                        <button
                          onClick={() => setSubmitted(false)}
                          className="mt-8 text-accent-blue font-semibold hover:text-blue-700 transition-colors"
                        >
                          Send another message
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid sm:grid-cols-2 gap-5">
                          <div>
                            <label htmlFor="name" className="block text-sm font-semibold text-navy-900 mb-2">
                              Full Name
                            </label>
                            <input
                              type="text"
                              id="name"
                              name="name"
                              required
                              className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-navy-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-accent-blue/20 focus:border-accent-blue focus:bg-white transition-all"
                              placeholder="Your name"
                            />
                          </div>
                          <div>
                            <label htmlFor="email" className="block text-sm font-semibold text-navy-900 mb-2">
                              Email Address
                            </label>
                            <input
                              type="email"
                              id="email"
                              name="email"
                              required
                              className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-navy-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-accent-blue/20 focus:border-accent-blue focus:bg-white transition-all"
                              placeholder="you@example.com"
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="organization" className="block text-sm font-semibold text-navy-900 mb-2">
                            Organization
                          </label>
                          <input
                            type="text"
                            id="organization"
                            name="organization"
                            className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-navy-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-accent-blue/20 focus:border-accent-blue focus:bg-white transition-all"
                            placeholder="University, NGO, Institution, etc."
                          />
                        </div>

                        <div>
                          <label htmlFor="message" className="block text-sm font-semibold text-navy-900 mb-2">
                            Message
                          </label>
                          <textarea
                            id="message"
                            name="message"
                            rows={5}
                            required
                            className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-navy-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-accent-blue/20 focus:border-accent-blue focus:bg-white transition-all resize-none"
                            placeholder="Tell us about your research or data analysis needs..."
                          />
                        </div>

                        <button
                          type="submit"
                          className="group w-full sm:w-auto bg-gradient-to-r from-accent-blue to-blue-600 text-white font-semibold px-10 py-4 rounded-full hover:shadow-2xl hover:shadow-accent-blue/25 hover:-translate-y-0.5 transition-all duration-300 inline-flex items-center justify-center"
                        >
                          Send Message
                          <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
