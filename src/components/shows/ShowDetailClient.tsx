'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Calendar,
  CalendarPlus,
  Camera,
  Check,
  Clock,
  MapPin,
  Search,
  Share2,
  Sparkles,
  Users,
  X,
  ZoomIn,
} from 'lucide-react';
import type { DemoShow } from '@/lib/demo-data';
import { formatPerformanceDate } from '@/lib/date-format';
import { getVenueMapsUrl } from '@/lib/venue';
import { useLanguage } from '@/components/i18n/LanguageProvider';
import { TheaterMasksAccent } from '@/components/three/TheaterMasksAccent';

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function toGCalDate(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function buildGoogleCalendarUrl(show: DemoShow, synopsis: string): string {
  const start = new Date(show.nextDate);
  const end = new Date(start.getTime() + show.durationMinutes * 60_000);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${show.title} — Trupa Absolut`,
    dates: `${toGCalDate(start)}/${toGCalDate(end)}`,
    details: `${synopsis}\n\n${show.director}`,
    location: show.venue,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function ShowDetailClient({ show }: { show: DemoShow }) {
  const { locale, t } = useLanguage();
  const [zoomedPhoto, setZoomedPhoto] = useState<{
    src: string;
    caption: string;
  } | null>(null);
  const [castQuery, setCastQuery] = useState('');
  const [copied, setCopied] = useState(false);

  const normalizedQuery = normalizeText(castQuery.trim());
  const filteredCast = useMemo(() => {
    if (!normalizedQuery) return show.cast;
    return show.cast.filter(
      (member) =>
        normalizeText(member.actor).includes(normalizedQuery) ||
        normalizeText(member.role).includes(normalizedQuery)
    );
  }, [normalizedQuery, show.cast]);

  async function handleShare() {
    const shareUrl = window.location.href;
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `${show.title} — Trupa Absolut`,
          url: shareUrl,
        });
        return;
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return;
      }
    }

    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  }

  useEffect(() => {
    if (!zoomedPhoto) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setZoomedPhoto(null);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomedPhoto]);

  const subtitle =
    locale === 'en' && show.subtitleEn ? show.subtitleEn : show.subtitle;
  const synopsis =
    locale === 'en' && show.synopsisEn ? show.synopsisEn : show.synopsis;
  const director =
    locale === 'en' && show.directorEn ? show.directorEn : show.director;

  return (
    <div className="velvet-curtain-glow mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <Link
        href={show.isArchive ? '/istoric' : '/#repertoire'}
        className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-gold-300 hover:text-gold-200"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        {show.isArchive ? t.showDetail.backToHistory : t.showDetail.back}
      </Link>

      <div className="mt-6 grid items-center gap-6 sm:mt-8 sm:gap-10 lg:grid-cols-12">
        <div
          className={`velvet-card overflow-hidden rounded-2xl p-3 sm:p-4 lg:col-span-5 ${
            show.posterUrl ? '' : 'h-64 sm:h-80 lg:h-[400px]'
          }`}
        >
          {show.posterUrl ? (
            <button
              type="button"
              onClick={() =>
                setZoomedPhoto({
                  src: show.posterUrl!,
                  caption: show.title,
                })
              }
              aria-label={`Mărește afișul ${show.title}`}
              className="group relative block w-full overflow-hidden rounded-xl focus:outline-none focus:ring-2 focus:ring-gold-400"
            >
              <img
                src={show.posterUrl}
                alt={`Afiș ${show.title}`}
                className="h-auto w-full rounded-xl object-contain transition duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full border border-gold-400/50 bg-obsidian-950/85 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-gold-200 opacity-90 transition group-hover:opacity-100">
                <ZoomIn className="h-3 w-3" />
                Zoom
              </span>
            </button>
          ) : (
            <TheaterMasksAccent variant={show.maskVariant} />
          )}
        </div>

        <div className="velvet-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/35 bg-crimson-950/75 px-3.5 py-1 text-[11px] uppercase tracking-[0.22em] text-gold-300">
            <Sparkles className="h-3 w-3 text-gold-400" />
            {t.repertoire.genres[show.maskVariant]}
          </div>

          <h1 className="mt-4 font-display text-3xl font-semibold text-gold-100 sm:text-5xl">
            {show.title}
          </h1>
          <p className="mt-2 text-xs uppercase tracking-[0.22em] text-crimson-400">
            {subtitle}
          </p>

          <div className="mt-5 sm:mt-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-300">
              {t.showDetail.descriptionHeading}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ivory-200/85 sm:text-base">
              {synopsis}
            </p>
          </div>

          <div className="mt-6 space-y-2.5 border-t border-gold-500/20 pt-5 text-xs text-ivory-200/80">
            <p className="flex items-center gap-2">
              <Calendar className="h-4 w-4 shrink-0 text-gold-400" />
              {formatPerformanceDate(show.nextDate, show.timeTbd, locale, show.dateTbd)}
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-gold-400" />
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
              <Clock className="h-4 w-4 shrink-0 text-gold-400" />
              {show.durationMinutes} {t.repertoire.minutes} · {director}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/40 bg-crimson-950/60 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gold-200 transition hover:border-gold-400 hover:bg-crimson-900/70"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Share2 className="h-3.5 w-3.5 text-gold-400" />
              )}
              {copied ? t.showDetail.linkCopied : t.showDetail.shareShow}
            </button>

            {!show.isArchive && !show.timeTbd && !show.dateTbd && (
              <a
                href={buildGoogleCalendarUrl(show, synopsis)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-crimson-700 via-crimson-600 to-gold-600 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white shadow transition hover:brightness-110"
              >
                <CalendarPlus className="h-3.5 w-3.5" />
                {t.showDetail.addToCalendar}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Photo Gallery */}
      <section className="mt-12 sm:mt-14">
        <div className="flex items-center gap-2.5 border-b border-gold-500/20 pb-4">
          <Camera className="h-5 w-5 text-gold-400" />
          <h2 className="font-display text-2xl font-semibold text-gold-100 sm:text-3xl">
            {t.showDetail.galleryHeading}
          </h2>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {show.photos.map((photo, index) => {
            const caption =
              locale === 'en' && photo.captionEn ? photo.captionEn : photo.caption;
            return (
              <figure
                key={`${photo.caption}-${index}`}
                className="velvet-card overflow-hidden rounded-2xl p-3"
              >
                {photo.url ? (
                  <button
                    type="button"
                    onClick={() =>
                      setZoomedPhoto({ src: photo.url!, caption })
                    }
                    aria-label={`Mărește imaginea: ${caption}`}
                    className="group relative block w-full overflow-hidden rounded-xl focus:outline-none focus:ring-2 focus:ring-gold-400"
                  >
                    <img
                      src={photo.url}
                      alt={`${show.title} — ${caption}`}
                      className="aspect-[4/3] w-full rounded-xl object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full border border-gold-400/50 bg-obsidian-950/85 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-gold-200 opacity-90 transition group-hover:opacity-100">
                      <ZoomIn className="h-3 w-3" />
                      Zoom
                    </span>
                  </button>
                ) : (
                  <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-xl border border-dashed border-gold-500/35 bg-gradient-to-br from-crimson-950/60 via-obsidian-900 to-obsidian-950 p-4 text-center">
                    <Camera className="h-8 w-8 text-gold-400/60" />
                    <p className="mt-2 text-xs font-medium text-gold-200/80">
                      {t.showDetail.photoSlot} #{index + 1}
                    </p>
                    <p className="mt-1 text-[11px] text-ivory-200/50">
                      {t.showDetail.photoHint}
                    </p>
                  </div>
                )}
                <figcaption className="mt-3 px-1 text-xs text-ivory-200/80">
                  {caption}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>

      {/* Cast */}
      <section className="mt-12 sm:mt-14">
        <div className="flex flex-col gap-4 border-b border-gold-500/20 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <Users className="h-5 w-5 text-gold-400" />
            <h2 className="font-display text-2xl font-semibold text-gold-100 sm:text-3xl">
              {t.showDetail.castHeading}
            </h2>
            <span className="rounded-full border border-gold-500/35 bg-crimson-950/60 px-2.5 py-0.5 text-xs font-medium text-gold-300">
              {normalizedQuery
                ? `${filteredCast.length} / ${show.cast.length}`
                : show.cast.length}
            </span>
          </div>

          {show.cast.length > 3 && (
            <div className="relative w-full sm:w-80">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-400" />
              <input
                type="search"
                value={castQuery}
                onChange={(e) => setCastQuery(e.target.value)}
                placeholder={t.showDetail.castSearchPlaceholder}
                aria-label={t.showDetail.castSearchPlaceholder}
                className="w-full rounded-full border border-gold-500/35 bg-obsidian-900/80 py-2 pl-10 pr-9 text-xs text-ivory-100 placeholder:text-ivory-200/45 focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400"
              />
              {castQuery && (
                <button
                  type="button"
                  onClick={() => setCastQuery('')}
                  aria-label={t.showDetail.castSearchClear}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-gold-300 transition hover:bg-crimson-950 hover:text-gold-200"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          )}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {!normalizedQuery && (
            <div className="velvet-card rounded-2xl border-gold-400/40 p-5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-gold-400">
                {t.showDetail.directorLabel}
              </p>
              <p className="mt-1 font-display text-2xl font-semibold text-gold-100">
                {director.replace(/^(Regia:\s*|Directed by\s*)/i, '')}
              </p>
            </div>
          )}

          {filteredCast.map((member, idx) => (
            <div
              key={`${member.role}-${member.actor}-${idx}`}
              className="velvet-card rounded-2xl p-5"
            >
              <p className="text-[11px] uppercase tracking-[0.22em] text-crimson-400">
                {member.role}
              </p>
              <p className="mt-1 font-display text-2xl font-semibold text-ivory-50">
                {member.actor}
              </p>
            </div>
          ))}
        </div>

        {normalizedQuery && filteredCast.length === 0 && (
          <div className="velvet-card mt-6 flex flex-col items-center justify-center gap-3 rounded-2xl p-8 text-center">
            <p className="text-sm text-ivory-200/80">
              {t.showDetail.castSearchEmpty}{' '}
              <span className="font-semibold text-gold-300">„{castQuery}”</span>.
            </p>
            <button
              type="button"
              onClick={() => setCastQuery('')}
              className="rounded-full border border-gold-500/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold-200 transition hover:border-gold-400 hover:bg-crimson-950/60"
            >
              {t.showDetail.castSearchReset}
            </button>
          </div>
        )}
      </section>

      {/* Interactive Zoom Lightbox Modal */}
      <AnimatePresence>
        {zoomedPhoto && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={zoomedPhoto.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setZoomedPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.84 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.88 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] max-w-5xl overflow-hidden rounded-2xl border border-gold-500/40 bg-obsidian-950 p-3 shadow-[0_24px_80px_rgba(0,0,0,0.9)]"
            >
              <button
                type="button"
                onClick={() => setZoomedPhoto(null)}
                aria-label={t.nav.menuClose}
                className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-gold-400/50 bg-obsidian-950/90 text-gold-200 transition hover:bg-crimson-900"
              >
                <X className="h-5 w-5" />
              </button>

              <img
                src={zoomedPhoto.src}
                alt={zoomedPhoto.caption}
                className="max-h-[78vh] w-auto rounded-xl object-contain"
              />

              <p className="mt-3 px-2 pb-1 text-center text-xs text-gold-200">
                {zoomedPhoto.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
