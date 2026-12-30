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
import { technologies } from "@/data/technologies";
import { TechnologyCategory } from "@/types/technology";
import { caseStudies } from "@/data/caseStudies";
import { SITE_URL, COMPANY_INFO } from "@/utils/siteConfig";
import { Code, Server, Database, Cpu, Cloud, Layers, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Technology Stack",
  description:
    "The proven tools BRAYON Technologies uses to build reliable websites, business software, online stores, and mobile apps.",
  alternates: {
    canonical: `${SITE_URL}/technology`,
  },
  openGraph: {
    title: "Technology Stack | BRAYON Technologies",
    description:
      "Proven, well-supported technologies chosen to match each project's requirements.",
    url: `${SITE_URL}/technology`,
    siteName: COMPANY_INFO.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/brayon-og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "BRAYON Technologies Technology Stack",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Technology Stack | BRAYON Technologies",
    description:
      "Next.js, React, TypeScript, Laravel, Node.js, PostgreSQL, MySQL, Redis, Flutter, React Native, AWS, and Docker.",
    images: ["/brayon-og-image.jpg"],
  },
};

const CATEGORIES: {
  id: TechnologyCategory;
  title: string;
  icon: React.ElementType;
}[] = [
  { id: "frontend", title: "Frontend & Web Interfaces", icon: Code },
  { id: "backend", title: "Backend & APIs", icon: Server },
  { id: "database", title: "Databases", icon: Database },
  { id: "ai", title: "AI & Automation", icon: Cpu },
  { id: "cloud", title: "Hosting & Cloud", icon: Cloud },
  { id: "integration", title: "Integrations", icon: Layers },
];

export default function TechnologyPage() {
  const getProjectUsageCount = (techId: string) =>
    caseStudies.filter((cs) => cs.technologies.includes(techId)).length;

  const techListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "BRAYON Technologies Stack",
    url: `${SITE_URL}/technology`,
    itemListElement: technologies.map((tech, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: tech.name,
      description: tech.description,
    })),
  };

  return (
    <div className="min-h-screen bg-[#070a12] text-slate-100 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(techListSchema) }}
      />
      <Navbar />

      <main className="flex-grow pt-28">
        <section className="py-16 md:py-24 border-b border-white/[0.08]">
          <Container>
            <div className="mb-8">
              <Breadcrumbs items={[{ label: "Technology" }]} />
            </div>
            <div className="max-w-3xl space-y-5">
              <Eyebrow>TECHNOLOGY</Eyebrow>
              <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-tight">
                Proven Tools Selected for Your Project.
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                We pick well-supported, reliable technologies based on what your business needs — making your software easier to maintain and grow over time.
              </p>
            </div>
          </Container>
        </section>

        <Section spacing="lg" borderBottom>
          <Container>
            <div className="space-y-12">
              {CATEGORIES.map((category) => {
                const Icon = category.icon;
                const categoryTechs = technologies.filter((t) => t.category === category.id);
                if (categoryTechs.length === 0) return null;

                return (
                  <div key={category.id} id={category.id} className="scroll-mt-28">
                    <div className="flex items-center gap-2.5 pb-4 mb-6 border-b border-white/[0.08]">
                      <Icon className="w-5 h-5 text-blue-400" />
                      <h2 className="text-xl sm:text-2xl font-semibold text-white">
                        {category.title}
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {categoryTechs.map((tech) => {
                        const usageCount = getProjectUsageCount(tech.id);
                        return (
                          <div
                            key={tech.id}
                            className="p-5 rounded-xl bg-[#090e1b] border border-white/[0.08] flex flex-col justify-between gap-3"
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2 mb-2">
                                <h3 className="text-base font-semibold text-white">
                                  {tech.name}
                                </h3>
                                {usageCount > 0 && (
                                  <span className="text-[10px] font-mono text-blue-400">
                                    {usageCount} {usageCount === 1 ? "project" : "projects"}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-slate-400 leading-relaxed">
                                {tech.description}
                              </p>
                            </div>
                            {usageCount > 0 && (
                              <Link
                                href={`/case-studies?tech=${tech.id}`}
                                className="text-[11px] text-blue-400 hover:text-blue-300 inline-flex items-center gap-1"
                              >
                                <span>See projects</span>
                                <ArrowRight className="w-3 h-3" />
                              </Link>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </Container>
        </Section>

        <Section spacing="lg">
          <Container>
            <div className="p-8 sm:p-10 rounded-3xl bg-[#0d1322] border border-white/[0.08] text-center max-w-2xl mx-auto space-y-5">
              <h2 className="text-2xl font-semibold text-white">
                Need help choosing the right stack?
              </h2>
              <p className="text-sm text-slate-300">
                Tell us about your project and we will recommend a practical, maintainable approach.
              </p>
              <Button
                variant="primary"
                size="lg"
                href="/contact"
                iconRight={<ArrowRight className="w-4 h-4" />}
              >
                Start a Project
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
