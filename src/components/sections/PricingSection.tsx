import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Container from "../common/Container";
import Section from "../common/Section";
import SectionHeading from "../common/SectionHeading";
import FadeUp from "../animations/FadeUp";

const PRICING_TIERS = [
  {
    name: "Website",
    price: "₹15,000+",
    timeline: "2–4 weeks",
    description:
      "Professional company websites and landing pages designed for mobile speed, clarity, and inquiries.",
    includes: [
      "Responsive mobile-first design",
      "Inquiry form & WhatsApp button",
      "SEO & sitemap setup",
    ],
    interest: "Web & Website Development",
  },
  {
    name: "E-commerce",
    price: "₹35,000+",
    timeline: "3–5 weeks",
    description:
      "D2C online stores and B2B ordering catalogs with variants, checkout, and order tracking.",
    includes: [
      "Product catalog & weight/size variants",
      "UPI / Razorpay / card checkout",
      "Admin panel for stock & orders",
    ],
    interest: "E-Commerce Platform",
    featured: true,
  },
  {
    name: "Mobile App",
    price: "₹75,000+",
    timeline: "4–8 weeks",
    description:
      "Cross-platform Android and iOS apps for customer ordering, booking, drivers, or field staff.",
    includes: [
      "Shared Android & iOS codebase",
      "API backend & push notifications",
      "Play Store / App Store submission help",
    ],
    interest: "Mobile App (iOS & Android)",
  },
  {
    name: "CRM / ERP",
    price: "₹1,00,000+",
    timeline: "4–8 weeks",
    description:
      "Tailored internal software connecting leads, inventory, billing, staff roles, and reporting.",
    includes: [
      "Role-based owner, manager & staff access",
      "Automated PDF billing & reports",
      "Zero per-user recurring seat fees",
    ],
    interest: "CRM / ERP System",
  },
];

export function PricingSection() {
  return (
    <Section id="pricing" spacing="lg" borderBottom className="bg-[#050811]">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <SectionHeading
            eyebrow="STARTING PRICING"
            title="Clear Starting Budgets, No Guesswork."
            description="Every project receives a fixed, itemized milestone quote before work starts. Final cost depends on exact features and integrations."
            className="mb-0"
          />
          <Link
            href="/engagement-models"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors shrink-0"
          >
            <span>Engagement Models</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PRICING_TIERS.map((tier, idx) => (
            <FadeUp key={tier.name} delay={0.04 * idx}>
              <div
                className={`h-full p-6 rounded-2xl border flex flex-col justify-between text-left transition-all duration-300 hover:-translate-y-1 ${
                  tier.featured
                    ? "bg-[#0d162c] border-blue-500/45 shadow-lg shadow-blue-950/30 hover:border-blue-400/70 hover:shadow-blue-900/40"
                    : "bg-[#090e1b] border-white/[0.08] hover:border-blue-500/35 hover:shadow-lg hover:shadow-black/40"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold text-white">{tier.name}</h3>
                    <span className="text-[11px] font-mono text-slate-400">
                      {tier.timeline}
                    </span>
                  </div>

                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                      Starting from
                    </div>
                    <div className="text-3xl font-bold font-mono text-white mt-0.5">
                      {tier.price}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {tier.description}
                  </p>

                  <ul className="space-y-2 pt-2 border-t border-white/[0.06]">
                    {tier.includes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-slate-200"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/contact?interest=${encodeURIComponent(tier.interest)}&budget=${encodeURIComponent(tier.price)}`}
                  className={`mt-6 w-full py-2.5 px-4 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors ${
                    tier.featured
                      ? "bg-blue-600 hover:bg-blue-500 text-white"
                      : "bg-white/[0.05] hover:bg-blue-600/20 border border-white/[0.1] hover:border-blue-500/40 text-slate-100"
                  }`}
                >
                  <span>Request Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </FadeUp>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default PricingSection;
