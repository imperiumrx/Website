import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";
import { errorCode } from "@/lib/errors";
import { NO_STORE_HEADERS, isSameOriginRequest } from "@/lib/http";
import { readJsonWithLimit } from "@/lib/request-body";
import { setTipStatus, type TipStatus } from "@/lib/tips-store";

const STATUSES: TipStatus[] = ["NEW", "IN REVIEW", "ARCHIVED"];
const MAX_UPDATE_BODY_BYTES = 2 * 1024;

type Props = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Props) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      { ok: false, error: "Invalid request origin." },
      { status: 403, headers: NO_STORE_HEADERS },
    );
  }

  if (!(await isAdminRequest())) {
    return NextResponse.json(
      { ok: false, error: "Unauthorised" },
      { status: 401, headers: NO_STORE_HEADERS },
    );
  }

  const { id } = await params;
  const body = await readJsonWithLimit<{ status?: unknown }>(request, MAX_UPDATE_BODY_BYTES);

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

  if (typeof body.value.status !== "string" || !STATUSES.includes(body.value.status as TipStatus)) {
    return NextResponse.json(
      { ok: false, error: "Invalid status." },
      { status: 400, headers: NO_STORE_HEADERS },
    );
  }

  try {
    const updated = await setTipStatus(id, body.value.status as TipStatus);
    if (!updated) {
      return NextResponse.json(
        { ok: false, error: "Submission not found." },
        { status: 404, headers: NO_STORE_HEADERS },
      );
    }

    return NextResponse.json({ ok: true, submission: updated }, { headers: NO_STORE_HEADERS });
  } catch (error) {
    console.error(`[admin] status update failure (${errorCode(error)})`);
    return NextResponse.json(
      { ok: false, error: "Submission could not be updated." },
      { status: 503, headers: NO_STORE_HEADERS },
    );
  }
}
