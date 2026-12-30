import React from "react";
import Link from "next/link";
import { Phone, Mail } from "lucide-react";
import Container from "../common/Container";
import BrayonLogo from "../common/BrayonLogo";
import { WhatsAppIcon } from "../icons/WhatsAppIcon";
import { SocialBrandIcon } from "../icons/SocialBrandIcons";
import { COMPANY_INFO, getActiveSocialProfiles } from "@/utils/siteConfig";

const SOCIAL_HOVER_STYLES: Record<string, string> = {
  instagram: "hover:text-pink-400 hover:border-pink-500/40 hover:bg-pink-500/10",
  x: "hover:text-white hover:border-white/30 hover:bg-white/10",
  facebook: "hover:text-blue-400 hover:border-blue-500/40 hover:bg-blue-500/10",
  linkedin: "hover:text-sky-400 hover:border-sky-500/40 hover:bg-sky-500/10",
  youtube: "hover:text-red-400 hover:border-red-500/40 hover:bg-red-500/10",
  github: "hover:text-white hover:border-white/30 hover:bg-white/10",
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { label: "About Us", href: "/about" },
      { label: "Portfolio & Case Studies", href: "/case-studies" },
      { label: "Development Process", href: "/process" },
      { label: "Engagement Models", href: "/engagement-models" },
      { label: "Technologies", href: "/technology" },
      { label: "Blog / Insights", href: "/insights" },
      { label: "Contact", href: "/contact" },
    ],
    services: [
      { label: "Web & Website Development", href: "/services/web-development" },
      { label: "E-commerce Development", href: "/services/ecommerce-development" },
      { label: "CRM & ERP Development", href: "/services/crm-development" },
      { label: "Custom Software", href: "/services/custom-software-development" },
      { label: "Mobile App Development", href: "/services/mobile-app-development" },
      { label: "AI & Automation", href: "/services/ai-automation" },
      { label: "Cloud & DevOps", href: "/services/cloud-devops" },
      { label: "API, QA, UI/UX & All (A–L) →", href: "/services" },
    ],
    industries: [
      { label: "Manufacturing", href: "/industries/manufacturing" },
      { label: "Logistics & Transportation", href: "/industries/logistics" },
      { label: "Retail & E-commerce", href: "/industries/retail" },
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Education", href: "/industries/education" },
      { label: "Finance", href: "/industries/finance" },
      { label: "Real Estate", href: "/industries/real-estate" },
      { label: "Startups & SaaS", href: "/industries/startups" },
      { label: "Professional Services", href: "/industries/professional-services" },
    ],
  };

  return (
    <footer className="w-full bg-[#05070d] border-t border-white/[0.08] text-slate-400 text-sm">
      <Container className="py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="lg:col-span-3 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center transition-opacity hover:opacity-90"
              aria-label="BRAYON Technologies Home"
            >
              <BrayonLogo size="md" />
            </Link>
            <p className="text-sm text-slate-400 max-w-xs leading-relaxed">
              Full-stack IT services agency building dependable web platforms, e-commerce systems, CRM/ERP software, mobile apps, and automation.
            </p>
            <p className="text-xs text-slate-500">
              {COMPANY_INFO.contact.address.locality}, {COMPANY_INFO.contact.address.region}, {COMPANY_INFO.contact.address.countryName}
            </p>
            {getActiveSocialProfiles().length > 0 && (
              <div className="flex flex-wrap items-center gap-2.5 pt-2" aria-label="Social Media">
                {getActiveSocialProfiles().map((profile) => (
                  <a
                    key={profile.key}
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer me"
                    aria-label={`Follow BRAYON Technologies on ${profile.label}`}
                    title={profile.label}
                    className={`w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.1] text-slate-300 flex items-center justify-center transition-colors ${
                      SOCIAL_HOVER_STYLES[profile.key] || "hover:text-white hover:border-white/25"
                    }`}
                  >
                    <SocialBrandIcon network={profile.key} className="w-4 h-4" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-4">
              Company
            </p>
            <ul className="space-y-2 text-sm">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-4">
              IT Services
            </p>
            <ul className="space-y-2 text-sm">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className={`hover:text-white transition-colors ${
                      link.href === "/services" ? "text-blue-400 font-medium" : ""
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div className="lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-4">
              Industries
            </p>
            <ul className="space-y-2 text-sm">
              {footerLinks.industries.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-4">
              Contact
            </p>
            <div className="space-y-3 text-sm">
              <a
                href={`mailto:${COMPANY_INFO.contact.email}`}
                className="flex items-center gap-2 hover:text-white transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <span>{COMPANY_INFO.contact.email}</span>
              </a>
              <a
                href={`tel:${COMPANY_INFO.contact.phone.replace(/[^+\d]/g, "")}`}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <span>{COMPANY_INFO.contact.phoneDisplay}</span>
              </a>
              <a
                href={`https://wa.me/${COMPANY_INFO.contact.whatsappNumber}?text=Hi%20Bajrangi,%20I%20would%20like%20to%20discuss%20a%20software%20project.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>WhatsApp Direct</span>
              </a>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors w-full"
                >
                  Request a Quote
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 mt-12 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>© {currentYear} {COMPANY_INFO.name}. All rights reserved.</div>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-slate-300 transition-colors">
              Terms of Service
            </Link>
            <Link href="/cookies" className="hover:text-slate-300 transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
