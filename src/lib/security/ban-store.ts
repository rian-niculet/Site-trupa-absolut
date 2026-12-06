const globalForBans = globalThis as unknown as {
  bannedIps?: Map<string, number | null>;
};

const localBanCache = globalForBans.bannedIps ?? new Map<string, number | null>();
globalForBans.bannedIps = localBanCache;

export function setLocalIpBan(ip: string, expiresAtMs: number | null): void {
  localBanCache.set(ip, expiresAtMs);
}

export function removeLocalIpBan(ip: string): void {
  localBanCache.delete(ip);
}

export async function syncIpBanToRedis(
  ip: string,
  banned: boolean,
  expiresAtMs: number | null
): Promise<void> {
  if (banned) {
    setLocalIpBan(ip, expiresAtMs);
  } else {
    removeLocalIpBan(ip);
  }

  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return;

  try {
    if (banned) {
      const cmd =
        expiresAtMs && expiresAtMs > Date.now()
          ? ['SET', `ban:${ip}`, '1', 'EX', Math.ceil((expiresAtMs - Date.now()) / 1000)]
          : ['SET', `ban:${ip}`, '1'];
      await fetch(`${url}/pipeline`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify([cmd]),
        cache: 'no-store',
      });
    } else {
      await fetch(`${url}/del/${encodeURIComponent(`ban:${ip}`)}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
    }
  } catch {
    // Non-fatal: PostgreSQL remains source of truth
  }
}

export async function isIpBannedFast(ip: string): Promise<boolean> {
  const localExpiry = localBanCache.get(ip);
  if (localExpiry !== undefined) {
    if (localExpiry === null || localExpiry > Date.now()) {
      return true;
    }
    localBanCache.delete(ip);
  }

  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return false;

  try {
    const res = await fetch(`${url}/get/${encodeURIComponent(`ban:${ip}`)}`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
    });
    if (!res.ok) return false;
    const body = (await res.json()) as { result: string | null };
    return body.result === '1';
  } catch {
    return false;
  }
}
