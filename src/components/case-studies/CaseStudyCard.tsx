import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ExternalLink } from "lucide-react";
import { CaseStudy } from "@/types/caseStudy";
import { getTechnologyById } from "@/data/technologies";
import Card from "../common/Card";

interface CaseStudyCardProps {
  caseStudy: CaseStudy;
  featured?: boolean;
}

export function CaseStudyCard({ caseStudy, featured = false }: CaseStudyCardProps) {
  const techNames = caseStudy.technologies
    .map((id) => getTechnologyById(id)?.name || id)
    .slice(0, featured ? 6 : 4);

  if (featured) {
    return (
      <div className="relative rounded-3xl bg-[#0d1322] border border-white/[0.08] hover:border-blue-500/40 transition-all overflow-hidden group">
        <Link href={`/case-studies/${caseStudy.slug}`} className="block">
          {/* Real Project Visual */}
          <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] bg-[#070b16] border-b border-white/[0.08] overflow-hidden">
            <Image
              src={caseStudy.thumbnailImage}
              alt={caseStudy.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1200px"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070b16]/70 via-transparent to-black/20 pointer-events-none" />
            <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex items-center gap-2 pointer-events-none">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#070a12]/80 text-blue-300 border border-blue-500/30 backdrop-blur-md">
                {caseStudy.category}
              </span>
              {caseStudy.deploymentStatus === "private-client" ? (
                <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-amber-950/80 text-amber-300 border border-amber-500/30 backdrop-blur-md">
                  Private Client Build
                </span>
              ) : caseStudy.liveUrl ? (
                <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-emerald-950/80 text-emerald-300 border border-emerald-500/30 backdrop-blur-md">
                  Live Client Site
                </span>
              ) : null}
            </div>
          </div>

          {/* Content */}
          <div className="p-6 sm:p-10 lg:p-12 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-mono text-xs text-blue-400 uppercase tracking-wider">
                {caseStudy.projectType}
              </div>
              <div className="text-xs font-mono text-slate-400">
                {caseStudy.industry}
              </div>
            </div>

            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-white group-hover:text-blue-300 transition-colors">
              {caseStudy.title}
            </h3>

            <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
              {caseStudy.shortDescription}
            </p>

            <div className="pt-1 flex flex-wrap gap-2">
              {techNames.map((name) => (
                <span
                  key={name}
                  className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/[0.04] text-slate-300 border border-white/[0.08]"
                >
                  {name}
                </span>
              ))}
            </div>

            <div className="pt-5 border-t border-white/[0.06] flex items-center justify-between text-sm font-medium text-blue-400 group-hover:text-blue-300">
              <span>View Case Study</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </Link>
      </div>
    );
  }

  return (
    <Card variant="interactive" padding="none" className="h-full flex flex-col justify-between group overflow-hidden">
      <Link href={`/case-studies/${caseStudy.slug}`} className="flex flex-col h-full">
        {/* Real Project Image */}
        <div className="relative w-full aspect-[16/9] bg-[#070b16] border-b border-white/[0.08] overflow-hidden">
          <Image
            src={caseStudy.thumbnailImage}
            alt={caseStudy.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070b16]/45 via-transparent to-black/15 pointer-events-none" />
          <div className="absolute top-3 left-3 flex items-center gap-1.5 pointer-events-none">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#070a12]/80 text-slate-200 border border-white/[0.15] backdrop-blur-md">
              {caseStudy.category}
            </span>
            {caseStudy.deploymentStatus === "private-client" ? (
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-950/80 text-amber-300 border border-amber-500/30 backdrop-blur-md">
                Private Build
              </span>
            ) : caseStudy.liveUrl ? (
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-950/80 text-emerald-300 border border-emerald-500/30 backdrop-blur-md inline-flex items-center gap-1">
                Live Client
                <ExternalLink className="w-2.5 h-2.5" />
              </span>
            ) : null}
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6 flex flex-col justify-between flex-grow space-y-4">
          <div>
            <div className="text-[11px] font-mono text-blue-400 mb-1.5 truncate">
              {caseStudy.projectType}
            </div>

            <h3 className="text-xl font-semibold text-white group-hover:text-blue-300 transition-colors mb-2">
              {caseStudy.title}
            </h3>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-3">
              {caseStudy.shortDescription}
            </p>
          </div>

          <div>
            <div className="pt-4 border-t border-white/[0.06] flex flex-wrap gap-1.5 mb-4">
              {techNames.map((name) => (
                <span
                  key={name}
                  className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/[0.04] text-slate-400 border border-white/[0.06]"
                >
                  {name}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between text-xs font-medium text-slate-300 group-hover:text-blue-400 transition-colors">
              <span>View Case Study</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </div>
      </Link>
    </Card>
  );
}

export default CaseStudyCard;
