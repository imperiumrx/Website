import { afterEach, describe, expect, it, vi } from "vitest";
import { isSameOriginRequest } from "@/lib/http";

function post(headers: Record<string, string> = {}): Request {
  return new Request("https://example.com/api/admin/login", { method: "POST", headers });
}

describe("isSameOriginRequest", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("accepts a request from the same origin", () => {
    expect(isSameOriginRequest(post({ origin: "https://example.com" }))).toBe(true);
  });

  it("accepts a referer from the same origin", () => {
    expect(isSameOriginRequest(post({ referer: "https://example.com/admin" }))).toBe(true);
  });

  it("rejects a cross-origin request", () => {
    expect(isSameOriginRequest(post({ origin: "https://evil.example" }))).toBe(false);
  });

  it("rejects a cross-site fetch metadata hint", () => {
    expect(
      isSameOriginRequest(post({ origin: "https://example.com", "sec-fetch-site": "cross-site" })),
    ).toBe(false);
  });

  it("rejects a request without an origin or referer", () => {
    expect(isSameOriginRequest(post())).toBe(false);
  });

  it("accepts the configured public origin behind a proxy", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://imperium.example");
    const request = new Request("http://localhost:3000/api/admin/login", {
      method: "POST",
      headers: { origin: "https://imperium.example" },
    });

    expect(isSameOriginRequest(request)).toBe(true);
  });
});
