import { readFile } from "node:fs/promises";
import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";
import { errorCode } from "@/lib/errors";
import { NO_STORE_HEADERS } from "@/lib/http";
import { getTipFilePath } from "@/lib/tips-store";

type Props = { params: Promise<{ id: string; name: string }> };

export async function GET(_request: Request, { params }: Props) {
  if (!(await isAdminRequest())) {
    return NextResponse.json(
      { ok: false, error: "Unauthorised" },
      { status: 401, headers: NO_STORE_HEADERS },
    );
  }

  const { id, name } = await params;

  let decodedName: string;
  try {
    decodedName = decodeURIComponent(name);
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid file name." },
      { status: 400, headers: NO_STORE_HEADERS },
    );
  }

  let filePath: string | null;
  try {
    filePath = await getTipFilePath(id, decodedName);
  } catch (error) {
    console.error(`[admin] attachment lookup failure (${errorCode(error)})`);
    return NextResponse.json(
      { ok: false, error: "Attachment is temporarily unavailable." },
      { status: 503, headers: NO_STORE_HEADERS },
    );
  }

  if (!filePath) {
    return NextResponse.json(
      { ok: false, error: "File not found." },
      { status: 404, headers: NO_STORE_HEADERS },
    );
  }

  try {
    const bytes = await readFile(filePath);
    const safeName = decodedName.replace(/[^a-zA-Z0-9._-]/g, "_") || "attachment";

    return new NextResponse(bytes, {
      headers: {
        ...NO_STORE_HEADERS,
        "Content-Type": "application/octet-stream",
        "Content-Disposition": `attachment; filename="${safeName}"`,
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    if (errorCode(error) === "ENOENT") {
      return NextResponse.json(
        { ok: false, error: "File not found." },
        { status: 404, headers: NO_STORE_HEADERS },
      );
    }

    console.error(`[admin] attachment read failure (${errorCode(error)})`);
    return NextResponse.json(
      { ok: false, error: "Attachment is temporarily unavailable." },
      { status: 503, headers: NO_STORE_HEADERS },
    );
  }
}
