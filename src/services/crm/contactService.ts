import { apiClient } from "../api/apiClient";
import { assembleLeadTrackingMetadata } from "@/utils/tracking";

export interface ContactFormData {
  name: string;
  company?: string;
  email?: string;
  phone: string;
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
  consent: boolean;
  captchaToken?: string;
  website?: string;
}

export interface LeadPayload {
  name: string;
  company?: string;
  email?: string;
  phone: string;
  country?: string;
  projectType: string;
  industry?: string;
  budget?: string;
  timeline?: string;
  message: string;
  preferredDate?: string;
  preferredTimeSlot?: string;
  meetingMode?: string;
  consent: boolean;
  source: string;
  landingPage: string;
  referrer: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  createdAt: string;
  captchaToken?: string;
  website?: string;
}

export interface LeadSubmissionResponse {
  success: boolean;
  leadId: string;
  message: string;
  emailSent?: boolean;
  whatsappNotified?: boolean;
  whatsappUrl?: string;
}

export async function submitLead(formData: ContactFormData): Promise<LeadSubmissionResponse> {
  const tracking = assembleLeadTrackingMetadata();

  const payload: LeadPayload = {
    name: formData.name.trim(),
    company: formData.company?.trim(),
    email: formData.email?.trim().toLowerCase() || "",
    phone: formData.phone.trim(),
    country: formData.country?.trim() || "India",
    projectType: formData.projectType,
    industry: formData.industry?.trim() || undefined,
    budget: formData.budget || "Not sure yet",
    timeline: formData.timeline || "Within 1 month",
    message: formData.message.trim(),
    preferredDate: formData.preferredDate,
    preferredTimeSlot: formData.preferredTimeSlot,
    meetingMode: formData.meetingMode,
    consent: formData.consent,
    captchaToken: formData.captchaToken,
    website: formData.website,
    ...tracking,
    source: formData.source || tracking.source || "website_form",
  };

  return await apiClient<LeadSubmissionResponse>("/api/leads", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
