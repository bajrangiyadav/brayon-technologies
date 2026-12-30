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
  ClipboardList,
  PenTool,
  Code2,
  ShieldCheck,
  Rocket,
  Headphones,
  CheckCircle2,
  ArrowRight,
  GitBranch,
  MessageSquare,
  FileCode2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Development Process | How We Build Software",
  description:
    "Explore BRAYON Technologies' 6-stage software development process: discovery, UX & architecture, milestone sprints, QA & security hardening, deployment, and post-launch support.",
  alternates: {
    canonical: `${SITE_URL}/process`,
  },
  openGraph: {
    title: "Software Development Process | BRAYON Technologies",
    description:
      "Predictable milestone-based delivery with working previews, clean Git ownership, and direct leadership oversight.",
    url: `${SITE_URL}/process`,
    siteName: COMPANY_INFO.name,
    type: "website",
    images: [
      {
        url: "/brayon-og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "BRAYON Technologies Development Process",
      },
    ],
  },
};

const STAGES = [
  {
    step: "01",
    title: "Discovery & Requirement Mapping",
    duration: "Days 1–3",
    icon: ClipboardList,
    summary:
      "We speak directly with decision-makers to understand your current workflow, bottlenecks, users, and business goals before recommending any technology.",
    deliverables: [
      "Documented problem statement & core user roles",
      "Prioritized feature list (MVP vs Phase 2)",
      "Realistic timeline & milestone investment proposal",
    ],
  },
  {
    step: "02",
    title: "UX Wireframes & System Architecture",
    duration: "Week 1",
    icon: PenTool,
    summary:
      "Before engineering begins, we confirm screen layouts, navigation flow, database schemas, integrations, and security boundaries so expectations stay aligned.",
    deliverables: [
      "Clickable wireframes or UI layout previews",
      "Normalized relational database & API blueprint",
      "Agreed acceptance criteria for each milestone",
    ],
  },
  {
    step: "03",
    title: "Iterative Milestone Build",
    duration: "Weeks 2–6+",
    icon: Code2,
    summary:
      "Software is built in structured weekly or bi-weekly sprints. You inspect live staging previews continuously rather than waiting months for a single reveal.",
    deliverables: [
      "Clean, typed, modular source code in Git",
      "Staging preview URLs for live review",
      "Clear weekly progress updates via WhatsApp/call",
    ],
  },
  {
    step: "04",
    title: "QA Testing & Security Hardening",
    duration: "Pre-Launch",
    icon: ShieldCheck,
    summary:
      "Every release undergoes functional checks, responsive mobile audits, validation testing, and OWASP-aligned hardening before touching production traffic.",
    deliverables: [
      "Cross-browser & mobile viewport verification",
      "Form, payment, auth & edge-case test pass",
      "Security headers, input sanitization & backup check",
    ],
  },
  {
    step: "05",
    title: "Deployment, Handover & Training",
    duration: "Launch Day",
    icon: Rocket,
    summary:
      "We deploy cleanly on your own hosting or cloud account, configure SSL/DNS/analytics, train your staff, and transfer complete source-code ownership.",
    deliverables: [
      "Production rollout with SSL, domain & SEO checks",
      "Full Git repository & cloud credential handover",
      "Practical walkthrough session for your team",
    ],
  },
  {
    step: "06",
    title: "Post-Launch Warranty & Support",
    duration: "30 Days + Optional AMC",
    icon: Headphones,
    summary:
      "After go-live, we monitor stability, address bugs quickly during the 30-day warranty window, and remain available for ongoing maintenance or new modules.",
    deliverables: [
      "30-day post-launch bug-fix warranty",
      "Optional monthly maintenance (AMC) plans",
      "Prioritized roadmap for future enhancements",
    ],
  },
];

export default function ProcessPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Development Process", item: `${SITE_URL}/process` },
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
              <Breadcrumbs items={[{ label: "Development Process" }]} />
            </div>
            <div className="max-w-3xl space-y-5">
              <FadeUp delay={0.05}>
                <Eyebrow>OUR DELIVERY METHODOLOGY</Eyebrow>
              </FadeUp>
              <FadeUp delay={0.1}>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white leading-tight">
                  A Transparent, 6-Stage Software Delivery Process.
                </h1>
              </FadeUp>
              <FadeUp delay={0.15}>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                  No vague timelines or disappearing developers. Every project moves through clear stages with documented deliverables, working staging previews, and direct leadership accountability.
                </p>
              </FadeUp>
            </div>
          </Container>
        </section>

        <Section spacing="lg" borderBottom>
          <Container>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {STAGES.map((stage, idx) => {
                const Icon = stage.icon;
                return (
                  <FadeUp key={stage.step} delay={0.04 * idx}>
                    <div className="h-full p-6 sm:p-7 rounded-2xl bg-[#0d1322] border border-white/[0.08] hover:border-blue-500/35 transition-colors flex flex-col justify-between space-y-5">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-2">
                          <div className="w-11 h-11 rounded-xl bg-blue-600/15 border border-blue-500/25 flex items-center justify-center text-blue-400">
                            <Icon className="w-5 h-5" />
                          </div>
                          <div className="text-right">
                            <div className="font-mono text-lg font-bold text-blue-400 leading-none">
                              {stage.step}
                            </div>
                            <div className="text-[11px] font-mono text-slate-400 mt-1">
                              {stage.duration}
                            </div>
                          </div>
                        </div>

                        <div>
                          <h2 className="text-xl font-semibold text-white">
                            {stage.title}
                          </h2>
                          <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                            {stage.summary}
                          </p>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-white/[0.06] space-y-2">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                          Key Deliverables
                        </div>
                        <ul className="space-y-1.5">
                          {stage.deliverables.map((d) => (
                            <li key={d} className="flex items-start gap-2 text-xs text-slate-200">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </FadeUp>
                );
              })}
            </div>
          </Container>
        </Section>

        {/* Engineering Commitments */}
        <Section variant="surface" spacing="lg" borderBottom>
          <Container>
            <div className="max-w-2xl mb-10">
              <Eyebrow>HOW WE COLLABORATE</Eyebrow>
              <h2 className="text-2xl sm:text-3xl font-semibold text-white mt-2">
                Built for Clarity &amp; Zero Vendor Lock-In
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  icon: MessageSquare,
                  title: "Direct Architect Communication",
                  desc: "Work directly with Founder & Solutions Architect Bajrangi Yadav — eliminating sales-to-developer miscommunication.",
                },
                {
                  icon: GitBranch,
                  title: "Full Repository & Cloud Ownership",
                  desc: "Your code lives in Git and deploys to hosting accounts owned by your business, with no hostage lock-in.",
                },
                {
                  icon: FileCode2,
                  title: "Maintainable, Documented Code",
                  desc: "We prioritize clean TypeScript/PHP structure, normalized SQL schemas, and handover docs future engineers can extend.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-6 rounded-2xl bg-[#090e1b] border border-white/[0.08] space-y-3"
                  >
                    <Icon className="w-5 h-5 text-blue-400" />
                    <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </Container>
        </Section>

        <Section spacing="lg">
          <Container>
            <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0d1730] to-[#080d1a] border border-blue-500/25 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                  Ready to Map Your First Milestone?
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Share your requirements and we will reply with a structured phase plan, realistic timeline, and quote — or explore how our engagement models work.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button
                  variant="primary"
                  size="lg"
                  href="/contact"
                  iconRight={<ArrowRight className="w-4 h-4" />}
                >
                  Start a Project
                </Button>
                <Link
                  href="/engagement-models"
                  className="inline-flex items-center px-5 py-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-sm font-medium text-white transition-colors"
                >
                  Engagement Models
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
