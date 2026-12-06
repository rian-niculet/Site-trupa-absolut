'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, History, Users, X, ZoomIn } from 'lucide-react';
import { useLanguage } from '@/components/i18n/LanguageProvider';
import {
  FORMER_MEMBERS,
  LEADERSHIP_MEMBERS,
  TEAM_MEMBERS,
  type TeamMemberItem,
} from '@/lib/team-data';

export default function EchipaPage() {
  const { locale, t } = useLanguage();
  const [zoomedMember, setZoomedMember] = useState<{
    src: string;
    name: string;
    role: string;
  } | null>(null);

  useEffect(() => {
    if (!zoomedMember) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setZoomedMember(null);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomedMember]);

  function renderMemberCard(member: TeamMemberItem) {
    const memberRole = locale === 'en' ? member.roleEn : member.role;
    const memberNote = locale === 'en' ? member.noteEn : member.note;
    const photoUrl = member.photoUrl;
    return (
      <article
        key={member.id}
        className="velvet-card group overflow-hidden rounded-2xl p-3.5 transition hover:border-gold-400/50"
      >
        {photoUrl ? (
          <button
            type="button"
            onClick={() =>
              setZoomedMember({ src: photoUrl, name: member.name, role: memberRole })
            }
            aria-label={member.name}
            className="relative block w-full overflow-hidden rounded-xl focus:outline-none focus:ring-2 focus:ring-gold-400"
          >
            <img
              src={photoUrl}
              alt={member.name}
              className={`aspect-[3/4] w-full rounded-xl transition duration-500 group-hover:scale-105 ${
                member.photoFit === 'contain'
                  ? 'bg-obsidian-950/75 object-contain object-center'
                  : 'object-cover object-top'
              }`}
            />
            <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full border border-gold-400/50 bg-obsidian-950/85 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-gold-200 opacity-90 transition group-hover:opacity-100">
              <ZoomIn className="h-3 w-3" />
              Zoom
            </span>
          </button>
        ) : (
          <div className="flex aspect-[3/4] w-full flex-col items-center justify-center rounded-xl border border-dashed border-gold-500/35 bg-gradient-to-br from-crimson-950/60 via-obsidian-900 to-obsidian-950 p-4 text-center">
            <Camera className="h-9 w-9 text-gold-400/55" />
            <p className="mt-2.5 text-xs font-medium text-gold-200/75">
              {locale === 'en' ? 'Photo coming soon' : 'Fotografie în curând'}
            </p>
          </div>
        )}

        <div className="px-1.5 pb-1 pt-3.5">
          <p className="text-[11px] uppercase tracking-[0.2em] text-crimson-400">
            {memberRole}
          </p>
          <h3 className="mt-1 font-display text-2xl font-semibold text-gold-100">
            {member.name}
          </h3>
          {memberNote && (
            <p className="mt-1.5 text-xs leading-relaxed text-ivory-200/75">
              {memberNote}
            </p>
          )}
        </div>
      </article>
    );
  }

  return (
    <div className="velvet-curtain-glow min-h-[75vh] px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <div className="border-b border-gold-500/20 pb-6 sm:pb-8">
          <p className="text-xs uppercase tracking-[0.28em] text-gold-400">
            {t.team.eyebrow}
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-ivory-50 sm:text-5xl">
            {t.team.headingStart}{' '}
            <span className="gold-gradient-text">Trupa Absolut</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ivory-200/75">
            {t.team.intro}
          </p>
        </div>

        {/* Leadership */}
        <div className="mt-8 grid gap-6 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
          {LEADERSHIP_MEMBERS.map(renderMemberCard)}
        </div>

        {/* Troupe Members */}
        <section className="mt-12 sm:mt-16">
          <div className="flex flex-col gap-2 border-b border-gold-500/20 pb-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-2.5">
                <Users className="h-5 w-5 text-gold-400" />
                <h2 className="font-display text-2xl font-semibold text-gold-100 sm:text-3xl">
                  {t.team.membersHeading}
                </h2>
                <span className="rounded-full border border-gold-500/35 bg-crimson-950/60 px-2.5 py-0.5 text-xs font-medium text-gold-300">
                  {TEAM_MEMBERS.length}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-ivory-200/75">
                {t.team.membersIntro}
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM_MEMBERS.map(renderMemberCard)}
          </div>
        </section>

        {/* Former Members */}
        <section className="mt-12 sm:mt-16">
          <div className="border-b border-gold-500/20 pb-4">
            <div className="flex items-center gap-2.5">
              <History className="h-5 w-5 text-gold-400" />
              <h2 className="font-display text-2xl font-semibold text-gold-100 sm:text-3xl">
                {t.team.formerHeading}
              </h2>
              <span className="rounded-full border border-gold-500/35 bg-crimson-950/60 px-2.5 py-0.5 text-xs font-medium text-gold-300">
                {FORMER_MEMBERS.length}
              </span>
            </div>
            <p className="mt-1.5 text-sm text-ivory-200/75">{t.team.formerIntro}</p>
          </div>

          {FORMER_MEMBERS.length > 0 ? (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ...FORMER_MEMBERS.filter((m) => !m.pinLast),
                ...FORMER_MEMBERS.filter((m) => m.pinLast),
              ].map(renderMemberCard)}
            </div>
          ) : (
            <p className="mt-6 rounded-2xl border border-dashed border-gold-500/30 bg-obsidian-900/60 px-5 py-6 text-center text-sm text-ivory-200/70">
              {t.team.formerEmpty}
            </p>
          )}
        </section>
      </div>

      {/* Member Portrait Zoom Lightbox */}
      <AnimatePresence>
        {zoomedMember && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={zoomedMember.name}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setZoomedMember(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.84 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.88 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] max-w-3xl overflow-hidden rounded-2xl border border-gold-500/40 bg-obsidian-950 p-3 shadow-[0_24px_80px_rgba(0,0,0,0.9)]"
            >
              <button
                type="button"
                onClick={() => setZoomedMember(null)}
                aria-label={t.nav.menuClose}
                className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-gold-400/50 bg-obsidian-950/90 text-gold-200 transition hover:bg-crimson-900"
              >
                <X className="h-5 w-5" />
              </button>

              <img
                src={zoomedMember.src}
                alt={zoomedMember.name}
                className="max-h-[76vh] w-auto rounded-xl object-contain"
              />

              <div className="mt-3 px-2 pb-1 text-center">
                <p className="font-display text-xl font-semibold text-gold-100">
                  {zoomedMember.name}
                </p>
                <p className="text-xs uppercase tracking-wider text-crimson-400">
                  {zoomedMember.role}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
