export function normalizeIp(raw: string | null | undefined): string {
  if (!raw) return '127.0.0.1';
  const trimmed = raw.trim();
  if (trimmed.startsWith('::ffff:')) {
    return trimmed.slice(7);
  }
  if (trimmed === '::1') {
    return '127.0.0.1';
  }
  return trimmed;
}

/**
 * Extracts client IP preferring platform-verified headers over spoofable X-Forwarded-For.
 */
export function getClientIpFromHeaders(headers: Headers): string {
  const cfIp = headers.get('cf-connecting-ip');
  if (cfIp) return normalizeIp(cfIp);

  const vercelIp = headers.get('x-vercel-forwarded-for');
  if (vercelIp) return normalizeIp(vercelIp.split(',')[0]);

  const realIp = headers.get('x-real-ip');
  if (realIp) return normalizeIp(realIp);

  const forwarded = headers.get('x-forwarded-for');
  if (forwarded) {
    const parts = forwarded
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length > 0) {
      return normalizeIp(parts[parts.length - 1]);
    }
  }

  return '127.0.0.1';
}
