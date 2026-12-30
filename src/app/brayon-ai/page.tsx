import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingWhatsAppButton from "@/components/common/FloatingWhatsAppButton";
import Container from "@/components/common/Container";
import Section from "@/components/common/Section";
import Eyebrow from "@/components/common/Eyebrow";
import Button from "@/components/common/Button";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import FadeUp from "@/components/animations/FadeUp";
import {
  Bot,
  MessageSquare,
  Workflow,
  FileSearch,
  BarChart3,
  Plug,
  ArrowRight,
} from "lucide-react";
import { SITE_URL, COMPANY_INFO } from "@/utils/siteConfig";

export const metadata: Metadata = {
  title: "AI & Workflow Automation",
  description:
    "Practical AI and business automation built by BRAYON Technologies to save staff time on inquiries, documents, follow-ups, and reporting.",
  alternates: {
    canonical: `${SITE_URL}/brayon-ai`,
  },
  openGraph: {
    title: "AI & Workflow Automation | BRAYON Technologies",
    description:
      "Simple, practical automation connected to your existing business tools.",
    url: `${SITE_URL}/brayon-ai`,
    siteName: COMPANY_INFO.name,
    type: "website",
    images: [
      {
        url: "/brayon-og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "BRAYON Technologies AI & Workflow Automation",
      },
    ],
  },
};

const SOLUTIONS = [
  {
    title: "Inquiry & Support Assistants",
    icon: MessageSquare,
    description:
      "Answer common customer questions and route serious inquiries to your team via website chat or WhatsApp.",
  },
  {
    title: "Document & Invoice Extraction",
    icon: FileSearch,
    description:
      "Automatically pull key details from PDFs, bills, and forms so staff spend less time typing data manually.",
  },
  {
    title: "Follow-Up & Task Automation",
    icon: Workflow,
    description:
      "Automate reminders, status alerts, lead assignments, and routine notifications across email and WhatsApp.",
  },
  {
    title: "Custom Business Assistants",
    icon: Bot,
    description:
      "Internal tools trained on your approved documents and rules to help staff look up information faster.",
  },
  {
    title: "Reporting Summaries",
    icon: BarChart3,
    description:
      "Turn daily sales, order, and support activity into clear summaries for managers and business owners.",
  },
  {
    title: "Connecting Existing Tools",
    icon: Plug,
    description:
      "Bridge automation with your existing CRM, spreadsheets, databases, and accounting workflows.",
  },
];

export default function BrayonAiPage() {
  return (
    <div className="min-h-screen bg-[#070a12] text-slate-100 flex flex-col">
      <Navbar />

      <main className="flex-grow pt-28">
        <section className="py-16 md:py-24 border-b border-white/[0.08]">
          <Container>
            <div className="mb-8">
              <Breadcrumbs items={[{ label: "AI & Automation" }]} />
            </div>

            <div className="max-w-3xl space-y-5">
              <FadeUp delay={0.05}>
                <Eyebrow>AI &amp; AUTOMATION</Eyebrow>
              </FadeUp>
              <FadeUp delay={0.1}>
                <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-tight">
                  Practical Automation That Saves Your Team Time.
                </h1>
              </FadeUp>
              <FadeUp delay={0.15}>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                  We focus on useful automation — reducing repetitive typing, speeding up customer replies, and connecting the tools your business already uses.
                </p>
              </FadeUp>
            </div>
          </Container>
        </section>

        <Section spacing="lg" borderBottom>
          <Container>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SOLUTIONS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <FadeUp key={item.title} delay={0.04 * idx}>
                    <div className="h-full p-6 sm:p-7 rounded-2xl bg-[#090e1b] border border-white/[0.08] space-y-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-600/15 border border-blue-500/25 flex items-center justify-center text-blue-400">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h2 className="text-lg font-semibold text-white">{item.title}</h2>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </FadeUp>
                );
              })}
            </div>
          </Container>
        </Section>

        <Section spacing="lg">
          <Container>
            <div className="p-8 sm:p-12 rounded-3xl bg-[#0d1322] border border-white/[0.08] text-center max-w-2xl mx-auto space-y-5">
              <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                Have a repetitive task you want to automate?
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                Tell us what takes up the most manual effort today, and we will share whether automation makes practical sense.
              </p>
              <Button
                variant="primary"
                size="lg"
                href="/contact?interest=AI%20Automation%20%26%20Bots"
                iconRight={<ArrowRight className="w-4 h-4" />}
              >
                Discuss Automation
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
