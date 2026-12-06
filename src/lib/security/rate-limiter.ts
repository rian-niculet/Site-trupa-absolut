export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  resetAtMs: number;
}

interface MemoryBucket {
  count: number;
  resetAtMs: number;
}

const globalForRateLimit = globalThis as unknown as {
  rateLimitStore?: Map<string, MemoryBucket>;
};

const memoryStore =
  globalForRateLimit.rateLimitStore ?? new Map<string, MemoryBucket>();
globalForRateLimit.rateLimitStore = memoryStore;

async function checkUpstashLimit(
  key: string,
  limit: number,
  windowSeconds: number
): Promise<RateLimitResult | null> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;

  try {
    const res = await fetch(`${url}/pipeline`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify([
        ['INCR', key],
        ['EXPIRE', key, windowSeconds, 'NX'],
        ['TTL', key],
      ]),
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const data = (await res.json()) as Array<{ result: number }>;
    const count = Number(data[0]?.result ?? 1);
    const ttl = Math.max(1, Number(data[2]?.result ?? windowSeconds));
    return {
      allowed: count <= limit,
      limit,
      remaining: Math.max(0, limit - count),
      resetAtMs: Date.now() + ttl * 1000,
    };
  } catch {
    return null;
  }
}

export async function checkRateLimit(
  bucketKey: string,
  limit: number,
  windowSeconds: number
): Promise<RateLimitResult> {
  const redisResult = await checkUpstashLimit(
    `rl:${bucketKey}`,
    limit,
    windowSeconds
  );
  if (redisResult) return redisResult;

  const now = Date.now();
  const existing = memoryStore.get(bucketKey);

  if (!existing || existing.resetAtMs <= now) {
    const resetAtMs = now + windowSeconds * 1000;
    memoryStore.set(bucketKey, { count: 1, resetAtMs });
    return {
      allowed: true,
      limit,
      remaining: Math.max(0, limit - 1),
      resetAtMs,
    };
  }

  existing.count += 1;
  memoryStore.set(bucketKey, existing);

  // Prevent unbounded growth in memory fallback
  if (memoryStore.size > 10_000) {
    for (const [k, v] of memoryStore.entries()) {
      if (v.resetAtMs <= now) memoryStore.delete(k);
    }
  }

  return {
    allowed: existing.count <= limit,
    limit,
    remaining: Math.max(0, limit - existing.count),
    resetAtMs: existing.resetAtMs,
  };
}
