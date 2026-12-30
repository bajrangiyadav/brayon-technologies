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
import {
  SERVICE_CATEGORY_GROUPS,
  getDeliveryModelMeta,
} from "@/data/servicesData";
import { SITE_URL, COMPANY_INFO } from "@/utils/siteConfig";
import {
  Globe,
  ShoppingCart,
  Database,
  Code2,
  Smartphone,
  Cpu,
  Cloud,
  PlugZap,
  ShieldCheck,
  Palette,
  TrendingUp,
  Headphones,
  ArrowRight,
  CheckCircle2,
  Info,
} from "lucide-react";

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  A: Globe,
  B: ShoppingCart,
  C: Database,
  D: Code2,
  E: Smartphone,
  F: Cpu,
  G: Cloud,
  H: PlugZap,
  I: ShieldCheck,
  J: Palette,
  K: TrendingUp,
  L: Headphones,
};

export const metadata: Metadata = {
  title: "IT Services & Software Development Portfolio",
  description:
    "Explore BRAYON Technologies' 12 IT service categories: Web & E-commerce, CRM/ERP, Custom Software, Mobile Apps, AI Automation, Cloud & DevOps, APIs, Security/QA, UI/UX, SEO, and Consulting.",
  alternates: {
    canonical: `${SITE_URL}/services`,
  },
  openGraph: {
    title: "IT Services & Software Development | BRAYON Technologies",
    description:
      "Full-stack software engineering, cloud, QA, design, and advisory services — with clear in-house vs partner delivery transparency.",
    url: `${SITE_URL}/services`,
    siteName: COMPANY_INFO.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/brayon-og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "BRAYON Technologies IT Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "IT Services & Software Development Portfolio | BRAYON Technologies",
    description:
      "Web, E-commerce, CRM/ERP, Custom Software, Mobile Apps, AI Automation, Cloud & DevOps, QA, UI/UX, SEO, and Consulting.",
    images: ["/brayon-og-image.jpg"],
  },
};

export default function ServicesPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "BRAYON Technologies IT Services",
    url: `${SITE_URL}/services`,
    itemListElement: SERVICE_CATEGORY_GROUPS.map((group, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Service",
        name: group.title,
        description: group.summary,
        url: `${SITE_URL}/services/${group.primarySlug}`,
        provider: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
    })),
  };

  return (
    <div className="min-h-screen bg-[#070a12] text-slate-100 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <Navbar />

      <main className="flex-grow pt-28">
        {/* Hero */}
        <section className="py-14 md:py-20 border-b border-white/[0.08] bg-gradient-to-b from-[#0b1328] via-[#070a12] to-[#070a12]">
          <Container>
            <div className="mb-6">
              <Breadcrumbs items={[{ label: "Services" }]} />
            </div>

            <div className="max-w-3xl space-y-5">
              <FadeUp delay={0.05}>
                <Eyebrow>COMPLETE IT SERVICES ARCHITECTURE (A–L)</Eyebrow>
              </FadeUp>
              <FadeUp delay={0.1}>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white leading-tight">
                  End-to-End Software &amp; IT Services Built Around Accountability.
                </h1>
              </FadeUp>
              <FadeUp delay={0.15}>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                  We organize our capabilities across 12 focused practice areas. Every service clearly indicates whether it is delivered directly in-house or supported by vetted specialist partners — so you always know who is doing the work.
                </p>
              </FadeUp>
              <FadeUp delay={0.2}>
                <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-mono">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/25">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>In-House Engineering &amp; Design</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/25">
                    <Info className="w-3.5 h-3.5" />
                    <span>Core In-House + Vetted Specialist Partners</span>
                  </span>
                </div>
              </FadeUp>
            </div>

            {/* Quick Category Jump Links */}
            <div className="mt-10 pt-6 border-t border-white/[0.08] flex flex-wrap gap-2">
              {SERVICE_CATEGORY_GROUPS.map((group) => (
                <a
                  key={group.code}
                  href={`#${group.id}`}
                  className="px-3 py-1.5 rounded-lg bg-[#0d1322] border border-white/[0.08] hover:border-blue-500/40 text-xs text-slate-300 hover:text-white transition-colors"
                >
                  <span className="font-mono text-blue-400 mr-1.5">{group.code}.</span>
                  {group.shortTitle}
                </a>
              ))}
            </div>
          </Container>
        </section>

        {/* All 12 Service Categories */}
        <Section spacing="lg" borderBottom>
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {SERVICE_CATEGORY_GROUPS.map((group, idx) => {
                const Icon = CATEGORY_ICONS[group.code] || Code2;
                const badge = getDeliveryModelMeta(group.deliveryModel);

                return (
                  <FadeUp key={group.code} delay={0.03 * Math.min(idx, 6)}>
                    <article
                      id={group.id}
                      className="h-full p-6 sm:p-8 rounded-2xl bg-[#0d1322] border border-white/[0.08] hover:border-blue-500/35 transition-all flex flex-col justify-between scroll-mt-28"
                    >
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div className="w-11 h-11 rounded-xl bg-blue-600/15 border border-blue-500/25 flex items-center justify-center text-blue-400 shrink-0">
                              <Icon className="w-5 h-5" />
                            </div>
                            <span className="font-mono text-xs font-semibold text-blue-400 tracking-wider uppercase">
                              Category {group.code}
                            </span>
                          </div>
                          <span
                            className={`px-2.5 py-1 rounded-full text-[11px] font-mono border ${badge.className}`}
                          >
                            {group.deliveryLabel}
                          </span>
                        </div>

                        <div>
                          <h2 className="text-xl sm:text-2xl font-semibold text-white">
                            {group.title}
                          </h2>
                          <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                            {group.summary}
                          </p>
                        </div>

                        <div className="pt-2">
                          <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2.5">
                            Sub-Services Included
                          </div>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {group.subServices.map((sub) => (
                              <li key={sub.name}>
                                <Link
                                  href={`/services/${sub.slug}`}
                                  className="flex items-start gap-2 text-xs sm:text-sm text-slate-200 hover:text-blue-300 transition-colors"
                                >
                                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-1" />
                                  <span>{sub.name}</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="mt-6 pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                        <Link
                          href={`/services/${group.primarySlug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
                        >
                          <span>Explore Service Details</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Button
                          variant="outline"
                          size="sm"
                          href={`/contact?interest=${encodeURIComponent(group.title)}`}
                        >
                          Request Quote
                        </Button>
                      </div>
                    </article>
                  </FadeUp>
                );
              })}
            </div>
          </Container>
        </Section>

        {/* Specialized Landing Pages & Delivery Clarity */}
        <Section variant="surface" spacing="lg" borderBottom>
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-3">
                <Eyebrow>TRANSPARENCY FIRST</Eyebrow>
                <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                  Honest Delivery Scope, Zero Hidden Outsourcing.
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  We only commit to what we can deliver reliably. Core web, e-commerce, CRM/ERP, mobile, API, UI/UX, AI automation, and technical SEO work is executed directly by BRAYON Technologies. Specialized areas like accredited VAPT audits, 24×7 staffed NOC operations, and ongoing paid ad media buying are clearly marked as partner-delivered whenever requested.
                </p>
              </div>
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    title: "Laravel & PHP Engineering",
                    desc: "Custom backends, REST APIs, portals, and legacy PHP modernization.",
                    href: "/laravel-development",
                  },
                  {
                    title: "BRAYON AI Capabilities",
                    desc: "Workflow automation, RAG assistants, and document parsing.",
                    href: "/brayon-ai",
                  },
                  {
                    title: "Development Process",
                    desc: "Our 6-stage milestone workflow from discovery to hypercare.",
                    href: "/process",
                  },
                  {
                    title: "Engagement Models",
                    desc: "Fixed-scope, phased delivery, retainer, and discovery sprint options.",
                    href: "/engagement-models",
                  },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="p-5 rounded-2xl bg-[#090e1b] border border-white/[0.08] hover:border-blue-500/40 transition-colors space-y-1.5 group"
                  >
                    <h3 className="text-base font-semibold text-white group-hover:text-blue-300 transition-colors flex items-center justify-between">
                      <span>{item.title}</span>
                      <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-blue-400" />
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                  </Link>
                ))}
              </div>
            </div>
          </Container>
        </Section>

        {/* Final CTA */}
        <Section spacing="lg">
          <Container>
            <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#0d1730] to-[#080d1a] border border-blue-500/25 text-center max-w-3xl mx-auto space-y-5">
              <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                Not Sure Which Service Fits Your Requirement?
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                Tell us what you are trying to build or fix. We will recommend the right architecture, timeline, and phased budget within 24 hours.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
                <Button
                  variant="primary"
                  size="lg"
                  href="/contact"
                  iconRight={<ArrowRight className="w-4 h-4" />}
                >
                  Start a Project
                </Button>
                <Button variant="outline" size="lg" href="/engagement-models">
                  View Engagement Models
                </Button>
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
