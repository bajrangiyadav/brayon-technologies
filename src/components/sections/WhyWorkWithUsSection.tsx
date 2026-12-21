import React from "react";
import { Users, ClipboardCheck, Lock, LifeBuoy } from "lucide-react";
import Container from "../common/Container";
import Section from "../common/Section";
import SectionHeading from "../common/SectionHeading";
import FadeUp from "../animations/FadeUp";

const REASONS = [
  {
    title: "Business-First Thinking",
    description:
      "We start by understanding your daily workflows and goals — then build only what helps your business run better.",
    icon: Users,
  },
  {
    title: "Clear Scope & Transparent Pricing",
    description:
      "Every project begins with a written plan, realistic timeline, and milestone-based pricing with no hidden surprises.",
    icon: ClipboardCheck,
  },
  {
    title: "Full Ownership & Control",
    description:
      "When your project is complete, the source code, database, and hosting accounts remain completely under your control.",
    icon: Lock,
  },
  {
    title: "Direct Communication & Support",
    description:
      "Work directly with the engineer building your system — plus practical training and ongoing support after launch.",
    icon: LifeBuoy,
  },
];

export function WhyWorkWithUsSection() {
  return (
    <Section spacing="lg" borderBottom className="bg-[#050811]">
      <Container>
        <SectionHeading
          eyebrow="WHY CHOOSE BRAYON"
          title="A Straightforward Partner You Can Rely On."
          description="No agency jargon or handoffs — just dependable software, honest communication, and long-term accountability."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {REASONS.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <FadeUp key={reason.title} delay={0.05 * idx}>
                <div className="h-full p-6 rounded-2xl bg-[#090e1b] border border-white/[0.08] text-left space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/15 border border-blue-500/25 flex items-center justify-center text-blue-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-semibold text-white">
                    {reason.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

export default WhyWorkWithUsSection;
