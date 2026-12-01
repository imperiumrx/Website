import { NextResponse } from "next/server";
import { adminCookie, revokeCurrentAdminSession } from "@/lib/admin-auth";
import { NO_STORE_HEADERS, isSameOriginRequest } from "@/lib/http";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      { ok: false, error: "Invalid request origin." },
      { status: 403, headers: NO_STORE_HEADERS },
    );
  }

  await revokeCurrentAdminSession();

  const response = NextResponse.json({ ok: true }, { headers: NO_STORE_HEADERS });
  response.cookies.set({
    name: adminCookie.name,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: adminCookie.secure,
    path: "/",
    maxAge: 0,
  });
  return response;
}
