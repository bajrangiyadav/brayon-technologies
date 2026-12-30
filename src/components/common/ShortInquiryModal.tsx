"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { z } from "zod";
import {
  CheckCircle2,
  X,
  Loader2,
  AlertCircle,
  Send,
  Calendar,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { submitLead } from "@/services/crm/contactService";
import { COMPANY_INFO } from "@/utils/siteConfig";
import { analytics } from "@/services/analytics/analytics";

interface ShortInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTitle?: string;
}

const BUSINESS_TYPES = [
  "Retail / E-commerce",
  "Manufacturing / Wholesale",
  "Education / Institute",
  "Logistics / Fleet",
  "Healthcare / Clinic",
  "Real Estate",
  "Finance / Accounting",
  "Startup / SaaS",
  "Service Business / Other",
];

const shortInquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name (at least 2 characters)."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone or WhatsApp number.")
    .max(30, "Phone number is too long."),
  businessType: z.string().trim().min(1, "Please select your business type."),
  requirement: z
    .string()
    .trim()
    .min(10, "Please share at least 10 characters about what you need.")
    .max(2000, "Requirement is too long."),
  website: z.string().max(200).optional(), // Honeypot spam trap
});

export function ShortInquiryModal({
  isOpen,
  onClose,
  defaultTitle = "Book a Consultation",
}: ShortInquiryModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [businessType, setBusinessType] = useState(BUSINESS_TYPES[0]);
  const [requirement, setRequirement] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{
    leadId: string;
    whatsappUrl?: string;
    emailSent?: boolean;
  } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  const resetAndClose = () => {
    setSuccessData(null);
    setFieldErrors({});
    setFormError(null);
    setName("");
    setPhone("");
    setBusinessType(BUSINESS_TYPES[0]);
    setRequirement("");
    setWebsite("");
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFieldErrors({});
    setFormError(null);

    const parsed = shortInquirySchema.safeParse({
      name,
      phone,
      businessType,
      requirement,
      website,
    });

    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        if (issue.path[0]) errs[String(issue.path[0])] = issue.message;
      }
      setFieldErrors(errs);
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitLead({
        name: parsed.data.name,
        phone: parsed.data.phone,
        email: "",
        company: parsed.data.businessType,
        industry: parsed.data.businessType,
        projectType: "Free Consultation",
        budget: "To be discussed",
        timeline: "Consultation requested",
        message: parsed.data.requirement,
        source: "short_inquiry_modal",
        consent: true,
        website: parsed.data.website || "",
      });

      setSuccessData({
        leadId: response.leadId,
        whatsappUrl: response.whatsappUrl,
        emailSent: response.emailSent,
      });
    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : "Unable to send your request. Please try WhatsApp directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={defaultTitle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto"
          onClick={resetAndClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="relative w-full max-w-lg rounded-3xl bg-[#0a1020] border border-blue-500/30 p-6 sm:p-8 text-left shadow-2xl shadow-blue-950/50 my-auto"
            onClick={(e) => e.stopPropagation()}
          >
        <button
          type="button"
          onClick={resetAndClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white p-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] transition-colors cursor-pointer"
          aria-label="Close consultation form"
        >
          <X className="w-5 h-5" />
        </button>

        {successData ? (
          <div className="py-5 text-center space-y-5">
            <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div className="space-y-1.5">
              <div className="text-[11px] font-mono text-emerald-400 uppercase tracking-wider">
                Received · Ref {successData.leadId}
              </div>
              <h3 className="text-2xl font-bold text-white">
                Thank You — We Will Call You Soon
              </h3>
              <p className="text-sm text-slate-300 max-w-sm mx-auto leading-relaxed">
                Your inquiry has been saved{successData.emailSent ? " and emailed to our team" : ""}. Bajrangi Yadav will reach out shortly.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-1">
              {successData.whatsappUrl && (
                <a
                  href={successData.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-white" />
                  <span>Chat on WhatsApp</span>
                </a>
              )}
              <button
                type="button"
                onClick={resetAndClose}
                className="py-3 px-5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-slate-200 text-sm font-medium cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-mono text-[11px] mb-3">
              <Calendar className="w-3.5 h-3.5" />
              <span>QUICK CONSULTATION REQUEST</span>
            </div>

            <h3 className="text-2xl font-bold text-white tracking-tight pr-8">
              {defaultTitle}
            </h3>
            <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
              Takes under a minute. Share your requirement and we will get back with a practical suggestion and rough estimate.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4 mt-5" noValidate>
              {/* Hidden honeypot field against spam bots */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="hidden"
              />

              {formError && (
                <div className="p-3 rounded-xl bg-red-950/50 border border-red-500/30 text-xs text-red-300 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              <div>
                <label
                  htmlFor="short-inq-name"
                  className="block text-[11px] font-mono text-slate-400 uppercase mb-1.5"
                >
                  Your Name <span className="text-red-400">*</span>
                </label>
                <input
                  id="short-inq-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  className={`w-full px-3.5 py-2.5 rounded-xl bg-[#070a12] border text-sm text-white focus:outline-none ${
                    fieldErrors.name
                      ? "border-red-500"
                      : "border-white/10 focus:border-blue-500"
                  }`}
                />
                {fieldErrors.name && (
                  <p className="mt-1 text-xs text-red-400">{fieldErrors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="short-inq-phone"
                  className="block text-[11px] font-mono text-slate-400 uppercase mb-1.5"
                >
                  Phone / WhatsApp <span className="text-red-400">*</span>
                </label>
                <input
                  id="short-inq-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className={`w-full px-3.5 py-2.5 rounded-xl bg-[#070a12] border text-sm text-white focus:outline-none ${
                    fieldErrors.phone
                      ? "border-red-500"
                      : "border-white/10 focus:border-blue-500"
                  }`}
                />
                {fieldErrors.phone && (
                  <p className="mt-1 text-xs text-red-400">{fieldErrors.phone}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="short-inq-business"
                  className="block text-[11px] font-mono text-slate-400 uppercase mb-1.5"
                >
                  Business Type <span className="text-red-400">*</span>
                </label>
                <select
                  id="short-inq-business"
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#070a12] border border-white/10 text-sm text-white focus:border-blue-500 focus:outline-none"
                >
                  {BUSINESS_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="short-inq-req"
                  className="block text-[11px] font-mono text-slate-400 uppercase mb-1.5"
                >
                  Requirement <span className="text-red-400">*</span>
                </label>
                <textarea
                  id="short-inq-req"
                  rows={3}
                  value={requirement}
                  onChange={(e) => setRequirement(e.target.value)}
                  placeholder="Briefly tell us what you want to build (website, online store, CRM/ERP, mobile app, etc.)"
                  className={`w-full px-3.5 py-2.5 rounded-xl bg-[#070a12] border text-sm text-white focus:outline-none ${
                    fieldErrors.requirement
                      ? "border-red-500"
                      : "border-white/10 focus:border-blue-500"
                  }`}
                />
                {fieldErrors.requirement && (
                  <p className="mt-1 text-xs text-red-400">{fieldErrors.requirement}</p>
                )}
              </div>

              <div className="pt-1 flex flex-col sm:flex-row gap-2.5">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Request</span>
                    </>
                  )}
                </button>
                <a
                  href={`https://wa.me/${COMPANY_INFO.contact.whatsappNumber}?text=Hi%20Bajrangi,%20I%20would%20like%20to%20book%20a%20free%20consultation.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => analytics.trackWhatsAppClick("short_inquiry_modal")}
                  className="py-3 px-4 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/30 text-[#25D366] font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </form>
          </>
        )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ShortInquiryModal;
