'use client';

import Link from 'next/link';
import { MapPin, Phone } from 'lucide-react';
import { useConsent } from '@/components/gdpr/ConsentProvider';
import { useLanguage } from '@/components/i18n/LanguageProvider';
import { SocialLinksBar } from '@/components/contact/SocialLinksBar';
import { formatTelHref, TROUPE_CONTACT } from '@/lib/contact';
import { getVenueMapsUrl } from '@/lib/venue';

export function Footer() {
  const { openPreferences } = useConsent();
  const { locale, t } = useLanguage();

  return (
    <footer className="border-t border-gold-500/20 bg-obsidian-950 py-10 text-sm text-ivory-200/75 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-semibold gold-gradient-text">
              Trupa Absolut
            </p>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-ivory-200/70">
              {t.footer.tagline}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-400">
              {t.footer.quickLinksTitle}
            </p>
            <ul className="mt-3 flex flex-col gap-2 text-xs">
              <li>
                <Link href="/#repertoire" className="transition hover:text-gold-300">
                  {t.nav.repertoire}
                </Link>
              </li>
              <li>
                <Link href="/echipa" className="transition hover:text-gold-300">
                  {t.nav.team}
                </Link>
              </li>
              <li>
                <Link href="/istoric" className="transition hover:text-gold-300">
                  {t.nav.history}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-gold-300">
                  {t.nav.contact}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="transition hover:text-gold-300">
                  {t.footer.privacy}
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openPreferences}
                  className="underline decoration-gold-500/50 underline-offset-4 transition hover:text-gold-300"
                >
                  {t.footer.cookieSettings}
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-400">
              {t.footer.contactTitle}
            </p>
            <div className="mt-3 space-y-3 text-xs">
              <a
                href={getVenueMapsUrl(TROUPE_CONTACT.venueName)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-2 text-ivory-200/85 underline decoration-gold-500/45 underline-offset-4 transition hover:text-gold-300"
              >
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-400" />
                <span>
                  {t.footer.venueLabel} · {t.footer.mapsHint}
                </span>
              </a>

              {TROUPE_CONTACT.phones.length > 0 && (
                <div className="flex flex-col gap-1.5">
                  {TROUPE_CONTACT.phones.map((phone) => {
                    const phoneLabel =
                      locale === 'en' && phone.labelEn ? phone.labelEn : phone.label;
                    return (
                      <a
                        key={phone.number}
                        href={formatTelHref(phone.number)}
                        className="inline-flex items-center gap-2 text-ivory-200/85 transition hover:text-gold-300"
                      >
                        <Phone className="h-3.5 w-3.5 shrink-0 text-gold-400" />
                        <span>
                          {phoneLabel ? `${phoneLabel}: ` : ''}
                          {phone.number}
                        </span>
                      </a>
                    );
                  })}
                </div>
              )}

              <SocialLinksBar size="sm" />
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-gold-500/15 pt-6 text-[11px] text-ivory-200/50 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} Trupa Absolut</span>
          <span>{TROUPE_CONTACT.city}</span>
        </div>
      </div>
    </footer>
  );
}
