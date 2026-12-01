export const NO_STORE_HEADERS = {
  "Cache-Control": "private, no-store, max-age=0",
  Pragma: "no-cache",
} as const;

function originOf(value: string | null): string | null {
  if (!value) return null;

  try {
    return new URL(value).origin;
  } catch {
    return null;
  }
}

/**
 * Reject browser requests whose Origin/Referer does not match this site.
 *
 * Cookies are SameSite=Lax, so this is a second layer for state-changing
 * editor requests. It is intentionally strict: non-browser clients must send
 * a matching Origin header, and deployments behind a proxy should set
 * NEXT_PUBLIC_SITE_URL so the configured public origin is accepted.
 */
export function isSameOriginRequest(request: Request): boolean {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "none") return false;

  const sourceOrigin =
    originOf(request.headers.get("origin")) ?? originOf(request.headers.get("referer"));
  if (!sourceOrigin) return false;

  const requestOrigin = originOf(request.url);
  if (requestOrigin && sourceOrigin === requestOrigin) return true;

  const configuredOrigin = originOf(process.env.NEXT_PUBLIC_SITE_URL ?? null);
  return configuredOrigin !== null && sourceOrigin === configuredOrigin;
}
