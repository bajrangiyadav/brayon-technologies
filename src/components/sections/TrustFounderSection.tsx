import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, ArrowRight } from "lucide-react";
import Container from "../common/Container";
import Section from "../common/Section";
import SectionHeading from "../common/SectionHeading";
import FadeUp from "../animations/FadeUp";
import { WhatsAppIcon } from "../icons/WhatsAppIcon";
import { COMPANY_INFO } from "@/utils/siteConfig";

/**
 * Set to a real image path inside /public (e.g. "/images/founder.jpg")
 * once the founder photo is added. While empty, displays the clean BY monogram.
 */
const FOUNDER_PHOTO_SRC = "";

export function TrustFounderSection() {
  return (
    <Section spacing="lg" borderBottom className="bg-[#060913]">
      <Container>
        <SectionHeading
          eyebrow="FOUNDER & LEADERSHIP"
          title="Direct Accountability From Day One."
          description="Instead of getting routed through account managers or sales layers, you work directly with senior technical leadership from planning to launch."
        />

        <FadeUp delay={0.08}>
          <div className="rounded-2xl bg-[#090f1d] border border-white/[0.08] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-left">
            <div className="flex items-start gap-5">
              {FOUNDER_PHOTO_SRC ? (
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden border border-blue-500/35 shrink-0">
                  <Image
                    src={FOUNDER_PHOTO_SRC}
                    alt={COMPANY_INFO.founder.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border border-blue-500/35 bg-gradient-to-br from-blue-900 to-slate-900 flex items-center justify-center shrink-0">
                  <span className="font-mono text-xl sm:text-2xl font-bold text-blue-200">
                    BY
                  </span>
                </div>
              )}

              <div className="space-y-2 max-w-2xl">
                <div className="text-xs font-mono text-blue-400 uppercase tracking-wider">
                  {COMPANY_INFO.founder.title}
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-white">
                  {COMPANY_INFO.founder.name}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Based in Mumbai, I personally oversee project scoping, system architecture, milestone reviews, and final quality checks at BRAYON Technologies so every client receives reliable software built cleanly for their business.
                </p>
                <div className="pt-1">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    <span>More About BRAYON</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={`mailto:${COMPANY_INFO.contact.email}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-xs text-slate-200 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-blue-400" />
                <span>Email</span>
              </a>
              <a
                href={`tel:${COMPANY_INFO.contact.phone.replace(/[^+\d]/g, "")}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-xs text-slate-200 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-blue-400" />
                <span>Call</span>
              </a>
              <a
                href={`https://wa.me/${COMPANY_INFO.contact.whatsappNumber}?text=Hi%20Bajrangi,%20I%20would%20like%20to%20discuss%20a%20software%20project.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/25 text-xs text-emerald-300 transition-colors"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </FadeUp>
      </Container>
    </Section>
  );
}

export default TrustFounderSection;
