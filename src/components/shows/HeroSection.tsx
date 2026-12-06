'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowDownRight, Sparkles, Theater } from 'lucide-react';
import { useLanguage } from '@/components/i18n/LanguageProvider';
import { TheaterMasksAccent } from '@/components/three/TheaterMasksAccent';

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="velvet-curtain-glow relative overflow-hidden border-b border-gold-500/20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(212,175,55,0.12),transparent_55%)]"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/35 bg-crimson-950/75 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] text-gold-300 sm:px-4 sm:text-xs sm:tracking-[0.26em]">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-gold-400" />
            <span>{t.hero.seasonPill}</span>
          </div>

          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ivory-50 sm:mt-6 sm:text-6xl lg:text-7xl">
            {t.hero.titleStart}{' '}
            <span className="gold-gradient-text italic">{t.hero.titleAccent}</span>{' '}
            {t.hero.titleEnd}
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ivory-200/80 sm:mt-6 sm:text-lg">
            <strong>{t.hero.descriptionPrefix}</strong> {t.hero.descriptionBody}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              href="#repertoire"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-crimson-700 via-crimson-600 to-gold-600 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white shadow-[0_10px_35px_rgba(185,28,28,0.5)] transition hover:scale-[1.02] hover:brightness-110 sm:w-auto sm:px-7 sm:text-sm"
            >
              {t.hero.ctaShows}
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </Link>
            <Link
              href="#manifesto"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold-500/40 bg-obsidian-900/70 px-6 py-3.5 text-xs font-medium text-gold-200 transition hover:border-gold-400 hover:bg-crimson-950/60 sm:w-auto sm:text-sm"
            >
              <Theater className="h-4 w-4 text-gold-400" />
              {t.hero.ctaManifesto}
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-5"
        >
          <div className="relative mx-auto aspect-square max-w-[260px] rounded-full border border-gold-500/25 bg-gradient-to-b from-crimson-950/50 via-obsidian-900/60 to-obsidian-950/90 p-2.5 shadow-[0_0_90px_rgba(143,17,32,0.45)] sm:max-w-[380px] sm:p-3 lg:max-w-[440px]">
            <div className="h-full w-full overflow-hidden rounded-full border border-gold-400/20">
              <TheaterMasksAccent variant="duet" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
