import nodemailer from "nodemailer";
import { LeadRecord } from "@/types/lead";
import { SITE_URL, COMPANY_INFO } from "@/utils/siteConfig";

const rawWhatsappDigits = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/[^\d]/g, "");
export const BUSINESS_WHATSAPP_NUMBER =
  rawWhatsappDigits.length >= 10 ? rawWhatsappDigits : "917385121432";

export function getNotificationConfigStatus() {
  const emailConfigured = Boolean(
    (process.env.GMAIL_USER || process.env.SMTP_USER) &&
      (process.env.GMAIL_APP_PASSWORD || process.env.SMTP_PASS)
  );
  const whatsappCloudConfigured = Boolean(
    process.env.WHATSAPP_CLOUD_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID
  );
  const whatsappWebhookConfigured = Boolean(process.env.WHATSAPP_WEBHOOK_URL);

  return {
    emailConfigured,
    whatsappConfigured: whatsappCloudConfigured || whatsappWebhookConfigured,
    whatsappMode: whatsappCloudConfigured
      ? "cloud-api"
      : whatsappWebhookConfigured
      ? "webhook"
      : "wa-link-only",
  };
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function buildClientWhatsAppUrl(lead: {
  id?: string;
  name: string;
  phone?: string;
  email?: string;
  company?: string;
  projectType: string;
  industry?: string;
  budget?: string;
  timeline?: string;
  message: string;
  preferredDate?: string;
  preferredTimeSlot?: string;
  meetingMode?: string;
}): string {
  const lines = [
    "Hi BRAYON Technologies, I submitted a project inquiry!",
    lead.id ? `*Ref ID:* ${lead.id}` : null,
    `*Name:* ${lead.name}`,
    lead.company && lead.company !== "Not specified" ? `*Business:* ${lead.company}` : null,
    lead.phone ? `*Phone:* ${lead.phone}` : null,
    lead.email ? `*Email:* ${lead.email}` : null,
    `*Category:* ${lead.projectType}`,
    lead.industry ? `*Industry:* ${lead.industry}` : null,
    lead.budget ? `*Budget:* ${lead.budget}` : null,
    lead.timeline ? `*Timeline:* ${lead.timeline}` : null,
    lead.preferredDate
      ? `*Consultation:* ${lead.preferredDate}${lead.preferredTimeSlot ? ` at ${lead.preferredTimeSlot}` : ""}${lead.meetingMode ? ` (${lead.meetingMode})` : ""}`
      : null,
    `*Requirements:* ${lead.message}`,
  ].filter(Boolean);

  return `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function buildAdminFollowUpWhatsAppUrl(lead: LeadRecord): string {
  const cleanPhone = (lead.phone || "").replace(/[^\d]/g, "");
  const target = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
  const text = `Hi ${lead.name}, thank you for contacting BRAYON Technologies regarding *${lead.projectType}* (Ref: ${lead.id}). I am Bajrangi Yadav, Founder & Solutions Architect. When is a convenient time for a quick discussion?`;
  return target
    ? `https://wa.me/${target}?text=${encodeURIComponent(text)}`
    : `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export async function sendLeadEmailNotification(lead: LeadRecord): Promise<boolean> {
  const smtpUser = process.env.SMTP_USER || process.env.GMAIL_USER;
  const smtpPass = process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD;
  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const smtpSecure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : smtpPort === 465;
  const recipient = process.env.NOTIFICATION_EMAIL || COMPANY_INFO.founder.email;

  if (!smtpUser || !smtpPass || !recipient) {
    return false;
  }

  try {
    const transporter = smtpHost
      ? nodemailer.createTransport({
          host: smtpHost,
          port: smtpPort,
          secure: smtpSecure,
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        })
      : nodemailer.createTransport({
          service: "gmail",
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

    const whatsappUrl = buildAdminFollowUpWhatsAppUrl(lead);
    const siteUrl = SITE_URL;

    const isConsultation = Boolean(lead.preferredDate);
    const subjectPrefix = isConsultation ? "[CONSULTATION BOOKED]" : "[NEW LEAD]";

    const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; background: #070b19; color: #e2e8f0; margin: 0; padding: 24px; }
    .card { max-width: 620px; margin: 0 auto; background: #0d1322; border: 1px solid #1e293b; border-radius: 16px; padding: 28px; }
    .badge { display: inline-block; background: #2563eb25; color: #93c5fd; border: 1px solid #3b82f650; border-radius: 999px; padding: 4px 12px; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; }
    h1 { color: #ffffff; font-size: 22px; margin: 14px 0 6px; }
    table { width: 100%; border-collapse: collapse; margin-top: 18px; background: #070c17; border-radius: 12px; overflow: hidden; border: 1px solid #1e293b; }
    td { padding: 11px 14px; border-bottom: 1px solid #1e293b; font-size: 13px; vertical-align: top; }
    td.label { width: 150px; color: #94a3b8; font-weight: 600; }
    td.val { color: #f8fafc; }
    .actions { margin-top: 22px; }
    .btn { display: inline-block; padding: 11px 18px; border-radius: 10px; font-size: 13px; font-weight: 600; text-decoration: none; margin-right: 8px; margin-bottom: 8px; }
    .btn-blue { background: #2563eb; color: #ffffff !important; }
    .btn-green { background: #16a34a; color: #ffffff !important; }
    .btn-slate { background: #1e293b; color: #e2e8f0 !important; }
    .footer { margin-top: 24px; padding-top: 14px; border-top: 1px solid #1e293b; font-size: 11px; color: #64748b; }
  </style>
</head>
<body>
  <div class="card">
    <div class="badge">${isConsultation ? "Free Consultation Request" : "New Project Inquiry"}</div>
    <h1>${escapeHtml(lead.projectType)} — ${escapeHtml(lead.name)}</h1>
    <p style="margin:0;color:#94a3b8;font-size:13px;">Ref ID: <strong style="color:#fff;">${escapeHtml(lead.id)}</strong> · Source: ${escapeHtml(lead.source)}</p>
    <table>
      <tr><td class="label">Name</td><td class="val">${escapeHtml(lead.name)}</td></tr>
      <tr><td class="label">Business / Company</td><td class="val">${escapeHtml(lead.company)}</td></tr>
      <tr><td class="label">Phone / WhatsApp</td><td class="val">${escapeHtml(lead.phone || "Not specified")}</td></tr>
      <tr><td class="label">Email</td><td class="val">${escapeHtml(lead.email || "Not specified")}</td></tr>
      <tr><td class="label">Category</td><td class="val">${escapeHtml(lead.projectType)}</td></tr>
      ${lead.industry ? `<tr><td class="label">Industry</td><td class="val">${escapeHtml(lead.industry)}</td></tr>` : ""}
      <tr><td class="label">Budget Range</td><td class="val" style="color:#34d399;font-weight:700;">${escapeHtml(lead.budget)}</td></tr>
      <tr><td class="label">Expected Timeline</td><td class="val">${escapeHtml(lead.timeline)}</td></tr>
      ${lead.preferredDate ? `<tr><td class="label">Preferred Slot</td><td class="val">${escapeHtml(lead.preferredDate)} ${escapeHtml(lead.preferredTimeSlot || "")} (${escapeHtml(lead.meetingMode || "Google Meet")})</td></tr>` : ""}
      <tr><td class="label">Requirements</td><td class="val" style="white-space:pre-wrap;line-height:1.5;">${escapeHtml(lead.message)}</td></tr>
      <tr><td class="label">Landing Page</td><td class="val">${escapeHtml(lead.landingPage)}</td></tr>
    </table>
    <div class="actions">
      ${lead.email ? `<a href="mailto:${encodeURIComponent(lead.email)}?subject=${encodeURIComponent(`Re: BRAYON Technologies Inquiry (${lead.id})`)}" class="btn btn-blue">Reply via Email</a>` : ""}
      <a href="${whatsappUrl}" class="btn btn-green">Message on WhatsApp</a>
      <a href="${siteUrl}/admin" class="btn btn-slate">Open Admin Panel</a>
    </div>
    <div class="footer">
      BRAYON Technologies CRM · Captured at ${escapeHtml(lead.createdAt)}
    </div>
  </div>
</body>
</html>`;

    await transporter.sendMail({
      from: `"BRAYON CRM" <${smtpUser}>`,
      to: recipient,
      replyTo: lead.email || undefined,
      subject: `${subjectPrefix} ${lead.projectType} — ${lead.name}${lead.company !== "Not specified" ? ` (${lead.company})` : ""}`,
      html,
    });

    return true;
  } catch (err) {
    console.error("[NOTIFICATION] Email dispatch failed:", err);
    return false;
  }
}

export async function sendLeadWhatsAppNotification(lead: LeadRecord): Promise<boolean> {
  const token = process.env.WHATSAPP_CLOUD_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const adminRecipient = (process.env.WHATSAPP_ADMIN_RECIPIENT || BUSINESS_WHATSAPP_NUMBER).replace(
    /[^\d]/g,
    ""
  );

  // Option 1: Official Meta WhatsApp Business Cloud API
  if (token && phoneNumberId && adminRecipient) {
    try {
      const bodyText = [
        `New BRAYON Lead: ${lead.id}`,
        `Name: ${lead.name}`,
        `Business: ${lead.company}`,
        `Phone: ${lead.phone || "N/A"}`,
        `Email: ${lead.email || "N/A"}`,
        `Category: ${lead.projectType}`,
        `Budget: ${lead.budget}`,
        `Timeline: ${lead.timeline}`,
        lead.preferredDate
          ? `Slot: ${lead.preferredDate} ${lead.preferredTimeSlot || ""}`
          : null,
        `Brief: ${lead.message.slice(0, 300)}`,
      ]
        .filter(Boolean)
        .join("\n");

      const res = await fetch(
        `https://graph.facebook.com/v20.0/${encodeURIComponent(phoneNumberId)}/messages`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            messaging_product: "whatsapp",
            to: adminRecipient,
            type: "text",
            text: { body: bodyText },
          }),
        }
      );

      if (res.ok) return true;
      console.error("[NOTIFICATION] WhatsApp Cloud API failed:", res.status, await res.text());
    } catch (err) {
      console.error("[NOTIFICATION] WhatsApp Cloud API error:", err);
    }
  }

  // Option 2: Generic Webhook (Zapier / Make / n8n / Interakt / Wati)
  const webhookUrl = process.env.WHATSAPP_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event: "lead.created",
          lead,
          whatsappFollowUpUrl: buildAdminFollowUpWhatsAppUrl(lead),
        }),
      });
      return res.ok;
    } catch (err) {
      console.error("[NOTIFICATION] WhatsApp webhook error:", err);
    }
  }

  return false;
}
