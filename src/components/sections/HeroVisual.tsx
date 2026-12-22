import React from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight, ShieldCheck, Clock, Code2 } from "lucide-react";

const DELIVERY_PILLARS = [
  {
    icon: Code2,
    title: "100% Code & IP Ownership",
    description:
      "Private Git repository, database schemas, and hosting stay in your company's name — zero vendor lock-in.",
  },
  {
    icon: Clock,
    title: "Clear Milestone Schedule",
    description:
      "Weekly working staging previews with fixed scope checkpoints so you see progress before launch.",
  },
  {
    icon: ShieldCheck,
    title: "Direct Founder Oversight",
    description:
      "Work directly with Solutions Architect Bajrangi Yadav from planning through post-launch support.",
  },
];

const QUICK_OUTCOMES = [
  "Websites, online stores & customer portals",
  "Custom CRM, ERP, billing & inventory software",
  "Android & iOS mobile apps for customers or staff",
  "WhatsApp, payment & workflow automation",
];

export function HeroVisual() {
  return (
    <div className="w-full max-w-xl mx-auto rounded-2xl border border-white/[0.1] bg-[#0b1222]/90 shadow-2xl shadow-black/40 overflow-hidden text-left">
      <div className="px-6 py-4 border-b border-white/[0.08] flex items-center justify-between">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-blue-400">
            How BRAYON Delivers
          </p>
          <p className="text-xs text-slate-400 mt-0.5">
            Transparent engineering built for business owners
          </p>
        </div>
        <Link
          href="/process"
          className="text-xs font-medium text-blue-400 hover:text-blue-300 inline-flex items-center gap-1 transition-colors"
        >
          <span>Our Process</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="p-5 sm:p-6 space-y-4">
        <div className="space-y-3.5">
          {DELIVERY_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#070b16] border border-white/[0.06]"
              >
                <div className="w-9 h-9 rounded-lg bg-blue-600/15 border border-blue-500/25 flex items-center justify-center text-blue-400 shrink-0 mt-0.5">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-white">{item.title}</h2>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="pt-4 border-t border-white/[0.08]">
          <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2.5">
            What We Build
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {QUICK_OUTCOMES.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2 text-xs text-slate-200 leading-snug"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default HeroVisual;
