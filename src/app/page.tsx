import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/common/Container";
import Section from "@/components/common/Section";
import Eyebrow from "@/components/common/Eyebrow";
import HeroSection from "@/components/sections/HeroSection";
import ServicesOverviewSection from "@/components/sections/ServicesOverviewSection";
import RealProjectsSection from "@/components/sections/RealProjectsSection";
import IndustrySolutionFinder from "@/components/sections/IndustrySolutionFinder";
import WhyWorkWithUsSection from "@/components/sections/WhyWorkWithUsSection";
import ProcessSection from "@/components/sections/ProcessSection";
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
        url: "/brayon-logo-showcase.png",
        width: 1024,
        height: 512,
        alt: "BRAYON Technologies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BRAYON Technologies | Custom Software & Business Platforms",
    description:
      "Practical websites, e-commerce stores, CRM/ERP software, and mobile apps built for growing businesses.",
    images: ["/brayon-logo-showcase.png"],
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
        <Navbar />
        <main className="flex-grow">
          {/* 1. Hero */}
          <HeroSection />

          {/* 2. Short About Us */}
          <Section spacing="md" borderBottom className="bg-[#060913]">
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

          {/* 6. Why Choose BRAYON */}
          <WhyWorkWithUsSection />

          {/* 7. Simple 4-Step Process */}
          <div id="process">
            <ProcessSection />
          </div>

          {/* 7b. Quick Links: Full Process & Engagement Models */}
          <Section spacing="md" borderBottom className="bg-[#060913]">
            <Container>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Link
                  href="/process"
                  className="group p-6 rounded-2xl bg-[#0d1322] border border-white/[0.08] hover:border-blue-500/40 transition-colors flex items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-blue-400">
                      Delivery Methodology
                    </div>
                    <h3 className="text-lg font-semibold text-white group-hover:text-blue-300">
                      Explore Our 6-Stage Development Process
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400">
                      Deliverables, staging demos, QA hardening, and repository handover.
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-blue-400 shrink-0" />
                </Link>
                <Link
                  href="/engagement-models"
                  className="group p-6 rounded-2xl bg-[#0d1322] border border-white/[0.08] hover:border-blue-500/40 transition-colors flex items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-blue-400">
                      Collaboration Options
                    </div>
                    <h3 className="text-lg font-semibold text-white group-hover:text-blue-300">
                      Compare Engagement Models
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400">
                      Fixed-scope builds, phased delivery, support retainers, and discovery sprints.
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-blue-400 shrink-0" />
                </Link>
              </div>
            </Container>
          </Section>

          {/* 8. Client Testimonials & Short Founder Intro */}
          <TrustFounderSection />

          {/* 9. Clear Final CTA */}
          <CTASection />
        </main>
        <Footer />
        <FloatingWhatsAppButton />
      </div>
    </>
  );
}
