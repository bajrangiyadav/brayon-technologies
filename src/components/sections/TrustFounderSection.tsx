import React from "react";
import { ExternalLink, Mail, Globe } from "lucide-react";
import Container from "../common/Container";
import Section from "../common/Section";
import SectionHeading from "../common/SectionHeading";
import FadeUp from "../animations/FadeUp";
import { WhatsAppIcon } from "../icons/WhatsAppIcon";
import { caseStudies } from "@/data/caseStudies";

export function TrustFounderSection() {
  const liveProjects = caseStudies.filter((cs) => Boolean(cs.liveUrl));

  return (
    <Section spacing="lg" borderBottom className="bg-[#060913]">
      <Container>
        <SectionHeading
          eyebrow="VERIFIED WORK & LEADERSHIP"
          title="Live Websites You Can Check Yourself."
          description="Instead of invented reviews or unverified badges, here are real websites currently live in production alongside direct leadership from our founder."
        />

        {/* Verified Live Sites Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 mb-10">
          {liveProjects.map((project, idx) => (
            <FadeUp key={project.slug} delay={0.03 * idx}>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 rounded-xl bg-[#090f1d] border border-white/[0.08] hover:border-blue-500/40 transition-colors flex items-center justify-between gap-3 text-left"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-blue-600/15 border border-blue-500/25 flex items-center justify-center text-blue-400 shrink-0">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-white group-hover:text-blue-300 truncate">
                      {project.title}
                    </div>
                    <div className="text-[11px] font-mono text-slate-400 truncate">
                      {project.liveUrl?.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                    </div>
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-400 shrink-0" />
              </a>
            </FadeUp>
          ))}
        </div>

        {/* Short Founder Intro */}
        <FadeUp delay={0.1}>
          <div className="rounded-2xl bg-[#090f1d] border border-white/[0.08] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-left">
            <div className="flex items-start gap-5">
              <div className="w-16 h-16 rounded-2xl border border-blue-500/35 bg-gradient-to-br from-blue-900 to-slate-900 flex items-center justify-center shrink-0">
                <span className="font-mono text-xl font-bold text-blue-200">BY</span>
              </div>
              <div className="space-y-1.5 max-w-2xl">
                <div className="text-xs font-mono text-blue-400 uppercase tracking-wider">
                  Founder &amp; Solutions Architect
                </div>
                <h3 className="text-xl font-semibold text-white">Bajrangi Yadav</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Based in Mumbai, I personally oversee project planning, architecture, and quality review at BRAYON Technologies so every client works directly with experienced leadership from day one.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href="mailto:hello@brayontech.com"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-xs text-slate-200 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-blue-400" />
                <span>Email</span>
              </a>
              <a
                href="https://wa.me/917385121432?text=Hi%20Bajrangi,%20I%20would%20like%20to%20discuss%20a%20software%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/25 text-xs text-emerald-300 transition-colors"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </FadeUp>
      </Container>
    </Section>
  );
}

export default TrustFounderSection;
