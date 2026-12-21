import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { isRequestAdminAuthenticated } from "@/lib/adminAuth";
import { deleteLead, getLeadById, updateLead } from "@/lib/leadsStore";
import { LEAD_STATUSES } from "@/types/lead";

interface RouteContext {
  params: Promise<{ id: string }>;
}

const UpdateLeadSchema = z.object({
  status: z.enum(LEAD_STATUSES).optional(),
  adminNotes: z.string().max(5000).optional(),
  addNote: z.string().max(2000).optional(),
  followUpDate: z.string().max(40).nullable().optional(),
});

export async function GET(request: NextRequest, context: RouteContext) {
  if (!isRequestAdminAuthenticated(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const lead = await getLeadById(id);
  if (!lead) {
    return NextResponse.json({ error: "Lead not found" }, { status: 404 });
  }
  return NextResponse.json({ lead });
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  if (!isRequestAdminAuthenticated(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const rawBody = await request.json();
    const parsed = UpdateLeadSchema.safeParse(rawBody);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid update payload", issues: parsed.error.issues },
        { status: 400 }
      );
    }

    const updated = await updateLead(id, parsed.data);
    if (!updated) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, lead: updated });
  } catch (err) {
    console.error("[CRM PATCH ERROR]", err);
    return NextResponse.json(
      { error: "Failed to update lead." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  if (!isRequestAdminAuthenticated(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const removed = await deleteLead(id);
    if (!removed) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[CRM DELETE ERROR]", err);
    return NextResponse.json(
      { error: "Failed to delete lead." },
      { status: 500 }
    );
  }
}
