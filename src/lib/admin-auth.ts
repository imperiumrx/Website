import "server-only";

import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "imperium_admin";
const SESSION_HOURS = 8;

export function adminEnabled(): boolean {
  return Boolean(process.env.ADMIN_TOKEN && process.env.ADMIN_SESSION_SECRET);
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
  const payload = Buffer.from(JSON.stringify({ exp: expiry })).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

function verifySession(value: string | undefined): boolean {
  if (!value || !adminEnabled()) return false;
  const [payload, signature] = value.split(".");
  if (!payload || !signature) return false;
  const expected = sign(payload);
  if (!secureEqual(signature, expected)) return false;
  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as { exp: number };
    return typeof parsed.exp === "number" && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

export async function isAdminRequest(): Promise<boolean> {
  const cookieStore = await cookies();
  return verifySession(cookieStore.get(COOKIE_NAME)?.value);
}

export const adminCookie = {
  name: COOKIE_NAME,
  maxAge: SESSION_HOURS * 60 * 60,
  secure: process.env.NODE_ENV === "production",
};
