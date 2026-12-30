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
import FloatingTechLayer from "@/components/animations/FloatingTechLayer";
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
  title: "BRAYON Technologies | IT Services, Custom Software, Web & Mobile Apps",
  description:
    "BRAYON Technologies builds reliable websites, e-commerce platforms, CRM/ERP systems, mobile apps, and automation tailored around how your business operates.",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "BRAYON Technologies | Custom Software & Business Systems",
    description:
      "Practical software built around your business — clear scope, milestone delivery, and dependable support.",
    url: SITE_URL,
    siteName: COMPANY_INFO.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/brayon-og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "BRAYON Technologies - Building Digital Experiences That Move Businesses Forward",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BRAYON Technologies | Custom Software & Business Platforms",
    description:
      "Practical websites, e-commerce stores, CRM/ERP software, and mobile apps built for growing businesses.",
    images: ["/brayon-og-image.jpg"],
  },
};

export default function HomePage() {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "BRAYON Technologies",
    alternateName: ["BRAYON Tech", "BRAYON"],
    url: SITE_URL,
    publisher: {
      "@type": "Organization",
      name: COMPANY_INFO.name,
      url: SITE_URL,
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
          <div className="brayon-tech-section relative overflow-hidden bg-[#070a12]">
            <FloatingTechLayer
              items={[
                { id: "react", position: "top-24 left-4 md:left-6 xl:left-10", size: "md", animation: "orbit", duration: 18, delay: 0.1, parallax: 0.7, opacity: 0.78 },
                { id: "laravel", position: "top-28 right-4 md:right-8 xl:right-12", size: "lg", animation: "y-reverse", duration: 13, delay: 0.4, parallax: -0.6, opacity: 0.76 },
                { id: "nodejs", position: "bottom-14 left-5 xl:left-14", size: "sm", animation: "diag", duration: 15, delay: 0.2, visibility: "hidden md:flex", parallax: 0.5, opacity: 0.7 },
                { id: "python", position: "bottom-10 right-6 xl:right-16", size: "md", animation: "tilt", duration: 16, delay: 0.5, visibility: "hidden lg:flex", parallax: -0.8, opacity: 0.75 },
                { id: "tailwind", position: "top-[52%] right-3 xl:right-8", size: "sm", animation: "orbit", duration: 20, delay: 0.3, visibility: "hidden xl:flex", parallax: 0.45, opacity: 0.68 },
              ]}
            />
            <div className="relative z-10">
              <HeroSection />
            </div>
          </div>

          {/* 2. Short About Us (right side has generous empty space) */}
          <div className="brayon-tech-section relative overflow-hidden bg-[#060913]">
            <FloatingTechLayer
              items={[
                { id: "php", position: "top-1/2 -translate-y-1/2 right-10 lg:right-24 xl:right-36", size: "md", animation: "y", duration: 14, delay: 0.2, visibility: "hidden md:flex", parallax: -0.5, opacity: 0.7 },
                { id: "mysql", position: "top-6 right-5 lg:right-14", size: "sm", animation: "diag", duration: 16, delay: 0.5, visibility: "hidden lg:flex", parallax: 0.4, opacity: 0.62 },
                { id: "wordpress", position: "bottom-5 right-8 xl:right-64", size: "sm", animation: "tilt", duration: 17, delay: 0.1, visibility: "hidden xl:flex", parallax: 0.35, opacity: 0.6 },
              ]}
            />
            <div className="relative z-10">
              <Section spacing="md" borderBottom className="bg-[#060913]/85">
                <Container>
                  <div className="max-w-3xl flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                    <div className="space-y-3">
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
            </div>
          </div>

          {/* 3. Services */}
          <div id="services" className="brayon-tech-section relative overflow-hidden bg-[#070a12]">
            <FloatingTechLayer
              items={[
                { id: "vue", position: "top-14 left-3 xl:left-8", size: "md", animation: "y-reverse", duration: 15, delay: 0.2, visibility: "hidden xl:flex", parallax: 0.6, opacity: 0.72 },
                { id: "javascript", position: "top-1/2 right-3 xl:right-8", size: "sm", animation: "orbit", duration: 19, delay: 0.4, visibility: "hidden xl:flex", parallax: -0.5, opacity: 0.68 },
                { id: "express", position: "bottom-10 left-4 xl:left-10", size: "sm", animation: "tilt", duration: 16, delay: 0.1, visibility: "hidden lg:flex", parallax: 0.4, opacity: 0.62 },
              ]}
            />
            <div className="relative z-10">
              <ServicesOverviewSection />
            </div>
          </div>

          {/* 4. Completed Projects & Case Studies */}
          <div id="projects" className="brayon-tech-section relative overflow-hidden bg-[#050811]">
            <FloatingTechLayer
              items={[
                { id: "flutter", position: "top-12 right-4 xl:right-10", size: "md", animation: "diag", duration: 14, delay: 0.1, visibility: "hidden lg:flex", parallax: -0.55, opacity: 0.72 },
                { id: "mongodb", position: "top-[46%] left-3 xl:left-8", size: "sm", animation: "y", duration: 17, delay: 0.3, visibility: "hidden xl:flex", parallax: 0.45, opacity: 0.68 },
                { id: "firebase", position: "bottom-10 right-5 xl:right-10", size: "sm", animation: "tilt", duration: 15, delay: 0.5, visibility: "hidden lg:flex", parallax: -0.4, opacity: 0.68 },
              ]}
            />
            <div className="relative z-10">
              <RealProjectsSection />
            </div>
          </div>

          {/* 5. Industry-Wise Solutions */}
          <div id="industries" className="brayon-tech-section relative overflow-hidden bg-[#060913]">
            <FloatingTechLayer
              items={[
                { id: "aws", position: "top-14 right-4 xl:right-10", size: "md", animation: "y-reverse", duration: 16, delay: 0.2, visibility: "hidden lg:flex", parallax: -0.5, opacity: 0.7 },
                { id: "dart", position: "bottom-12 left-4 xl:left-10", size: "sm", animation: "orbit", duration: 20, delay: 0.4, visibility: "hidden xl:flex", parallax: 0.5, opacity: 0.66 },
              ]}
            />
            <div className="relative z-10">
              <IndustrySolutionFinder />
            </div>
          </div>

          {/* 6. Starting Pricing */}
          <div className="brayon-tech-section relative overflow-hidden bg-[#050811]">
            <FloatingTechLayer
              items={[
                { id: "html5", position: "top-16 left-3 xl:left-8", size: "sm", animation: "tilt", duration: 15, delay: 0.2, visibility: "hidden xl:flex", parallax: 0.4, opacity: 0.65 },
                { id: "css3", position: "bottom-14 right-3 xl:right-8", size: "sm", animation: "y", duration: 14, delay: 0.5, visibility: "hidden xl:flex", parallax: -0.45, opacity: 0.65 },
              ]}
            />
            <div className="relative z-10">
              <PricingSection />
            </div>
          </div>

          {/* 7. Why Choose BRAYON */}
          <div className="brayon-tech-section relative overflow-hidden bg-[#070a12]">
            <FloatingTechLayer
              items={[
                { id: "bootstrap", position: "top-12 right-4 xl:right-12", size: "sm", animation: "diag", duration: 17, delay: 0.1, visibility: "hidden lg:flex", parallax: -0.4, opacity: 0.64 },
                { id: "github", position: "bottom-10 left-4 xl:left-10", size: "sm", animation: "y-reverse", duration: 16, delay: 0.3, visibility: "hidden lg:flex", parallax: 0.45, opacity: 0.62 },
              ]}
            />
            <div className="relative z-10">
              <WhyWorkWithUsSection />
            </div>
          </div>

          {/* 8. Simple 4-Step Process */}
          <div id="process" className="brayon-tech-section relative overflow-hidden bg-[#0d1322]">
            <FloatingTechLayer
              items={[
                { id: "laravel", position: "top-12 left-4 xl:left-10", size: "sm", animation: "orbit", duration: 21, delay: 0.2, visibility: "hidden xl:flex", parallax: 0.5, opacity: 0.62 },
                { id: "react", position: "bottom-10 right-4 xl:right-10", size: "md", animation: "tilt", duration: 18, delay: 0.4, visibility: "hidden xl:flex", parallax: -0.5, opacity: 0.64 },
              ]}
            />
            <div className="relative z-10">
              <ProcessSection />
            </div>
          </div>

          {/* 9. Verified Testimonials (auto-hidden when empty) */}
          <TestimonialsSection />

          {/* 10. Short Founder Intro */}
          <div className="brayon-tech-section relative overflow-hidden bg-[#060913]">
            <FloatingTechLayer
              items={[
                { id: "nodejs", position: "top-10 right-6 xl:right-14", size: "sm", animation: "y", duration: 15, delay: 0.2, visibility: "hidden lg:flex", parallax: -0.4, opacity: 0.64 },
                { id: "tailwind", position: "bottom-8 left-4 xl:left-12", size: "sm", animation: "diag", duration: 16, delay: 0.4, visibility: "hidden xl:flex", parallax: 0.4, opacity: 0.6 },
              ]}
            />
            <div className="relative z-10">
              <TrustFounderSection />
            </div>
          </div>

          {/* 11. Frequently Asked Questions (generous left & right margins!) */}
          <div className="brayon-tech-section relative overflow-hidden bg-[#060913]">
            <FloatingTechLayer
              items={[
                { id: "python", position: "top-20 left-6 lg:left-14 xl:left-24", size: "md", animation: "y-reverse", duration: 15, delay: 0.1, visibility: "hidden lg:flex", parallax: 0.55, opacity: 0.68 },
                { id: "aws", position: "top-16 right-6 lg:right-14 xl:right-24", size: "sm", animation: "tilt", duration: 17, delay: 0.3, visibility: "hidden xl:flex", parallax: -0.45, opacity: 0.62 },
                { id: "vue", position: "bottom-20 left-8 xl:left-28", size: "sm", animation: "diag", duration: 16, delay: 0.4, visibility: "hidden xl:flex", parallax: 0.4, opacity: 0.6 },
                { id: "firebase", position: "bottom-24 right-8 lg:right-16 xl:right-28", size: "md", animation: "orbit", duration: 19, delay: 0.2, visibility: "hidden lg:flex", parallax: -0.5, opacity: 0.68 },
              ]}
            />
            <div className="relative z-10">
              <FAQSection />
            </div>
          </div>

          {/* 12. Clear Final CTA / Contact */}
          <div className="brayon-tech-section relative overflow-hidden bg-[#070a12]">
            <FloatingTechLayer
              items={[
                { id: "flutter", position: "top-14 left-5 lg:left-16 xl:left-28", size: "md", animation: "y", duration: 14, delay: 0.1, visibility: "hidden md:flex", parallax: 0.5, opacity: 0.68 },
                { id: "javascript", position: "top-16 right-5 lg:right-16 xl:right-28", size: "md", animation: "y-reverse", duration: 15, delay: 0.3, visibility: "hidden md:flex", parallax: -0.5, opacity: 0.68 },
                { id: "github", position: "bottom-16 left-8 lg:left-24 xl:left-40", size: "sm", animation: "tilt", duration: 16, delay: 0.2, visibility: "hidden lg:flex", parallax: 0.4, opacity: 0.62 },
                { id: "mysql", position: "bottom-14 right-8 lg:right-24 xl:right-40", size: "sm", animation: "diag", duration: 17, delay: 0.4, visibility: "hidden lg:flex", parallax: -0.4, opacity: 0.62 },
              ]}
            />
            <div className="relative z-10">
              <CTASection />
            </div>
          </div>
        </main>
        <Footer />
        <FloatingWhatsAppButton />
      </div>
    </>
  );
}
