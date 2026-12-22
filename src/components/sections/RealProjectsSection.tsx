import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ExternalLink } from "lucide-react";
import Container from "../common/Container";
import Section from "../common/Section";
import SectionHeading from "../common/SectionHeading";
import FadeUp from "../animations/FadeUp";
import { caseStudies } from "@/data/caseStudies";

export function RealProjectsSection() {
  const publishedProjects = caseStudies.filter((cs) => cs.published);

  return (
    <Section id="projects" spacing="lg" borderBottom className="bg-[#050811]">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <SectionHeading
            eyebrow="OUR WORK"
            title="Completed Projects & Case Studies."
            description="Real websites and software built for real organizations — click any project to read the problem, solution, and live link."
            className="mb-0"
          />
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors shrink-0"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {publishedProjects.map((proj, idx) => (
            <FadeUp key={proj.slug} delay={0.03 * idx}>
              <div className="group h-full rounded-2xl bg-[#090e1b] border border-white/[0.08] hover:border-blue-500/45 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/25 transition-all duration-300 flex flex-col justify-between text-left overflow-hidden">
                <Link
                  href={`/case-studies/${proj.slug}`}
                  className="relative w-full aspect-[16/9] bg-[#070b16] border-b border-white/[0.08] overflow-hidden block"
                >
                  <Image
                    src={proj.thumbnailImage}
                    alt={proj.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  {proj.deploymentStatus === "private-client" ? (
                    <span className="absolute top-3 right-3 px-2 py-0.5 rounded text-[10px] font-mono bg-amber-950/85 text-amber-300 border border-amber-500/30 backdrop-blur-md">
                      Private Build
                    </span>
                  ) : proj.liveUrl ? (
                    <span className="absolute top-3 right-3 px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-950/85 text-emerald-300 border border-emerald-500/30 backdrop-blur-md">
                      Live Client
                    </span>
                  ) : null}
                </Link>

                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-mono text-blue-400 truncate">
                        {proj.category}
                      </span>
                      {proj.liveUrl && (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400 hover:text-emerald-400 shrink-0"
                          title={`Visit ${proj.title}`}
                        >
                          <span>Visit</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>

                    <h3 className="text-lg font-semibold text-white group-hover:text-blue-300 transition-colors mb-2">
                      <Link href={`/case-studies/${proj.slug}`}>{proj.title}</Link>
                    </h3>

                    <p className="text-sm text-slate-300 leading-relaxed line-clamp-3">
                      {proj.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/[0.06]">
                    <Link
                      href={`/case-studies/${proj.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 hover:text-blue-300"
                    >
                      <span>Read Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default RealProjectsSection;
