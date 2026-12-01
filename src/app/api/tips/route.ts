import { NextResponse } from "next/server";
import { errorCode } from "@/lib/errors";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { readFormDataWithLimit } from "@/lib/request-body";
import { saveTip } from "@/lib/tips-store";
import {
  MAX_FILES,
  MAX_TOTAL_BYTES,
  tipSchema,
  validateFile,
  validateSubmissionTiming,
} from "@/lib/validation";

// Text fields plus multipart boundaries need a little headroom above the
// attachment allowance. The stream reader still enforces the hard cap.
const MAX_REQUEST_BYTES = MAX_TOTAL_BYTES + 1024 * 1024;

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

export async function POST(request: Request) {
  if (!rateLimit(`tip:${clientKey(request)}`, 5, 10 * 60 * 1000)) {
    return NextResponse.json(
      { ok: false, error: "Too many submissions. Please try again later." },
      { status: 429 },
    );
  }

  const body = await readFormDataWithLimit(request, MAX_REQUEST_BYTES);
  if (!body.ok) {
    if (body.reason === "too-large") {
      return NextResponse.json(
        { ok: false, error: "Submission is too large." },
        { status: 413 },
      );
    }
    return NextResponse.json({ ok: false, error: "Invalid submission." }, { status: 400 });
  }

  const formData = body.value;

  // Honeypot: silently accept and discard automated submissions.
  if (text(formData, "website").trim() !== "") {
    return NextResponse.json({ ok: true, reference: "discarded" });
  }

  const parsed = tipSchema.safeParse({
    subject: text(formData, "subject"),
    institution: text(formData, "institution"),
    category: text(formData, "category"),
    description: text(formData, "description"),
    preferredContact: text(formData, "preferredContact"),
    startedAt: Number(text(formData, "startedAt")),
  });

  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!errors[key]) errors[key] = issue.message;
    }
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  const timingError = validateSubmissionTiming(parsed.data.startedAt);
  if (timingError) {
    return NextResponse.json({ ok: false, errors: { form: timingError } }, { status: 400 });
  }

  const uploads = formData
    .getAll("documents")
    .filter((entry): entry is File => typeof entry !== "string" && entry.size > 0);

  if (uploads.length > MAX_FILES) {
    return NextResponse.json(
      { ok: false, errors: { documents: `Attach up to ${MAX_FILES} files.` } },
      { status: 400 },
    );
  }

  const totalBytes = uploads.reduce((sum, file) => sum + file.size, 0);
  if (totalBytes > MAX_TOTAL_BYTES) {
    return NextResponse.json(
      { ok: false, errors: { documents: "Attachments must total under 10 MB." } },
      { status: 400 },
    );
  }

  for (const file of uploads) {
    const fileError = await validateFile(file);
    if (fileError) {
      return NextResponse.json(
        { ok: false, errors: { documents: fileError } },
        { status: 400 },
      );
    }
  }

  try {
    const reference = await saveTip(parsed.data, uploads);
    return NextResponse.json({ ok: true, reference });
  } catch (error) {
    console.error(`[tips] storage failure (${errorCode(error)})`);
    return NextResponse.json(
      { ok: false, error: "We could not store your submission. Please try again." },
      { status: 500 },
    );
  }
}
