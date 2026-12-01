import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";
import { errorCode } from "@/lib/errors";
import { NO_STORE_HEADERS } from "@/lib/http";
import { listTips } from "@/lib/tips-store";

export async function GET() {
  if (!(await isAdminRequest())) {
    return NextResponse.json(
      { ok: false, error: "Unauthorised" },
      { status: 401, headers: NO_STORE_HEADERS },
    );
  }

  try {
    const submissions = await listTips();
    return NextResponse.json({ ok: true, submissions }, { headers: NO_STORE_HEADERS });
  } catch (error) {
    console.error(`[admin] inbox read failure (${errorCode(error)})`);
    return NextResponse.json(
      { ok: false, error: "Inbox is temporarily unavailable." },
      { status: 503, headers: NO_STORE_HEADERS },
    );
  }
}
