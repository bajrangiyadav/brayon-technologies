"use client";

import React, { Suspense, useState, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Mail,
  MapPin,
  CheckCircle2,
  Send,
  Clock,
  ShieldCheck,
  FileCheck,
  AlertCircle,
  Loader2,
  ArrowRight,
  Calendar,
} from "lucide-react";
import Container from "@/components/common/Container";
import Eyebrow from "@/components/common/Eyebrow";
import FadeUp from "@/components/animations/FadeUp";
import ScheduleCallModal from "@/components/common/ScheduleCallModal";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { submitLead, LeadSubmissionResponse } from "@/services/crm/contactService";
import { useAnalytics } from "@/hooks/useAnalytics";
import { COMPANY_INFO } from "@/utils/siteConfig";

const PROJECT_CATEGORIES = [
  { title: "Web & Website Development", tag: "Sites & Portals" },
  { title: "E-Commerce Platform", tag: "D2C & B2B Store" },
  { title: "CRM / ERP System", tag: "Operations Backbone" },
  { title: "Custom Software", tag: "Bespoke Workflows" },
  { title: "Mobile App (iOS & Android)", tag: "React Native / Flutter" },
  { title: "AI & Automation", tag: "Smart Workflows" },
  { title: "Cloud & DevOps", tag: "Hosting & CI/CD" },
  { title: "API & System Integration", tag: "Gateways & Sync" },
  { title: "Cybersecurity & QA Testing", tag: "Hardening & Audits" },
  { title: "UI/UX & Product Design", tag: "Figma & Systems" },
  { title: "Digital Marketing & SEO", tag: "Tech SEO & Growth" },
  { title: "IT Consulting & Maintenance", tag: "Advisory & AMC" },
];

const BUDGET_OPTIONS = [
  { label: "₹15K–₹50K ($200–$600)", sub: "Website / Starter MVP" },
  { label: "₹50K–₹1L ($600–$1.2K)", sub: "Portal / E-Commerce" },
  { label: "₹1L–₹3L ($1.2K–$3.6K)", sub: "Full CRM / ERP / App" },
  { label: "₹3L+ ($3.6K+)", sub: "Enterprise Platform" },
];

const TIMELINE_OPTIONS = [
  "Immediate (< 2 Weeks)",
  "Within 1 Month",
  "1–3 Months / Flexible",
];

function matchCategory(raw: string | null): string {
  if (!raw) return "Custom Software";
  const lower = raw.toLowerCase();
  if (lower.includes("e-comm") || lower.includes("store") || lower.includes("commerce")) {
    return "E-Commerce Platform";
  }
  if (lower.includes("crm") || lower.includes("erp") || lower.includes("billing") || lower.includes("inventory") || lower.includes("stock")) {
    return "CRM / ERP System";
  }
  if (lower.includes("mobile") || lower.includes("flutter") || lower.includes("react native")) {
    return "Mobile App (iOS & Android)";
  }
  if (lower.includes("website") || lower.includes("web &") || lower.includes("portal")) {
    return "Web & Website Development";
  }
  if (lower.includes("ai") || lower.includes("bot") || lower.includes("automation")) {
    return "AI & Automation";
  }
  if (lower.includes("cloud") || lower.includes("devops") || lower.includes("hosting") || lower.includes("docker")) {
    return "Cloud & DevOps";
  }
  if (lower.includes("api") || lower.includes("integration") || lower.includes("webhook")) {
    return "API & System Integration";
  }
  if (lower.includes("cyber") || lower.includes("security") || lower.includes("qa") || lower.includes("testing") || lower.includes("vapt")) {
    return "Cybersecurity & QA Testing";
  }
  if (lower.includes("ui") || lower.includes("ux") || lower.includes("design") || lower.includes("figma")) {
    return "UI/UX & Product Design";
  }
  if (lower.includes("seo") || lower.includes("marketing") || lower.includes("growth")) {
    return "Digital Marketing & SEO";
  }
  if (lower.includes("consult") || lower.includes("mainten") || lower.includes("amc") || lower.includes("upgrade") || lower.includes("retainer") || lower.includes("discovery")) {
    return "IT Consulting & Maintenance";
  }
  return "Custom Software";
}

function matchBudget(raw: string | null): string {
  if (!raw) return BUDGET_OPTIONS[1].label;
  if (raw.includes("₹1L") || raw.includes("1,") || raw.includes("2,")) return BUDGET_OPTIONS[2].label;
  if (raw.includes("3,") || raw.includes("4,") || raw.includes("5,") || raw.includes("3L")) return BUDGET_OPTIONS[3].label;
  if (raw.includes("15,") || raw.includes("25,") || raw.includes("35,")) return BUDGET_OPTIONS[0].label;
  return BUDGET_OPTIONS[1].label;
}

const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Name must be at least 2 characters." })
    .max(100, { message: "Name must not exceed 100 characters." }),
  phone: z
    .string()
    .trim()
    .min(7, { message: "Please enter a valid phone or WhatsApp number." })
    .max(30, { message: "Phone number is too long." }),
  company: z.string().trim().max(120).optional(),
  email: z
    .string()
    .trim()
    .email({ message: "Please enter a valid email address." })
    .max(120, { message: "Email must not exceed 120 characters." })
    .optional()
    .or(z.literal("")),
  industry: z.string().trim().max(80).optional(),
  projectType: z.string().min(1, { message: "Please select a project category." }),
  budget: z.string().min(1, { message: "Please select an estimated budget range." }),
  timeline: z.string().min(1, { message: "Please select your expected timeline." }),
  message: z
    .string()
    .trim()
    .min(10, { message: "Please provide at least 10 characters detailing your project." })
    .max(3000, { message: "Message is too long." }),
  consent: z.boolean().refine((val) => val === true, {
    message: "Please confirm so we can contact you about your inquiry.",
  }),
  website: z.string().max(200).optional(),
});

type ContactFormInputs = z.infer<typeof contactFormSchema>;

interface ContactUrlParams {
  interest: string | null;
  budget: string | null;
  industry: string | null;
  type: string | null;
}

function ContactQuerySync({
  onParams,
}: {
  onParams: (params: ContactUrlParams) => void;
}) {
  const searchParams = useSearchParams();
  const interest = searchParams.get("interest") || searchParams.get("service");
  const budget = searchParams.get("budget");
  const industry = searchParams.get("industry");
  const type = searchParams.get("type");

  React.useEffect(() => {
    if (interest || budget || industry || type) {
      onParams({ interest, budget, industry, type });
    }
  }, [interest, budget, industry, type, onParams]);

  return null;
}

export default function ContactClient() {
  const { trackLeadSubmit, trackWhatsAppClick } = useAnalytics();

  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [submissionState, setSubmissionState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [submissionResponse, setSubmissionResponse] = useState<LeadSubmissionResponse | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isConsultOpen, setIsConsultOpen] = useState(false);

  const [urlParams, setUrlParams] = useState<ContactUrlParams>({
    interest: null,
    budget: null,
    industry: null,
    type: null,
  });

  const interestParam = urlParams.interest;
  const budgetParam = urlParams.budget;
  const industryParam = urlParams.industry;
  const isReferral = urlParams.type === "referral";

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormInputs>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      company: "",
      email: "",
      industry: "",
      projectType: "Custom Software",
      budget: BUDGET_OPTIONS[1].label,
      timeline: "Within 1 Month",
      message: "",
      consent: true,
      website: "",
    },
    mode: "onBlur",
  });

  const handleQueryParams = useCallback(
    (params: ContactUrlParams) => {
      setUrlParams((prev) =>
        prev.interest === params.interest &&
        prev.budget === params.budget &&
        prev.industry === params.industry &&
        prev.type === params.type
          ? prev
          : params
      );
      if (params.interest) setValue("projectType", matchCategory(params.interest));
      if (params.budget) setValue("budget", matchBudget(params.budget));
      if (params.industry) setValue("industry", params.industry);
      if (params.type === "referral") {
        setValue(
          "message",
          "I would like to refer a client for a software project (15% referral program)."
        );
      }
    },
    [setValue]
  );

  const selectedProjectType = watch("projectType");
  const selectedBudget = watch("budget");
  const selectedTimeline = watch("timeline");

  const goToNextStep = async () => {
    if (currentStep === 1) {
      const valid = await trigger(["projectType"]);
      if (valid) setCurrentStep(2);
    } else if (currentStep === 2) {
      const valid = await trigger(["budget", "timeline"]);
      if (valid) setCurrentStep(3);
    }
  };

  const goToPrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => (prev - 1) as 1 | 2 | 3);
    }
  };

  const onSubmit = async (data: ContactFormInputs) => {
    setSubmissionState("submitting");
    setErrorMessage(null);

    try {
      const response = await submitLead({
        name: data.name,
        email: data.email || "",
        company: data.company,
        phone: data.phone,
        country: "India",
        projectType: data.projectType,
        industry: data.industry || undefined,
        budget: budgetParam ? `${data.budget} (Est: ${budgetParam})` : data.budget,
        timeline: data.timeline,
        message: data.message,
        source: isReferral ? "referral_program" : "contact_page_form",
        consent: data.consent,
        website: data.website || "",
      });

      setSubmissionResponse(response);
      setSubmissionState("success");

      trackLeadSubmit(data.projectType, data.budget || "unspecified", !!data.timeline);
    } catch (err: unknown) {
      setSubmissionState("error");
      const msg =
        err instanceof Error
          ? err.message
          : "Unable to submit your inquiry. Please try again or reach out via WhatsApp.";
      setErrorMessage(msg);
    }
  };

  const handleReset = () => {
    reset();
    setCurrentStep(1);
    setSubmissionState("idle");
    setSubmissionResponse(null);
    setErrorMessage(null);
  };

  return (
    <div className="flex flex-col">
      <Suspense fallback={null}>
        <ContactQuerySync onParams={handleQueryParams} />
      </Suspense>
      {/* Header Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#0a1128] via-[#070a12] to-[#070a12] py-14 md:py-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

        <Container>
          <div className="relative max-w-3xl mx-auto text-center">
            <FadeUp delay={0.05}>
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 text-xs font-mono uppercase tracking-wider text-blue-400 mb-5">
                <span>
                  {isReferral
                    ? "15% Referral Partner Program"
                    : "Direct Engineering Engagement"}
                </span>
              </div>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-tight">
                {isReferral ? (
                  <>
                    Refer a Client &amp; Earn{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500">
                      15% Commission
                    </span>
                  </>
                ) : (
                  <>
                    Tell Us About Your{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500">
                      Project
                    </span>
                  </>
                )}
              </h1>
            </FadeUp>

            <FadeUp delay={0.15}>
              <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
                Skip sales intermediaries. Share your goals directly with Founder &amp; Solutions Architect Bajrangi Yadav and receive a clear scope, timeline, and estimate within 24 hours.
              </p>
            </FadeUp>
          </div>
        </Container>
      </section>

      {/* Main Form & Sidebar */}
      <section className="py-14 md:py-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Sidebar */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <Eyebrow>DIRECT CHANNELS</Eyebrow>
                <h2 className="text-2xl font-bold text-white tracking-tight mt-1">
                  Speak Directly With Engineering
                </h2>
                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                  Every inquiry is saved securely to our CRM and reviewed personally by technical leadership within 3 business hours.
                </p>
              </div>

              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-[#0d1322]/90 border border-white/10 hover:border-blue-500/40 transition-colors flex items-center gap-3.5">
                  <div className="p-2.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                      Direct Email
                    </div>
                    <a
                      href={`mailto:${COMPANY_INFO.contact.email}`}
                      className="text-sm font-medium text-white hover:text-blue-400 transition-colors break-all block"
                    >
                      {COMPANY_INFO.contact.email}
                    </a>
                    <a
                      href={`mailto:${COMPANY_INFO.founder.email}`}
                      className="text-xs text-slate-400 hover:text-blue-400 transition-colors break-all block mt-0.5"
                    >
                      Founder: {COMPANY_INFO.founder.email}
                    </a>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#0d1322]/90 border border-white/10 hover:border-emerald-500/40 transition-colors flex items-center gap-3.5">
                  <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                    <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                      Phone &amp; WhatsApp Direct
                    </div>
                    <a
                      href={`https://wa.me/${COMPANY_INFO.contact.whatsappNumber}?text=Hi%20Bajrangi,%20I%20would%20like%20to%20discuss%20a%20software%20project%20with%20BRAYON.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackWhatsAppClick("contact_sidebar", `https://wa.me/${COMPANY_INFO.contact.whatsappNumber}`)
                      }
                      className="text-sm font-medium text-white hover:text-emerald-400 transition-colors block"
                    >
                      WhatsApp: {COMPANY_INFO.contact.phoneDisplay}
                    </a>
                    <a
                      href={`tel:${COMPANY_INFO.contact.phone.replace(/[^+\d]/g, "")}`}
                      className="text-xs text-slate-400 hover:text-blue-400 transition-colors block mt-0.5"
                    >
                      Click to call directly
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsConsultOpen(true)}
                  className="w-full p-4 rounded-xl bg-blue-600/15 hover:bg-blue-600/25 border border-blue-500/30 transition-colors flex items-center justify-between gap-3 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="p-2.5 rounded-lg bg-blue-500/20 text-blue-300">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">
                        Prefer a Live Call?
                      </div>
                      <div className="text-xs text-blue-300">
                        Book a Free 30-Min Consultation →
                      </div>
                    </div>
                  </div>
                </button>

                <div className="p-4 rounded-xl bg-[#0d1322]/90 border border-white/10 flex items-center gap-3.5">
                  <div className="p-2.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                      Engineering Hub
                    </div>
                    <div className="text-sm font-medium text-white">
                      Mumbai, Maharashtra, India (Global Delivery)
                    </div>
                  </div>
                </div>
              </div>

              {/* Process After Submission */}
              <div className="rounded-2xl border border-white/10 bg-[#0c1220] p-6 space-y-4">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-300 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-400" />
                  <span>What happens next?</span>
                </div>

                <div className="space-y-3.5">
                  {[
                    {
                      n: "1",
                      title: "Technical Review (< 3 Hours)",
                      desc: "Bajrangi Yadav personally reviews your goals and workflow requirements.",
                    },
                    {
                      n: "2",
                      title: "Scope & Estimate Proposal (< 24 Hours)",
                      desc: "You receive a clear breakdown of recommended modules, timeline, and investment.",
                    },
                    {
                      n: "3",
                      title: "Zero-Pressure Discovery Call",
                      desc: "Align on milestones, ownership transfer, and launch schedule.",
                    },
                  ].map((s) => (
                    <div key={s.n} className="flex items-start gap-3">
                      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 font-mono text-xs font-semibold shrink-0 mt-0.5">
                        {s.n}
                      </span>
                      <div>
                        <div className="text-xs font-semibold text-white">{s.title}</div>
                        <div className="text-xs text-slate-400 mt-0.5">{s.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Commitments */}
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2.5 text-xs text-slate-300">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>NDA available on request to protect your business ideas and data.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <FileCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Milestone-based payments with zero hidden fees.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>100% source code &amp; intellectual property transferred on completion.</span>
                </div>
              </div>
            </div>

            {/* Right Column: Multi-Step Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-[#0d1322]/90 border border-white/10 p-6 sm:p-10 shadow-2xl backdrop-blur-md">
                {submissionState === "success" ? (
                  <div className="py-8 text-center space-y-6">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>

                    <div className="space-y-2">
                      <div className="text-xs font-mono text-emerald-400 uppercase tracking-wider">
                        {submissionResponse?.leadId
                          ? `Reference ID: ${submissionResponse.leadId}`
                          : "Inquiry Received"}
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                        Thank You — Your Inquiry Is Logged
                      </h3>
                      <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                        Founder Bajrangi Yadav will review your requirements and send a preliminary scope, timeline, and investment estimate within 24 hours.
                      </p>
                    </div>

                    <div className="max-w-md mx-auto p-4 rounded-2xl bg-[#080d1a] border border-white/[0.08] text-left space-y-2 text-xs text-slate-300">
                      <div className="font-mono text-slate-400 text-[10px] uppercase tracking-wider font-semibold">
                        Confirmation Status
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Saved to CRM Database</span>
                        <span className="text-emerald-400 font-mono">✓ Confirmed</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Instant Email Alert</span>
                        <span className="text-slate-300 font-mono">
                          {submissionResponse?.emailSent ? "✓ Sent" : "Queued for review"}
                        </span>
                      </div>
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                      <a
                        href={
                          submissionResponse?.whatsappUrl ||
                          `https://wa.me/${COMPANY_INFO.contact.whatsappNumber}?text=${encodeURIComponent(
                            `Hi Bajrangi, I just submitted my project inquiry (${submissionResponse?.leadId || ""}) on BRAYON Technologies.`
                          )}`
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackWhatsAppClick("contact_success", submissionResponse?.whatsappUrl)
                        }
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold text-sm shadow-lg shadow-emerald-950/50 transition-all"
                      >
                        <WhatsAppIcon className="w-4 h-4 fill-white shrink-0" />
                        <span>Continue on WhatsApp</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="px-6 py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-sm font-medium transition-colors cursor-pointer"
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Invisible honeypot field for spam bots */}
                    <input
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                      {...register("website")}
                    />
                    {/* Context Banner if pre-filled from Estimator/Industry */}
                    {(interestParam || industryParam || budgetParam) && (
                      <div className="p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/25 text-xs text-blue-200 flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="font-mono uppercase text-[10px] text-blue-400">
                          Pre-filled from your selection:
                        </span>
                        {industryParam && <span className="font-medium">{industryParam}</span>}
                        {interestParam && <span className="font-medium">· {interestParam}</span>}
                        {budgetParam && <span className="font-mono text-emerald-300">· {budgetParam}</span>}
                      </div>
                    )}

                    {/* Progress Bar */}
                    <div className="pb-4 border-b border-white/[0.08]">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-mono uppercase tracking-wider text-blue-400">
                          Step {currentStep} of 3:{" "}
                          {currentStep === 1
                            ? "Project Category"
                            : currentStep === 2
                            ? "Budget & Timeline"
                            : "Contact & Requirements"}
                        </span>
                        <span className="text-xs font-mono text-slate-400">
                          {currentStep === 1 ? "33%" : currentStep === 2 ? "66%" : "100%"}
                        </span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-white/[0.08] overflow-hidden">
                        <div
                          className="h-full bg-blue-500 rounded-full transition-all duration-300"
                          style={{
                            width: currentStep === 1 ? "33%" : currentStep === 2 ? "66%" : "100%",
                          }}
                        />
                      </div>
                    </div>

                    {submissionState === "error" && (
                      <div className="p-4 rounded-xl bg-red-950/40 border border-red-500/30 flex items-start gap-3 text-xs text-red-300">
                        <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <p className="font-semibold">Unable to submit your inquiry.</p>
                          <p>{errorMessage}</p>
                        </div>
                      </div>
                    )}

                    {/* STEP 1 */}
                    {currentStep === 1 && (
                      <div className="space-y-4">
                        <div>
                          <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                            What would you like to build?
                          </h3>
                          <p className="text-xs text-slate-400 mt-1">
                            Select the category that best matches your project.
                          </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                          {PROJECT_CATEGORIES.map((item) => {
                            const isSelected = selectedProjectType === item.title;
                            return (
                              <button
                                key={item.title}
                                type="button"
                                onClick={() =>
                                  setValue("projectType", item.title, { shouldValidate: true })
                                }
                                className={`p-4 rounded-xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                                  isSelected
                                    ? "bg-blue-600/20 border-blue-500 text-white shadow-sm ring-1 ring-blue-500"
                                    : "bg-[#090e1a] border-white/10 text-slate-300 hover:border-white/20 hover:text-white"
                                }`}
                              >
                                <div>
                                  <div className="text-xs font-semibold">{item.title}</div>
                                  <div className="text-[10px] font-mono text-slate-400 mt-0.5">
                                    {item.tag}
                                  </div>
                                </div>
                                <span
                                  className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ml-2 ${
                                    isSelected ? "border-blue-400 bg-blue-500" : "border-white/30"
                                  }`}
                                >
                                  {isSelected && (
                                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                                  )}
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        <div className="pt-3 flex flex-col sm:flex-row gap-3">
                          <button
                            type="button"
                            onClick={goToNextStep}
                            className="flex-1 py-3.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 transition-all cursor-pointer"
                          >
                            <span>Next: Budget &amp; Timeline</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                          <a
                            href={`https://wa.me/${COMPANY_INFO.contact.whatsappNumber}?text=Hi%20Bajrangi,%20I%20would%20like%20to%20discuss%20a%20project%20directly%20on%20WhatsApp.`}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() =>
                              trackWhatsAppClick("contact_step1", `https://wa.me/${COMPANY_INFO.contact.whatsappNumber}`)
                            }
                            className="py-3.5 px-4 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                          >
                            <WhatsAppIcon className="w-4 h-4" />
                            <span>WhatsApp Direct</span>
                          </a>
                        </div>
                      </div>
                    )}

                    {/* STEP 2 */}
                    {currentStep === 2 && (
                      <div className="space-y-5">
                        <div>
                          <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                            Estimated Budget &amp; Timeline
                          </h3>
                          <p className="text-xs text-slate-400 mt-1">
                            This helps us recommend the right architecture and phased roadmap.
                          </p>
                        </div>

                        <div>
                          <label className="block text-xs font-mono text-slate-300 uppercase mb-2">
                            Approximate Budget Range <span className="text-red-400">*</span>
                          </label>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {BUDGET_OPTIONS.map((b) => {
                              const isSelected = selectedBudget === b.label;
                              return (
                                <button
                                  key={b.label}
                                  type="button"
                                  onClick={() =>
                                    setValue("budget", b.label, { shouldValidate: true })
                                  }
                                  className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                                    isSelected
                                      ? "bg-emerald-600/20 border-emerald-500 text-white ring-1 ring-emerald-500"
                                      : "bg-[#090e1a] border-white/10 text-slate-300 hover:border-white/20 hover:text-white"
                                  }`}
                                >
                                  <div className="font-mono font-bold text-xs">{b.label}</div>
                                  <div className="text-[10px] text-slate-400 mt-0.5">{b.sub}</div>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-mono text-slate-300 uppercase mb-2">
                            Expected Timeline <span className="text-red-400">*</span>
                          </label>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            {TIMELINE_OPTIONS.map((t) => {
                              const isSelected = selectedTimeline === t;
                              return (
                                <button
                                  key={t}
                                  type="button"
                                  onClick={() =>
                                    setValue("timeline", t, { shouldValidate: true })
                                  }
                                  className={`p-3 rounded-xl border text-center text-xs font-medium transition-all cursor-pointer ${
                                    isSelected
                                      ? "bg-blue-600/20 border-blue-500 text-white ring-1 ring-blue-500"
                                      : "bg-[#090e1a] border-white/10 text-slate-300 hover:border-white/20 hover:text-white"
                                  }`}
                                >
                                  {t}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="flex items-center gap-3 pt-3">
                          <button
                            type="button"
                            onClick={goToPrevStep}
                            className="w-1/3 py-3.5 px-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-slate-300 text-xs font-medium transition-colors cursor-pointer"
                          >
                            ← Back
                          </button>
                          <button
                            type="button"
                            onClick={goToNextStep}
                            className="w-2/3 py-3.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 transition-all cursor-pointer"
                          >
                            <span>Next: Your Details</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* STEP 3 */}
                    {currentStep === 3 && (
                      <div className="space-y-4">
                        <div>
                          <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                            Your Details &amp; Project Requirements
                          </h3>
                          <p className="text-xs text-slate-400 mt-1">
                            We respond within 3 business hours with practical next steps.
                          </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-mono text-slate-300 uppercase mb-1.5">
                              Full Name <span className="text-red-400">*</span>
                            </label>
                            <input
                              type="text"
                              {...register("name")}
                              placeholder="e.g. Rahul Sharma"
                              className={`w-full px-4 py-3 rounded-xl bg-[#090e1a] border text-white text-sm focus:outline-none transition-colors ${
                                errors.name
                                  ? "border-red-500"
                                  : "border-white/10 focus:border-blue-500"
                              }`}
                            />
                            {errors.name && (
                              <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>
                            )}
                          </div>

                          <div>
                            <label className="block text-xs font-mono text-slate-300 uppercase mb-1.5">
                              Phone / WhatsApp <span className="text-red-400">*</span>
                            </label>
                            <input
                              type="tel"
                              {...register("phone")}
                              placeholder="+91 98765 43210"
                              className={`w-full px-4 py-3 rounded-xl bg-[#090e1a] border text-white text-sm focus:outline-none transition-colors ${
                                errors.phone
                                  ? "border-red-500"
                                  : "border-white/10 focus:border-blue-500"
                              }`}
                            />
                            {errors.phone && (
                              <p className="mt-1 text-xs text-red-400">{errors.phone.message}</p>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-mono text-slate-300 uppercase mb-1.5">
                              Business / Company Name
                            </label>
                            <input
                              type="text"
                              {...register("company")}
                              placeholder="e.g. Sharma Trading Co."
                              className="w-full px-4 py-3 rounded-xl bg-[#090e1a] border border-white/10 text-white text-sm focus:border-blue-500 focus:outline-none"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-mono text-slate-300 uppercase mb-1.5">
                              Email Address
                            </label>
                            <input
                              type="email"
                              {...register("email")}
                              placeholder="rahul@company.com"
                              className={`w-full px-4 py-3 rounded-xl bg-[#090e1a] border text-white text-sm focus:outline-none ${
                                errors.email
                                  ? "border-red-500"
                                  : "border-white/10 focus:border-blue-500"
                              }`}
                            />
                            {errors.email && (
                              <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
                            )}
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-mono text-slate-300 uppercase mb-1.5">
                            Project Requirements <span className="text-red-400">*</span>
                          </label>
                          <textarea
                            rows={4}
                            {...register("message")}
                            placeholder="Describe the business problem you want to solve, key features needed, number of users, or any reference website/app..."
                            className={`w-full px-4 py-3 rounded-xl bg-[#090e1a] border text-white text-sm focus:outline-none transition-colors ${
                              errors.message
                                ? "border-red-500"
                                : "border-white/10 focus:border-blue-500"
                            }`}
                          />
                          {errors.message && (
                            <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>
                          )}
                        </div>

                        <div>
                          <label className="flex items-start gap-2.5 cursor-pointer">
                            <input
                              type="checkbox"
                              {...register("consent")}
                              className="mt-0.5 rounded border-white/20 bg-slate-900 text-blue-600 focus:ring-blue-500"
                            />
                            <span className="text-xs text-slate-400 leading-relaxed">
                              I agree to be contacted by BRAYON Technologies via WhatsApp, phone, or email regarding this project inquiry.
                            </span>
                          </label>
                          {errors.consent && (
                            <p className="mt-1 text-xs text-red-400">{errors.consent.message}</p>
                          )}
                        </div>

                        <div className="flex items-center gap-3 pt-2">
                          <button
                            type="button"
                            onClick={goToPrevStep}
                            className="w-1/3 py-3.5 px-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-slate-300 text-xs font-medium transition-colors cursor-pointer"
                          >
                            ← Back
                          </button>
                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-2/3 py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/50 transition-all cursor-pointer"
                          >
                            {isSubmitting ? (
                              <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                <span>Submitting Inquiry...</span>
                              </>
                            ) : (
                              <>
                                <Send className="w-4 h-4" />
                                <span>Submit Project Inquiry</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <ScheduleCallModal
        isOpen={isConsultOpen}
        onClose={() => setIsConsultOpen(false)}
      />
    </div>
  );
}
