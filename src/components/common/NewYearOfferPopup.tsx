"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowRight } from "lucide-react";
import { ShortInquiryModal } from "@/components/common/ShortInquiryModal";

const STORAGE_KEY = "brayon_ny2027_popup_dismissed";
const BANNER_SRC = "/social/brayon-new-year-2027-square.png";

export function NewYearOfferPopup() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);

  const isAdminRoute = pathname?.startsWith("/admin");

  const dismiss = useCallback(() => {
    setIsOpen(false);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  useEffect(() => {
    if (isAdminRoute) return;

    let alreadyDismissed = false;
    try {
      alreadyDismissed = window.sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      alreadyDismissed = false;
    }
    if (alreadyDismissed) return;

    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, 550);

    return () => window.clearTimeout(timer);
  }, [isAdminRoute]);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", handleEsc);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleEsc);
    };
  }, [isOpen, dismiss]);

  const handleOpenConsultation = () => {
    dismiss();
    setIsInquiryOpen(true);
  };

  if (isAdminRoute) return null;

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="New Year Special Offer 2027 - BRAYON Technologies"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-[#02050c]/85 backdrop-blur-md"
            onClick={dismiss}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.28, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="relative w-full max-w-[500px] rounded-2xl overflow-hidden border border-cyan-400/40 bg-[#040814] shadow-[0_0_60px_rgba(0,210,255,0.22),0_24px_60px_rgba(0,0,0,0.85)]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                type="button"
                onClick={dismiss}
                aria-label="Close New Year offer popup"
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-[#040814]/85 hover:bg-blue-600 border border-white/25 hover:border-cyan-300/70 text-white flex items-center justify-center shadow-lg backdrop-blur-md transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Clickable promo banner */}
              <button
                type="button"
                onClick={handleOpenConsultation}
                className="block w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer group"
                aria-label="Claim New Year Special Offer 2027 - Get Your Free Consultation"
              >
                <div className="relative w-full aspect-square max-h-[76vh] bg-[#040814]">
                  <Image
                    src={BANNER_SRC}
                    alt="Happy New Year 2027 Special Offer — BRAYON Technologies: Professional Website, E-Commerce, Mobile App, Custom Software, CRM & Automation, UI/UX Design"
                    fill
                    sizes="(max-width: 560px) 92vw, 500px"
                    priority
                    className="object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                </div>
              </button>

              {/* Compact action bar below banner */}
              <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#060d20] border-t border-cyan-400/20">
                <button
                  type="button"
                  onClick={handleOpenConsultation}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-400 hover:brightness-110 text-white font-semibold text-sm tracking-wide shadow-[0_0_20px_rgba(0,195,255,0.3)] transition cursor-pointer"
                >
                  <span>Get Free Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={dismiss}
                  className="py-2.5 px-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-slate-300 hover:text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  Later
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ShortInquiryModal
        isOpen={isInquiryOpen}
        onClose={() => setIsInquiryOpen(false)}
        defaultTitle="Claim New Year 2027 Special Offer"
      />
    </>
  );
}

export default NewYearOfferPopup;
