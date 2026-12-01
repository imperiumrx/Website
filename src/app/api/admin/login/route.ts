import { NextResponse } from "next/server";
import {
  adminConfigProblem,
  adminCookie,
  createAdminSession,
  verifyAdminToken,
} from "@/lib/admin-auth";
import { NO_STORE_HEADERS, isSameOriginRequest } from "@/lib/http";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { readJsonWithLimit } from "@/lib/request-body";

const MAX_LOGIN_BODY_BYTES = 2 * 1024;

export async function POST(request: Request) {
  if (!rateLimit(`admin-login:${clientKey(request)}`, 8, 10 * 60 * 1000)) {
    return NextResponse.json(
      { ok: false, error: "Too many attempts." },
      { status: 429, headers: NO_STORE_HEADERS },
    );
  }

  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      { ok: false, error: "Invalid request origin." },
      { status: 403, headers: NO_STORE_HEADERS },
    );
  }

  const configProblem = adminConfigProblem();
  if (configProblem) {
    console.warn(`[admin] editor access unavailable (${configProblem})`);
    return NextResponse.json(
      { ok: false, error: "Editor access is not configured." },
      { status: 503, headers: NO_STORE_HEADERS },
    );
  }

  const body = await readJsonWithLimit<{ token?: unknown }>(request, MAX_LOGIN_BODY_BYTES);
  if (!body.ok) {
    if (body.reason === "too-large") {
      return NextResponse.json(
        { ok: false, error: "Request is too large." },
        { status: 413, headers: NO_STORE_HEADERS },
      );
    }
    return NextResponse.json(
      { ok: false, error: "Invalid request." },
      { status: 400, headers: NO_STORE_HEADERS },
    );
  }

  if (
    typeof body.value.token !== "string" ||
    body.value.token.length > 512 ||
    !verifyAdminToken(body.value.token)
  ) {
    return NextResponse.json(
      { ok: false, error: "Invalid editor token." },
      { status: 401, headers: NO_STORE_HEADERS },
    );
  }

  const response = NextResponse.json({ ok: true }, { headers: NO_STORE_HEADERS });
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
