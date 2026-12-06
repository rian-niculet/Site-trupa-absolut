import { NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { z } from 'zod';
import { getDb, ipBans } from '@/db';
import { requireAdmin } from '@/lib/auth';
import { getClientIpFromHeaders, normalizeIp } from '@/lib/security/ip';
import { logAdminAudit } from '@/lib/security/audit';
import { syncIpBanToRedis } from '@/lib/security/ban-store';

const banSchema = z.object({
  ip: z.string().min(3).max(64),
  reason: z.string().min(3).max(240),
  durationHours: z.number().int().positive().max(24 * 365).nullable().optional(),
});

const unbanSchema = z.object({
  ip: z.string().min(3).max(64),
});

export async function POST(request: Request) {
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

  const parsed = banSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid ban payload' }, { status: 400 });
  }

  const ip = normalizeIp(parsed.data.ip);
  const callerIp = getClientIpFromHeaders(request.headers);
  if (ip === callerIp) {
    return NextResponse.json(
      { error: 'You cannot ban your own current IP address.' },
      { status: 400 }
    );
  }

  const expiresAt = parsed.data.durationHours
    ? new Date(Date.now() + parsed.data.durationHours * 3600 * 1000)
    : null;

  await db
    .insert(ipBans)
    .values({
      ipOrCidr: ip,
      reason: parsed.data.reason.trim(),
      bannedBy: admin.id,
      expiresAt,
      isActive: true,
    })
    .onConflictDoUpdate({
      target: ipBans.ipOrCidr,
      set: {
        reason: parsed.data.reason.trim(),
        bannedBy: admin.id,
        expiresAt,
        isActive: true,
      },
    });

  await syncIpBanToRedis(ip, true, expiresAt ? expiresAt.getTime() : null);

  await logAdminAudit({
    adminId: admin.id,
    action: 'BAN_IP',
    targetType: 'ip',
    targetId: ip,
    ipAddress: callerIp,
    details: { reason: parsed.data.reason, expiresAt: expiresAt?.toISOString() ?? null },
  });

  return NextResponse.json({ banned: true, ip });
}

export async function DELETE(request: Request) {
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

  const parsed = unbanSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid IP payload' }, { status: 400 });
  }

  const ip = normalizeIp(parsed.data.ip);

  await db
    .update(ipBans)
    .set({ isActive: false })
    .where(eq(ipBans.ipOrCidr, ip));

  await syncIpBanToRedis(ip, false, null);

  await logAdminAudit({
    adminId: admin.id,
    action: 'UNBAN_IP',
    targetType: 'ip',
    targetId: ip,
    ipAddress: getClientIpFromHeaders(request.headers),
  });

  return NextResponse.json({ unbanned: true, ip });
}
