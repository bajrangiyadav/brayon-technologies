import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/common/Container";
import Section from "@/components/common/Section";
import Eyebrow from "@/components/common/Eyebrow";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import { SITE_URL, COMPANY_INFO } from "@/utils/siteConfig";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy, confidentiality practices, NDA protections, and data governance at BRAYON Technologies.",
  alternates: {
    canonical: `${SITE_URL}/privacy`,
  },
  openGraph: {
    title: "Privacy Policy | BRAYON Technologies",
    description:
      "Privacy Policy, confidentiality practices, and data governance at BRAYON Technologies.",
    url: `${SITE_URL}/privacy`,
    siteName: COMPANY_INFO.name,
    locale: "en_IN",
    type: "website",
    images: [{ url: "/brayon-og-image.jpg", width: 1200, height: 630, alt: "BRAYON Technologies Privacy Policy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | BRAYON Technologies",
    description: "Confidentiality, NDA, and data governance practices at BRAYON Technologies.",
    images: ["/brayon-og-image.jpg"],
  },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#070a12] text-slate-100 flex flex-col">
      <Navbar />

      <main className="flex-grow pt-28">
        <Section spacing="lg">
          <Container>
            <div className="max-w-3xl mx-auto space-y-8">
              <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
              <Eyebrow>LEGAL &amp; DATA GOVERNANCE</Eyebrow>
              <h1 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight">
                Privacy Policy
              </h1>
              <p className="text-xs font-mono text-slate-500">Last updated: December 2026</p>

              <div className="space-y-6 text-sm text-slate-300 leading-relaxed">
                <section className="space-y-2">
                  <h2 className="text-base font-semibold text-white">1. Information We Collect</h2>
                  <p>
                    BRAYON Technologies collects information you provide directly through our project inquiry forms, technical consultation requests, or direct correspondence (such as name, company name, email address, phone/WhatsApp number, and project specifications).
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="text-base font-semibold text-white">2. How We Use Information</h2>
                  <p>
                    Collected information is used strictly to evaluate software project scopes, generate technical proposals, establish Master Services Agreements (MSAs), and communicate regarding project deliverables. We never sell, rent, or trade client information to third-party data brokers.
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="text-base font-semibold text-white">3. Intellectual Property &amp; Confidentiality</h2>
                  <p>
                    All project documentation, proprietary source code, database architectures, and technical specifications shared with BRAYON Technologies are protected under strict Non-Disclosure Agreements (NDAs).
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="text-base font-semibold text-white">4. Data Security Standards</h2>
                  <p>
                    We protect inquiry submissions and client correspondence using encrypted HTTPS/TLS transport, access-restricted administrative dashboards, and strict handling policies limiting project data to senior engineering leads.
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="text-base font-semibold text-white">5. Contact</h2>
                  <p>
                    For inquiries regarding data protection, removal requests, or confidentiality practices, contact our team at{" "}
                    <a href={`mailto:${COMPANY_INFO.contact.email}`} className="text-blue-400 hover:underline">
                      {COMPANY_INFO.contact.email}
                    </a>{" "}
                    (Mumbai, Maharashtra, India).
                  </p>
                </section>
              </div>
            </div>
          </Container>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
