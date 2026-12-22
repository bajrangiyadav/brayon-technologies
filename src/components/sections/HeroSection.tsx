"use client";

import React, { useState } from "react";
import { ArrowRight, Calendar } from "lucide-react";
import Container from "../common/Container";
import Button from "../common/Button";
import Eyebrow from "../common/Eyebrow";
import HeroVisual from "./HeroVisual";
import FadeUp from "../animations/FadeUp";
import FadeIn from "../animations/FadeIn";
import ShortInquiryModal from "../common/ShortInquiryModal";

export function HeroSection() {
  const [isConsultOpen, setIsConsultOpen] = useState(false);

  return (
    <>
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden border-b border-white/[0.08]">
        <div className="absolute -top-24 -left-24 w-[400px] h-[400px] bg-blue-600/12 blur-[120px] rounded-full pointer-events-none" />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-6 text-left">
              <FadeUp delay={0.05}>
                <Eyebrow>BRAYON TECHNOLOGIES</Eyebrow>
              </FadeUp>

              <FadeUp delay={0.1}>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white leading-[1.14]">
                  Practical Software Built Around{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                    Your Business
                  </span>
                  .
                </h1>
              </FadeUp>

              <FadeUp delay={0.15}>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-lg">
                  We design and build reliable websites, e-commerce platforms, custom business software, CRM/ERP systems, and mobile apps tailored to how your team actually works.
                </p>
              </FadeUp>

              <FadeUp delay={0.2}>
                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                  <Button
                    variant="primary"
                    size="lg"
                    href="/contact"
                    iconRight={<ArrowRight className="w-4 h-4" />}
                  >
                    Start a Project
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setIsConsultOpen(true)}
                    iconLeft={<Calendar className="w-4 h-4 text-blue-400 shrink-0" />}
                  >
                    Book a Consultation
                  </Button>
                </div>
                <div className="pt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Direct Founder Leadership
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                    Milestone-Based Delivery
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                    100% Source Code Ownership
                  </span>
                </div>
              </FadeUp>
            </div>

            <div className="lg:col-span-6">
              <FadeIn delay={0.2}>
                <HeroVisual />
              </FadeIn>
            </div>
          </div>
        </Container>
      </section>

      <ShortInquiryModal
        isOpen={isConsultOpen}
        onClose={() => setIsConsultOpen(false)}
      />
    </>
  );
}

export default HeroSection;
