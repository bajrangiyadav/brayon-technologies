import React, { Suspense } from "react";
import type { Metadata } from "next";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingWhatsAppButton from "@/components/common/FloatingWhatsAppButton";
import ContactClient from "./ContactClient";
import { SITE_URL, COMPANY_INFO } from "@/utils/siteConfig";

export const metadata: Metadata = {
  title: "Contact Engineering & Project Consultation",
  description:
    "Request a project quote or book a free consultation directly with Founder & Solutions Architect Bajrangi Yadav. Typical response within 3 business hours.",
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: "Contact BRAYON Technologies — Project Inquiry & Free Consultation",
    description:
      "Share your project requirements directly with senior engineering leadership. Clear scope, timeline, and investment estimate within 24 hours.",
    url: `${SITE_URL}/contact`,
    siteName: COMPANY_INFO.name,
    type: "website",
    images: [
      {
        url: "/brayon-og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Contact BRAYON Technologies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact BRAYON Technologies",
    description:
      "Direct engineering consultation with Founder Bajrangi Yadav. Typical response within 3 business hours.",
    images: ["/brayon-og-image.jpg"],
  },
};

export default function ContactPage() {
  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact BRAYON Technologies",
    description:
      "Get in touch directly with Founder & Solutions Architect Bajrangi Yadav for software engineering projects.",
    url: `${SITE_URL}/contact`,
    mainEntity: {
      "@type": "Person",
      name: "Bajrangi Yadav",
      jobTitle: "Founder & Solutions Architect",
      telephone: "+91-7385121432",
      email: COMPANY_INFO.founder.email,
    },
  };

  return (
    <div className="min-h-screen bg-[#070a12] text-slate-100 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      <Navbar />
      <main className="flex-grow pt-24 sm:pt-28">
        <Suspense
          fallback={
            <div className="py-24 text-center text-sm font-mono text-slate-400">
              Loading project inquiry form...
            </div>
          }
        >
          <ContactClient />
        </Suspense>
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}
