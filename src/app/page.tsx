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

export const metadata: Metadata = {
  title: "BRAYON Technologies | Custom Software, Web Apps, E-Commerce & Mobile Apps",
  description:
    "BRAYON Technologies builds reliable websites, e-commerce platforms, CRM/ERP systems, and mobile apps tailored around how your business operates.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "BRAYON Technologies | Custom Software & Business Systems",
    description:
      "Practical software built around your business — clear pricing, milestone delivery, and dependable support.",
    url: "https://brayontech.com",
    siteName: "BRAYON Technologies",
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
    url: "https://brayontech.com",
    publisher: {
      "@type": "Organization",
      name: "BRAYON Technologies",
      url: "https://brayontech.com",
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
