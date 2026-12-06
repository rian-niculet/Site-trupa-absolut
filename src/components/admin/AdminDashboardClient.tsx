'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import {
  Activity,
  Ban,
  CheckCircle,
  ShieldAlert,
  Theater,
  Users,
} from 'lucide-react';

export interface AdminUserRow {
  id: string;
  email: string;
  fullName: string;
  role: 'USER' | 'ADMIN';
  isActive: boolean;
  lastLoginIp: string | null;
  lastLoginAt: string | null;
}

export interface AdminIpLogRow {
  id: number;
  ipAddress: string;
  method: string;
  path: string;
  statusCode: number;
  eventType: string;
  createdAt: string;
}

export interface AdminIpBanRow {
  id: string;
  ipOrCidr: string;
  reason: string;
  isActive: boolean;
  expiresAt: string | null;
  createdAt: string;
}

export interface AdminShowRow {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  maskVariant: string;
  isPublished: boolean;
}

export function AdminDashboardClient({
  currentAdminId,
  users,
  ipLogs,
  ipBans,
  shows,
}: {
  currentAdminId: string;
  users: AdminUserRow[];
  ipLogs: AdminIpLogRow[];
  ipBans: AdminIpBanRow[];
  shows: AdminShowRow[];
}) {
  const router = useRouter();
  const [tab, setTab] = useState<'security' | 'shows' | 'users'>('security');

  const [banIp, setBanIp] = useState('');
  const [banReason, setBanReason] = useState('');
  const [banHours, setBanHours] = useState<string>('24');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Show creator state
  const [showTitle, setShowTitle] = useState('');
  const [showSubtitle, setShowSubtitle] = useState('');
  const [showSynopsis, setShowSynopsis] = useState('');
  const [showDirector, setShowDirector] = useState('Regia: Gabriela Lovin');
  const [showDuration, setShowDuration] = useState(100);
  const [showMask, setShowMask] = useState<'comedy' | 'tragedy' | 'duet'>('duet');
  const [showVenue, setShowVenue] = useState('Casa de Cultură a Studenților Galați');
  const [showStartsAt, setShowStartsAt] = useState('2026-12-30T19:30');
  const [showTimeTbd, setShowTimeTbd] = useState(false);
  const [showCastText, setShowCastText] = useState('');
  const [showPhotosText, setShowPhotosText] = useState('');

  async function toggleUserRole(user: AdminUserRow) {
    setStatusMessage(null);
    const nextRole = user.role === 'ADMIN' ? 'USER' : 'ADMIN';
    const res = await fetch('/api/admin/users', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: user.id, role: nextRole }),
    });
    const data = (await res.json()) as { error?: string };
    if (!res.ok) {
      setStatusMessage(data.error ?? 'Eroare la actualizarea rolului.');
      return;
    }
    setStatusMessage(`Rol actualizat pentru ${user.email}: ${nextRole}`);
    router.refresh();
  }

  async function toggleUserActive(user: AdminUserRow) {
    setStatusMessage(null);
    const res = await fetch('/api/admin/users', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: user.id, isActive: !user.isActive }),
    });
    const data = (await res.json()) as { error?: string };
    if (!res.ok) {
      setStatusMessage(data.error ?? 'Eroare la actualizarea stării.');
      return;
    }
    setStatusMessage(
      `${user.email} a fost ${!user.isActive ? 'reactivat' : 'suspendat'}.`
    );
    router.refresh();
  }

  async function handleBanSubmit(e: FormEvent) {
    e.preventDefault();
    setStatusMessage(null);
    const durationHours = banHours === 'permanent' ? null : Number(banHours);
    const res = await fetch('/api/admin/security/ban', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ip: banIp.trim(),
        reason: banReason.trim(),
        durationHours,
      }),
    });
    const data = (await res.json()) as { error?: string };
    if (!res.ok) {
      setStatusMessage(data.error ?? 'Nu s-a putut bloca IP-ul.');
      return;
    }
    setBanIp('');
    setBanReason('');
    setStatusMessage('IP blocat cu succes în middleware și baza de date.');
    router.refresh();
  }

  async function handleUnban(ip: string) {
    setStatusMessage(null);
    const res = await fetch('/api/admin/security/ban', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ip }),
    });
    if (res.ok) {
      setStatusMessage(`IP-ul ${ip} a fost deblocat.`);
      router.refresh();
    }
  }

  async function handleCreateShow(e: FormEvent) {
    e.preventDefault();
    setStatusMessage(null);

    const cast = showCastText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [actor, role] = line.split('-').map((s) => s.trim());
        return { actor: actor || line, role: role || 'Distribuție' };
      });

    const photos = showPhotosText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line, idx) => {
        const [url, caption] = line.split('|').map((s) => s.trim());
        return {
          url: url || undefined,
          caption: caption || `Fotografie spectacol #${idx + 1}`,
        };
      });

    const res = await fetch('/api/admin/shows', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: showTitle,
        subtitle: showSubtitle,
        synopsis: showSynopsis,
        director: showDirector,
        durationMinutes: Number(showDuration),
        maskVariant: showMask,
        venueName: showVenue,
        startsAt: new Date(showStartsAt).toISOString(),
        timeTbd: showTimeTbd,
        cast,
        photos,
      }),
    });
    const data = (await res.json()) as { error?: string };
    if (!res.ok) {
      setStatusMessage(data.error ?? 'Eroare la crearea spectacolului.');
      return;
    }
    setShowTitle('');
    setShowSubtitle('');
    setShowSynopsis('');
    setShowCastText('');
    setShowPhotosText('');
    setStatusMessage('Spectacol adăugat și publicat.');
    router.refresh();
  }

  async function toggleShowPublish(show: AdminShowRow) {
    setStatusMessage(null);
    const res = await fetch('/api/admin/shows', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ showId: show.id, isPublished: !show.isPublished }),
    });
    if (res.ok) {
      setStatusMessage(
        `${show.title} este acum ${!show.isPublished ? 'publicat' : 'ascuns'}.`
      );
      router.refresh();
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="flex flex-col justify-between gap-4 border-b border-gold-500/20 pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-gold-400">
            Panou Protejat /admin
          </p>
          <h1 className="mt-1 font-display text-4xl font-semibold text-gold-100">
            Centru Operațiuni & Securitate
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('security')}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
              tab === 'security'
                ? 'bg-gold-500 text-[#070405]'
                : 'border border-gold-500/30 text-ivory-200 hover:border-gold-400'
            }`}
          >
            <ShieldAlert className="h-3.5 w-3.5" />
            Activitate IP & Banuri
          </button>
          <button
            type="button"
            onClick={() => setTab('shows')}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
              tab === 'shows'
                ? 'bg-gold-500 text-[#070405]'
                : 'border border-gold-500/30 text-ivory-200 hover:border-gold-400'
            }`}
          >
            <Theater className="h-3.5 w-3.5" />
            Spectacole
          </button>
          <button
            type="button"
            onClick={() => setTab('users')}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
              tab === 'users'
                ? 'bg-gold-500 text-[#070405]'
                : 'border border-gold-500/30 text-ivory-200 hover:border-gold-400'
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            Utilizatori
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="velvet-card rounded-xl p-5">
          <p className="text-xs uppercase tracking-wider text-gold-300/75">
            Utilizatori
          </p>
          <p className="mt-2 font-display text-3xl font-semibold text-ivory-50">
            {users.length}
          </p>
        </div>
        <div className="velvet-card rounded-xl p-5">
          <p className="text-xs uppercase tracking-wider text-gold-300/75">
            Spectacole Active
          </p>
          <p className="mt-2 font-display text-3xl font-semibold text-gold-300">
            {shows.filter((s) => s.isPublished).length} / {shows.length}
          </p>
        </div>
        <div className="velvet-card rounded-xl p-5">
          <p className="text-xs uppercase tracking-wider text-gold-300/75">
            Evenimente IP Recente
          </p>
          <p className="mt-2 font-display text-3xl font-semibold text-ivory-50">
            {ipLogs.length}
          </p>
        </div>
        <div className="velvet-card rounded-xl p-5">
          <p className="text-xs uppercase tracking-wider text-gold-300/75">
            IP-uri Blocate Activ
          </p>
          <p className="mt-2 font-display text-3xl font-semibold text-crimson-400">
            {ipBans.filter((b) => b.isActive).length}
          </p>
        </div>
      </div>

      {statusMessage && (
        <div className="mt-6 rounded-xl border border-gold-500/40 bg-crimson-950/70 px-4 py-3 text-xs text-gold-200">
          {statusMessage}
        </div>
      )}

      {/* Security & IP Tab */}
      {tab === 'security' && (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="velvet-card rounded-2xl p-6 lg:col-span-5">
            <h2 className="flex items-center gap-2 font-display text-2xl font-semibold text-gold-200">
              <Ban className="h-5 w-5 text-crimson-400" />
              Blochează Adresă IP
            </h2>
            <form onSubmit={handleBanSubmit} className="mt-4 space-y-3">
              <input
                type="text"
                required
                placeholder="ex: 203.0.113.42"
                value={banIp}
                onChange={(e) => setBanIp(e.target.value)}
                className="w-full rounded-lg border border-gold-500/30 bg-obsidian-900 px-3.5 py-2 text-xs text-ivory-100 focus:border-gold-400 focus:outline-none"
              />
              <input
                type="text"
                required
                placeholder="Motiv (ex: brute-force / spam)"
                value={banReason}
                onChange={(e) => setBanReason(e.target.value)}
                className="w-full rounded-lg border border-gold-500/30 bg-obsidian-900 px-3.5 py-2 text-xs text-ivory-100 focus:border-gold-400 focus:outline-none"
              />
              <select
                value={banHours}
                onChange={(e) => setBanHours(e.target.value)}
                className="w-full rounded-lg border border-gold-500/30 bg-obsidian-900 px-3.5 py-2 text-xs text-ivory-100 focus:border-gold-400 focus:outline-none"
              >
                <option value="1">1 oră</option>
                <option value="24">24 ore</option>
                <option value="168">7 zile</option>
                <option value="permanent">Permanent</option>
              </select>
              <button
                type="submit"
                className="w-full rounded-full bg-crimson-700 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-crimson-600"
              >
                Aplică Ban IP
              </button>
            </form>

            <h3 className="mt-8 text-xs font-semibold uppercase tracking-wider text-gold-300">
              Lista IP-uri Blocate
            </h3>
            <div className="mt-3 space-y-2">
              {ipBans.filter((b) => b.isActive).length === 0 ? (
                <p className="text-xs text-ivory-200/50">Niciun IP blocat activ.</p>
              ) : (
                ipBans
                  .filter((b) => b.isActive)
                  .map((b) => (
                    <div
                      key={b.id}
                      className="flex items-center justify-between rounded-lg border border-crimson-500/30 bg-obsidian-900/70 px-3 py-2 text-xs"
                    >
                      <div>
                        <p className="font-mono text-gold-200">{b.ipOrCidr}</p>
                        <p className="text-[11px] text-ivory-200/60">{b.reason}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleUnban(b.ipOrCidr)}
                        className="rounded-full border border-gold-500/30 px-2.5 py-1 text-[11px] text-gold-300 hover:bg-gold-500/10"
                      >
                        Deblochează
                      </button>
                    </div>
                  ))
              )}
            </div>
          </div>

          <div className="velvet-card rounded-2xl p-6 lg:col-span-7">
            <h2 className="flex items-center gap-2 font-display text-2xl font-semibold text-gold-200">
              <Activity className="h-5 w-5 text-gold-400" />
              Jurnal Activitate IP
            </h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-gold-500/20 text-gold-300/80">
                  <tr>
                    <th className="py-2 pr-3">IP</th>
                    <th className="py-2 pr-3">Eveniment</th>
                    <th className="py-2 pr-3">Rută</th>
                    <th className="py-2 pr-3">Status</th>
                    <th className="py-2">Acțiune</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gold-500/10">
                  {ipLogs.map((log) => (
                    <tr key={log.id} className="text-ivory-200/80">
                      <td className="py-2 pr-3 font-mono">{log.ipAddress}</td>
                      <td className="py-2 pr-3">{log.eventType}</td>
                      <td className="py-2 pr-3">
                        {log.method} {log.path}
                      </td>
                      <td className="py-2 pr-3">{log.statusCode}</td>
                      <td className="py-2">
                        <button
                          type="button"
                          onClick={() => {
                            setBanIp(log.ipAddress);
                            setBanReason(`Activitate suspectă (${log.eventType})`);
                          }}
                          className="text-[11px] text-crimson-400 underline underline-offset-2 hover:text-crimson-300"
                        >
                          Selectează pt. Ban
                        </button>
                      </td>
                    </tr>
                  ))}
                  {ipLogs.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-6 text-center text-ivory-200/50">
                        Niciun eveniment înregistrat încă.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Shows Manager Tab */}
      {tab === 'shows' && (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="velvet-card rounded-2xl p-6 lg:col-span-5">
            <h2 className="font-display text-2xl font-semibold text-gold-200">
              Adaugă Spectacol Nou
            </h2>
            <form onSubmit={handleCreateShow} className="mt-4 space-y-3">
              <input
                type="text"
                required
                placeholder="Titlu spectacol"
                value={showTitle}
                onChange={(e) => setShowTitle(e.target.value)}
                className="w-full rounded-lg border border-gold-500/30 bg-obsidian-900 px-3.5 py-2 text-xs text-ivory-100"
              />
              <input
                type="text"
                required
                placeholder="Subtitlu / Adaptare"
                value={showSubtitle}
                onChange={(e) => setShowSubtitle(e.target.value)}
                className="w-full rounded-lg border border-gold-500/30 bg-obsidian-900 px-3.5 py-2 text-xs text-ivory-100"
              />
              <textarea
                required
                rows={3}
                placeholder="Descrierea completă a spectacolului..."
                value={showSynopsis}
                onChange={(e) => setShowSynopsis(e.target.value)}
                className="w-full rounded-lg border border-gold-500/30 bg-obsidian-900 px-3.5 py-2 text-xs text-ivory-100"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  required
                  placeholder="Regizor"
                  value={showDirector}
                  onChange={(e) => setShowDirector(e.target.value)}
                  className="rounded-lg border border-gold-500/30 bg-obsidian-900 px-3 py-2 text-xs text-ivory-100"
                />
                <input
                  type="number"
                  required
                  min={15}
                  value={showDuration}
                  onChange={(e) => setShowDuration(Number(e.target.value))}
                  className="rounded-lg border border-gold-500/30 bg-obsidian-900 px-3 py-2 text-xs text-ivory-100"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={showMask}
                  onChange={(e) =>
                    setShowMask(e.target.value as 'comedy' | 'tragedy' | 'duet')
                  }
                  className="rounded-lg border border-gold-500/30 bg-obsidian-900 px-3 py-2 text-xs text-ivory-100"
                >
                  <option value="comedy">Comedie</option>
                  <option value="tragedy">Dramă</option>
                  <option value="duet">Teatru absurd</option>
                </select>
                <input
                  type="datetime-local"
                  required
                  value={showStartsAt}
                  onChange={(e) => setShowStartsAt(e.target.value)}
                  className="rounded-lg border border-gold-500/30 bg-obsidian-900 px-3 py-2 text-xs text-ivory-100"
                />
              </div>
              <input
                type="text"
                required
                placeholder="Locație"
                value={showVenue}
                onChange={(e) => setShowVenue(e.target.value)}
                className="w-full rounded-lg border border-gold-500/30 bg-obsidian-900 px-3.5 py-2 text-xs text-ivory-100"
              />
              <label className="flex cursor-pointer items-center gap-2 text-xs text-ivory-200/80">
                <input
                  type="checkbox"
                  checked={showTimeTbd}
                  onChange={(e) => setShowTimeTbd(e.target.checked)}
                  className="h-4 w-4 accent-gold-500"
                />
                Ora nu este stabilită încă („Ora urmează să fie anunțată”)
              </label>
              <textarea
                rows={3}
                placeholder="Distribuție (câte un rând: Nume Actor - Rol)"
                value={showCastText}
                onChange={(e) => setShowCastText(e.target.value)}
                className="w-full rounded-lg border border-gold-500/30 bg-obsidian-900 px-3.5 py-2 text-xs text-ivory-100"
              />
              <textarea
                rows={2}
                placeholder="Poze (câte un rând: /images/shows/poza1.jpg | Descriere)"
                value={showPhotosText}
                onChange={(e) => setShowPhotosText(e.target.value)}
                className="w-full rounded-lg border border-gold-500/30 bg-obsidian-900 px-3.5 py-2 text-xs text-ivory-100"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-gradient-to-r from-crimson-700 to-gold-600 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
              >
                Publică Spectacol
              </button>
            </form>
          </div>

          <div className="velvet-card rounded-2xl p-6 lg:col-span-7">
            <h2 className="font-display text-2xl font-semibold text-gold-200">
              Repertoriu în Baza de Date
            </h2>
            <div className="mt-4 space-y-3">
              {shows.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between rounded-xl border border-gold-500/20 bg-obsidian-900/70 p-4 text-xs"
                >
                  <div>
                    <p className="font-display text-xl text-gold-100">{s.title}</p>
                    <p className="text-ivory-200/65">
                      {s.subtitle} · {s.durationMinutes} min
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleShowPublish(s)}
                    className={`rounded-full px-3.5 py-1.5 font-semibold ${
                      s.isPublished
                        ? 'border border-emerald-500/40 bg-emerald-950/60 text-emerald-300'
                        : 'border border-crimson-500/40 bg-crimson-950/60 text-crimson-300'
                    }`}
                  >
                    {s.isPublished ? 'Publicat' : 'Ascuns'}
                  </button>
                </div>
              ))}
              {shows.length === 0 && (
                <p className="py-6 text-center text-xs text-ivory-200/50">
                  Niciun spectacol în baza de date. Rulează <code>npm run db:seed</code> sau adaugă unul din stânga.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {tab === 'users' && (
        <div className="velvet-card mt-8 rounded-2xl p-6">
          <h2 className="font-display text-2xl font-semibold text-gold-200">
            Gestiune Utilizatori & Roluri
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-gold-500/20 text-gold-300/80">
                <tr>
                  <th className="py-2 pr-4">Nume</th>
                  <th className="py-2 pr-4">Email</th>
                  <th className="py-2 pr-4">Rol</th>
                  <th className="py-2 pr-4">Stare</th>
                  <th className="py-2 pr-4">Ultimul IP</th>
                  <th className="py-2">Acțiuni</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold-500/10">
                {users.map((u) => (
                  <tr key={u.id} className="text-ivory-200/85">
                    <td className="py-2.5 pr-4">{u.fullName}</td>
                    <td className="py-2.5 pr-4">{u.email}</td>
                    <td className="py-2.5 pr-4 font-semibold text-gold-300">
                      {u.role}
                    </td>
                    <td className="py-2.5 pr-4">
                      {u.isActive ? (
                        <span className="inline-flex items-center gap-1 text-emerald-400">
                          <CheckCircle className="h-3.5 w-3.5" /> Activ
                        </span>
                      ) : (
                        <span className="text-crimson-400">Suspendat</span>
                      )}
                    </td>
                    <td className="py-2.5 pr-4 font-mono">
                      {u.lastLoginIp ?? '—'}
                    </td>
                    <td className="py-2.5 space-x-2">
                      <button
                        type="button"
                        disabled={u.id === currentAdminId}
                        onClick={() => toggleUserRole(u)}
                        className="rounded-full border border-gold-500/30 px-2.5 py-1 text-[11px] text-gold-200 hover:bg-gold-500/10 disabled:opacity-40"
                      >
                        Schimbă Rol
                      </button>
                      <button
                        type="button"
                        disabled={u.id === currentAdminId}
                        onClick={() => toggleUserActive(u)}
                        className="rounded-full border border-crimson-500/40 px-2.5 py-1 text-[11px] text-crimson-300 hover:bg-crimson-900/40 disabled:opacity-40"
                      >
                        {u.isActive ? 'Suspendă' : 'Reactivează'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
