import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";
import { setTipStatus, type TipStatus } from "@/lib/tips-store";

const STATUSES: TipStatus[] = ["NEW", "IN REVIEW", "ARCHIVED"];

type Props = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Props) {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ ok: false, error: "Unauthorised" }, { status: 401 });
  }

  const { id } = await params;
  let body: { status?: unknown };
  try {
    body = (await request.json()) as { status?: unknown };
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  if (typeof body.status !== "string" || !STATUSES.includes(body.status as TipStatus)) {
    return NextResponse.json({ ok: false, error: "Invalid status." }, { status: 400 });
  }

  const updated = await setTipStatus(id, body.status as TipStatus);
  if (!updated) {
    return NextResponse.json({ ok: false, error: "Submission not found." }, { status: 404 });
  }

  return NextResponse.json({ ok: true, submission: updated });
}
