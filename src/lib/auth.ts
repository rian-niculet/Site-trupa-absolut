import 'server-only';
import { createHash, randomBytes } from 'node:crypto';
import { cookies } from 'next/headers';
import { and, eq, gt, isNull } from 'drizzle-orm';
import { getDb, sessions, users } from '@/db';
import { hashPassword, verifyPassword } from '@/lib/password';

export { hashPassword, verifyPassword };

export const SESSION_COOKIE_NAME =
  process.env.NODE_ENV === 'production' ? '__Host-trupa_session' : 'trupa_session';

const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 30; // 30 days persistent admin/user session

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  role: 'USER' | 'ADMIN';
  isActive: boolean;
}

export function hashSessionToken(rawToken: string): string {
  const pepper = process.env.SESSION_SECRET ?? 'dev-only-session-pepper';
  return createHash('sha256').update(`${rawToken}:${pepper}`).digest('hex');
}

export async function createSession(
  userId: string,
  ipAddress: string | null,
  userAgent: string | null
): Promise<string> {
  const db = getDb();
  if (!db) {
    throw new Error('DATABASE_URL is not configured');
  }

  const rawToken = randomBytes(32).toString('hex');
  const tokenHash = hashSessionToken(rawToken);
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);

  await db.insert(sessions).values({
    id: tokenHash,
    userId,
    ipAddress: ipAddress ?? undefined,
    userAgent: userAgent ?? undefined,
    expiresAt,
  });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, rawToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
  });

  return rawToken;
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
}

export async function getSessionUser(): Promise<AuthUser | null> {
  const db = getDb();
  if (!db) return null;

  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!rawToken) return null;

  try {
    const tokenHash = hashSessionToken(rawToken);
    const rows = await db
      .select({
        id: users.id,
        email: users.email,
        fullName: users.fullName,
        role: users.role,
        isActive: users.isActive,
      })
      .from(sessions)
      .innerJoin(users, eq(sessions.userId, users.id))
      .where(
        and(
          eq(sessions.id, tokenHash),
          isNull(sessions.revokedAt),
          gt(sessions.expiresAt, new Date()),
          eq(users.isActive, true)
        )
      )
      .limit(1);

    return rows[0] ?? null;
  } catch {
    return null;
  }
}

export async function requireUser(): Promise<AuthUser> {
  const user = await getSessionUser();
  if (!user) {
    throw new Error('UNAUTHORIZED');
  }
  return user;
}

export async function requireAdmin(): Promise<AuthUser> {
  const user = await getSessionUser();
  if (!user || user.role !== 'ADMIN') {
    throw new Error('FORBIDDEN');
  }
  return user;
}

export async function revokeCurrentSession(): Promise<void> {
  const db = getDb();
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (db && rawToken) {
    const tokenHash = hashSessionToken(rawToken);
    await db
      .update(sessions)
      .set({ revokedAt: new Date() })
      .where(eq(sessions.id, tokenHash));
  }

  await clearSessionCookie();
}

export async function revokeAllUserSessions(userId: string): Promise<void> {
  const db = getDb();
  if (!db) return;
  await db
    .update(sessions)
    .set({ revokedAt: new Date() })
    .where(and(eq(sessions.userId, userId), isNull(sessions.revokedAt)));
}
