import { Redis } from '@upstash/redis';

const hasRedisConfig = Boolean(
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
);

const redis = hasRedisConfig ? Redis.fromEnv() : null;

// Bounded per-instance fixed-window fallback used when Redis is unconfigured
// or unreachable. Hard cap prevents memory growth under spoofed-IP floods.
const MAX_FALLBACK_BUCKETS = 2000;
const PRUNE_INTERVAL_MS = 5000;
const fallbackBuckets = new Map<string, { count: number; expiresAt: number }>();
let lastPruneAt = 0;

function checkMemoryRateLimit(key: string, maxRequests: number, windowSeconds: number): boolean {
  const now = Date.now();

  if (fallbackBuckets.size > 500 && now - lastPruneAt >= PRUNE_INTERVAL_MS) {
    lastPruneAt = now;
    for (const [k, entry] of fallbackBuckets.entries()) {
      if (entry.expiresAt <= now) {
        fallbackBuckets.delete(k);
      }
    }
  }

  const existing = fallbackBuckets.get(key);
  if (!existing || existing.expiresAt <= now) {
    if (!existing && fallbackBuckets.size >= MAX_FALLBACK_BUCKETS) {
      const oldestKey = fallbackBuckets.keys().next().value;
      if (oldestKey !== undefined) {
        fallbackBuckets.delete(oldestKey);
      }
    }
    fallbackBuckets.set(key, { count: 1, expiresAt: now + windowSeconds * 1000 });
    return 1 > maxRequests;
  }

  existing.count += 1;
  return existing.count > maxRequests;
}

// Fixed-window IP rate limiter backed by Redis (shared across serverless instances),
// with a bounded per-instance memory fallback if Redis is unconfigured or unreachable.
export async function isRateLimited(
  namespace: string,
  ip: string,
  maxRequests: number,
  windowSeconds: number
): Promise<boolean> {
  const key = `cybergoat:${namespace}_rate_limit:${ip}`;

  if (redis) {
    try {
      const count = await redis.incr(key);
      if (count === 1) {
        await redis.expire(key, windowSeconds);
      }
      return count > maxRequests;
    } catch {
      return checkMemoryRateLimit(key, maxRequests, windowSeconds);
    }
  }

  return checkMemoryRateLimit(key, maxRequests, windowSeconds);
}

export function getClientIp(req: Request): string {
  return (
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    '127.0.0.1'
  );
}
