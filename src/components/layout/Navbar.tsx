'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Globe,
  LogOut,
  Menu,
  Moon,
  ShieldCheck,
  Sun,
  Theater,
  X,
} from 'lucide-react';
import { useLanguage } from '@/components/i18n/LanguageProvider';
import { useTheme } from '@/components/theme/ThemeProvider';

interface NavbarProps {
  user: {
    id: string;
    email: string;
    fullName: string;
    role: 'USER' | 'ADMIN';
  } | null;
}

export function Navbar({ user }: NavbarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { locale, toggleLocale, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);
  const hasAnimatedOnce = useRef(false);
  const [animatePill, setAnimatePill] = useState(false);

  const navItems = [
    {
      href: '/#repertoire',
      label: t.nav.repertoire,
      active: pathname === '/' || pathname.startsWith('/shows/'),
      isRoute: false,
    },
    {
      href: '/echipa',
      label: t.nav.team,
      active: pathname === '/echipa',
      isRoute: true,
    },
    {
      href: '/istoric',
      label: t.nav.history,
      active: pathname === '/istoric',
      isRoute: true,
    },
    {
      href: '/contact',
      label: t.nav.contact,
      active: pathname === '/contact',
      isRoute: true,
    },
  ];

  const activeIndex = navItems.findIndex((item) => item.active);

  const measureActivePill = useCallback(() => {
    if (activeIndex < 0) {
      setPill(null);
      return;
    }
    const el = linkRefs.current[activeIndex];
    if (!el || el.offsetWidth === 0) return;

    if (hasAnimatedOnce.current) {
      setAnimatePill(true);
    } else {
      hasAnimatedOnce.current = true;
      setAnimatePill(false);
    }

    setPill({ left: el.offsetLeft, width: el.offsetWidth });
  }, [activeIndex]);

  useLayoutEffect(() => {
    measureActivePill();
  }, [measureActivePill, locale]);

  useEffect(() => {
    window.addEventListener('resize', measureActivePill);
    return () => window.removeEventListener('resize', measureActivePill);
  }, [measureActivePill]);

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    setMobileOpen(false);
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-40 border-b border-gold-500/20 bg-obsidian-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-4">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="group flex shrink-0 items-center gap-2.5 sm:gap-3"
        >
          <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-gold-500/60 bg-obsidian-950 shadow-[0_0_20px_rgba(212,175,55,0.25)] transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11">
            <img
              src="/images/logo-teatrul-absolut.jpg"
              alt="Logo Teatrul Absolut"
              className="h-full w-full scale-[1.12] rounded-full object-cover"
            />
          </span>
          <div className="whitespace-nowrap">
            <p className="font-display text-lg font-semibold tracking-wide gold-gradient-text sm:text-xl">
              TRUPA ABSOLUT
            </p>
            <p className="text-[9px] uppercase tracking-[0.22em] text-gold-400/70 sm:text-[10px] sm:tracking-[0.28em]">
              {t.brandSubtitle}
            </p>
          </div>
        </Link>

        <nav className="relative hidden items-center gap-1 overflow-hidden rounded-full border border-gold-500/20 bg-obsidian-900/60 p-1 whitespace-nowrap text-sm backdrop-blur-sm lg:flex">
          {pill && (
            <span
              aria-hidden="true"
              style={{
                width: `${pill.width}px`,
                transform: `translate3d(${pill.left}px, 0, 0)`,
              }}
              className={`pointer-events-none absolute bottom-1 left-0 top-1 rounded-full border border-gold-400/55 bg-gradient-to-r from-crimson-900/80 via-crimson-950/85 to-gold-600/25 shadow-[0_0_18px_rgba(212,175,55,0.22)] ${
                animatePill
                  ? 'transition-[transform,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]'
                  : ''
              }`}
            />
          )}
          {navItems.map((item, idx) => (
            <Link
              key={item.href}
              ref={(el) => {
                linkRefs.current[idx] = el;
              }}
              href={item.href}
              aria-current={item.isRoute && item.active ? 'page' : undefined}
              className={`relative z-10 rounded-full px-4 py-1.5 transition-colors duration-200 ${
                item.active
                  ? !pill
                    ? 'border border-gold-400/55 bg-crimson-950/80 font-semibold text-gold-200'
                    : 'font-semibold text-gold-200'
                  : 'text-ivory-200/80 hover:text-gold-300'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {user ? (
            <>
              {user.role === 'ADMIN' && (
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/50 bg-crimson-900/60 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold-200 transition hover:bg-crimson-800 sm:px-4 sm:py-2"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{t.nav.admin}</span>
                </Link>
              )}
              <button
                type="button"
                onClick={handleLogout}
                className="hidden items-center gap-1.5 rounded-full border border-gold-500/25 px-3.5 py-2 text-xs text-ivory-100 transition hover:border-gold-400/60 hover:text-gold-300 sm:inline-flex"
              >
                <LogOut className="h-3.5 w-3.5" />
                {t.nav.logout}
              </button>
            </>
          ) : (
            <Link
              href="/#repertoire"
              className="hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-crimson-700 via-crimson-600 to-gold-600 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white shadow-[0_0_25px_rgba(185,28,28,0.45)] transition hover:brightness-110 sm:inline-flex"
            >
              <Theater className="h-3.5 w-3.5" />
              {t.nav.shows}
            </Link>
          )}

          {/* Theme Switcher (Black / White) */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark'
                ? locale === 'ro'
                  ? 'Schimbă tema în alb'
                  : 'Switch to light theme'
                : locale === 'ro'
                ? 'Schimbă tema în negru'
                : 'Switch to dark theme'
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/40 bg-crimson-950/75 px-2.5 py-2 text-xs font-semibold tracking-wider text-gold-200 transition hover:border-gold-400 hover:bg-crimson-900 sm:px-3"
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5 text-gold-400" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-gold-400" />
            )}
            <span className="hidden sm:inline">
              {theme === 'dark'
                ? locale === 'ro'
                  ? 'Alb'
                  : 'Light'
                : locale === 'ro'
                ? 'Negru'
                : 'Dark'}
            </span>
          </button>

          {/* Top-right corner Language Switcher */}
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={
              locale === 'ro' ? 'Switch language to English' : 'Schimbă limba în Română'
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/40 bg-crimson-950/75 px-3 py-2 text-xs font-semibold tracking-wider text-gold-200 transition hover:border-gold-400 hover:bg-crimson-900"
          >
            <Globe className="h-3.5 w-3.5 text-gold-400" />
            <span>{locale === 'ro' ? 'RO' : 'EN'}</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold-500/35 bg-obsidian-900 text-gold-200 transition hover:border-gold-400 lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-gold-500/20 bg-obsidian-950/95 lg:hidden"
          >
            <nav className="flex flex-col gap-2 px-4 py-4 text-sm">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={item.isRoute && item.active ? 'page' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={
                    item.active
                      ? 'rounded-xl border border-gold-400/65 bg-crimson-950/60 px-4 py-3 font-semibold text-gold-200 transition'
                      : 'rounded-xl border border-gold-500/15 bg-obsidian-900/70 px-4 py-3 text-ivory-100 transition hover:border-gold-400/50 hover:text-gold-300'
                  }
                >
                  {item.label}
                </Link>
              ))}
              {user && (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="mt-1 flex items-center justify-center gap-2 rounded-xl border border-crimson-500/40 bg-crimson-950/60 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-ivory-100"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  {t.nav.logout}
                </button>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
