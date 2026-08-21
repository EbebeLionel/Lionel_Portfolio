/**
 * Minimal fixed-window rate limiter kept in module memory.
 *
 * Good enough for a portfolio contact form on a single serverless region: it
 * stops a script hammering the endpoint from one address. If this ever needs to
 * hold across instances, swap the Map for Upstash Redis — the interface is the
 * same.
 */
type Window = { count: number; resetAt: number };

const buckets = new Map<string, Window>();

const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000; // 10 minutes

export function rateLimit(key: string): {
  ok: boolean;
  remaining: number;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  const existing = buckets.get(key);

  if (!existing || existing.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { ok: true, remaining: LIMIT - 1, retryAfterSeconds: 0 };
  }

  existing.count += 1;

  // Opportunistic cleanup so the map can't grow without bound.
  if (buckets.size > 5000) {
    for (const [k, v] of buckets) if (v.resetAt <= now) buckets.delete(k);
  }

  if (existing.count > LIMIT) {
    return {
      ok: false,
      remaining: 0,
      retryAfterSeconds: Math.ceil((existing.resetAt - now) / 1000),
    };
  }

  return {
    ok: true,
    remaining: LIMIT - existing.count,
    retryAfterSeconds: 0,
  };
}
