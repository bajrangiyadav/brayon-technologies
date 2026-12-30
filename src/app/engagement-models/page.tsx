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
import { SITE_URL, COMPANY_INFO } from "@/utils/siteConfig";
import {
  FileCheck,
  Layers,
  Repeat,
  Compass,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Engagement Models & Collaboration Options",
  description:
    "Flexible ways to work with BRAYON Technologies: Fixed-Scope Milestone Builds, Phased Product Delivery, Dedicated Support Retainers, and Discovery & Architecture Sprints.",
  alternates: {
    canonical: `${SITE_URL}/engagement-models`,
  },
  openGraph: {
    title: "Engagement Models | BRAYON Technologies",
    description:
      "Transparent milestone billing, clear scope control, NDA readiness, and 100% source code ownership.",
    url: `${SITE_URL}/engagement-models`,
    siteName: COMPANY_INFO.name,
    type: "website",
    images: [
      {
        url: "/brayon-og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "BRAYON Technologies Engagement Models",
      },
    ],
  },
};

const MODELS = [
  {
    id: "fixed-scope",
    icon: FileCheck,
    tag: "Most Common",
    title: "Fixed-Scope Milestone Build",
    bestFor: "Business websites, e-commerce stores, focused MVPs, and clearly defined portals.",
    description:
      "We agree on an exact feature list, timeline, and fixed total investment split across testable milestones. Ideal when your requirements are clear up front.",
    highlights: [
      "Upfront fixed price with zero surprise invoices",
      "Payments linked to working milestone approvals",
      "30-day post-launch bug-fix warranty included",
      "100% Git repository & IP ownership transferred",
    ],
  },
  {
    id: "phased-delivery",
    icon: Layers,
    tag: "Best for Complex Systems",
    title: "Phased Product Delivery",
    bestFor: "Custom CRM/ERP systems, multi-branch operations, and evolving SaaS products.",
    description:
      "Instead of risking a huge multi-month build, we launch Phase 1 core workflows first, gather real staff or customer feedback, and then deliver Phase 2 modules in priority order.",
    highlights: [
      "Faster time to real-world operational value",
      "Each phase scoped and approved independently",
      "Built on modular schemas ready for expansion",
      "Lower business risk while scaling internal adoption",
    ],
  },
  {
    id: "retainer",
    icon: Repeat,
    tag: "Long-Term Support",
    title: "Dedicated Support & Sprint Retainer",
    bestFor: "Existing live platforms needing ongoing enhancements, maintenance, SEO, or integrations.",
    description:
      "Reserve predictable engineering capacity each month for bug fixes, dependency upgrades, backup checks, performance improvements, and prioritized new features.",
    highlights: [
      "Flexible monthly cadence with no multi-year lock-in",
      "Priority response for live production issues",
      "Backlog planning directly with senior leadership",
      "Ideal for websites, stores, CRMs, and portals",
    ],
  },
  {
    id: "discovery-sprint",
    icon: Compass,
    tag: "Low-Risk Starting Point",
    title: "Discovery & Architecture Sprint",
    bestFor: "Founders or businesses with a complex idea who want technical clarity before committing to full build cost.",
    description:
      "A focused 1–2 week planning engagement that maps workflows, database schemas, user screens, integrations, and a fixed implementation estimate.",
    highlights: [
      "Build-vs-buy advisory with honest recommendations",
      "System architecture, data model & wireframe plan",
      "Accurate milestone breakdown before full development",
      "Full ownership of discovery docs even if you build elsewhere",
    ],
  },
];

export default function EngagementModelsPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Engagement Models", item: `${SITE_URL}/engagement-models` },
    ],
  };

  return (
    <div className="min-h-screen bg-[#070a12] text-slate-100 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Navbar />

      <main className="flex-grow pt-28">
        <section className="py-14 md:py-20 border-b border-white/[0.08] bg-gradient-to-b from-[#0b1328] via-[#070a12] to-[#070a12]">
          <Container>
            <div className="mb-6">
              <Breadcrumbs items={[{ label: "Engagement Models" }]} />
            </div>
            <div className="max-w-3xl space-y-5">
              <FadeUp delay={0.05}>
                <Eyebrow>ENGAGEMENT MODELS</Eyebrow>
              </FadeUp>
              <FadeUp delay={0.1}>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white leading-tight">
                  Flexible Ways to Work Together, With Clear Commercial Terms.
                </h1>
              </FadeUp>
              <FadeUp delay={0.15}>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                  Every business has a different risk appetite and timeline. Choose the collaboration model that matches how ready your scope is — all backed by transparent milestones and full code ownership.
                </p>
              </FadeUp>
            </div>
          </Container>
        </section>

        {/* 4 Engagement Cards */}
        <Section spacing="lg" borderBottom>
          <Container>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {MODELS.map((model, idx) => {
                const Icon = model.icon;
                return (
                  <FadeUp key={model.id} delay={0.05 * idx}>
                    <div className="h-full p-6 sm:p-8 rounded-2xl bg-[#0d1322] border border-white/[0.08] hover:border-blue-500/35 transition-colors flex flex-col justify-between space-y-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-3">
                          <div className="w-11 h-11 rounded-xl bg-blue-600/15 border border-blue-500/25 flex items-center justify-center text-blue-400">
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-blue-500/10 text-blue-300 border border-blue-500/25">
                            {model.tag}
                          </span>
                        </div>

                        <div>
                          <h2 className="text-2xl font-semibold text-white">
                            {model.title}
                          </h2>
                          <p className="mt-2 text-xs font-mono text-slate-400">
                            Best for: <span className="text-slate-200 font-sans">{model.bestFor}</span>
                          </p>
                        </div>

                        <p className="text-sm text-slate-300 leading-relaxed">
                          {model.description}
                        </p>

                        <ul className="space-y-2 pt-2">
                          {model.highlights.map((h) => (
                            <li key={h} className="flex items-start gap-2.5 text-sm text-slate-200">
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 border-t border-white/[0.06]">
                        <Button
                          variant="outline"
                          size="sm"
                          href={`/contact?interest=${encodeURIComponent(model.title)}`}
                          iconRight={<ArrowRight className="w-3.5 h-3.5" />}
                        >
                          Discuss {model.title}
                        </Button>
                      </div>
                    </div>
                  </FadeUp>
                );
              })}
            </div>
          </Container>
        </Section>

        {/* Quick Comparison Matrix */}
        <Section variant="surface" spacing="lg" borderBottom>
          <Container>
            <div className="max-w-2xl mb-8">
              <Eyebrow>AT A GLANCE</Eyebrow>
              <h2 className="text-2xl sm:text-3xl font-semibold text-white mt-2">
                Compare Engagement Models
              </h2>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#090e1b]">
              <table className="w-full text-left border-collapse min-w-[680px] text-sm">
                <thead>
                  <tr className="border-b border-white/[0.08] bg-[#0d1426] text-xs font-mono uppercase tracking-wider text-slate-400">
                    <th className="p-4">Dimension</th>
                    <th className="p-4">Fixed-Scope</th>
                    <th className="p-4">Phased Delivery</th>
                    <th className="p-4">Retainer</th>
                    <th className="p-4">Discovery Sprint</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-slate-300">
                  <tr>
                    <td className="p-4 font-medium text-white">Scope Clarity</td>
                    <td className="p-4">High / Fixed</td>
                    <td className="p-4">Evolves per phase</td>
                    <td className="p-4">Flexible backlog</td>
                    <td className="p-4">Early idea stage</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-white">Budget Predictability</td>
                    <td className="p-4 text-emerald-300">Fixed total</td>
                    <td className="p-4 text-emerald-300">Fixed per phase</td>
                    <td className="p-4">Fixed monthly</td>
                    <td className="p-4 text-emerald-300">Fixed small fee</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-white">Typical Duration</td>
                    <td className="p-4">2–8 weeks</td>
                    <td className="p-4">1–4 months</td>
                    <td className="p-4">Monthly ongoing</td>
                    <td className="p-4">1–2 weeks</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-white">IP &amp; Code Ownership</td>
                    <td className="p-4">100% Client</td>
                    <td className="p-4">100% Client</td>
                    <td className="p-4">100% Client</td>
                    <td className="p-4">100% Client</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-6 flex items-start gap-3 p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs sm:text-sm text-blue-100">
              <ShieldCheck className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
              <p>
                <strong>Commercial Transparency:</strong> NDAs are available before sharing confidential requirements. Final quotes depend on actual scope, integrations, and timeline — we send a written milestone breakdown before any work begins.
              </p>
            </div>
          </Container>
        </Section>

        {/* CTA */}
        <Section spacing="lg">
          <Container>
            <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0d1730] to-[#080d1a] border border-blue-500/25 text-center max-w-3xl mx-auto space-y-5">
              <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                Not Sure Which Model Fits Your Project?
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                Tell us what you are planning and we will suggest the lowest-risk starting point.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
                <Button
                  variant="primary"
                  size="lg"
                  href="/contact"
                  iconRight={<ArrowRight className="w-4 h-4" />}
                >
                  Request a Free Consultation
                </Button>
                <Link
                  href="/process"
                  className="inline-flex items-center px-5 py-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-sm font-medium text-white transition-colors"
                >
                  See Development Process
                </Link>
              </div>
            </div>
          </Container>
        </Section>
      </main>

      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}
