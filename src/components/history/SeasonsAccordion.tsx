'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Sparkles, Theater } from 'lucide-react';
import { useLanguage } from '@/components/i18n/LanguageProvider';

const STORAGE_KEY = 'trupa-absolut-history-season';

export function SeasonsAccordion() {
  const { t } = useLanguage();
  const [openId, setOpenId] = useState<string | null>('2026-2027');

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(STORAGE_KEY);
      if (saved === '__none__') {
        setOpenId(null);
      } else if (saved && t.history.seasons.some((s) => s.id === saved)) {
        setOpenId(saved);
      }
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [t.history.seasons]);

  function toggleSeason(id: string) {
    setOpenId((prev) => {
      const next = prev === id ? null : id;
      try {
        window.sessionStorage.setItem(STORAGE_KEY, next ?? '__none__');
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }

  return (
    <div className="mt-8 space-y-4 sm:mt-10">
      {t.history.seasons.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className="velvet-card overflow-hidden rounded-2xl transition hover:border-gold-400/50"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => toggleSeason(item.id)}
              className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left sm:gap-4 sm:px-7 sm:py-6"
            >
              <div className="flex items-center gap-3 sm:gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-500/45 bg-gradient-to-br from-crimson-800 to-obsidian-950 text-gold-300 sm:h-11 sm:w-11">
                  {isOpen ? (
                    <Sparkles className="h-4 w-4 sm:h-5 sm:w-5" />
                  ) : (
                    <Theater className="h-4 w-4 sm:h-5 sm:w-5" />
                  )}
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-gold-400 sm:text-xs sm:tracking-[0.25em]">
                    {item.season}
                  </p>
                  <h2 className="mt-0.5 font-display text-xl font-semibold text-gold-100 sm:text-3xl">
                    {item.theme}
                  </h2>
                </div>
              </div>

              <ChevronDown
                className={`h-5 w-5 shrink-0 text-gold-300 transition-transform duration-300 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-gold-500/20 px-4 py-5 sm:px-7 sm:py-6">
                    <p className="text-sm leading-relaxed text-ivory-200/80">
                      {item.summary}
                    </p>

                    <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {item.productions.map((prod) => {
                        const slug =
                          'slug' in prod && typeof prod.slug === 'string'
                            ? prod.slug
                            : undefined;

                        return (
                          <div
                            key={prod.title}
                            className="flex flex-col justify-between rounded-xl border border-gold-500/25 bg-obsidian-900/75 p-4"
                          >
                            <div>
                              <p className="font-display text-xl font-semibold text-gold-200">
                                {prod.title}
                              </p>
                              <p className="mt-1 text-xs leading-relaxed text-ivory-200/70">
                                {prod.note}
                              </p>
                            </div>

                            {slug && (
                              <Link
                                href={`/shows/${slug}`}
                                className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-crimson-700 via-crimson-600 to-gold-600 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wider text-white shadow transition hover:brightness-110"
                              >
                                {t.repertoire.ctaDetails}
                                <ArrowRight className="h-3.5 w-3.5" />
                              </Link>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
