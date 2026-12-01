import { NextResponse } from "next/server";
import { adminCookie } from "@/lib/admin-auth";

export async function POST() {
  const response = NextResponse.json({ ok: true });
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
