import { redirect } from 'next/navigation';
import { desc } from 'drizzle-orm';
import { getDb, ipActivityLogs, ipBans, shows, users } from '@/db';
import { getSessionUser } from '@/lib/auth';
import { AdminDashboardClient } from '@/components/admin/AdminDashboardClient';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const user = await getSessionUser();
  if (!user) {
    redirect('/login?next=/admin');
  }
  if (user.role !== 'ADMIN') {
    redirect('/');
  }

  const db = getDb();
  if (!db) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h1 className="font-display text-4xl text-gold-200">
          Baza de date nu este configurată
        </h1>
        <p className="mt-3 text-sm text-ivory-200/75">
          Setează <code>DATABASE_URL</code> în <code>.env.local</code> și
          rulează <code>npm run db:push</code> + <code>npm run db:seed</code>.
        </p>
      </div>
    );
  }

  const [userRows, ipLogRows, ipBanRows, showRows] = await Promise.all([
    db
      .select({
        id: users.id,
        email: users.email,
        fullName: users.fullName,
        role: users.role,
        isActive: users.isActive,
        lastLoginIp: users.lastLoginIp,
        lastLoginAt: users.lastLoginAt,
      })
      .from(users)
      .orderBy(desc(users.createdAt))
      .limit(100),
    db
      .select({
        id: ipActivityLogs.id,
        ipAddress: ipActivityLogs.ipAddress,
        method: ipActivityLogs.method,
        path: ipActivityLogs.path,
        statusCode: ipActivityLogs.statusCode,
        eventType: ipActivityLogs.eventType,
        createdAt: ipActivityLogs.createdAt,
      })
      .from(ipActivityLogs)
      .orderBy(desc(ipActivityLogs.createdAt))
      .limit(100),
    db
      .select({
        id: ipBans.id,
        ipOrCidr: ipBans.ipOrCidr,
        reason: ipBans.reason,
        isActive: ipBans.isActive,
        expiresAt: ipBans.expiresAt,
        createdAt: ipBans.createdAt,
      })
      .from(ipBans)
      .orderBy(desc(ipBans.createdAt))
      .limit(100),
    db
      .select({
        id: shows.id,
        slug: shows.slug,
        title: shows.title,
        subtitle: shows.subtitle,
        durationMinutes: shows.durationMinutes,
        maskVariant: shows.maskVariant,
        isPublished: shows.isPublished,
      })
      .from(shows)
      .orderBy(desc(shows.createdAt))
      .limit(100),
  ]);

  return (
    <AdminDashboardClient
      currentAdminId={user.id}
      users={userRows.map((u) => ({
        ...u,
        lastLoginIp: u.lastLoginIp ? String(u.lastLoginIp) : null,
        lastLoginAt: u.lastLoginAt ? u.lastLoginAt.toISOString() : null,
      }))}
      ipLogs={ipLogRows.map((l) => ({
        ...l,
        ipAddress: String(l.ipAddress),
        createdAt: l.createdAt.toISOString(),
      }))}
      ipBans={ipBanRows.map((b) => ({
        ...b,
        expiresAt: b.expiresAt ? b.expiresAt.toISOString() : null,
        createdAt: b.createdAt.toISOString(),
      }))}
      shows={showRows}
    />
  );
}
