'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { KeyRound, Lock } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json()) as {
        error?: string;
        user?: { role: 'USER' | 'ADMIN' };
      };
      if (!res.ok) {
        setError(data.error ?? 'Autentificare eșuată.');
        return;
      }
      router.push(data.user?.role === 'ADMIN' ? '/admin' : '/');
      router.refresh();
    } catch {
      setError('Eroare de conexiune.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="velvet-curtain-glow flex min-h-[75vh] items-center justify-center px-6 py-16">
      <div className="velvet-card w-full max-w-md rounded-2xl p-8">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/40 bg-crimson-900/70 text-gold-300">
            <KeyRound className="h-5 w-5" />
          </span>
          <div>
            <h1 className="font-display text-3xl font-semibold text-gold-100">
              Autentificare
            </h1>
            <p className="text-xs text-ivory-200/65">
              Acces administrator Trupa Absolut
            </p>
          </div>
        </div>

        {error && (
          <div className="mt-5 rounded-lg border border-crimson-500/60 bg-crimson-950/80 px-4 py-2.5 text-xs text-ivory-100">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-gold-300/80">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-gold-500/30 bg-obsidian-900 px-4 py-2.5 text-sm text-ivory-100 focus:border-gold-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-gold-300/80">
              Parolă
            </label>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-gold-500/30 bg-obsidian-900 px-4 py-2.5 text-sm text-ivory-100 focus:border-gold-400 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-crimson-700 via-crimson-600 to-gold-600 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:brightness-110 disabled:opacity-50"
          >
            <Lock className="h-3.5 w-3.5" />
            {loading ? 'Se verifică...' : 'Intră în cont'}
          </button>
        </form>
      </div>
    </div>
  );
}
