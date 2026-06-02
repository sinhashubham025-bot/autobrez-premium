/**
 * Lightweight in-memory rate limiter + spam heuristics for /api/lead.
 *
 * NOTE: This is a best-effort, per-instance guard. On serverless (Vercel
 * Functions) memory is not shared across instances and may reset between cold
 * starts, so it deters casual abuse and accidental double-submits rather than a
 * determined attacker. For hard guarantees, layer the Vercel WAF / a durable
 * store (e.g. Upstash Redis) on top — this keeps the route dependency-free.
 */

interface Bucket {
  /** Request timestamps (ms) within the current window. */
  hits: number[];
}

const WINDOW_MS = 60_000; // 1 minute
const MAX_HITS = 5; // max submissions per IP per window
const MAX_BUCKETS = 10_000; // cap memory footprint

const buckets = new Map<string, Bucket>();

/** Periodically prune expired entries so the Map can't grow unbounded. */
function prune(now: number): void {
  for (const [key, bucket] of buckets) {
    bucket.hits = bucket.hits.filter((t) => now - t < WINDOW_MS);
    if (bucket.hits.length === 0) buckets.delete(key);
  }
}

export interface RateLimitResult {
  allowed: boolean;
  /** Seconds until the client may retry (only meaningful when blocked). */
  retryAfter: number;
  remaining: number;
}

/**
 * Record a hit for `key` (typically the client IP) and report whether it is
 * within the allowed rate. `now` is injectable for testing.
 */
export function rateLimit(key: string, now = Date.now()): RateLimitResult {
  if (buckets.size > MAX_BUCKETS) prune(now);

  const bucket = buckets.get(key) ?? { hits: [] };
  bucket.hits = bucket.hits.filter((t) => now - t < WINDOW_MS);

  if (bucket.hits.length >= MAX_HITS) {
    const oldest = bucket.hits[0];
    const retryAfter = Math.max(1, Math.ceil((WINDOW_MS - (now - oldest)) / 1000));
    buckets.set(key, bucket);
    return { allowed: false, retryAfter, remaining: 0 };
  }

  bucket.hits.push(now);
  buckets.set(key, bucket);
  return {
    allowed: true,
    retryAfter: 0,
    remaining: Math.max(0, MAX_HITS - bucket.hits.length),
  };
}

/**
 * Derive a best-effort client IP from request headers. Vercel sets
 * `x-forwarded-for` and `x-real-ip`. Falls back to a constant so the limiter
 * still functions (globally) when no IP is available.
 */
export function getClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return headers.get("x-real-ip")?.trim() || "unknown";
}

/**
 * Cheap spam heuristics over the submitted (validated) lead fields.
 * Returns `true` when the submission looks like spam and should be silently
 * dropped (we still return a 200-style success to avoid tipping off bots).
 */
export function looksLikeSpam(fields: {
  name: string;
  requirements: string;
  honeypot?: string;
}): boolean {
  // Honeypot: a hidden field real users never fill in.
  if (fields.honeypot && fields.honeypot.trim().length > 0) return true;

  const text = `${fields.name} ${fields.requirements}`.toLowerCase();

  // Excessive links are a strong spam signal for a consultation enquiry.
  const linkCount = (text.match(/https?:\/\//g) ?? []).length;
  if (linkCount >= 3) return true;

  // Common spam tokens.
  if (/\b(viagra|casino|crypto airdrop|loan offer|seo services)\b/.test(text)) {
    return true;
  }

  return false;
}
