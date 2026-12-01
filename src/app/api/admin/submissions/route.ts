import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";
import { listTips } from "@/lib/tips-store";

export async function GET() {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ ok: false, error: "Unauthorised" }, { status: 401 });
  }

  const submissions = await listTips();
  return NextResponse.json(
    { ok: true, submissions },
    { headers: { "Cache-Control": "no-store" } },
  );
}
