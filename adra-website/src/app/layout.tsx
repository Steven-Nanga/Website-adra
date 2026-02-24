import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "ADRA — Applied Data and Research Advisory",
  description:
    "ADRA delivers advanced statistical analysis, research consulting, and data-driven insights for academia, NGOs, and institutions. Based in Malawi, serving globally.",
  keywords: [
    "data analysis",
    "statistical consulting",
    "research advisory",
    "Malawi",
    "Bayesian analysis",
    "monitoring and evaluation",
    "data science",
    "R programming",
    "Python",
    "Stata",
    "SPSS",
    "hierarchical models",
    "survival analysis",
    "public health analytics",
  ],
  authors: [{ name: "ADRA — Applied Data and Research Advisory" }],
  openGraph: {
    title: "ADRA — Applied Data and Research Advisory",
    description:
      "Advanced statistical analysis, research consulting, and data-driven insights for academia, NGOs, and institutions.",
    url: "https://adra-consult.com",
    siteName: "ADRA",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ADRA — Applied Data and Research Advisory",
    description:
      "Advanced statistical analysis, research consulting, and data-driven insights.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900 antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
