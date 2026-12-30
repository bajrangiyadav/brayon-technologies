"use client";

import React, { useState, useEffect } from "react";
import {
  Calendar,
  Clock,
  Video,
  CheckCircle2,
  X,
  Loader2,
  AlertCircle,
  Send,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { submitLead } from "@/services/crm/contactService";
import { COMPANY_INFO } from "@/utils/siteConfig";
import { analytics } from "@/services/analytics/analytics";

interface ScheduleCallModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTopic?: string;
}

const TIME_SLOTS = [
  "10:00 AM – 10:30 AM IST",
  "12:00 PM – 12:30 PM IST",
  "3:00 PM – 3:30 PM IST",
  "5:30 PM – 6:00 PM IST",
  "7:30 PM – 8:00 PM IST",
];

const MEETING_MODES = ["Google Meet", "Phone Call", "WhatsApp Video"];

export function ScheduleCallModal({
  isOpen,
  onClose,
  defaultTopic = "Free 30-Min Consultation",
}: ScheduleCallModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [preferredDate, setPreferredDate] = useState(() =>
    new Date(Date.now() + 86400000).toISOString().slice(0, 10)
  );
  const [preferredTimeSlot, setPreferredTimeSlot] = useState(TIME_SLOTS[1]);
  const [meetingMode, setMeetingMode] = useState(MEETING_MODES[0]);
  const [topic, setTopic] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{
    leadId: string;
    whatsappUrl?: string;
  } | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const minDate = new Date().toISOString().slice(0, 10);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (phone.trim().length < 7) {
      setError("Please enter a valid phone or WhatsApp number.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitLead({
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        company: company.trim(),
        projectType: defaultTopic,
        budget: "To be discussed",
        timeline: `Consultation on ${preferredDate || "soon"}`,
        message:
          topic.trim().length >= 10
            ? topic.trim()
            : `Free 30-minute consultation requested for ${preferredDate} at ${preferredTimeSlot} via ${meetingMode}. ${topic.trim()}`.trim(),
        preferredDate,
        preferredTimeSlot,
        meetingMode,
        source: "consultation_modal",
        consent: true,
      });

      setSuccessData({
        leadId: response.leadId,
        whatsappUrl: response.whatsappUrl,
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not schedule your call. Please try WhatsApp directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setSuccessData(null);
    setError(null);
    setName("");
    setPhone("");
    setEmail("");
    setCompany("");
    setTopic("");
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Book a Free Consultation"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto"
      onClick={resetAndClose}
    >
      <div
        className="relative w-full max-w-xl rounded-3xl bg-[#0a1020] border border-blue-500/30 p-6 sm:p-8 text-left shadow-2xl shadow-blue-950/50 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white p-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {successData ? (
          <div className="py-6 text-center space-y-5">
            <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div className="space-y-1.5">
              <div className="text-[11px] font-mono text-emerald-400 uppercase tracking-wider">
                Booked · Ref {successData.leadId}
              </div>
              <h3 className="text-2xl font-bold text-white">
                Your Consultation Is Confirmed
              </h3>
              <p className="text-sm text-slate-300 max-w-md mx-auto">
                We have saved your slot for{" "}
                <strong className="text-white">
                  {preferredDate} · {preferredTimeSlot}
                </strong>{" "}
                ({meetingMode}). Founder Bajrangi Yadav will confirm within 3 business hours.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              {successData.whatsappUrl && (
                <a
                  href={successData.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-white" />
                  <span>Confirm on WhatsApp</span>
                </a>
              )}
              <button
                type="button"
                onClick={resetAndClose}
                className="py-3 px-5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-slate-200 text-sm font-medium cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-mono text-[11px] mb-3">
              <Calendar className="w-3.5 h-3.5" />
              <span>FREE 30-MINUTE CONSULTATION</span>
            </div>

            <h3 className="text-2xl font-bold text-white tracking-tight pr-8">
              Book a Free Technical Consultation
            </h3>
            <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
              No sales pressure. Discuss your goals, timeline, and estimated budget directly with Founder &amp; Solutions Architect Bajrangi Yadav.
            </p>

            <div className="flex flex-wrap gap-4 my-4 py-3 border-y border-white/[0.08] text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-blue-400" /> 30 Mins Focused
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Video className="w-3.5 h-3.5 text-emerald-400" /> Meet / Phone / WhatsApp
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" /> Fixed Quote After Call
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              {error && (
                <div className="p-3 rounded-xl bg-red-950/50 border border-red-500/30 text-xs text-red-300 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">
                    Your Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#070a12] border border-white/10 text-sm text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">
                    Phone / WhatsApp <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#070a12] border border-white/10 text-sm text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="rahul@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#070a12] border border-white/10 text-sm text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">
                    Business Name
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Optional"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#070a12] border border-white/10 text-sm text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    min={minDate}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#070a12] border border-white/10 text-xs sm:text-sm text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">
                    Time Slot
                  </label>
                  <select
                    value={preferredTimeSlot}
                    onChange={(e) => setPreferredTimeSlot(e.target.value)}
                    className="w-full px-2.5 py-2.5 rounded-xl bg-[#070a12] border border-white/10 text-xs sm:text-sm text-white focus:border-blue-500 focus:outline-none"
                  >
                    {TIME_SLOTS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">
                    Meeting Mode
                  </label>
                  <select
                    value={meetingMode}
                    onChange={(e) => setMeetingMode(e.target.value)}
                    className="w-full px-2.5 py-2.5 rounded-xl bg-[#070a12] border border-white/10 text-xs sm:text-sm text-white focus:border-blue-500 focus:outline-none"
                  >
                    {MEETING_MODES.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono text-slate-400 uppercase mb-1">
                  What would you like to discuss?
                </label>
                <textarea
                  rows={2}
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Brief overview of your software idea, business bottleneck, or current website..."
                  className="w-full px-3.5 py-2 rounded-xl bg-[#070a12] border border-white/10 text-sm text-white focus:border-blue-500 focus:outline-none"
                />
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
                      <span>Booking Slot...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Confirm Free Consultation</span>
                    </>
                  )}
                </button>
                <a
                  href={`https://wa.me/${COMPANY_INFO.contact.whatsappNumber}?text=Hi%20Bajrangi,%20I%20would%20like%20to%20book%20a%20free%2030-minute%20consultation.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => analytics.trackWhatsAppClick("schedule_call_modal")}
                  className="py-3 px-4 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/30 text-[#25D366] font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Quick WhatsApp</span>
                </a>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default ScheduleCallModal;
