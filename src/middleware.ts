import { NextResponse, type NextRequest } from 'next/server';
import { getClientIpFromHeaders } from '@/lib/security/ip';
import { isIpBannedFast } from '@/lib/security/ban-store';
import { checkRateLimit } from '@/lib/security/rate-limiter';

const SESSION_COOKIE_CANDIDATES = ['__Host-trupa_session', 'trupa_session'];
const STATE_CHANGING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

function isSameOriginMutation(request: NextRequest): boolean {
  const originHeader = request.headers.get('origin');
  const hostHeader =
    request.headers.get('x-forwarded-host') ?? request.headers.get('host');

  if (!hostHeader) return false;
  if (!originHeader) {
    const referer = request.headers.get('referer');
    if (!referer) return true;
    try {
      return new URL(referer).host === hostHeader;
    } catch {
      return false;
    }
  }

  try {
    return new URL(originHeader).host === hostHeader;
  } catch {
    return false;
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Anti-CSRF Origin/Host validation on state-changing routes
  if (STATE_CHANGING_METHODS.has(request.method) && !isSameOriginMutation(request)) {
    return NextResponse.json(
      { error: 'Cross-origin mutation rejected.' },
      { status: 403 }
    );
  }

  const clientIp = getClientIpFromHeaders(request.headers);

  // 2. Fast IP Ban Gate
  if (await isIpBannedFast(clientIp)) {
    return NextResponse.json(
      { error: 'Access denied from this IP address.' },
      { status: 403 }
    );
  }

  // 3. Tiered Rate Limiting
  let rateLimitResult;
  if (pathname.startsWith('/api/auth/')) {
    rateLimitResult = await checkRateLimit(`auth:${clientIp}`, 10, 15 * 60);
  } else if (pathname.startsWith('/api/')) {
    rateLimitResult = await checkRateLimit(`api:${clientIp}`, 90, 60);
  } else {
    rateLimitResult = await checkRateLimit(`page:${clientIp}`, 180, 60);
  }

  if (!rateLimitResult.allowed) {
    const retryAfter = Math.max(
      1,
      Math.ceil((rateLimitResult.resetAtMs - Date.now()) / 1000)
    );
    return NextResponse.json(
      { error: 'Too many requests. Please slow down.' },
      {
        status: 429,
        headers: {
          'Retry-After': String(retryAfter),
          'X-RateLimit-Limit': String(rateLimitResult.limit),
          'X-RateLimit-Remaining': '0',
        },
      }
    );
  }

  // 4. Early Session Gate for protected routes (full RBAC check still runs server-side)
  if (pathname.startsWith('/admin') || pathname.startsWith('/api/admin')) {
    const hasSessionCookie = SESSION_COOKIE_CANDIDATES.some((name) =>
      Boolean(request.cookies.get(name)?.value)
    );
    if (!hasSessionCookie) {
      if (pathname.startsWith('/api/')) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('next', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // 5. Propagate normalized IP & attach rate-limit telemetry headers
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-trupa-client-ip', clientIp);

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });
  response.headers.set('X-RateLimit-Limit', String(rateLimitResult.limit));
  response.headers.set('X-RateLimit-Remaining', String(rateLimitResult.remaining));
  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
