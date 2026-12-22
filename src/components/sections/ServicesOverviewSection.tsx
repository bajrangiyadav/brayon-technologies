import React from "react";
import Link from "next/link";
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
} from "lucide-react";
import Container from "../common/Container";
import Section from "../common/Section";
import SectionHeading from "../common/SectionHeading";
import FadeUp from "../animations/FadeUp";
import {
  SERVICE_CATEGORY_GROUPS,
  getDeliveryModelMeta,
} from "@/data/servicesData";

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

export function ServicesOverviewSection() {
  return (
    <Section spacing="lg" borderBottom>
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <SectionHeading
            eyebrow="OUR IT SERVICES (A–L)"
            title="Complete Software & Digital Delivery Portfolio."
            description="12 organized service practices covering engineering, cloud, QA, design, and advisory — transparently distinguishing in-house delivery from vetted partner specialists."
            className="mb-0"
          />
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors shrink-0"
          >
            <span>Explore All 12 Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {SERVICE_CATEGORY_GROUPS.map((group, idx) => {
            const Icon = CATEGORY_ICONS[group.code] || Code2;
            const badge = getDeliveryModelMeta(group.deliveryModel);
            return (
              <FadeUp key={group.code} delay={0.025 * Math.min(idx, 8)}>
                <Link
                  href={`/services/${group.primarySlug}`}
                  className="group h-full p-5 sm:p-6 rounded-2xl bg-[#090e1b] border border-white/[0.08] hover:border-blue-500/40 transition-all flex flex-col justify-between text-left"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-600/15 border border-blue-500/25 flex items-center justify-center text-blue-400 group-hover:bg-blue-600/25 transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-mono border ${badge.className}`}
                      >
                        {group.deliveryModel === "in-house" ? "In-House" : "Hybrid"}
                      </span>
                    </div>

                    <div className="text-[11px] font-mono text-blue-400/90 uppercase tracking-wider mb-1">
                      Category {group.code}
                    </div>
                    <h3 className="text-base font-semibold text-white group-hover:text-blue-300 transition-colors mb-2 leading-snug">
                      {group.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3">
                      {group.summary}
                    </p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-white/[0.06] inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 group-hover:text-blue-400 transition-colors">
                    <span>View details</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </FadeUp>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

export default ServicesOverviewSection;
