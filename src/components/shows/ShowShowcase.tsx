'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Camera, Clock, MapPin, Users } from 'lucide-react';
import type { DemoShow } from '@/lib/demo-data';
import { formatPerformanceDate } from '@/lib/date-format';
import { getVenueMapsUrl } from '@/lib/venue';
import { useLanguage } from '@/components/i18n/LanguageProvider';
import { TheaterMasksAccent } from '@/components/three/TheaterMasksAccent';

export function ShowShowcase({
  shows,
  isDemoMode,
}: {
  shows: DemoShow[];
  isDemoMode: boolean;
}) {
  const { locale, t } = useLanguage();

  return (
    <section id="repertoire" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="flex flex-col justify-between gap-4 border-b border-gold-500/20 pb-6 sm:pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-gold-400">
            {t.repertoire.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-ivory-50 sm:text-5xl">
            {t.repertoire.headingStart}{' '}
            <span className="gold-gradient-text">{t.repertoire.headingAccent}</span>
          </h2>
        </div>

        <p className="text-xs text-ivory-200/70">
          {t.repertoire.hintPrefix} <strong>{t.repertoire.hintStrong}</strong>.
        </p>
      </div>

      {isDemoMode && (
        <div className="mt-6 rounded-xl border border-gold-500/30 bg-crimson-950/50 px-4 py-3 text-xs text-gold-200">
          <strong>{t.repertoire.previewBannerStrong}</strong>{' '}
          {t.repertoire.previewBannerBody}
        </div>
      )}

      <div className="mt-8 grid gap-6 sm:mt-12 sm:gap-8 lg:grid-cols-3">
        {shows.map((show, idx) => {
          const subtitle =
            locale === 'en' && show.subtitleEn ? show.subtitleEn : show.subtitle;
          const synopsis =
            locale === 'en' && show.synopsisEn ? show.synopsisEn : show.synopsis;
          const director =
            locale === 'en' && show.directorEn ? show.directorEn : show.director;

          return (
            <motion.article
              key={show.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="velvet-card group flex flex-col justify-between overflow-hidden rounded-2xl p-5 transition hover:border-gold-400/50 sm:p-6"
            >
              <div>
                <div className="relative mb-5 aspect-[3/4] w-full overflow-hidden rounded-xl border border-gold-500/25 bg-gradient-to-b from-crimson-950/75 to-obsidian-950 sm:mb-6">
                  {show.posterUrl ? (
                    <Link
                      href={`/shows/${show.slug}`}
                      className="block h-full w-full"
                    >
                      <img
                        src={show.posterUrl}
                        alt={`Afiș ${show.title}`}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                      />
                    </Link>
                  ) : (
                    <TheaterMasksAccent variant={show.maskVariant} />
                  )}
                  <span className="pointer-events-none absolute right-3 top-3 rounded-full border border-gold-500/45 bg-obsidian-950/90 px-2.5 py-1 text-[10px] uppercase tracking-widest text-gold-300 shadow-md">
                    {t.repertoire.genres[show.maskVariant]}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-semibold text-gold-100 transition group-hover:text-gold-300 sm:text-3xl">
                  <Link
                    href={`/shows/${show.slug}`}
                    className="decoration-gold-500/60 underline-offset-4 hover:underline"
                  >
                    {show.title}
                  </Link>
                </h3>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-crimson-400">
                  {subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ivory-200/75 sm:mt-4">
                  {synopsis}
                </p>

                <div className="mt-5 space-y-2 border-t border-gold-500/15 pt-4 text-xs text-ivory-200/70">
                  <p className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 shrink-0 text-gold-400" />
                    <span>
                      {formatPerformanceDate(show.nextDate, show.timeTbd, locale)}
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-400" />
                    <a
                      href={getVenueMapsUrl(show.venue)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-gold-500/50 underline-offset-2 transition hover:text-gold-300"
                    >
                      {show.venue}
                    </a>
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-gold-400" />
                    {show.durationMinutes} {t.repertoire.minutes} · {director}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3 border-t border-gold-500/20 pt-5">
                <div className="flex items-center justify-between text-[11px] text-gold-200/80">
                  <span className="inline-flex items-center gap-1.5">
                    <Camera className="h-3.5 w-3.5 text-gold-400" />
                    {show.photos.length} {t.repertoire.photoCountLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-gold-400" />
                    {show.cast.length} {t.repertoire.castCountLabel}
                  </span>
                </div>

                <Link
                  href={`/shows/${show.slug}`}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-crimson-700 via-crimson-600 to-gold-600 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-lg transition hover:brightness-110"
                >
                  {t.repertoire.ctaDetails}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
