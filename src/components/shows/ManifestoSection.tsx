'use client';

import { useLanguage } from '@/components/i18n/LanguageProvider';

export function ManifestoSection() {
  const { t } = useLanguage();

  return (
    <section
      id="manifesto"
      className="border-t border-gold-500/20 bg-gradient-to-b from-obsidian-950 via-crimson-950/25 to-obsidian-950 py-14 sm:py-20"
    >
      <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:gap-10 sm:px-6 md:grid-cols-3">
        {t.manifesto.map((card) => (
          <div key={card.eyebrow} className="velvet-card rounded-2xl p-5 sm:p-6">
            <p className="text-xs uppercase tracking-[0.25em] text-gold-400">
              {card.eyebrow}
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-ivory-50">
              {card.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ivory-200/75">
              {card.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
