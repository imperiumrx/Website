import { describe, expect, it } from "vitest";
import { readFormDataWithLimit, readJsonWithLimit } from "@/lib/request-body";

function jsonRequest(body: string, headers: Record<string, string> = {}): Request {
  return new Request("http://localhost/api/test", {
    method: "POST",
    body,
    headers: { "content-type": "application/json", ...headers },
  });
}

describe("readJsonWithLimit", () => {
  it("reads valid JSON", async () => {
    const result = await readJsonWithLimit<{ ok: boolean }>(jsonRequest('{"ok":true}'), 1024);

    expect(result).toEqual({ ok: true, value: { ok: true } });
  });

  it("rejects malformed JSON", async () => {
    const result = await readJsonWithLimit(jsonRequest("{not json"), 1024);

    expect(result).toEqual({ ok: false, reason: "invalid" });
  });

  it("rejects a declared oversize body before parsing", async () => {
    const request = jsonRequest('{"ok":true}', { "content-length": "9999" });
    const result = await readJsonWithLimit(request, 10);

    expect(result).toEqual({ ok: false, reason: "too-large" });
  });

  it("rejects a body that exceeds the limit while streaming", async () => {
    const result = await readJsonWithLimit(jsonRequest(JSON.stringify({ value: "x".repeat(200) })), 32);

    expect(result).toEqual({ ok: false, reason: "too-large" });
  });
});

describe("readFormDataWithLimit", () => {
  it("reads multipart fields and files", async () => {
    const form = new FormData();
    form.set("subject", "A subject");
    form.set("documents", new File(["evidence"], "evidence.txt", { type: "text/plain" }));

    const request = new Request("http://localhost/api/tips", { method: "POST", body: form });
    const result = await readFormDataWithLimit(request, 1024 * 1024);

    expect(result.ok).toBe(true);
    if (!result.ok) return;

    expect(result.value.get("subject")).toBe("A subject");
    expect(result.value.get("documents")).toBeInstanceOf(File);
  });

  it("rejects requests without a content type", async () => {
    const request = new Request("http://localhost/api/tips", { method: "POST", body: "text" });
    const result = await readFormDataWithLimit(request, 1024);

    expect(result).toEqual({ ok: false, reason: "invalid" });
  });

  it("rejects an oversize multipart body", async () => {
    const form = new FormData();
    form.set("documents", new File(["x".repeat(500)], "evidence.txt", { type: "text/plain" }));

    const request = new Request("http://localhost/api/tips", { method: "POST", body: form });
    const result = await readFormDataWithLimit(request, 128);

    expect(result).toEqual({ ok: false, reason: "too-large" });
  });
});
