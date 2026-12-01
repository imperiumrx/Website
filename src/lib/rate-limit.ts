type Bucket = { count: number; resetAt: number };

const MAX_BUCKETS = 10_000;
const SWEEP_INTERVAL_MS = 60_000;

const buckets = new Map<string, Bucket>();
let lastSweep = 0;

function prune(now: number): void {
  const overCapacity = buckets.size >= MAX_BUCKETS;

  if (!overCapacity && now - lastSweep < SWEEP_INTERVAL_MS) return;

  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= now) buckets.delete(key);
  }

  lastSweep = now;

  // Keep memory bounded even during a sustained burst from many addresses.
  if (buckets.size <= MAX_BUCKETS) return;

  let excess = buckets.size - MAX_BUCKETS;
  for (const key of buckets.keys()) {
    buckets.delete(key);
    if (--excess <= 0) break;
  }
}

/**
 * In-memory, per-process rate limiter. This deters casual spam but is not a
 * distributed control; use a shared store when deploying to multiple instances.
 */
export function rateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  prune(now);

  const existing = buckets.get(key);

  if (!existing || existing.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (existing.count >= limit) return false;

  existing.count += 1;
  return true;
}

function firstHeaderValue(request: Request, name: string): string | null {
  const value = request.headers.get(name);
  if (!value) return null;

  const first = value.split(",")[0]?.trim();
  return first ? first.slice(0, 128) : null;
}

/**
 * Resolve a client key from common proxy headers.
 *
 * These headers are only trustworthy when a reverse proxy or platform strips
 * client-supplied values. Do not expose the Node process directly to the
 * internet without a proxy that sets them.
 */
export function clientKey(request: Request): string {
  return (
    firstHeaderValue(request, "cf-connecting-ip") ??
    firstHeaderValue(request, "x-vercel-forwarded-for") ??
    firstHeaderValue(request, "x-real-ip") ??
    firstHeaderValue(request, "x-forwarded-for") ??
    "unknown"
  );
}
