import { NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { z } from 'zod';
import { getDb, users } from '@/db';
import { createSession, verifyPassword } from '@/lib/auth';
import { getClientIpFromHeaders } from '@/lib/security/ip';
import { isIpBannedServer, logIpActivity } from '@/lib/security/audit';
import { checkRateLimit } from '@/lib/security/rate-limiter';

const loginSchema = z.object({
  email: z.string().email().max(200),
  password: z.string().min(8).max(128),
});

export async function POST(request: Request) {
  const clientIp = getClientIpFromHeaders(request.headers);
  const userAgent = request.headers.get('user-agent');

  if (await isIpBannedServer(clientIp)) {
    await logIpActivity({
      ipAddress: clientIp,
      method: 'POST',
      path: '/api/auth/login',
      statusCode: 403,
      eventType: 'BANNED_HIT',
      userAgent,
    });
    return NextResponse.json({ error: 'Access denied' }, { status: 403 });
  }

  const db = getDb();
  if (!db) {
    return NextResponse.json(
      { error: 'Database is not configured. Add DATABASE_URL to .env.local.' },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid email or password format.' }, { status: 400 });
  }

  const email = parsed.data.email.toLowerCase();

  // Per-(IP + email) and per-account rate limiting against distributed credential stuffing
  const pairLimit = await checkRateLimit(`login-pair:${clientIp}:${email}`, 5, 15 * 60);
  const acctLimit = await checkRateLimit(`login-acct:${email}`, 12, 15 * 60);

  if (!pairLimit.allowed || !acctLimit.allowed) {
    await logIpActivity({
      ipAddress: clientIp,
      method: 'POST',
      path: '/api/auth/login',
      statusCode: 429,
      eventType: 'RATE_LIMITED',
      userAgent,
      metadata: { email },
    });
    const resetAt = Math.max(pairLimit.resetAtMs, acctLimit.resetAtMs);
    const retryAfter = Math.max(1, Math.ceil((resetAt - Date.now()) / 1000));
    return NextResponse.json(
      { error: 'Prea multe încercări de autentificare. Încearcă mai târziu.' },
      { status: 429, headers: { 'Retry-After': String(retryAfter) } }
    );
  }

  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  if (!user || !user.isActive || !verifyPassword(parsed.data.password, user.passwordHash)) {
    await logIpActivity({
      ipAddress: clientIp,
      userId: user?.id ?? null,
      method: 'POST',
      path: '/api/auth/login',
      statusCode: 401,
      eventType: 'AUTH_FAIL',
      userAgent,
      metadata: { email },
    });
    return NextResponse.json({ error: 'Invalid credentials.' }, { status: 401 });
  }

  await createSession(user.id, clientIp, userAgent);
  await db
    .update(users)
    .set({ lastLoginAt: new Date(), lastLoginIp: clientIp })
    .where(eq(users.id, user.id));

  await logIpActivity({
    ipAddress: clientIp,
    userId: user.id,
    method: 'POST',
    path: '/api/auth/login',
    statusCode: 200,
    eventType: 'AUTH_SUCCESS',
    userAgent,
  });

  return NextResponse.json({
    user: {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      role: user.role,
    },
  });
}
