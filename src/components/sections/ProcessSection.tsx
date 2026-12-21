import React from "react";
import Container from "../common/Container";
import Section from "../common/Section";
import SectionHeading from "../common/SectionHeading";
import FadeUp from "../animations/FadeUp";

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Understand",
    description:
      "We discuss your business workflow, goals, and key problems before recommending a solution.",
  },
  {
    step: "02",
    title: "Plan",
    description:
      "You receive a clear feature list, milestone schedule, and fixed cost estimate.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "We develop in milestones and share regular working previews so you can review progress early.",
  },
  {
    step: "04",
    title: "Launch & Support",
    description:
      "We deploy the system, guide your team on how to use it, and stay available for post-launch support.",
  },
];

export function ProcessSection() {
  return (
    <Section variant="surface" spacing="lg" borderBottom>
      <Container>
        <SectionHeading
          eyebrow="HOW WE WORK"
          title="Simple 4-Step Development Process."
          description="Clear milestones from the first conversation to a live, working product."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROCESS_STEPS.map((step, idx) => (
            <FadeUp key={step.step} delay={0.05 * idx}>
              <div className="p-6 rounded-2xl bg-[#090e1b] border border-white/[0.08] h-full text-left space-y-3">
                <div className="font-mono text-2xl font-bold text-blue-400">
                  {step.step}
                </div>
                <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default ProcessSection;
