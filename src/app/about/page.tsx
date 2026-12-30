import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingWhatsAppButton from "@/components/common/FloatingWhatsAppButton";
import Container from "@/components/common/Container";
import Section from "@/components/common/Section";
import Eyebrow from "@/components/common/Eyebrow";
import Button from "@/components/common/Button";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import FadeUp from "@/components/animations/FadeUp";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { SITE_URL, COMPANY_INFO } from "@/utils/siteConfig";

export const metadata: Metadata = {
  title: "About Us | Engineering Leadership & Approach",
  description:
    "Learn about BRAYON Technologies, founded by Bajrangi Yadav in Mumbai. We build dependable web, e-commerce, CRM/ERP, and mobile software directly with business owners.",
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    title: "About BRAYON Technologies | Mumbai Software Engineering Team",
    description:
      "Direct senior leadership, clear communication, and practical software built around your business.",
    url: `${SITE_URL}/about`,
    siteName: COMPANY_INFO.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/brayon-og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "About BRAYON Technologies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About BRAYON Technologies",
    description:
      "Founded by Bajrangi Yadav in Mumbai. Practical software delivered with direct senior leadership.",
    images: ["/brayon-og-image.jpg"],
  },
};

export default function AboutPage() {
  const aboutPageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About BRAYON Technologies",
    description:
      "Mumbai-based software development company founded by Solutions Architect Bajrangi Yadav.",
    url: `${SITE_URL}/about`,
    mainEntity: {
      "@id": `${SITE_URL}/#organization`,
    },
  };

  const founderSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/about#founder`,
    name: COMPANY_INFO.founder.name,
    jobTitle: COMPANY_INFO.founder.title,
    email: COMPANY_INFO.founder.email,
    telephone: COMPANY_INFO.contact.phone,
    url: `${SITE_URL}/about`,
    sameAs: [COMPANY_INFO.social.github],
    worksFor: {
      "@id": `${SITE_URL}/#organization`,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: COMPANY_INFO.contact.address.locality,
      addressRegion: COMPANY_INFO.contact.address.region,
      addressCountry: COMPANY_INFO.contact.address.country,
    },
  };

  return (
    <div className="min-h-screen bg-[#070a12] text-slate-100 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(founderSchema) }}
      />
      <Navbar />

      <main className="flex-grow pt-28">
        <section className="py-16 md:py-24 border-b border-white/[0.08]">
          <Container>
            <div className="mb-6">
              <Breadcrumbs items={[{ label: "About Us" }]} />
            </div>
            <div className="max-w-3xl space-y-5">
              <FadeUp delay={0.05}>
                <Eyebrow>ABOUT US</Eyebrow>
              </FadeUp>
              <FadeUp delay={0.1}>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white leading-tight">
                  Practical Software, Built Directly With You.
                </h1>
              </FadeUp>
              <FadeUp delay={0.15}>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                  BRAYON Technologies is a Mumbai-based software development company helping businesses and educational institutions replace manual work with reliable digital systems.
                </p>
              </FadeUp>
            </div>
          </Container>
        </section>

        <Section spacing="lg" borderBottom>
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7 space-y-5 text-slate-300 text-sm sm:text-base leading-relaxed">
                <Eyebrow>OUR APPROACH</Eyebrow>
                <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                  Clarity Over Complexity
                </h2>
                <p>
                  Many software projects stall because business owners are routed through layers of salespeople and given overly complex systems they do not need.
                </p>
                <p>
                  We take a simpler approach: listen carefully to how your business operates, agree on a clear scope and timeline, deliver working updates at every milestone, and stay available after launch to support your team.
                </p>
                <p>
                  From student verification portals like{" "}
                  <Link href="/case-studies/jbce" className="text-blue-400 hover:text-blue-300 font-semibold underline underline-offset-2">
                    jbce.in
                  </Link>{" "}
                  and examination platforms like{" "}
                  <Link href="/case-studies/mhvp" className="text-blue-400 hover:text-blue-300 font-semibold underline underline-offset-2">
                    mhvp.org
                  </Link>{" "}
                  to e-commerce stores like{" "}
                  <Link href="/case-studies/safegrowtrade" className="text-blue-400 hover:text-blue-300 font-semibold underline underline-offset-2">
                    safegrowtrade.com
                  </Link>
                  , our focus is building dependable tools people actually enjoy using.
                </p>

                <div className="pt-4 flex flex-wrap gap-3 text-xs font-mono">
                  <Link
                    href="/services"
                    className="px-3.5 py-2 rounded-lg bg-white/[0.04] border border-white/[0.08] hover:border-blue-500/40 text-slate-200 hover:text-white transition-colors"
                  >
                    Explore IT Services →
                  </Link>
                  <Link
                    href="/process"
                    className="px-3.5 py-2 rounded-lg bg-white/[0.04] border border-white/[0.08] hover:border-blue-500/40 text-slate-200 hover:text-white transition-colors"
                  >
                    Our 6-Stage Process →
                  </Link>
                  <Link
                    href="/engagement-models"
                    className="px-3.5 py-2 rounded-lg bg-white/[0.04] border border-white/[0.08] hover:border-blue-500/40 text-slate-200 hover:text-white transition-colors"
                  >
                    Engagement Models →
                  </Link>
                </div>
              </div>

              <div
                id="founder"
                className="lg:col-span-5 rounded-2xl bg-[#0d1322] border border-white/[0.08] p-6 sm:p-8 space-y-5 scroll-mt-28"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl border border-blue-500/35 bg-gradient-to-br from-blue-900 to-slate-900 flex items-center justify-center shrink-0">
                    <span className="font-mono text-xl font-bold text-blue-200">BY</span>
                  </div>
                  <div>
                    <div className="text-xs font-mono text-blue-400 uppercase tracking-wider">
                      {COMPANY_INFO.founder.title}
                    </div>
                    <h3 className="text-xl font-semibold text-white mt-0.5">
                      {COMPANY_INFO.founder.name}
                    </h3>
                    <div className="text-xs text-slate-400 mt-0.5">
                      {COMPANY_INFO.contact.address.locality}, {COMPANY_INFO.contact.address.region}, {COMPANY_INFO.contact.address.countryName}
                    </div>
                  </div>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  Bajrangi personally oversees project planning, architecture, and final quality checks across every BRAYON engagement.
                </p>

                <div className="space-y-2.5 pt-2 border-t border-white/[0.06] text-xs font-mono text-slate-300">
                  <a
                    href={`mailto:${COMPANY_INFO.founder.email}`}
                    className="flex items-center gap-2 hover:text-white transition-colors break-all"
                  >
                    <Mail className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span>{COMPANY_INFO.founder.email}</span>
                  </a>
                  <a
                    href={`tel:${COMPANY_INFO.contact.phone.replace(/[^+\d]/g, "")}`}
                    className="flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-blue-400" />
                    <span>{COMPANY_INFO.contact.phoneDisplay}</span>
                  </a>
                  <a
                    href={`https://wa.me/${COMPANY_INFO.contact.whatsappNumber}?text=Hi%20Bajrangi,%20I%20would%20like%20to%20discuss%20a%20software%20project.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </Container>
        </Section>

        <Section spacing="lg">
          <Container>
            <div className="p-8 sm:p-10 rounded-3xl bg-[#0d1322] border border-white/[0.08] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2">
                <h2 className="text-2xl font-semibold text-white">
                  Have a project to discuss?
                </h2>
                <p className="text-sm text-slate-300 max-w-lg">
                  Share your requirements for a straightforward conversation about timeline, approach, and budget.
                </p>
              </div>
              <Button
                variant="primary"
                size="lg"
                href="/contact"
                iconRight={<ArrowRight className="w-4 h-4" />}
                className="shrink-0"
              >
                Start a Project
              </Button>
            </div>
          </Container>
        </Section>
      </main>

      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}
