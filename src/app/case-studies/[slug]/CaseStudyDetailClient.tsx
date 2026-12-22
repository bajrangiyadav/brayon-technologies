"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, AlertCircle, ExternalLink } from "lucide-react";
import Container from "@/components/common/Container";
import Section from "@/components/common/Section";
import Eyebrow from "@/components/common/Eyebrow";
import Button from "@/components/common/Button";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import CaseStudyCard from "@/components/case-studies/CaseStudyCard";
import { CaseStudy } from "@/types/caseStudy";
import { getTechnologyById } from "@/data/technologies";

interface CaseStudyDetailClientProps {
  caseStudy: CaseStudy;
  relatedProjects: CaseStudy[];
}

export function CaseStudyDetailClient({
  caseStudy,
  relatedProjects,
}: CaseStudyDetailClientProps) {
  const techList = caseStudy.technologies.map(
    (id) => getTechnologyById(id)?.name || id
  );

  return (
    <main className="flex-grow pt-28">
      {/* Header */}
      <section className="py-12 md:py-16 border-b border-white/[0.08]">
        <Container>
          <div className="mb-8">
            <Breadcrumbs
              items={[
                { label: "Projects", href: "/case-studies" },
                { label: caseStudy.title },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-blue-400">
                <span>{caseStudy.projectType}</span>
                <span className="text-slate-600">·</span>
                <span className="text-slate-400">{caseStudy.industry}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-tight">
                {caseStudy.title}
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                {caseStudy.shortDescription}
              </p>
            </div>

            <div className="lg:col-span-4 bg-[#0d1322] border border-white/[0.08] rounded-2xl p-5 space-y-3 text-xs">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/[0.06]">
                <span className="text-slate-500 font-mono">CLIENT</span>
                <span className="text-slate-200 text-right">{caseStudy.clientDisplayName}</span>
              </div>
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/[0.06]">
                <span className="text-slate-500 font-mono">CATEGORY</span>
                <span className="text-slate-200">{caseStudy.category}</span>
              </div>
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/[0.06]">
                <span className="text-slate-500 font-mono">STATUS</span>
                {caseStudy.deploymentStatus === "private-client" ? (
                  <span className="text-amber-300 font-mono">Private / Confidential</span>
                ) : caseStudy.deploymentStatus === "demo" ? (
                  <span className="text-blue-300 font-mono">Internal Demo</span>
                ) : (
                  <span className="text-emerald-400 font-mono">Live Client Deployment</span>
                )}
              </div>
              {caseStudy.liveUrl && (
                <div className="flex items-center justify-between gap-2 pt-1">
                  <span className="text-slate-500 font-mono">LIVE SITE</span>
                  <a
                    href={caseStudy.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-medium"
                  >
                    <span>{caseStudy.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* Real Project Hero Screenshot / Image */}
      <section className="py-8 sm:py-10 bg-[#050811] border-b border-white/[0.08]">
        <Container>
          <div className="rounded-2xl overflow-hidden border border-white/[0.1] bg-[#0b1222] shadow-2xl">
            {caseStudy.liveUrl && (
              <div className="px-4 py-2.5 bg-[#0e172c] border-b border-white/[0.08] flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
                </div>
                <span className="text-[11px] font-mono text-slate-400 truncate">
                  {caseStudy.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                </span>
                <a
                  href={caseStudy.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-mono text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1 shrink-0"
                >
                  <span>Open</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            )}
            <div className="relative w-full aspect-[16/9]">
              <Image
                src={caseStudy.heroImage}
                alt={caseStudy.title}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Overview & Actual Contribution */}
      <Section spacing="lg" borderBottom>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <Eyebrow>OVERVIEW &amp; BUSINESS CONTEXT</Eyebrow>
              <h2 className="text-2xl sm:text-3xl font-semibold text-white">About This Project</h2>
              <p className="text-base text-slate-300 leading-relaxed">{caseStudy.overview}</p>
            </div>

            {caseStudy.contribution && caseStudy.contribution.length > 0 && (
              <div className="lg:col-span-5 p-6 rounded-2xl bg-[#0d1322] border border-blue-500/20 space-y-3.5">
                <Eyebrow>BRAYON&apos;S ACTUAL CONTRIBUTION</Eyebrow>
                <ul className="space-y-2.5">
                  {caseStudy.contribution.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Container>
      </Section>

      {/* Challenge & Solution */}
      <Section variant="surface" spacing="lg" borderBottom>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#090e1b] border border-white/[0.08] space-y-5">
              <div className="flex items-center gap-2 text-xs font-mono text-amber-400 uppercase tracking-wider">
                <AlertCircle className="w-4 h-4" />
                <span>01 · Problem</span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {caseStudy.challenge.description}
              </p>
              <ul className="space-y-2">
                {caseStudy.challenge.painPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400 shrink-0 mt-2" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl bg-[#090e1b] border border-blue-500/20 space-y-5">
              <div className="flex items-center gap-2 text-xs font-mono text-blue-400 uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4" />
                <span>02 · Solution</span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {caseStudy.solution.description}
              </p>
              <ul className="space-y-2">
                {caseStudy.solution.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      {/* Outcomes & Features */}
      <Section spacing="lg" borderBottom>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6 space-y-5">
              <Eyebrow>03 · RESULT</Eyebrow>
              <h2 className="text-2xl font-semibold text-white">Verified Outcome</h2>
              <ul className="space-y-3">
                {(caseStudy.results ?? []).map((result) => (
                  <li
                    key={result}
                    className="p-4 rounded-xl bg-[#090e1b] border border-white/[0.08] flex items-start gap-3 text-sm text-slate-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{result}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <Eyebrow>KEY FEATURES</Eyebrow>
              <h2 className="text-2xl font-semibold text-white">Included Modules</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {caseStudy.features.map((feature) => (
                  <div
                    key={feature}
                    className="p-3.5 rounded-xl bg-[#090e1b] border border-white/[0.08] text-sm text-slate-200"
                  >
                    {feature}
                  </div>
                ))}
              </div>
              {techList.length > 0 && (
                <div className="pt-4">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                    Tools Used
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {techList.map((name) => (
                      <span
                        key={name}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/[0.04] text-slate-300 border border-white/[0.08]"
                      >
                        {name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </Container>
      </Section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <Section variant="surface" spacing="lg" borderBottom>
          <Container>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-semibold text-white">More Projects</h2>
              <Link
                href="/case-studies"
                className="text-sm text-blue-400 hover:text-blue-300 inline-flex items-center gap-1"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedProjects.map((p) => (
                <CaseStudyCard key={p.id} caseStudy={p} />
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* CTA */}
      <Section spacing="xl">
        <Container>
          <div className="p-8 sm:p-12 rounded-3xl bg-[#0d1322] border border-white/[0.08] text-center max-w-2xl mx-auto space-y-5">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white">
              Need something similar for your business?
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              Share your requirements and we will reply with a clear plan and estimate.
            </p>
            <Button
              variant="primary"
              size="lg"
              href={`/contact?interest=${encodeURIComponent(caseStudy.projectType)}`}
              iconRight={<ArrowRight className="w-4 h-4" />}
            >
              Start a Project
            </Button>
          </div>
        </Container>
      </Section>
    </main>
  );
}

export default CaseStudyDetailClient;
