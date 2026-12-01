import { afterEach, describe, expect, it, vi } from "vitest";
import { MAX_FILE_BYTES, validateFile, validateSubmissionTiming } from "@/lib/validation";

function makeFile(bytes: string | Uint8Array, name: string, type: string): File {
  const body = typeof bytes === "string" ? bytes : bytes.slice().buffer;
  return new File([body], name, { type });
}

const PNG_HEADER = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00]);
const PDF_HEADER = new TextEncoder().encode("%PDF-1.7\n");
const JPG_HEADER = new Uint8Array([0xff, 0xd8, 0xff, 0xe0]);
const WEBP_HEADER = new Uint8Array([
  0x52, 0x49, 0x46, 0x46, 0x00, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50,
]);
const DOCX_HEADER = new Uint8Array([0x50, 0x4b, 0x03, 0x04]);

describe("validateFile", () => {
  it.each([
    ["report.pdf", "application/pdf", PDF_HEADER],
    ["image.png", "image/png", PNG_HEADER],
    ["photo.jpg", "image/jpeg", JPG_HEADER],
    ["photo.jpeg", "image/jpeg", JPG_HEADER],
    ["image.webp", "image/webp", WEBP_HEADER],
    ["document.docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", DOCX_HEADER],
    ["notes.txt", "text/plain", new TextEncoder().encode("plain text")],
    ["data.csv", "text/csv", new TextEncoder().encode("a,b\n1,2\n")],
  ])("accepts a valid %s", async (name, type, bytes) => {
    await expect(validateFile(makeFile(bytes, name, type))).resolves.toBeNull();
  });

  it("accepts a full PNG signature and payload", async () => {
    const file = makeFile(
      new Uint8Array([...PNG_HEADER, 0x00, 0x00, 0x00, 0x0d, 0x49, 0x48, 0x44, 0x52]),
      "screenshot.png",
      "image/png",
    );

    await expect(validateFile(file)).resolves.toBeNull();
  });

  it("rejects a PNG with an incorrect signature byte", async () => {
    const broken = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x00, 0x0a, 0x1a, 0x0a, 0x00]);
    await expect(validateFile(makeFile(broken, "broken.png", "image/png"))).resolves.toBe(
      "File contents do not match .png",
    );
  });

  it("rejects content that does not match the extension", async () => {
    await expect(
      validateFile(makeFile(new TextEncoder().encode("not a pdf"), "fake.pdf", "application/pdf")),
    ).resolves.toBe("File contents do not match .pdf");
  });

  it("rejects an unsupported extension", async () => {
    await expect(validateFile(makeFile("hello", "script.exe", "application/octet-stream"))).resolves
      .toBe("Unsupported file type: .exe");
  });

  it("rejects a mismatched MIME type", async () => {
    await expect(validateFile(makeFile(PDF_HEADER, "report.pdf", "text/plain"))).resolves.toBe(
      "Unexpected file type for .pdf",
    );
  });

  it("rejects an empty file", async () => {
    await expect(validateFile(makeFile(new Uint8Array(), "empty.txt", "text/plain"))).resolves.toBe(
      "One of the files is empty.",
    );
  });

  it("rejects a file above the size limit", async () => {
    const file = makeFile(new Uint8Array(MAX_FILE_BYTES + 1), "large.txt", "text/plain");
    await expect(validateFile(file)).resolves.toBe("Each file must be under 5 MB.");
  });
});

describe("validateSubmissionTiming", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("rejects submissions completed too quickly", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-01-01T00:00:00Z"));

    expect(validateSubmissionTiming(Date.now() - 1000)).toBe(
      "Please take a moment before submitting.",
    );
  });

  it("accepts submissions within the allowed window", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-01-01T00:00:00Z"));

    expect(validateSubmissionTiming(Date.now() - 10_000)).toBeNull();
  });

  it("rejects expired form sessions", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-01-01T00:00:00Z"));

    expect(validateSubmissionTiming(Date.now() - 3 * 60 * 60 * 1000)).toBe(
      "This form session has expired. Please reload and try again.",
    );
  });

  it("rejects non-numeric timing values", () => {
    expect(validateSubmissionTiming(Number.NaN)).toBe("Invalid form timing.");
  });
});
