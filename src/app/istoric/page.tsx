'use client';

import { BookOpen } from 'lucide-react';
import { useLanguage } from '@/components/i18n/LanguageProvider';
import { SeasonsAccordion } from '@/components/history/SeasonsAccordion';

export default function IstoricPage() {
  const { t } = useLanguage();

  return (
    <div className="velvet-curtain-glow min-h-[75vh] px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <div className="border-b border-gold-500/20 pb-6 sm:pb-8">
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.28em] text-gold-400">
            <BookOpen className="h-3.5 w-3.5" />
            {t.history.eyebrow}
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-ivory-50 sm:text-5xl">
            {t.history.headingStart}{' '}
            <span className="gold-gradient-text">Trupa Absolut</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ivory-200/75">
            {t.history.intro}
          </p>
        </div>

        <SeasonsAccordion />
      </div>
    </div>
  );
}
