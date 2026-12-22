"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ShoppingBag,
  Factory,
  GraduationCap,
  Truck,
  HeartPulse,
  Rocket,
  Landmark,
  Building2,
  Briefcase,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import Container from "../common/Container";
import Section from "../common/Section";
import SectionHeading from "../common/SectionHeading";
import { getPrimaryIndustries } from "@/data/industries";

const INDUSTRY_ICONS: Record<string, React.ElementType> = {
  retail: ShoppingBag,
  manufacturing: Factory,
  education: GraduationCap,
  logistics: Truck,
  healthcare: HeartPulse,
  startups: Rocket,
  finance: Landmark,
  "real-estate": Building2,
  "professional-services": Briefcase,
};

export function IndustrySolutionFinder() {
  const shouldReduceMotion = useReducedMotion();
  const primaryIndustries = getPrimaryIndustries();
  const [selectedSlug, setSelectedSlug] = useState(primaryIndustries[0]?.slug || "retail");

  const active =
    primaryIndustries.find((i) => i.slug === selectedSlug) || primaryIndustries[0];
  const ActiveIcon = INDUSTRY_ICONS[active.slug] || Rocket;

  return (
    <Section spacing="lg" borderBottom className="bg-[#060913]">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="INDUSTRIES"
            title="Industry-Wise Solutions."
            description="Select your industry to see the software systems we build for your day-to-day operations."
            className="mb-0"
          />
          <Link
            href="/industries"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors shrink-0"
          >
            <span>All Industries</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div
          role="tablist"
          aria-label="Select your industry"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-9 gap-2 mb-8"
        >
          {primaryIndustries.map((ind) => {
            const Icon = INDUSTRY_ICONS[ind.slug] || Rocket;
            const isSelected = ind.slug === active.slug;
            return (
              <button
                key={ind.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedSlug(ind.slug)}
                className={`p-3.5 rounded-xl border text-left transition-all flex items-center gap-2.5 cursor-pointer ${
                  isSelected
                    ? "bg-blue-600/20 border-blue-500 text-white"
                    : "bg-[#090e1b] border-white/[0.08] text-slate-300 hover:border-white/[0.2] hover:text-white"
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isSelected ? "text-blue-300" : "text-blue-400"}`} />
                <span className="text-xs sm:text-sm font-medium truncate">
                  {ind.shortName || ind.name}
                </span>
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl bg-[#090f1d] border border-white/[0.08] p-6 sm:p-8 lg:p-10 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.slug}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-6 space-y-4 text-left">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/15 border border-blue-500/25 flex items-center justify-center text-blue-400">
                    <ActiveIcon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono uppercase tracking-wider text-blue-400">
                    {active.name}
                  </span>
                </div>

                <h3 className="text-2xl font-semibold text-white leading-snug">
                  {active.headline}
                </h3>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {active.businessSummary || active.description}
                </p>

                <div className="pt-2">
                  <Link
                    href={`/industries/${active.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-colors"
                  >
                    <span>View {active.shortName} Solutions</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 lg:pl-8 lg:border-l lg:border-white/[0.08] text-left space-y-3">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Typical Modules Built
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {active.capabilities.slice(0, 6).map((cap) => (
                    <div
                      key={cap}
                      className="flex items-start gap-2.5 text-sm text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                      <span className="leading-snug">{cap}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </Section>
  );
}

export default IndustrySolutionFinder;
