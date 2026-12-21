import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { isRequestAdminAuthenticated } from "@/lib/adminAuth";
import {
  computeLeadStats,
  createLead,
  findRecentDuplicateLead,
  getAllLeads,
  getStorageStatus,
  updateLead,
} from "@/lib/leadsStore";
import {
  buildClientWhatsAppUrl,
  getNotificationConfigStatus,
  sendLeadEmailNotification,
  sendLeadWhatsAppNotification,
} from "@/lib/notifications";

// Simple per-IP in-memory rate limiter (5 submissions / minute)
const rateBuckets = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 60 * 1000;

function isRateLimited(ip: string): boolean {
  if (!ip || ip === "unknown") return false;
  const now = Date.now();
  const bucket = rateBuckets.get(ip);
  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (bucket.count >= RATE_LIMIT_MAX) return true;
  bucket.count += 1;
  return false;
}

const LeadSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .max(120)
    .optional()
    .or(z.literal("")),
  company: z.string().trim().max(120).optional(),
  phone: z.string().trim().min(7, "Please enter a valid phone/WhatsApp number").max(30),
  country: z.string().trim().max(60).optional(),
  projectType: z.string().trim().min(1, "Project category is required").max(80),
  industry: z.string().trim().max(80).optional(),
  budget: z.string().trim().max(80).optional(),
  timeline: z.string().trim().max(80).optional(),
  message: z
    .string()
    .trim()
    .min(10, "Please share at least 10 characters about your project")
    .max(3000),
  preferredDate: z.string().trim().max(40).optional(),
  preferredTimeSlot: z.string().trim().max(40).optional(),
  meetingMode: z.string().trim().max(40).optional(),
  consent: z.boolean().refine((val) => val === true, "Consent is required"),
  source: z.string().trim().max(100).optional(),
  landingPage: z.string().trim().max(250).optional(),
  referrer: z.string().trim().max(350).optional(),
  utmSource: z.string().trim().max(100).optional(),
  utmMedium: z.string().trim().max(100).optional(),
  utmCampaign: z.string().trim().max(100).optional(),
  utmTerm: z.string().trim().max(100).optional(),
  utmContent: z.string().trim().max(100).optional(),
  createdAt: z.string().optional(),
  captchaToken: z.string().optional(),
  // Honeypot field — bots fill this; humans leave it blank
  website: z.string().max(200).optional(),
});

export async function GET(request: NextRequest) {
  if (!isRequestAdminAuthenticated(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const statusFilter = searchParams.get("status") || "";
    const categoryFilter = searchParams.get("category") || "";
    const query = (searchParams.get("q") || "").trim().toLowerCase();

    const allLeads = await getAllLeads();
    const stats = computeLeadStats(allLeads);

    const filtered = allLeads.filter((lead) => {
      if (statusFilter && statusFilter !== "All" && lead.status !== statusFilter) {
        return false;
      }
      if (
        categoryFilter &&
        categoryFilter !== "All" &&
        lead.projectType.toLowerCase() !== categoryFilter.toLowerCase()
      ) {
        return false;
      }
      if (query) {
        const haystack = [
          lead.id,
          lead.name,
          lead.email,
          lead.phone,
          lead.company,
          lead.projectType,
          lead.industry || "",
          lead.message,
          lead.adminNotes,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    return NextResponse.json({
      leads: filtered,
      stats,
      storage: getStorageStatus(),
      notifications: getNotificationConfigStatus(),
    });
  } catch (err: unknown) {
    console.error("[CRM GET ERROR]", err);
    return NextResponse.json(
      { error: "Failed to load leads." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const rawBody = await request.json();
    const validationResult = LeadSchema.safeParse(rawBody);

    if (!validationResult.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of validationResult.error.issues) {
        if (issue.path.length > 0) {
          fieldErrors[issue.path[0].toString()] = issue.message;
        }
      }

      return NextResponse.json(
        {
          error: "Validation failed. Please verify your inputs.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = validationResult.data;

    // Silently discard automated bot submissions filling the hidden honeypot
    if (data.website && data.website.trim().length > 0) {
      return NextResponse.json({
        success: true,
        leadId: "RECEIVED",
        message: "Your project enquiry has been received successfully.",
        emailSent: false,
        whatsappNotified: false,
      });
    }

    // Prevent accidental duplicate submissions within 2 minutes
    const duplicate = await findRecentDuplicateLead({
      phone: data.phone,
      email: data.email || "",
      projectType: data.projectType,
      message: data.message,
    });

    if (duplicate) {
      return NextResponse.json({
        success: true,
        leadId: duplicate.id,
        duplicate: true,
        message: "Your inquiry was already received.",
        emailSent: duplicate.emailSent,
        whatsappNotified: duplicate.whatsappNotified,
        whatsappUrl: buildClientWhatsAppUrl({
          id: duplicate.id,
          name: duplicate.name,
          phone: duplicate.phone,
          email: duplicate.email,
          company: duplicate.company,
          projectType: duplicate.projectType,
          industry: duplicate.industry,
          budget: duplicate.budget,
          timeline: duplicate.timeline,
          message: duplicate.message,
          preferredDate: duplicate.preferredDate,
          preferredTimeSlot: duplicate.preferredTimeSlot,
          meetingMode: duplicate.meetingMode,
        }),
      });
    }

    const userAgent = request.headers.get("user-agent") || "unknown";

    const lead = await createLead({
      name: data.name,
      email: data.email || "",
      phone: data.phone,
      company: data.company || "",
      country: data.country || "India",
      projectType: data.projectType,
      industry: data.industry,
      budget: data.budget || "Not specified",
      timeline: data.timeline || "Not specified",
      message: data.message,
      preferredDate: data.preferredDate,
      preferredTimeSlot: data.preferredTimeSlot,
      meetingMode: data.meetingMode,
      source: data.source || "website_form",
      landingPage: data.landingPage || "/",
      referrer: data.referrer || "direct",
      utmSource: data.utmSource,
      utmMedium: data.utmMedium,
      utmCampaign: data.utmCampaign,
      utmTerm: data.utmTerm,
      utmContent: data.utmContent,
      consent: data.consent,
      ip,
      userAgent,
      emailSent: false,
      whatsappNotified: false,
    });

    const [emailSent, whatsappNotified] = await Promise.all([
      sendLeadEmailNotification(lead),
      sendLeadWhatsAppNotification(lead),
    ]);

    if (emailSent || whatsappNotified) {
      await updateLead(lead.id, { emailSent, whatsappNotified });
    }

    const whatsappUrl = buildClientWhatsAppUrl({
      id: lead.id,
      name: lead.name,
      phone: lead.phone,
      email: lead.email,
      company: lead.company,
      projectType: lead.projectType,
      industry: lead.industry,
      budget: lead.budget,
      timeline: lead.timeline,
      message: lead.message,
      preferredDate: lead.preferredDate,
      preferredTimeSlot: lead.preferredTimeSlot,
      meetingMode: lead.meetingMode,
    });

    return NextResponse.json({
      success: true,
      leadId: lead.id,
      message: "Your project enquiry has been received successfully.",
      emailSent,
      whatsappNotified,
      whatsappUrl,
    });
  } catch (err: unknown) {
    console.error("[CRM API ERROR]", err);
    const errorMessage = err instanceof Error ? err.message : "Failed to process lead";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
