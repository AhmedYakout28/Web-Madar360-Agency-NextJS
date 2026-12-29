import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  DEMO_ADMIN_EMAIL,
  DEMO_ADMIN_PASSWORD,
} from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email?: string; password?: string };
    if (
      body.email?.trim().toLowerCase() === DEMO_ADMIN_EMAIL.toLowerCase() &&
      body.password === DEMO_ADMIN_PASSWORD
    ) {
      const token = createSessionToken(DEMO_ADMIN_EMAIL);
      const response = NextResponse.json({ ok: true, email: DEMO_ADMIN_EMAIL });
      response.cookies.set(ADMIN_COOKIE_NAME, token, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
      return response;
    }

    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
