import "server-only";

import { createHash, createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "imperium_admin";
const SESSION_HOURS = 8;
const MIN_SECRET_LENGTH = 32;

// Signed sessions are stateless, so logout records the signature until it
// expires. This is per-process, like the rate limiter; a multi-instance
// deployment needs a shared store.
const revokedSessions = new Map<string, number>();

export type AdminConfigProblem =
  | "not-configured"
  | "token-too-short"
  | "session-secret-too-short"
  | "secrets-identical";

/**
 * Validate editor configuration without exposing values.
 *
 * Short or reused secrets are rejected in production so a trivially guessable
 * token or HMAC key cannot enable the inbox. Development values remain usable
 * for local testing.
 */
export function adminConfigProblem(): AdminConfigProblem | null {
  const token = process.env.ADMIN_TOKEN;
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!token || !secret) return "not-configured";
  if (process.env.NODE_ENV !== "production") return null;

  if (token.length < MIN_SECRET_LENGTH) return "token-too-short";
  if (secret.length < MIN_SECRET_LENGTH) return "session-secret-too-short";
  if (token === secret) return "secrets-identical";

  return null;
}

export function adminEnabled(): boolean {
  return adminConfigProblem() === null;
}

function secureEqual(a: string, b: string): boolean {
  const hashA = createHash("sha256").update(a).digest();
  const hashB = createHash("sha256").update(b).digest();
  return timingSafeEqual(hashA, hashB);
}

export function verifyAdminToken(token: string): boolean {
  if (!adminEnabled()) return false;
  return secureEqual(token, process.env.ADMIN_TOKEN as string);
}

function sign(value: string): string {
  return createHmac("sha256", process.env.ADMIN_SESSION_SECRET as string)
    .update(value)
    .digest("base64url");
}

export function createAdminSession(): string {
  const expiry = Date.now() + SESSION_HOURS * 60 * 60 * 1000;
  // The nonce keeps otherwise identical sessions from sharing a signature,
  // so revoking one login does not invalidate another.
  const payload = Buffer.from(JSON.stringify({ exp: expiry, n: randomUUID() })).toString(
    "base64url",
  );
  return `${payload}.${sign(payload)}`;
}

function splitSession(value: string | undefined): { payload: string; signature: string } | null {
  if (!value) return null;
  const [payload, signature] = value.split(".");
  if (!payload || !signature) return null;
  return { payload, signature };
}

function sessionExpiry(payload: string): number | null {
  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      exp?: unknown;
    };
    return typeof parsed.exp === "number" && Number.isFinite(parsed.exp) ? parsed.exp : null;
  } catch {
    return null;
  }
}

function verifySession(value: string | undefined): boolean {
  if (!value || !adminEnabled()) return false;
  const session = splitSession(value);
  if (!session) return false;
  if (!secureEqual(session.signature, sign(session.payload))) return false;
  if (revokedSessions.has(session.signature)) return false;
  const expiry = sessionExpiry(session.payload);
  return expiry !== null && expiry > Date.now();
}

/** Invalidate one signed session for this process. */
function revokeSession(value: string | undefined): void {
  const session = splitSession(value);
  if (!session) return;

  // Only accept a genuine session, so unauthenticated callers cannot grow the map.
  if (!secureEqual(session.signature, sign(session.payload))) return;

  const expiry = sessionExpiry(session.payload);
  if (expiry === null || expiry <= Date.now()) return;

  const now = Date.now();
  for (const [signature, expiresAt] of revokedSessions) {
    if (expiresAt <= now) revokedSessions.delete(signature);
  }

  revokedSessions.set(session.signature, expiry);
}

export async function revokeCurrentAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  revokeSession(cookieStore.get(COOKIE_NAME)?.value);
}

export async function isAdminRequest(): Promise<boolean> {
  if (!adminEnabled()) return false;
  const cookieStore = await cookies();
  return verifySession(cookieStore.get(COOKIE_NAME)?.value);
}

export const adminCookie = {
  name: COOKIE_NAME,
  maxAge: SESSION_HOURS * 60 * 60,
  secure: process.env.NODE_ENV === "production",
};
