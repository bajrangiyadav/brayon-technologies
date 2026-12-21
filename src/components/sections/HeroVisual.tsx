import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ExternalLink } from "lucide-react";

const FEATURED_LIVE = [
  {
    slug: "jbce",
    title: "Jay Balaji Computer Education",
    domain: "jbce.in",
    url: "https://jbce.in/",
    image: "/projects/jbce.png",
    summary: "Online student verification and institute management portal.",
  },
  {
    slug: "mhvp",
    title: "Mumbai Hindi Vidyapeeth",
    domain: "mhvp.org",
    url: "https://mhvp.org/",
    image: "/projects/mhvp.png",
    summary: "Multi-center examination and student result portal.",
  },
  {
    slug: "safegrowtrade",
    title: "SafeGrowTrade",
    domain: "safegrowtrade.com",
    url: "https://safegrowtrade.com",
    image: "/projects/safegrowtrade.png",
    summary: "E-commerce and wholesale B2B ordering platform.",
  },
];

export function HeroVisual() {
  return (
    <div className="w-full max-w-xl mx-auto rounded-2xl border border-white/[0.1] bg-[#0b1222]/90 shadow-2xl shadow-black/40 overflow-hidden text-left">
      <div className="px-5 py-4 border-b border-white/[0.08] flex items-center justify-between">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-blue-400">
            Selected Live Work
          </p>
          <p className="text-xs text-slate-400 mt-0.5">
            Real platforms actively serving users
          </p>
        </div>
        <Link
          href="/case-studies"
          className="text-xs font-medium text-blue-400 hover:text-blue-300 inline-flex items-center gap-1 transition-colors"
        >
          <span>View All</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="divide-y divide-white/[0.06]">
        {FEATURED_LIVE.map((project) => (
          <div
            key={project.slug}
            className="p-4 sm:p-5 hover:bg-white/[0.02] transition-colors flex items-center justify-between gap-4"
          >
            <Link
              href={`/case-studies/${project.slug}`}
              className="flex items-center gap-3.5 min-w-0 flex-1 group"
            >
              <div className="relative w-20 h-14 rounded-lg overflow-hidden border border-white/[0.1] bg-[#070b16] shrink-0">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="80px"
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-white group-hover:text-blue-300 transition-colors truncate">
                  {project.title}
                </div>
                <p className="text-xs text-slate-400 mt-0.5 line-clamp-2 leading-snug">
                  {project.summary}
                </p>
              </div>
            </Link>

            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400 hover:text-emerald-400 shrink-0 transition-colors"
              title={`Visit ${project.domain}`}
            >
              <span className="hidden sm:inline">{project.domain}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HeroVisual;
