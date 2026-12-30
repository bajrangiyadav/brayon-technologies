import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Wallet,
  ShieldCheck,
  ExternalLink,
  AlertCircle,
  Sparkles,
  HelpCircle,
} from "lucide-react";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingWhatsAppButton from "@/components/common/FloatingWhatsAppButton";
import Container from "@/components/common/Container";
import Section from "@/components/common/Section";
import Eyebrow from "@/components/common/Eyebrow";
import Button from "@/components/common/Button";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { industries, getIndustryBySlug } from "@/data/industries";
import { caseStudies } from "@/data/caseStudies";
import { getServiceBySlug } from "@/data/servicesData";
import { SITE_URL, COMPANY_INFO } from "@/utils/siteConfig";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return industries.map((ind) => ({
    slug: ind.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) {
    return { title: "Industry Not Found" };
  }

  return {
    title: `${industry.name} Software Solutions`,
    description: industry.description,
    alternates: {
      canonical: `${SITE_URL}/industries/${industry.slug}`,
    },
    openGraph: {
      title: `${industry.name} Software Solutions | ${COMPANY_INFO.name}`,
      description: industry.description,
      url: `${SITE_URL}/industries/${industry.slug}`,
      siteName: COMPANY_INFO.name,
      type: "website",
      images: [
        {
          url: "/brayon-og-image.jpg",
          width: 1200,
          height: 630,
          type: "image/jpeg",
          alt: `${industry.name} Software Solutions - BRAYON Technologies`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${industry.name} Software Solutions | ${COMPANY_INFO.name}`,
      description: industry.description,
      images: ["/brayon-og-image.jpg"],
    },
  };
}

export default async function IndustryDetailPage({ params }: Props) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    notFound();
  }

  const relatedCaseStudies = caseStudies.filter((cs) =>
    industry.caseStudyIds.includes(cs.slug)
  );
  const relevantServices = (industry.relevantServiceSlugs || [])
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const otherIndustries = industries
    .filter((i) => i.primarySector && i.slug !== industry.slug)
    .slice(0, 8);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${industry.name} Software Solutions`,
    serviceType: `${industry.name} Software Development`,
    description: industry.description,
    url: `${SITE_URL}/industries/${industry.slug}`,
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    areaServed: [
      { "@type": "City", name: "Mumbai" },
      { "@type": "Country", name: "India" },
    ],
  };

  const faqSchema =
    industry.faqs && industry.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: industry.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.contact.whatsappNumber}?text=${encodeURIComponent(
    `Hi Bajrangi, I would like to discuss a custom software solution for the ${industry.name} industry.`
  )}`;

  return (
    <div className="min-h-screen bg-[#070a12] text-slate-100 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <Navbar />

      <main className="flex-grow pt-28">
        {/* Hero */}
        <section className="py-14 md:py-20 border-b border-white/[0.08] bg-gradient-to-b from-[#0b1328] via-[#070a12] to-[#070a12] relative overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
          <Container className="relative z-10">
            <div className="mb-6">
              <Breadcrumbs
                items={[
                  { label: "Industries", href: "/industries" },
                  { label: industry.name },
                ]}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-8 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Eyebrow>{industry.name.toUpperCase()} SOLUTIONS</Eyebrow>
                  {industry.hasDirectExperience && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/25">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Verified Delivery Experience</span>
                    </span>
                  )}
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white leading-tight">
                  {industry.headline || `Custom Software for ${industry.name}`}
                </h1>

                <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                  {industry.businessSummary || industry.description}
                </p>

                <div className="pt-2 flex flex-col sm:flex-row gap-3.5">
                  <Button
                    variant="primary"
                    size="lg"
                    href={`/contact?industry=${encodeURIComponent(industry.name)}&interest=${encodeURIComponent(
                      industry.recommendedSystems?.[0] || "Custom Software"
                    )}`}
                    iconRight={<ArrowRight className="w-4 h-4" />}
                  >
                    Get a {industry.shortName || industry.name} Proposal
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    iconLeft={<WhatsAppIcon className="w-4 h-4 text-[#25D366]" />}
                  >
                    Discuss on WhatsApp
                  </Button>
                </div>
              </div>

              {/* Quick Investment Summary Card */}
              <div className="lg:col-span-4 rounded-2xl bg-[#0d1322] border border-blue-500/25 p-6 space-y-5 shadow-xl">
                <div className="text-xs font-mono uppercase tracking-wider text-blue-400">
                  Typical Engagement Snapshot
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Wallet className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] font-mono text-slate-400 uppercase">
                        Starting Investment
                      </div>
                      <div className="text-lg font-mono font-bold text-white">
                        {industry.startingBudget || "₹45,000+ ($550+)"}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 pt-3 border-t border-white/[0.06]">
                    <Clock className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] font-mono text-slate-400 uppercase">
                        Expected Timeline
                      </div>
                      <div className="text-lg font-mono font-bold text-white">
                        {industry.typicalTimeline || "3–6 Weeks"}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 pt-3 border-t border-white/[0.06]">
                    <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] font-mono text-slate-400 uppercase">
                        Ownership &amp; Support
                      </div>
                      <div className="text-xs text-slate-300 leading-relaxed mt-0.5">
                        100% source code handover, deployment, team training &amp; post-launch bug warranty included.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Ideal For & Core Capabilities */}
        <Section spacing="lg" borderBottom>
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-5">
                <Eyebrow>BUILT FOR REAL TEAMS</Eyebrow>
                <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                  What We Build for {industry.name}
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Every module is tailored around your exact approval rules, staff roles, and reporting needs — zero rigid templates.
                </p>

                {industry.idealFor && industry.idealFor.length > 0 && (
                  <div className="p-5 rounded-2xl bg-[#0d1322] border border-white/[0.08] space-y-2.5">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                      Ideal For
                    </div>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                      {industry.idealFor.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <Sparkles className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {industry.capabilities.map((cap, idx) => (
                  <div
                    key={cap}
                    className="p-5 rounded-2xl bg-[#090e1b] border border-white/[0.08] hover:border-blue-500/30 transition-colors"
                  >
                    <div className="text-[11px] font-mono text-blue-400 mb-2">
                      CAPABILITY 0{idx + 1}
                    </div>
                    <div className="text-sm font-medium text-white leading-snug">{cap}</div>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </Section>

        {/* Before -> Solution -> Outcome */}
        {industry.painPoints && industry.painPoints.length > 0 && (
          <Section variant="surface" spacing="lg" borderBottom>
            <Container>
              <div className="max-w-2xl mb-10">
                <Eyebrow>BUSINESS TRANSFORMATION</Eyebrow>
                <h2 className="text-2xl sm:text-3xl font-semibold text-white mt-2">
                  Common Problems We Solve
                </h2>
              </div>

              <div className="space-y-4">
                {industry.painPoints.map((pp) => (
                  <div
                    key={pp.problem}
                    className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6 rounded-2xl bg-[#090e1b] border border-white/[0.08]"
                  >
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-rose-300 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>Before (Problem)</span>
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed">{pp.problem}</p>
                    </div>
                    <div className="space-y-1.5 md:border-l md:border-white/[0.08] md:pl-4">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-blue-300 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>BRAYON Solution</span>
                      </div>
                      <p className="text-sm text-slate-200 leading-relaxed">{pp.solution}</p>
                    </div>
                    <div className="space-y-1.5 md:border-l md:border-white/[0.08] md:pl-4">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Business Outcome</span>
                      </div>
                      <p className="text-sm text-emerald-200/90 leading-relaxed font-medium">
                        {pp.outcome}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Container>
          </Section>
        )}

        {/* Use Cases & Relevant Services */}
        {(industry.useCases?.length || relevantServices.length > 0) && (
          <Section spacing="lg" borderBottom>
            <Container>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {industry.useCases && industry.useCases.length > 0 && (
                  <div className="lg:col-span-7 space-y-5">
                    <Eyebrow>PRACTICAL USE CASES</Eyebrow>
                    <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                      Example {industry.shortName || industry.name} Workflows
                    </h2>
                    <div className="space-y-3">
                      {industry.useCases.map((uc, idx) => (
                        <div
                          key={uc}
                          className="p-5 rounded-2xl bg-[#090e1b] border border-white/[0.08] flex items-start gap-3.5"
                        >
                          <span className="font-mono text-xs font-semibold text-blue-400 bg-blue-500/10 border border-blue-500/25 px-2 py-1 rounded shrink-0">
                            0{idx + 1}
                          </span>
                          <p className="text-sm text-slate-200 leading-relaxed">{uc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {relevantServices.length > 0 && (
                  <div className="lg:col-span-5 space-y-5">
                    <Eyebrow>RELEVANT SERVICES</Eyebrow>
                    <h2 className="text-2xl font-semibold text-white">
                      Capabilities Applied
                    </h2>
                    <div className="space-y-3">
                      {relevantServices.map((srv) => (
                        <Link
                          key={srv.slug}
                          href={`/services/${srv.slug}`}
                          className="group p-4 rounded-xl bg-[#0d1322] border border-white/[0.08] hover:border-blue-500/40 transition-colors flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="text-[10px] font-mono text-blue-400 uppercase tracking-wider">
                              Category {srv.categoryCode}
                            </div>
                            <div className="text-sm font-semibold text-white group-hover:text-blue-300 truncate">
                              {srv.shortTitle}
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-blue-400 shrink-0" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </Container>
          </Section>
        )}

        {/* Related Case Studies */}
        {relatedCaseStudies.length > 0 && (
          <Section spacing="lg" borderBottom>
            <Container>
              <div className="max-w-2xl mb-10">
                <Eyebrow>RELATED WORK</Eyebrow>
                <h2 className="text-2xl sm:text-3xl font-semibold text-white mt-2">
                  Delivered Systems in This Space
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedCaseStudies.map((cs) => (
                  <div
                    key={cs.slug}
                    className="p-6 sm:p-7 rounded-2xl bg-[#0d1322] border border-white/[0.08] hover:border-blue-500/40 transition-colors flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 text-xs font-mono">
                        <span className="text-blue-400">{cs.projectType}</span>
                        {cs.liveUrl && (
                          <a
                            href={cs.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300"
                          >
                            <span>Live</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                      <h3 className="text-xl font-semibold text-white">{cs.title}</h3>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {cs.shortDescription}
                      </p>
                    </div>
                    <Link
                      href={`/case-studies/${cs.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300"
                    >
                      <span>Read Full Case Study</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                ))}
              </div>
            </Container>
          </Section>
        )}

        {/* Industry FAQ */}
        {industry.faqs && industry.faqs.length > 0 && (
          <Section variant="surface" spacing="lg" borderBottom>
            <Container>
              <div className="max-w-3xl mx-auto space-y-6">
                <div className="text-center space-y-2">
                  <Eyebrow>COMMON QUESTIONS</Eyebrow>
                  <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                    {industry.shortName || industry.name} FAQ
                  </h2>
                </div>
                <div className="space-y-3.5">
                  {industry.faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="p-6 rounded-2xl bg-[#090e1b] border border-white/[0.08] space-y-2"
                    >
                      <div className="flex items-start gap-2.5">
                        <HelpCircle className="w-4 h-4 text-blue-400 shrink-0 mt-1" />
                        <h3 className="text-base font-semibold text-white">{faq.question}</h3>
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed pl-6">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Container>
          </Section>
        )}

        {/* Explore Other Industries */}
        <Section spacing="lg">
          <Container>
            <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#0d1730] to-[#080d1a] border border-blue-500/25 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                  Planning a {industry.shortName || industry.name} Project?
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Share your current workflow and goals. We will send a clear scope, realistic timeline, and fixed milestone estimate within 24 hours.
                </p>
              </div>
              <Button
                variant="primary"
                size="lg"
                href={`/contact?industry=${encodeURIComponent(industry.name)}`}
                iconRight={<ArrowRight className="w-4 h-4" />}
              >
                Request Free Consultation
              </Button>
            </div>

            <div className="mt-12 pt-8 border-t border-white/[0.06]">
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-4">
                Explore Other Industry Solutions
              </div>
              <div className="flex flex-wrap gap-2.5">
                {otherIndustries.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/industries/${other.slug}`}
                    className="px-4 py-2 rounded-xl bg-[#0d1322] border border-white/[0.08] hover:border-blue-500/40 text-xs font-medium text-slate-200 hover:text-white transition-colors"
                  >
                    {other.name} →
                  </Link>
                ))}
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
