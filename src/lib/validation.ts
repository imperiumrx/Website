import { z } from "zod";
import { CATEGORIES } from "@/content/site";

export const MAX_FILE_BYTES = 5 * 1024 * 1024;
export const MAX_TOTAL_BYTES = 10 * 1024 * 1024;
export const MAX_FILES = 3;

export const tipSchema = z.object({
  subject: z.string().trim().min(5, "Subject must be at least 5 characters").max(140),
  institution: z
    .string()
    .trim()
    .min(2, "Enter an institution name, or 'not applicable'")
    .max(160),
  category: z.enum(CATEGORIES.map((item) => item.slug) as [string, ...string[]]),
  description: z
    .string()
    .trim()
    .min(40, "Description must be at least 40 characters")
    .max(5000, "Description must be under 5,000 characters"),
  preferredContact: z.string().trim().max(200).optional().default(""),
  website: z.string().max(200).optional().default(""),
  startedAt: z.coerce.number().int().positive(),
});

export type TipInput = z.infer<typeof tipSchema>;

export function validateSubmissionTiming(startedAt: number): string | null {
  const elapsed = Date.now() - startedAt;
  if (!Number.isFinite(elapsed)) return "Invalid form timing.";
  if (elapsed < 2500) return "Please take a moment before submitting.";
  if (elapsed > 1000 * 60 * 120) return "This form session has expired. Please reload and try again.";
  return null;
}

const ALLOWED_FILES: Record<string, { mime: string[]; magic?: (bytes: Uint8Array) => boolean }> = {
  pdf: {
    mime: ["application/pdf"],
    magic: (bytes) => bytes.length >= 5 && decode(bytes, 0, 5) === "%PDF-",
  },
  png: {
    mime: ["image/png"],
    magic: (bytes) =>
      bytes.length >= 8 &&
      bytes[0] === 0x89 &&
      decode(bytes, 1, 4) === "PNG" &&
      bytes[4] === 0x0d &&
      bytes[5] === 0x0a &&
      bytes[6] === 0x1a &&
      bytes[7] === 0x0a,
  },
  jpg: {
    mime: ["image/jpeg"],
    magic: (bytes) =>
      bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff,
  },
  jpeg: {
    mime: ["image/jpeg"],
    magic: (bytes) =>
      bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff,
  },
  webp: {
    mime: ["image/webp"],
    magic: (bytes) =>
      bytes.length >= 12 && decode(bytes, 0, 4) === "RIFF" && decode(bytes, 8, 12) === "WEBP",
  },
  txt: { mime: ["text/plain", "text/csv", "application/csv"] },
  csv: { mime: ["text/csv", "text/plain", "application/csv"] },
  docx: {
    mime: [
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/zip",
    ],
    magic: (bytes) => bytes.length >= 2 && bytes[0] === 0x50 && bytes[1] === 0x4b,
  },
};

function decode(bytes: Uint8Array, start: number, end: number): string {
  return String.fromCharCode(...bytes.slice(start, end));
}

export function extensionFor(filename: string): string {
  return filename.split(".").pop()?.toLowerCase() ?? "";
}

export async function validateFile(file: File): Promise<string | null> {
  if (file.size === 0) return "One of the files is empty.";
  if (file.size > MAX_FILE_BYTES) return "Each file must be under 5 MB.";

  const extension = extensionFor(file.name);
  const rule = ALLOWED_FILES[extension];
  if (!rule) return `Unsupported file type: .${extension || "unknown"}`;
  if (!rule.mime.includes(file.type)) return `Unexpected file type for .${extension}`;

  if (rule.magic) {
    const header = new Uint8Array(await file.slice(0, 16).arrayBuffer());
    if (!rule.magic(header)) return `File contents do not match .${extension}`;
  }

  return null;
}
