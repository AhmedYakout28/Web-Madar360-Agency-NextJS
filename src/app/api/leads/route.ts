import { NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/auth";
import { createLead, listLeads } from "@/lib/db";
import type { LeadSource } from "@/data/types";

export async function GET() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const leads = listLeads();
  return NextResponse.json({ leads });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      phone?: string;
      email?: string;
      company?: string;
      industry?: string;
      budget?: string;
      source?: LeadSource;
      services?: string[];
      message?: string;
      auditScore?: number;
      estimatedMonthlyEgp?: number;
    };

    if (!body.name || !body.name.trim() || !body.phone || !body.phone.trim()) {
      return NextResponse.json(
        { error: "Name and phone number are required." },
        { status: 400 }
      );
    }

    const lead = createLead({
      name: body.name,
      phone: body.phone,
      email: body.email,
      company: body.company,
      industry: body.industry,
      budget: body.budget,
      source: body.source,
      services: body.services,
      message: body.message,
      auditScore: body.auditScore,
      estimatedMonthlyEgp: body.estimatedMonthlyEgp,
    });

    return NextResponse.json({ ok: true, lead }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}
