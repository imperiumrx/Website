import { NextResponse } from "next/server";
import { adminCookie, adminEnabled, createAdminSession, verifyAdminToken } from "@/lib/admin-auth";
import { clientKey, rateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  if (!rateLimit(`admin-login:${clientKey(request)}`, 8, 10 * 60 * 1000)) {
    return NextResponse.json({ ok: false, error: "Too many attempts." }, { status: 429 });
  }

  if (!adminEnabled()) {
    return NextResponse.json({ ok: false, error: "Editor access is not configured." }, { status: 503 });
  }

  let body: { token?: unknown };
  try {
    body = (await request.json()) as { token?: unknown };
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  if (typeof body.token !== "string" || !verifyAdminToken(body.token)) {
    return NextResponse.json({ ok: false, error: "Invalid editor token." }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set({
    name: adminCookie.name,
    value: createAdminSession(),
    httpOnly: true,
    sameSite: "lax",
    secure: adminCookie.secure,
    path: "/",
    maxAge: adminCookie.maxAge,
  });
  return response;
}
