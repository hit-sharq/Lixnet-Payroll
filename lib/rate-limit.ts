import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

// Only initialize Redis if both env vars are present (graceful fallback otherwise)
function getRedis(): Redis | null {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) {
    console.warn('[RateLimit] UPSTASH_REDIS_REST_URL or UPSTASH_REDIS_REST_TOKEN not set — rate limiting disabled');
    return null;
  }
  return new Redis({ url, token });
}

const redis = getRedis();

export const authRateLimit = redis
  ? new Ratelimit({ redis, limiter: Ratelimit.slidingWindow(5, '60 s') })
  : null;

export const generalRateLimit = redis
  ? new Ratelimit({ redis, limiter: Ratelimit.slidingWindow(100, '1 h') })
  : null;

export async function withAuthRateLimit(key: string): Promise<{ pass: boolean; reset?: number }> {
  if (!authRateLimit) return { pass: true }; // No Redis → no rate limit
  const result = await authRateLimit.limit(key);
  return { pass: result.success, reset: result.reset };
}

export async function withGeneralRateLimit(key: string): Promise<{ pass: boolean; reset?: number }> {
  if (!generalRateLimit) return { pass: true }; // No Redis → no rate limit
  const result = await generalRateLimit.limit(key);
  return { pass: result.success, reset: result.reset };
}


