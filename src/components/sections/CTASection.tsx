import React from "react";
import { ArrowRight, Mail } from "lucide-react";
import Container from "../common/Container";
import Section from "../common/Section";
import Button from "../common/Button";
import { WhatsAppIcon } from "../icons/WhatsAppIcon";
import { COMPANY_INFO } from "@/utils/siteConfig";

export function CTASection() {
  return (
    <Section spacing="xl">
      <Container>
        <div className="rounded-3xl bg-gradient-to-b from-[#0e162a] to-[#090d18] border border-blue-500/20 p-8 sm:p-12 lg:p-16 text-center max-w-3xl mx-auto space-y-6">
          <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight">
            Ready to Discuss Your Project?
          </h2>
          <p className="text-base text-slate-300 leading-relaxed max-w-xl mx-auto">
            Tell us what your business needs. We will reply with practical advice, an estimated timeline, and clear next steps.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Button
              variant="primary"
              size="lg"
              href="/contact"
              iconRight={<ArrowRight className="w-4 h-4" />}
            >
              Send a Project Inquiry
            </Button>
            <Button
              variant="outline"
              size="lg"
              href={`https://wa.me/${COMPANY_INFO.contact.whatsappNumber}?text=Hi%20Bajrangi,%20I%20would%20like%20to%20discuss%20a%20software%20project.`}
              target="_blank"
              rel="noopener noreferrer"
              iconLeft={<WhatsAppIcon className="w-4 h-4 text-[#25D366]" />}
            >
              Chat on WhatsApp
            </Button>
          </div>

          <div className="pt-2">
            <a
              href={`mailto:${COMPANY_INFO.contact.email}`}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" />
              <span>{COMPANY_INFO.contact.email} · {COMPANY_INFO.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default CTASection;
