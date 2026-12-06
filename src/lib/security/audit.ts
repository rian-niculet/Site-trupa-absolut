import 'server-only';
import { and, eq, gt, isNull, or } from 'drizzle-orm';
import { adminAuditLogs, getDb, ipActivityLogs, ipBans } from '@/db';
import { isIpBannedFast } from './ban-store';

export type IpEventType =
  | 'PAGE_VIEW'
  | 'AUTH_SUCCESS'
  | 'AUTH_FAIL'
  | 'RATE_LIMITED'
  | 'BANNED_HIT'
  | 'ADMIN_ACTION';

export async function logIpActivity(params: {
  ipAddress: string;
  userId?: string | null;
  method: string;
  path: string;
  statusCode: number;
  eventType: IpEventType;
  userAgent?: string | null;
  metadata?: Record<string, unknown>;
}): Promise<void> {
  const db = getDb();
  if (!db) return;

  try {
    await db.insert(ipActivityLogs).values({
      ipAddress: params.ipAddress,
      userId: params.userId ?? null,
      method: params.method.slice(0, 12),
      path: params.path.slice(0, 500),
      statusCode: params.statusCode,
      eventType: params.eventType,
      userAgent: params.userAgent?.slice(0, 512) ?? null,
      metadata: params.metadata ?? null,
    });
  } catch {
    // Logging must never crash user requests
  }
}

export async function logAdminAudit(params: {
  adminId: string;
  action: string;
  targetType: string;
  targetId: string;
  ipAddress: string;
  details?: Record<string, unknown>;
}): Promise<void> {
  const db = getDb();
  if (!db) return;

  try {
    await db.insert(adminAuditLogs).values({
      adminId: params.adminId,
      action: params.action,
      targetType: params.targetType,
      targetId: params.targetId,
      ipAddress: params.ipAddress,
      details: params.details ?? null,
    });
  } catch {
    // Non-fatal
  }
}

export async function isIpBannedServer(ip: string): Promise<boolean> {
  if (await isIpBannedFast(ip)) return true;

  const db = getDb();
  if (!db) return false;

  try {
    const rows = await db
      .select({ id: ipBans.id })
      .from(ipBans)
      .where(
        and(
          eq(ipBans.ipOrCidr, ip),
          eq(ipBans.isActive, true),
          or(isNull(ipBans.expiresAt), gt(ipBans.expiresAt, new Date()))
        )
      )
      .limit(1);
    return rows.length > 0;
  } catch {
    return false;
  }
}
