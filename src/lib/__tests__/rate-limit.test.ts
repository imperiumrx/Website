import { afterEach, describe, expect, it, vi } from "vitest";
import { clientKey, rateLimit } from "@/lib/rate-limit";

describe("rateLimit", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("enforces a limit and resets after the window", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-01-01T00:00:00Z"));

    const key = "test-window";
    expect(rateLimit(key, 2, 1000)).toBe(true);
    expect(rateLimit(key, 2, 1000)).toBe(true);
    expect(rateLimit(key, 2, 1000)).toBe(false);

    vi.advanceTimersByTime(1000);
    expect(rateLimit(key, 2, 1000)).toBe(true);
  });
});

describe("clientKey", () => {
  it("uses the first forwarded address", () => {
    const request = new Request("https://example.com", {
      headers: { "x-forwarded-for": "203.0.113.5, 10.0.0.1" },
    });

    expect(clientKey(request)).toBe("203.0.113.5");
  });

  it("prefers Cloudflare and real-IP headers", () => {
    const cloudflare = new Request("https://example.com", {
      headers: { "cf-connecting-ip": "198.51.100.7", "x-forwarded-for": "203.0.113.5" },
    });
    const realIp = new Request("https://example.com", {
      headers: { "x-real-ip": "198.51.100.8", "x-forwarded-for": "203.0.113.5" },
    });

    expect(clientKey(cloudflare)).toBe("198.51.100.7");
    expect(clientKey(realIp)).toBe("198.51.100.8");
  });

  it("falls back to a stable unknown key", () => {
    expect(clientKey(new Request("https://example.com"))).toBe("unknown");
  });
});
