import { NextRequest, NextResponse } from "next/server";
import { createLead, updateLead } from "@/lib/leadsStore";
import {
  buildClientWhatsAppUrl,
  sendLeadEmailNotification,
  sendLeadWhatsAppNotification,
} from "@/lib/notifications";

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

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { name, email, phone, company, service, budget, timeline, details, website } = body;

    // Silently discard automated spam bots filling the honeypot field
    if (typeof website === "string" && website.trim().length > 0) {
      return NextResponse.json({
        success: true,
        leadId: "RECEIVED",
        message: "Lead recorded successfully",
        emailSent: false,
        whatsappNotified: false,
      });
    }

    if (!name || typeof name !== "string" || name.trim().length === 0) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }

    if (
      !email ||
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      return NextResponse.json(
        { error: "A valid email address is required" },
        { status: 400 }
      );
    }

    const lead = await createLead({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: typeof phone === "string" ? phone.trim() : "",
      company: (company || "").trim() || "Not specified",
      projectType: service || "Web & SaaS Development",
      budget: budget || "Not specified",
      timeline: timeline || "Not specified",
      message: (details || "").trim() || "No additional details provided",
      source: "legacy_contact_api",
      consent: true,
      ip: request.headers.get("x-forwarded-for") || "unknown",
      userAgent: request.headers.get("user-agent") || "unknown",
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
      budget: lead.budget,
      timeline: lead.timeline,
      message: lead.message,
    });

    return NextResponse.json({
      success: true,
      leadId: lead.id,
      message: "Lead recorded successfully",
      emailSent,
      whatsappNotified,
      whatsappUrl,
      lead,
    });
  } catch (err: unknown) {
    console.error("[BRAYON API ERROR]", err);
    const errorMessage =
      err instanceof Error ? err.message : "Failed to process inquiry";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
