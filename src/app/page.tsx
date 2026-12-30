import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/navigation/Navbar";
import ScrollProgressBar from "@/components/common/ScrollProgressBar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/common/Container";
import Section from "@/components/common/Section";
import Eyebrow from "@/components/common/Eyebrow";
import HeroSection from "@/components/sections/HeroSection";
import ServicesOverviewSection from "@/components/sections/ServicesOverviewSection";
import RealProjectsSection from "@/components/sections/RealProjectsSection";
import IndustrySolutionFinder from "@/components/sections/IndustrySolutionFinder";
import PricingSection from "@/components/sections/PricingSection";
import WhyWorkWithUsSection from "@/components/sections/WhyWorkWithUsSection";
import ProcessSection from "@/components/sections/ProcessSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import FAQSection from "@/components/sections/FAQSection";
import TrustFounderSection from "@/components/sections/TrustFounderSection";
import CTASection from "@/components/sections/CTASection";
import FloatingWhatsAppButton from "@/components/common/FloatingWhatsAppButton";
import { SITE_URL, COMPANY_INFO } from "@/utils/siteConfig";

export const metadata: Metadata = {
  title: {
    absolute: "BRAYON Technologies | IT Services & Software, Mumbai",
  },
  description:
    "Mumbai IT services company building custom websites, e-commerce stores, CRM/ERP systems, mobile apps, and automation tailored to your business.",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "BRAYON Technologies | IT Services & Software, Mumbai",
    description:
      "Custom websites, e-commerce stores, CRM/ERP systems, mobile apps, and automation — built around your business with milestone delivery.",
    url: SITE_URL,
    siteName: COMPANY_INFO.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/brayon-og-square.png",
        width: 800,
        height: 800,
        type: "image/png",
        alt: "BRAYON Technologies - IT Services & Software Development",
      },
      {
        url: "/brayon-og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "BRAYON Technologies - IT Services & Software Development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BRAYON Technologies | IT Services & Software, Mumbai",
    description:
      "Practical websites, e-commerce stores, CRM/ERP software, and mobile apps built for growing businesses.",
    images: ["/brayon-og-image.png"],
  },
};

export default function HomePage() {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: COMPANY_INFO.name,
    alternateName: COMPANY_INFO.alternateNames,
    url: SITE_URL,
    inLanguage: "en-IN",
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <div className="min-h-screen flex flex-col bg-[#070a12] text-slate-100">
        <ScrollProgressBar />
        <Navbar />
        <main className="flex-grow">
          {/* 1. Hero */}
          <HeroSection />

          {/* 2. Short About Us */}
          <Section spacing="md" borderBottom className="bg-[#060913]">
            <Container>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                <div className="max-w-3xl space-y-3">
                  <Eyebrow>ABOUT BRAYON</Eyebrow>
                  <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                    Simple, Reliable Software for Real Operations.
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    Based in Mumbai, BRAYON Technologies partners directly with business owners and institutions to replace manual processes with clean, dependable web and mobile software.
                  </p>
                </div>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300 shrink-0 transition-colors"
                >
                  <span>About Us</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Container>
          </Section>

          {/* 3. Services */}
          <div id="services">
            <ServicesOverviewSection />
          </div>

          {/* 4. Completed Projects & Case Studies */}
          <div id="projects">
            <RealProjectsSection />
          </div>

          {/* 5. Industry-Wise Solutions */}
          <div id="industries">
            <IndustrySolutionFinder />
          </div>

          {/* 6. Starting Pricing */}
          <PricingSection />

          {/* 7. Why Choose BRAYON */}
          <WhyWorkWithUsSection />

          {/* 8. Simple 4-Step Process */}
          <div id="process">
            <ProcessSection />
          </div>

          {/* 9. Verified Testimonials (auto-hidden when empty) */}
          <TestimonialsSection />

          {/* 10. Founder & Leadership */}
          <TrustFounderSection />

          {/* 11. Frequently Asked Questions */}
          <FAQSection />

          {/* 12. Final CTA / Contact */}
          <CTASection />
        </main>
        <Footer />
        <FloatingWhatsAppButton />
      </div>
    </>
  );
}
