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
  title: "Terms of Service",
  description:
    "Terms of Service, milestone delivery agreements, 30-day warranty terms, and 100% intellectual property transfer at BRAYON Technologies.",
  alternates: {
    canonical: `${SITE_URL}/terms`,
  },
  openGraph: {
    title: "Terms of Service | BRAYON Technologies",
    description:
      "Terms of Service, delivery milestones, and IP ownership agreements at BRAYON Technologies.",
    url: `${SITE_URL}/terms`,
    siteName: COMPANY_INFO.name,
    locale: "en_IN",
    type: "website",
    images: [{ url: "/brayon-og-image.jpg", width: 1200, height: 630, alt: "BRAYON Technologies Terms of Service" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service | BRAYON Technologies",
    description: "Milestone delivery terms, 30-day warranty, and full IP ownership transfer.",
    images: ["/brayon-og-image.jpg"],
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#070a12] text-slate-100 flex flex-col">
      <Navbar />

      <main className="flex-grow pt-28">
        <Section spacing="lg">
          <Container>
            <div className="max-w-3xl mx-auto space-y-8">
              <Breadcrumbs items={[{ label: "Terms of Service" }]} />
              <Eyebrow>LEGAL AGREEMENT</Eyebrow>
              <h1 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight">
                Terms of Service
              </h1>
              <p className="text-xs font-mono text-slate-500">Last updated: December 2026</p>

              <div className="space-y-6 text-sm text-slate-300 leading-relaxed">
                <section className="space-y-2">
                  <h2 className="text-base font-semibold text-white">1. Scope of Services</h2>
                  <p>
                    BRAYON Technologies provides bespoke software engineering, web application development, cloud architecture, and AI automation services according to formal Statements of Work (SOWs) signed by both parties.
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="text-base font-semibold text-white">2. Intellectual Property Ownership</h2>
                  <p>
                    Upon full satisfaction of agreed milestone payments, BRAYON Technologies irrevocably transfers 100% of worldwide copyright, intellectual property rights, and custom source code ownership to the client. BRAYON retains zero vendor lock-in or proprietary runtime rights over delivered codebases.
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="text-base font-semibold text-white">3. Milestone Payments &amp; Delivery</h2>
                  <p>
                    Projects operate under transparent milestone structures. Software deliverables undergo User Acceptance Testing (UAT) in staging environments prior to production cutover.
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="text-base font-semibold text-white">4. Post-Launch Warranty &amp; Support</h2>
                  <p>
                    Every production deployment includes a standard 30-day complimentary warranty period during which defects originating from the agreed scope are remediated at zero additional cost.
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="text-base font-semibold text-white">5. Inquiries</h2>
                  <p>
                    For contractual inquiries, contact{" "}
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
