import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingWhatsAppButton from "@/components/common/FloatingWhatsAppButton";
import Container from "@/components/common/Container";
import Section from "@/components/common/Section";
import Eyebrow from "@/components/common/Eyebrow";
import Button from "@/components/common/Button";
import FadeUp from "@/components/animations/FadeUp";
import {
  Globe,
  ShoppingCart,
  Server,
  Smartphone,
  Cpu,
  Layers,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Software Development Services",
  description:
    "Business-focused software services by BRAYON Technologies: Web Applications, E-Commerce, CRM/ERP Systems, Mobile Apps, AI Automation, and System Integrations.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Software Development Services | BRAYON Technologies",
    description:
      "Clear, dependable websites, online stores, business software, mobile apps, and workflow automation.",
    url: "https://brayontech.com/services",
  },
};

const DETAILED_SERVICES = [
  {
    id: "web-applications",
    title: "Web Applications & Portals",
    icon: Globe,
    description:
      "Fast, mobile-friendly websites, customer portals, and internal management dashboards tailored around your exact workflows.",
    deliverables: [
      "Company websites focused on trust and lead generation",
      "Customer and student self-service portals",
      "Admin dashboards for staff to manage records easily",
      "Searchable directories and certificate verification systems",
    ],
  },
  {
    id: "ecommerce",
    title: "E-Commerce & Wholesale Systems",
    icon: ShoppingCart,
    description:
      "Online stores for retail and B2B wholesale brands with simple product management, secure payments, and order tracking.",
    deliverables: [
      "Mobile-first product catalogs with size or weight variants",
      "Separate retail and bulk wholesale pricing tiers",
      "UPI, card, and payment gateway checkout (Razorpay / Stripe)",
      "Order management, GST invoicing, and dispatch slips",
    ],
  },
  {
    id: "enterprise",
    title: "CRM, ERP & Custom Business Software",
    icon: Server,
    description:
      "Replace scattered spreadsheets and paper registers with one organized system built for how your departments work together.",
    deliverables: [
      "Lead tracking, sales pipelines, and follow-up reminders",
      "Inventory, warehouse stock, and low-stock alerts",
      "Multi-branch user access with owner, manager, and staff roles",
      "Automated daily reports, billing, and vendor ledgers",
    ],
  },
  {
    id: "mobile-apps",
    title: "Mobile Apps (Android & iOS)",
    icon: Smartphone,
    description:
      "User-friendly mobile applications for customer ordering, field staff, delivery drivers, and live status updates.",
    deliverables: [
      "Cross-platform apps built for both Android and iOS",
      "Live job or delivery status tracking with notifications",
      "Photo uploads, checklists, and digital inspection records",
      "Assistance with Google Play Store and App Store publishing",
    ],
  },
  {
    id: "ai-automation",
    title: "AI & Workflow Automation",
    icon: Cpu,
    description:
      "Practical automation that saves your team hours of repetitive manual follow-ups, data entry, and inquiry handling.",
    deliverables: [
      "Automated WhatsApp, SMS, and email customer notifications",
      "Smart inquiry routing and lead qualification workflows",
      "Extracting structured details from invoices and documents",
      "Automated support assistants grounded in your business info",
    ],
  },
  {
    id: "integrations",
    title: "System Upgrades & Integrations",
    icon: Layers,
    description:
      "Connect the tools you already rely on or modernize slow, outdated software carefully without losing existing data.",
    deliverables: [
      "Payment, shipping, map, and messaging gateway integrations",
      "Fixing bugs and performance issues in legacy software",
      "Data migration from old databases or Excel sheets",
      "Ongoing maintenance, backups, and feature additions",
    ],
  },
];

export default function ServicesPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Software Development Services",
    url: "https://brayontech.com/services",
    itemListElement: DETAILED_SERVICES.map((service, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.description,
        provider: {
          "@type": "Organization",
          name: "BRAYON Technologies",
          url: "https://brayontech.com",
        },
      },
    })),
  };

  return (
    <div className="min-h-screen bg-[#070a12] text-slate-100 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <Navbar />

      <main className="flex-grow pt-28">
        <section className="py-16 md:py-24 border-b border-white/[0.08]">
          <Container>
            <div className="max-w-3xl space-y-5">
              <FadeUp delay={0.05}>
                <Eyebrow>SERVICES</Eyebrow>
              </FadeUp>
              <FadeUp delay={0.1}>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white leading-tight">
                  Software Services Explained Simply.
                </h1>
              </FadeUp>
              <FadeUp delay={0.15}>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                  Whether you need a customer-facing website, an online store, or internal business software, we build dependable systems matched to your goals and budget.
                </p>
              </FadeUp>
            </div>
          </Container>
        </section>

        <Section spacing="lg" borderBottom>
          <Container>
            <div className="space-y-8">
              {DETAILED_SERVICES.map((service) => {
                const Icon = service.icon;
                return (
                  <div
                    key={service.id}
                    id={service.id}
                    className="p-6 sm:p-9 rounded-2xl bg-[#0d1322] border border-white/[0.08] scroll-mt-28"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                      <div className="lg:col-span-5 space-y-4">
                        <div className="w-11 h-11 rounded-xl bg-blue-600/15 border border-blue-500/25 flex items-center justify-center text-blue-400">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h2 className="text-2xl font-semibold text-white">
                          {service.title}
                        </h2>
                        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                          {service.description}
                        </p>
                        <div className="pt-2">
                          <Button
                            variant="outline"
                            size="sm"
                            href={`/contact?interest=${encodeURIComponent(service.title)}`}
                            iconRight={<ArrowRight className="w-3.5 h-3.5" />}
                          >
                            Discuss This Service
                          </Button>
                        </div>
                      </div>

                      <div className="lg:col-span-7 lg:pl-8 lg:border-l lg:border-white/[0.08] space-y-3">
                        <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                          What We Can Build For You
                        </div>
                        <ul className="space-y-3">
                          {service.deliverables.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                              <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                              <span className="leading-snug">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Container>
        </Section>

        <Section spacing="lg">
          <Container>
            <div className="text-center max-w-2xl mx-auto space-y-5">
              <h2 className="text-2xl sm:text-3xl font-semibold text-white">
                Not sure which service fits best?
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                Tell us what you are trying to solve and we will recommend a simple, practical starting point.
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
