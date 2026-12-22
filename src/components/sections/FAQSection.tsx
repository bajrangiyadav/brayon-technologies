"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Container from "../common/Container";
import Section from "../common/Section";
import SectionHeading from "../common/SectionHeading";
import FadeUp from "../animations/FadeUp";
import { COMPLETE_FAQS } from "@/data/faqs";

const CORE_TOPICS = [
  "How long does it take to build and launch a project?",
  "What are your payment terms and milestone schedule?",
  "What happens after the software goes live? Do you provide support?",
  "Who provides the domain, cloud hosting, and server setup?",
  "Will we receive 100% source code and intellectual property ownership?",
];

export function FAQSection() {
  const shouldReduceMotion = useReducedMotion();
  const coreFaqs = CORE_TOPICS.map((q) =>
    COMPLETE_FAQS.find((item) => item.question === q)
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  const [openIndex, setOpenIndex] = useState<number>(0);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: coreFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <Section id="faq" spacing="lg" borderBottom className="bg-[#060913]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Container>
        <div className="max-w-3xl mx-auto">
          <FadeUp>
            <SectionHeading
              eyebrow="FAQ"
              title="Common Questions Before Starting."
              description="Straight answers on timeline, payment milestones, post-launch support, hosting, and code ownership."
              align="center"
            />
          </FadeUp>

          <div className="space-y-3">
            {coreFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <FadeUp key={faq.question} delay={0.04 * idx}>
                  <div
                    className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                      isOpen
                        ? "bg-[#0d1322] border-blue-500/40 shadow-lg shadow-blue-950/20"
                        : "bg-[#090e1b] border-white/[0.08] hover:border-white/[0.16]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-semibold text-white">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-blue-400 shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="content"
                          initial={shouldReduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                          animate={
                            shouldReduceMotion
                              ? { opacity: 1 }
                              : { height: "auto", opacity: 1 }
                          }
                          exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.21, 0.47, 0.32, 0.98] }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 sm:px-6 pb-5 pt-0 text-sm text-slate-300 leading-relaxed border-t border-white/[0.06]">
                            <p className="pt-4">{faq.answer}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default FAQSection;
