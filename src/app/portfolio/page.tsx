import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingWhatsAppButton from "@/components/common/FloatingWhatsAppButton";
import { caseStudies } from "@/data/caseStudies";
import CaseStudiesClient from "@/app/case-studies/CaseStudiesClient";
import { SITE_URL, COMPANY_INFO } from "@/utils/siteConfig";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies",
  description:
    "Explore BRAYON Technologies' delivered software projects, live websites, e-commerce platforms, and custom business applications.",
  alternates: {
    canonical: `${SITE_URL}/case-studies`,
  },
  openGraph: {
    title: "Portfolio & Case Studies | BRAYON Technologies",
    description:
      "Real projects built for real businesses and institutions — with live screenshots and case studies.",
    url: `${SITE_URL}/portfolio`,
    siteName: COMPANY_INFO.name,
  },
};

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-[#070a12] text-slate-100 flex flex-col">
      <Navbar />
      <CaseStudiesClient initialCaseStudies={caseStudies} />
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}
