"use client";

import React from "react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { COMPANY_INFO } from "@/utils/siteConfig";
import { analytics } from "@/services/analytics/analytics";

export function FloatingWhatsAppButton() {
  const prefilledMessage = encodeURIComponent(
    "Hi BRAYON Technologies, I would like to discuss a software project."
  );
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.contact.whatsappNumber}?text=${prefilledMessage}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with BRAYON Technologies on WhatsApp"
      onClick={() => analytics.trackWhatsAppClick("floating_whatsapp_button", whatsappUrl)}
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold text-sm shadow-xl shadow-black/40 transition-transform duration-150 hover:scale-105 active:scale-95"
    >
      <WhatsAppIcon className="w-5 h-5 fill-white shrink-0" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}

export default FloatingWhatsAppButton;
