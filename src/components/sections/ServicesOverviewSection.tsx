import React from "react";
import Link from "next/link";
import {
  Globe,
  ShoppingCart,
  Layers,
  Smartphone,
  Bot,
  Wrench,
  ArrowRight,
} from "lucide-react";
import Container from "../common/Container";
import Section from "../common/Section";
import SectionHeading from "../common/SectionHeading";
import FadeUp from "../animations/FadeUp";

const SERVICES = [
  {
    id: "web-applications",
    title: "Web Applications & Portals",
    icon: Globe,
    description:
      "Custom websites, customer portals, and internal dashboards designed for speed, ease of use, and mobile responsiveness.",
    href: "/services#web-applications",
  },
  {
    id: "ecommerce",
    title: "E-Commerce & Wholesale",
    icon: ShoppingCart,
    description:
      "Online stores and B2B ordering platforms with product variants, tiered pricing, online payments, and order tracking.",
    href: "/services#ecommerce",
  },
  {
    id: "enterprise",
    title: "CRM, ERP & Business Software",
    icon: Layers,
    description:
      "Replace manual spreadsheets with tailored systems for leads, inventory, billing, staff roles, and daily reports.",
    href: "/services#enterprise",
  },
  {
    id: "mobile-apps",
    title: "Mobile Apps (Android & iOS)",
    icon: Smartphone,
    description:
      "Cross-platform mobile apps for customer ordering, field staff, delivery tracking, and instant notifications.",
    href: "/services#mobile-apps",
  },
  {
    id: "ai-automation",
    title: "AI & Workflow Automation",
    icon: Bot,
    description:
      "Automate repetitive tasks such as inquiry routing, document extraction, and WhatsApp/email customer follow-ups.",
    href: "/services#ai-automation",
  },
  {
    id: "integrations",
    title: "Upgrades & Integrations",
    icon: Wrench,
    description:
      "Connect payment gateways, messaging tools, and existing software — or modernize outdated systems without losing data.",
    href: "/services#integrations",
  },
];

export function ServicesOverviewSection() {
  return (
    <Section spacing="lg" borderBottom>
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <SectionHeading
            eyebrow="OUR SERVICES"
            title="Clear Digital Solutions for Growing Businesses."
            description="Straightforward services focused on saving time, organizing operations, and helping your customers interact with you easily."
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <FadeUp key={service.id} delay={0.04 * idx}>
                <Link
                  href={service.href}
                  className="group h-full p-6 sm:p-7 rounded-2xl bg-[#090e1b] border border-white/[0.08] hover:border-blue-500/40 transition-all flex flex-col justify-between text-left"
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
