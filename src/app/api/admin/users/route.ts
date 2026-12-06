import { NextResponse } from 'next/server';
import { and, count, eq } from 'drizzle-orm';
import { z } from 'zod';
import { getDb, users } from '@/db';
import { requireAdmin, revokeAllUserSessions } from '@/lib/auth';
import { getClientIpFromHeaders } from '@/lib/security/ip';
import { logAdminAudit } from '@/lib/security/audit';

const updateUserSchema = z.object({
  userId: z.string().uuid(),
  role: z.enum(['USER', 'ADMIN']).optional(),
  isActive: z.boolean().optional(),
});

export async function PATCH(request: Request) {
  let admin;
  try {
    admin = await requireAdmin();
  } catch {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const db = getDb();
  if (!db) {
    return NextResponse.json({ error: 'Database not configured' }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const parsed = updateUserSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }

  const { userId, role, isActive } = parsed.data;

  // Prevent demoting/suspending the last active admin
  if (role === 'USER' || isActive === false) {
    const [{ total }] = await db
      .select({ total: count() })
      .from(users)
      .where(and(eq(users.role, 'ADMIN'), eq(users.isActive, true)));

    if (userId === admin.id && total <= 1) {
      return NextResponse.json(
        { error: 'Cannot demote or suspend the last active administrator.' },
        { status: 400 }
      );
    }
  }

  const updates: Partial<typeof users.$inferInsert> = { updatedAt: new Date() };
  if (role !== undefined) updates.role = role;
  if (isActive !== undefined) updates.isActive = isActive;

  const [updated] = await db
    .update(users)
    .set(updates)
    .where(eq(users.id, userId))
    .returning({
      id: users.id,
      email: users.email,
      role: users.role,
      isActive: users.isActive,
    });

  if (!updated) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 });
  }

  if (isActive === false || role !== undefined) {
    await revokeAllUserSessions(userId);
  }

  await logAdminAudit({
    adminId: admin.id,
    action: 'UPDATE_USER',
    targetType: 'user',
    targetId: userId,
    ipAddress: getClientIpFromHeaders(request.headers),
    details: { role, isActive },
  });

  return NextResponse.json({ user: updated });
}
