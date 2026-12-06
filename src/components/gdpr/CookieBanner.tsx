'use client';

import { useEffect, useState } from 'react';
import { Cookie, Shield, SlidersHorizontal, X } from 'lucide-react';
import { useConsent } from './ConsentProvider';
import { useLanguage } from '@/components/i18n/LanguageProvider';

export function CookieBanner() {
  const {
    consent,
    showBanner,
    showModal,
    acceptAll,
    rejectNonEssential,
    savePreferences,
    openPreferences,
    closeModal,
  } = useConsent();
  const { t } = useLanguage();

  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    if (consent) {
      setAnalytics(consent.analytics);
      setMarketing(consent.marketing);
    }
  }, [consent]);

  return (
    <>
      {showBanner && (
        <aside
          aria-label={t.gdpr.modalTitle}
          className="fixed bottom-3 left-3 right-3 z-50 mx-auto max-w-3xl rounded-2xl border border-gold-500/35 bg-obsidian-950/95 px-4 py-3.5 shadow-[0_24px_60px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:left-4 sm:right-4"
        >
          <div className="flex flex-col gap-3.5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold-500/40 bg-crimson-900/60 text-gold-300 sm:h-9 sm:w-9">
                <Cookie className="h-4 w-4" />
              </span>
              <div className="space-y-1 text-xs leading-relaxed text-ivory-200/85">
                <p className="font-semibold text-gold-200">{t.gdpr.bannerTitle}</p>
                <p>{t.gdpr.bannerBody}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={openPreferences}
                className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/30 px-3 py-2 text-xs text-ivory-100 transition hover:border-gold-400"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                {t.gdpr.customize}
              </button>
              <button
                type="button"
                onClick={rejectNonEssential}
                className="rounded-full border border-crimson-500/50 bg-crimson-950/70 px-3.5 py-2 text-xs font-medium text-ivory-100 transition hover:bg-crimson-900"
              >
                {t.gdpr.essentialOnly}
              </button>
              <button
                type="button"
                onClick={acceptAll}
                className="rounded-full bg-gradient-to-r from-gold-600 to-gold-400 px-4 py-2 text-xs font-semibold text-[#070405] transition hover:brightness-110"
              >
                {t.gdpr.acceptAll}
              </button>
            </div>
          </div>
        </aside>
      )}

      {showModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.gdpr.modalTitle}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div className="velvet-card w-full max-w-lg rounded-2xl p-5 text-ivory-100 sm:p-6">
            <div className="flex items-center justify-between border-b border-gold-500/20 pb-4">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-gold-400" />
                <h2 className="font-display text-2xl font-semibold text-gold-200">
                  {t.gdpr.modalTitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label={t.nav.menuClose}
                className="rounded-full p-1.5 text-ivory-200/70 hover:bg-crimson-900/50 hover:text-gold-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm">
              <div className="flex items-start justify-between gap-4 rounded-xl border border-gold-500/20 bg-obsidian-900/70 p-4">
                <div>
                  <p className="font-semibold text-gold-200">
                    {t.gdpr.essentialTitle}
                  </p>
                  <p className="mt-1 text-xs text-ivory-200/70">
                    {t.gdpr.essentialBody}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-gold-500/20 px-2.5 py-1 text-[11px] font-semibold text-gold-300">
                  {t.gdpr.activeBadge}
                </span>
              </div>

              <label className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-gold-500/20 bg-obsidian-900/70 p-4">
                <div>
                  <p className="font-semibold text-ivory-100">
                    {t.gdpr.analyticsTitle}
                  </p>
                  <p className="mt-1 text-xs text-ivory-200/70">
                    {t.gdpr.analyticsBody}
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-gold-500"
                />
              </label>

              <label className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-gold-500/20 bg-obsidian-900/70 p-4">
                <div>
                  <p className="font-semibold text-ivory-100">
                    {t.gdpr.marketingTitle}
                  </p>
                  <p className="mt-1 text-xs text-ivory-200/70">
                    {t.gdpr.marketingBody}
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={marketing}
                  onChange={(e) => setMarketing(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-gold-500"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={rejectNonEssential}
                className="rounded-full border border-crimson-500/50 px-4 py-2 text-xs font-medium text-ivory-100 hover:bg-crimson-950"
              >
                {t.gdpr.rejectNonEssential}
              </button>
              <button
                type="button"
                onClick={() => savePreferences({ analytics, marketing })}
                className="rounded-full bg-gradient-to-r from-gold-600 to-gold-400 px-5 py-2 text-xs font-semibold text-[#070405] hover:brightness-110"
              >
                {t.gdpr.savePrefs}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
