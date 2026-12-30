import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingWhatsAppButton from "@/components/common/FloatingWhatsAppButton";
import Container from "@/components/common/Container";
import Section from "@/components/common/Section";
import SectionHeading from "@/components/common/SectionHeading";
import Eyebrow from "@/components/common/Eyebrow";
import Button from "@/components/common/Button";
import Card from "@/components/common/Card";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import FadeUp from "@/components/animations/FadeUp";
import { industries } from "@/data/industries";
import { caseStudies } from "@/data/caseStudies";
import { SITE_URL, COMPANY_INFO } from "@/utils/siteConfig";
import { CheckCircle2, ArrowRight, Clock, Wallet } from "lucide-react";

export const metadata: Metadata = {
  title: "Industries Served & Custom Business Solutions",
  description:
    "Dedicated software solutions for Manufacturing, Logistics, Retail & E-commerce, Healthcare, Education, Finance, Real Estate, Startups & SaaS, and Professional Services.",
  alternates: {
    canonical: `${SITE_URL}/industries`,
  },
  openGraph: {
    title: "Industries Served | BRAYON Technologies",
    description:
      "Industry-specific software solutions covering business challenges, recommended systems, real use cases, and relevant services.",
    url: `${SITE_URL}/industries`,
    siteName: COMPANY_INFO.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/brayon-og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Industries Served by BRAYON Technologies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Industries Served | BRAYON Technologies",
    description:
      "Custom software solutions tailored for Manufacturing, Logistics, Retail, Healthcare, Education, Finance, Real Estate, and SaaS.",
    images: ["/brayon-og-image.jpg"],
  },
};

export default function IndustriesPage() {
  const primaryIndustries = industries.filter((ind) => ind.primarySector);
  const additionalIndustries = industries.filter(
    (ind) =>
      !ind.primarySector &&
      !["ecommerce-retail", "logistics-mobility", "startups-digital"].includes(ind.slug)
  );

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Industries Served by BRAYON Technologies",
    url: `${SITE_URL}/industries`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: industries.map((ind, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${SITE_URL}/industries/${ind.slug}`,
        name: ind.name,
      })),
    },
  };

  return (
    <div className="min-h-screen bg-[#070a12] text-slate-100 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <Navbar />

      <main className="flex-grow pt-28">
        {/* Header Hero */}
        <section className="py-16 md:py-24 border-b border-white/[0.08] relative">
          <Container>
            <div className="mb-6">
              <Breadcrumbs items={[{ label: "Industries" }]} />
            </div>
            <div className="max-w-3xl">
              <FadeUp delay={0.05}>
                <Eyebrow>INDUSTRY-SPECIFIC SOLUTIONS</Eyebrow>
              </FadeUp>
              <FadeUp delay={0.1}>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white mt-4 leading-tight">
                  Software Engineered Around Your Industry.
                </h1>
              </FadeUp>
              <FadeUp delay={0.15}>
                <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
                  Every sector has unique workflows, compliance expectations, and customer journeys. Select your industry below to explore tailored systems, typical timelines, and investment ranges.
                </p>
              </FadeUp>
            </div>
          </Container>
        </section>

        {/* Primary 6 Dedicated Industry Pages */}
        <Section spacing="lg" borderBottom>
          <Container>
            <SectionHeading
              eyebrow="DEDICATED SOLUTION PAGES"
              title="9 Core Industries We Serve"
              description="Select any industry to view business challenges, recommended software solutions, practical use cases, relevant services, and related projects."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {primaryIndustries.map((ind, idx) => {
                const relatedProjects = caseStudies.filter((cs) =>
                  ind.caseStudyIds.includes(cs.slug)
                );

                return (
                  <FadeUp key={ind.id} delay={0.04 * idx}>
                    <Card
                      variant="interactive"
                      padding="md"
                      className="h-full flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          {ind.hasDirectExperience ? (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                              <CheckCircle2 className="w-3 h-3" />
                              <span>Verified Delivery</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-mono bg-blue-500/10 text-blue-300 border border-blue-500/20">
                              <span>Custom Blueprint</span>
                            </span>
                          )}
                          <span className="font-mono text-xs text-slate-500">
                            0{idx + 1}
                          </span>
                        </div>

                        <h2 className="text-xl font-semibold text-white mb-2">
                          {ind.name}
                        </h2>

                        <p className="text-sm text-slate-300 leading-relaxed mb-4">
                          {ind.description}
                        </p>

                        <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-slate-400 mb-5 pb-4 border-b border-white/[0.06]">
                          {ind.startingBudget && (
                            <span className="inline-flex items-center gap-1 text-emerald-300">
                              <Wallet className="w-3 h-3" />
                              {ind.startingBudget}
                            </span>
                          )}
                          {ind.typicalTimeline && (
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3 h-3 text-blue-400" />
                              {ind.typicalTimeline}
                            </span>
                          )}
                        </div>

                        <ul className="space-y-1.5 text-xs text-slate-300 mb-6">
                          {ind.capabilities.slice(0, 4).map((cap) => (
                            <li key={cap} className="flex items-start gap-2">
                              <span className="h-1.5 w-1.5 rounded-full bg-blue-400 shrink-0 mt-1.5" />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 border-t border-white/[0.06] space-y-2.5">
                        <Link
                          href={`/industries/${ind.slug}`}
                          className="w-full py-2.5 px-4 rounded-xl bg-blue-600/15 hover:bg-blue-600 border border-blue-500/30 text-blue-300 hover:text-white text-xs font-semibold flex items-center justify-between transition-all"
                        >
                          <span>Explore {ind.shortName || ind.name} Solution</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        {relatedProjects.length > 0 && (
                          <div className="text-[11px] font-mono text-slate-400 flex flex-wrap gap-x-2">
                            <span>Case study:</span>
                            {relatedProjects.map((p) => (
                              <Link
                                key={p.slug}
                                href={`/case-studies/${p.slug}`}
                                className="text-slate-300 hover:text-blue-400 underline underline-offset-2"
                              >
                                {p.slug.toUpperCase()}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    </Card>
                  </FadeUp>
                );
              })}
            </div>
          </Container>
        </Section>

        {/* Additional Domains */}
        <Section variant="surface" spacing="lg" borderBottom>
          <Container>
            <SectionHeading
              eyebrow="CROSS-INDUSTRY CAPABILITIES"
              title="Additional Specialized Sectors"
              description="We also architect bespoke platforms across AI automation, FinTech, legal technology, and real estate."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {additionalIndustries.map((ind) => (
                <Link
                  key={ind.id}
                  href={`/industries/${ind.slug}`}
                  className="p-6 rounded-2xl bg-[#090e1b] border border-white/[0.08] hover:border-blue-500/40 transition-colors flex flex-col justify-between gap-4 group"
                >
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-blue-400 mb-2">
                      SPECIALIZED DOMAIN
                    </div>
                    <h3 className="text-lg font-semibold text-white group-hover:text-blue-300 transition-colors mb-2">
                      {ind.name}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {ind.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-300 group-hover:text-blue-400">
                    <span>View details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </Container>
        </Section>

        {/* Bottom Consultation CTA */}
        <Section spacing="lg">
          <Container>
            <div className="p-8 sm:p-12 rounded-3xl bg-[#0d1322] border border-white/[0.08] flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-left">
                <h2 className="text-2xl font-semibold text-white">
                  Operating in a Niche or Hybrid Industry?
                </h2>
                <p className="text-sm text-slate-400 max-w-lg">
                  Tell us how your business runs day-to-day. We will map out the right software architecture, timeline, and investment range.
                </p>
              </div>
              <Button
                variant="primary"
                size="lg"
                href="/contact"
                iconRight={<ArrowRight className="w-4 h-4" />}
                className="shrink-0"
              >
                Book a Free Consultation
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
