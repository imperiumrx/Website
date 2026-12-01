import { readFile } from "node:fs/promises";
import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";
import { getTipFilePath } from "@/lib/tips-store";

type Props = { params: Promise<{ id: string; name: string }> };

export async function GET(_request: Request, { params }: Props) {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ ok: false, error: "Unauthorised" }, { status: 401 });
  }

  const { id, name } = await params;
  const filePath = await getTipFilePath(id, decodeURIComponent(name));
  if (!filePath) {
    return NextResponse.json({ ok: false, error: "File not found." }, { status: 404 });
  }

  const bytes = await readFile(filePath);
  return new NextResponse(bytes, {
    headers: {
      "Content-Type": "application/octet-stream",
      "Content-Disposition": `attachment; filename="${name.replace(/[^a-zA-Z0-9._-]/g, "_")}"`,
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
