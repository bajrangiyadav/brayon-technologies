import fs from "fs";
import path from "path";
import crypto from "crypto";
import { LEAD_STATUSES, LeadNoteEntry, LeadRecord, LeadStats, LeadStatus } from "@/types/lead";

const DATA_DIR = path.join(process.cwd(), "data");
const LEADS_FILE_PATH = path.join(DATA_DIR, "leads.json");

// Optional remote persistence (e.g., Upstash Redis REST API) for serverless Vercel deployments
const UPSTASH_URL = process.env.UPSTASH_REDIS_REST_URL?.replace(/\/$/, "");
const UPSTASH_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;
const UPSTASH_KEY = process.env.LEADS_STORAGE_KEY || "brayon:leads:v1";

// In-memory fallback when filesystem is read-only (serverless without KV configured)
let memoryFallbackLeads: LeadRecord[] | null = null;

export interface StorageStatus {
  mode: "upstash-redis" | "local-json" | "memory-fallback";
  persistent: boolean;
  label: string;
}

export function getStorageStatus(): StorageStatus {
  if (UPSTASH_URL && UPSTASH_TOKEN) {
    return {
      mode: "upstash-redis",
      persistent: true,
      label: "Cloud Redis (Upstash)",
    };
  }
  if (process.env.VERCEL && memoryFallbackLeads !== null) {
    return {
      mode: "memory-fallback",
      persistent: false,
      label: "Serverless Memory (configure Upstash Redis for permanent cloud storage)",
    };
  }
  return {
    mode: "local-json",
    persistent: true,
    label: "Local JSON Database (data/leads.json)",
  };
}

function normalizeStatus(raw: unknown): LeadStatus {
  if (typeof raw === "string" && (LEAD_STATUSES as readonly string[]).includes(raw)) {
    return raw as LeadStatus;
  }
  return "New";
}

function normalizeLead(raw: Record<string, unknown>): LeadRecord {
  const createdAt =
    typeof raw.createdAt === "string" && raw.createdAt
      ? raw.createdAt
      : typeof raw.receivedAt === "string" && raw.receivedAt
      ? raw.receivedAt
      : typeof raw.timestamp === "string" && raw.timestamp
      ? raw.timestamp
      : new Date().toISOString();

  const updatedAt =
    typeof raw.updatedAt === "string" && raw.updatedAt ? raw.updatedAt : createdAt;

  const projectType =
    typeof raw.projectType === "string" && raw.projectType
      ? raw.projectType
      : typeof raw.service === "string" && raw.service
      ? raw.service
      : "Custom Software";

  const message =
    typeof raw.message === "string" && raw.message
      ? raw.message
      : typeof raw.details === "string" && raw.details
      ? raw.details
      : "No project requirements provided.";

  const noteHistory: LeadNoteEntry[] = Array.isArray(raw.noteHistory)
    ? raw.noteHistory.filter(
        (n): n is LeadNoteEntry =>
          typeof n === "object" && n !== null && typeof (n as LeadNoteEntry).text === "string"
      )
    : [];

  return {
    id:
      typeof raw.id === "string" && raw.id
        ? raw.id
        : `LEAD-${Date.now()}-${crypto.randomBytes(2).toString("hex").toUpperCase()}`,
    name: typeof raw.name === "string" ? raw.name.trim() : "Unknown",
    email: typeof raw.email === "string" ? raw.email.trim().toLowerCase() : "",
    phone: typeof raw.phone === "string" ? raw.phone.trim() : "",
    company:
      typeof raw.company === "string" && raw.company.trim()
        ? raw.company.trim()
        : "Not specified",
    country: typeof raw.country === "string" && raw.country ? raw.country : "India",
    projectType,
    industry: typeof raw.industry === "string" ? raw.industry : undefined,
    budget:
      typeof raw.budget === "string" && raw.budget ? raw.budget : "Not specified",
    timeline:
      typeof raw.timeline === "string" && raw.timeline ? raw.timeline : "Not specified",
    message,
    preferredDate:
      typeof raw.preferredDate === "string" ? raw.preferredDate : undefined,
    preferredTimeSlot:
      typeof raw.preferredTimeSlot === "string" ? raw.preferredTimeSlot : undefined,
    meetingMode: typeof raw.meetingMode === "string" ? raw.meetingMode : undefined,
    status: normalizeStatus(raw.status),
    adminNotes: typeof raw.adminNotes === "string" ? raw.adminNotes : "",
    noteHistory,
    followUpDate:
      typeof raw.followUpDate === "string" && raw.followUpDate.trim()
        ? raw.followUpDate.trim()
        : null,
    source: typeof raw.source === "string" && raw.source ? raw.source : "website_form",
    landingPage: typeof raw.landingPage === "string" ? raw.landingPage : "/",
    referrer: typeof raw.referrer === "string" ? raw.referrer : "direct",
    utmSource: typeof raw.utmSource === "string" ? raw.utmSource : undefined,
    utmMedium: typeof raw.utmMedium === "string" ? raw.utmMedium : undefined,
    utmCampaign: typeof raw.utmCampaign === "string" ? raw.utmCampaign : undefined,
    utmTerm: typeof raw.utmTerm === "string" ? raw.utmTerm : undefined,
    utmContent: typeof raw.utmContent === "string" ? raw.utmContent : undefined,
    consent: raw.consent !== false,
    ip: typeof raw.ip === "string" ? raw.ip : "unknown",
    userAgent: typeof raw.userAgent === "string" ? raw.userAgent : "unknown",
    emailSent: Boolean(raw.emailSent),
    whatsappNotified: Boolean(raw.whatsappNotified),
    createdAt,
    updatedAt,
  };
}

async function readFromUpstash(): Promise<LeadRecord[] | null> {
  if (!UPSTASH_URL || !UPSTASH_TOKEN) return null;
  try {
    const res = await fetch(`${UPSTASH_URL}/get/${encodeURIComponent(UPSTASH_KEY)}`, {
      headers: { Authorization: `Bearer ${UPSTASH_TOKEN}` },
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { result?: string | null };
    if (!data.result) return [];
    const parsed = JSON.parse(data.result);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item) => normalizeLead(item as Record<string, unknown>));
  } catch (err) {
    console.error("[LEADS STORE] Upstash read error:", err);
    return null;
  }
}

async function writeToUpstash(leads: LeadRecord[]): Promise<boolean> {
  if (!UPSTASH_URL || !UPSTASH_TOKEN) return false;
  try {
    const res = await fetch(`${UPSTASH_URL}/set/${encodeURIComponent(UPSTASH_KEY)}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${UPSTASH_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(JSON.stringify(leads)),
    });
    return res.ok;
  } catch (err) {
    console.error("[LEADS STORE] Upstash write error:", err);
    return false;
  }
}

function readFromLocalFile(): LeadRecord[] {
  try {
    if (!fs.existsSync(LEADS_FILE_PATH)) {
      return [];
    }
    const content = fs.readFileSync(LEADS_FILE_PATH, "utf8");
    const parsed = JSON.parse(content);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item) => normalizeLead(item as Record<string, unknown>));
  } catch (err) {
    console.error("[LEADS STORE] Local file read error:", err);
    return memoryFallbackLeads ? [...memoryFallbackLeads] : [];
  }
}

function writeToLocalFile(leads: LeadRecord[]): boolean {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const tmpFile = `${LEADS_FILE_PATH}.tmp`;
    fs.writeFileSync(tmpFile, JSON.stringify(leads, null, 2), "utf8");
    fs.renameSync(tmpFile, LEADS_FILE_PATH);
    return true;
  } catch (err) {
    console.error("[LEADS STORE] Local file write error (falling back to memory):", err);
    memoryFallbackLeads = [...leads];
    return false;
  }
}

export async function getAllLeads(): Promise<LeadRecord[]> {
  if (UPSTASH_URL && UPSTASH_TOKEN) {
    const remote = await readFromUpstash();
    if (remote !== null) {
      return remote.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    }
  }
  const leads =
    memoryFallbackLeads !== null ? [...memoryFallbackLeads] : readFromLocalFile();
  return leads.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

async function saveAllLeads(leads: LeadRecord[]): Promise<void> {
  if (UPSTASH_URL && UPSTASH_TOKEN) {
    const ok = await writeToUpstash(leads);
    if (ok) return;
  }
  writeToLocalFile(leads);
}

export async function getLeadById(id: string): Promise<LeadRecord | null> {
  const leads = await getAllLeads();
  return leads.find((l) => l.id === id) ?? null;
}

export async function findRecentDuplicateLead(params: {
  phone: string;
  email?: string;
  projectType: string;
  message: string;
  windowMs?: number;
}): Promise<LeadRecord | null> {
  const windowMs = params.windowMs ?? 2 * 60 * 1000; // 2 minutes
  const cutoff = Date.now() - windowMs;
  const normalizedPhone = params.phone.replace(/[^\d]/g, "");
  const normalizedEmail = (params.email || "").trim().toLowerCase();
  const normalizedMessage = params.message.trim().toLowerCase();

  const leads = await getAllLeads();
  return (
    leads.find((lead) => {
      const createdMs = new Date(lead.createdAt).getTime();
      if (Number.isNaN(createdMs) || createdMs < cutoff) return false;
      const samePhone =
        normalizedPhone.length >= 7 &&
        lead.phone.replace(/[^\d]/g, "") === normalizedPhone;
      const sameEmail =
        normalizedEmail.length > 0 && lead.email.toLowerCase() === normalizedEmail;
      return (
        (samePhone || sameEmail) &&
        lead.projectType.toLowerCase() === params.projectType.toLowerCase() &&
        lead.message.trim().toLowerCase() === normalizedMessage
      );
    }) ?? null
  );
}

export interface CreateLeadInput {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  country?: string;
  projectType: string;
  industry?: string;
  budget?: string;
  timeline?: string;
  message: string;
  preferredDate?: string;
  preferredTimeSlot?: string;
  meetingMode?: string;
  source?: string;
  landingPage?: string;
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  consent: boolean;
  ip?: string;
  userAgent?: string;
  emailSent?: boolean;
  whatsappNotified?: boolean;
}

export async function createLead(input: CreateLeadInput): Promise<LeadRecord> {
  const leads = await getAllLeads();
  const now = new Date().toISOString();
  const shortSuffix = crypto.randomBytes(2).toString("hex").toUpperCase();
  const leadId = `LEAD-${Date.now()}-${shortSuffix}`;

  const record = normalizeLead({
    id: leadId,
    ...input,
    status: "New",
    adminNotes: "",
    noteHistory: [],
    followUpDate: null,
    createdAt: now,
    updatedAt: now,
  });

  leads.unshift(record);
  await saveAllLeads(leads);
  return record;
}

export interface UpdateLeadInput {
  status?: LeadStatus;
  adminNotes?: string;
  addNote?: string;
  followUpDate?: string | null;
  emailSent?: boolean;
  whatsappNotified?: boolean;
}

export async function updateLead(
  id: string,
  patch: UpdateLeadInput
): Promise<LeadRecord | null> {
  const leads = await getAllLeads();
  const idx = leads.findIndex((l) => l.id === id);
  if (idx === -1) return null;

  const existing = leads[idx];
  const now = new Date().toISOString();
  const noteHistory = [...existing.noteHistory];

  if (patch.addNote && patch.addNote.trim()) {
    noteHistory.unshift({
      id: `NOTE-${Date.now()}`,
      text: patch.addNote.trim(),
      createdAt: now,
      author: "Admin",
    });
  }

  const updated: LeadRecord = {
    ...existing,
    status: patch.status ? normalizeStatus(patch.status) : existing.status,
    adminNotes:
      patch.adminNotes !== undefined ? patch.adminNotes : existing.adminNotes,
    followUpDate:
      patch.followUpDate !== undefined
        ? patch.followUpDate && patch.followUpDate.trim()
          ? patch.followUpDate.trim()
          : null
        : existing.followUpDate,
    emailSent:
      patch.emailSent !== undefined ? patch.emailSent : existing.emailSent,
    whatsappNotified:
      patch.whatsappNotified !== undefined
        ? patch.whatsappNotified
        : existing.whatsappNotified,
    noteHistory,
    updatedAt: now,
  };

  leads[idx] = updated;
  await saveAllLeads(leads);
  return updated;
}

export async function deleteLead(id: string): Promise<boolean> {
  const leads = await getAllLeads();
  const next = leads.filter((l) => l.id !== id);
  if (next.length === leads.length) return false;
  await saveAllLeads(next);
  return true;
}

export function computeLeadStats(leads: LeadRecord[]): LeadStats {
  const byStatus: Record<LeadStatus, number> = {
    New: 0,
    Contacted: 0,
    Qualified: 0,
    "Proposal Sent": 0,
    Converted: 0,
    Lost: 0,
  };

  const todayStr = new Date().toISOString().slice(0, 10);
  const weekAgoMs = Date.now() - 7 * 24 * 60 * 60 * 1000;
  let followUpsDue = 0;
  let thisWeek = 0;

  for (const lead of leads) {
    byStatus[lead.status] = (byStatus[lead.status] || 0) + 1;

    if (
      lead.followUpDate &&
      lead.followUpDate.slice(0, 10) <= todayStr &&
      lead.status !== "Converted" &&
      lead.status !== "Lost"
    ) {
      followUpsDue += 1;
    }

    if (new Date(lead.createdAt).getTime() >= weekAgoMs) {
      thisWeek += 1;
    }
  }

  const total = leads.length;
  const convertedRate =
    total > 0 ? Math.round((byStatus.Converted / total) * 1000) / 10 : 0;

  return {
    total,
    byStatus,
    followUpsDue,
    convertedRate,
    thisWeek,
  };
}
