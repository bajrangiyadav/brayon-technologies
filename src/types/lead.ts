export const LEAD_STATUSES = [
  "New",
  "Contacted",
  "Qualified",
  "Proposal Sent",
  "Converted",
  "Lost",
] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number];

export interface LeadNoteEntry {
  id: string;
  text: string;
  createdAt: string;
  author: string;
}

export interface LeadRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  country: string;
  projectType: string;
  industry?: string;
  budget: string;
  timeline: string;
  message: string;
  preferredDate?: string;
  preferredTimeSlot?: string;
  meetingMode?: string;
  status: LeadStatus;
  adminNotes: string;
  noteHistory: LeadNoteEntry[];
  followUpDate: string | null;
  source: string;
  landingPage: string;
  referrer: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  consent: boolean;
  ip: string;
  userAgent: string;
  emailSent: boolean;
  whatsappNotified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface LeadStats {
  total: number;
  byStatus: Record<LeadStatus, number>;
  followUpsDue: number;
  convertedRate: number;
  thisWeek: number;
}

export const LEAD_STATUS_META: Record<
  LeadStatus,
  {
    label: string;
    bgClass: string;
    textClass: string;
    borderClass: string;
    dotClass: string;
  }
> = {
  New: {
    label: "New",
    bgClass: "bg-blue-500/15",
    textClass: "text-blue-300",
    borderClass: "border-blue-500/30",
    dotClass: "bg-blue-400",
  },
  Contacted: {
    label: "Contacted",
    bgClass: "bg-cyan-500/15",
    textClass: "text-cyan-300",
    borderClass: "border-cyan-500/30",
    dotClass: "bg-cyan-400",
  },
  Qualified: {
    label: "Qualified",
    bgClass: "bg-indigo-500/15",
    textClass: "text-indigo-300",
    borderClass: "border-indigo-500/30",
    dotClass: "bg-indigo-400",
  },
  "Proposal Sent": {
    label: "Proposal Sent",
    bgClass: "bg-amber-500/15",
    textClass: "text-amber-300",
    borderClass: "border-amber-500/30",
    dotClass: "bg-amber-400",
  },
  Converted: {
    label: "Converted",
    bgClass: "bg-emerald-500/15",
    textClass: "text-emerald-300",
    borderClass: "border-emerald-500/30",
    dotClass: "bg-emerald-400",
  },
  Lost: {
    label: "Lost",
    bgClass: "bg-slate-500/15",
    textClass: "text-slate-400",
    borderClass: "border-slate-500/30",
    dotClass: "bg-slate-400",
  },
};
