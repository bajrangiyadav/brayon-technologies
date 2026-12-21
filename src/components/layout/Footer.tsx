import React from "react";
import Link from "next/link";
import Image from "next/image";
import Container from "../common/Container";
import { WhatsAppIcon } from "../icons/WhatsAppIcon";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { label: "About Us", href: "/about" },
      { label: "Projects", href: "/case-studies" },
      { label: "Our Process", href: "/#process" },
      { label: "Insights", href: "/insights" },
      { label: "Contact", href: "/contact" },
    ],
    services: [
      { label: "Web Applications", href: "/services#web-applications" },
      { label: "E-Commerce", href: "/services#ecommerce" },
      { label: "CRM, ERP & Business Software", href: "/services#enterprise" },
      { label: "Mobile Apps", href: "/services#mobile-apps" },
      { label: "AI & Automation", href: "/services#ai-automation" },
      { label: "Upgrades & Integrations", href: "/services#integrations" },
    ],
    industries: [
      { label: "Retail & E-Commerce", href: "/industries/retail" },
      { label: "Manufacturing", href: "/industries/manufacturing" },
      { label: "Education", href: "/industries/education" },
      { label: "Logistics", href: "/industries/logistics" },
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Startups", href: "/industries/startups" },
    ],
  };

  return (
    <footer className="w-full bg-[#05070d] border-t border-white/[0.08] text-slate-400 text-sm">
      <Container className="py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block relative h-8 w-44">
              <Image
                src="/brayon-logo-vector-dark.svg"
                alt="BRAYON Technologies"
                fill
                className="object-contain object-left"
              />
            </Link>
            <p className="text-sm text-slate-400 max-w-xs leading-relaxed">
              Custom software, websites, e-commerce platforms, and mobile apps tailored around how your business works.
            </p>
            <p className="text-xs text-slate-500">Mumbai, Maharashtra, India</p>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm">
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
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-4">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-4">
              Industries
            </h4>
            <ul className="space-y-2.5 text-sm">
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
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-4">
              Contact
            </h4>
            <div className="space-y-2.5 text-sm">
              <a
                href="mailto:hello@brayontech.com"
                className="block hover:text-white transition-colors break-all"
              >
                hello@brayontech.com
              </a>
              <a
                href="https://wa.me/917385121432?text=Hi%20Bajrangi,%20I%20would%20like%20to%20discuss%20a%20software%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>WhatsApp</span>
              </a>
              <a
                href="tel:+917385121432"
                className="block hover:text-white transition-colors"
              >
                +91 73851 21432
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 mt-12 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>© {currentYear} BRAYON Technologies. All rights reserved.</div>
          <div className="flex items-center gap-6">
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
