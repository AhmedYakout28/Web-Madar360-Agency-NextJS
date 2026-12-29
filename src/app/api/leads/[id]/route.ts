import { NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/auth";
import { deleteLeadRecord, updateLeadRecord } from "@/lib/db";
import type { LeadStatus } from "@/data/types";

const ALLOWED_STATUSES: LeadStatus[] = ["new", "contacted", "proposal_sent", "won", "archived"];

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  try {
    const body = (await request.json()) as { status?: LeadStatus; notes?: string };
    if (body.status && !ALLOWED_STATUSES.includes(body.status)) {
      return NextResponse.json({ error: "Invalid status value" }, { status: 400 });
    }
    const updated = updateLeadRecord(id, {
      status: body.status,
      notes: body.notes,
    });
    if (!updated) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    }
    return NextResponse.json({ ok: true, lead: updated });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const removed = deleteLeadRecord(id);
  if (!removed) {
    return NextResponse.json({ error: "Lead not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
