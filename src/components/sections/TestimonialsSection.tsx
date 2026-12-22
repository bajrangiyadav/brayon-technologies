import React from "react";
import { Quote, ExternalLink } from "lucide-react";
import Container from "../common/Container";
import Section from "../common/Section";
import SectionHeading from "../common/SectionHeading";
import { testimonials } from "@/data/testimonials";

export function TestimonialsSection() {
  if (testimonials.length === 0) {
    return null;
  }

  return (
    <Section id="testimonials" spacing="lg" borderBottom className="bg-[#050811]">
      <Container>
        <SectionHeading
          eyebrow="CLIENT FEEDBACK"
          title="What Our Clients Say."
          description="Verified feedback shared directly by businesses we have worked with."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item) => (
            <article
              key={item.id}
              className="p-6 sm:p-7 rounded-2xl bg-[#090e1b] border border-white/[0.08] flex flex-col justify-between gap-5 text-left"
            >
              <div className="space-y-4">
                <Quote className="w-6 h-6 text-blue-400/70" />
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  &ldquo;{item.feedback}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-white">{item.name}</div>
                  <div className="text-xs text-slate-400">
                    {item.role ? `${item.role} · ` : ""}
                    {item.business}
                  </div>
                </div>
                {item.liveUrl && (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-blue-400 transition-colors shrink-0"
                    aria-label={`Visit ${item.business}`}
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default TestimonialsSection;
