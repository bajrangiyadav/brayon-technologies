import React from "react";
import Link from "next/link";
import {
  Globe,
  ShoppingCart,
  Database,
  Code2,
  Smartphone,
  Cpu,
  ArrowRight,
} from "lucide-react";
import Container from "../common/Container";
import Section from "../common/Section";
import SectionHeading from "../common/SectionHeading";
import FadeUp from "../animations/FadeUp";

const MAIN_SERVICES = [
  {
    title: "Web & Website Development",
    icon: Globe,
    description:
      "Fast, mobile-friendly company websites, landing pages, and customer portals built to turn visitors into inquiries.",
    href: "/services/web-development",
  },
  {
    title: "E-commerce Development",
    icon: ShoppingCart,
    description:
      "Online stores for retail and B2B wholesale brands with product variants, payment checkout, and order tracking.",
    href: "/services/ecommerce-development",
  },
  {
    title: "CRM & ERP Systems",
    icon: Database,
    description:
      "Replace manual spreadsheets with organized software for leads, inventory, billing, staff roles, and daily reports.",
    href: "/services/crm-development",
  },
  {
    title: "Custom Software",
    icon: Code2,
    description:
      "Tailored business applications, verification engines, and admin dashboards built around how your team works.",
    href: "/services/custom-software-development",
  },
  {
    title: "Mobile App Development",
    icon: Smartphone,
    description:
      "Cross-platform Android and iOS apps for customer ordering, field staff, delivery tracking, and notifications.",
    href: "/services/mobile-app-development",
  },
  {
    title: "AI & Workflow Automation",
    icon: Cpu,
    description:
      "Practical automation for WhatsApp inquiries, document extraction, follow-up reminders, and CRM lead routing.",
    href: "/services/ai-automation",
  },
];

export function ServicesOverviewSection() {
  return (
    <Section spacing="lg" borderBottom>
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <SectionHeading
            eyebrow="OUR SERVICES"
            title="Clear Software Solutions for Growing Businesses."
            description="Six core services focused on saving time, organizing daily operations, and making it easier for customers to work with you."
            className="mb-0"
          />
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors shrink-0"
          >
            <span>All Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MAIN_SERVICES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <FadeUp key={service.href} delay={0.04 * idx}>
                <Link
                  href={service.href}
                  className="group h-full p-6 sm:p-7 rounded-2xl bg-[#090e1b] border border-white/[0.08] hover:border-blue-500/45 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/25 transition-all duration-300 flex flex-col justify-between text-left"
                >
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-blue-600/15 border border-blue-500/25 flex items-center justify-center text-blue-400 mb-5 group-hover:bg-blue-600/25 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-white group-hover:text-blue-300 transition-colors mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/[0.06] inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 group-hover:text-blue-400 transition-colors">
                    <span>Learn more</span>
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
