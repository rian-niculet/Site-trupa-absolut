'use client';

import {
  ExternalLink,
  MapPin,
  MessageSquare,
  Phone,
  Share2,
} from 'lucide-react';
import { useLanguage } from '@/components/i18n/LanguageProvider';
import { SocialLinksBar } from '@/components/contact/SocialLinksBar';
import { formatTelHref, TROUPE_CONTACT } from '@/lib/contact';
import { getVenueMapsUrl } from '@/lib/venue';

export default function ContactPage() {
  const { locale, t } = useLanguage();

  return (
    <div className="velvet-curtain-glow min-h-[75vh] px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <div className="border-b border-gold-500/20 pb-6 sm:pb-8">
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.28em] text-gold-400">
            <MessageSquare className="h-3.5 w-3.5" />
            {t.contact.eyebrow}
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-ivory-50 sm:text-5xl">
            {t.contact.headingStart}{' '}
            <span className="gold-gradient-text">Trupa Absolut</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ivory-200/75">
            {t.contact.intro}
          </p>
        </div>

        <div className="mt-8 grid gap-6 sm:mt-10 sm:gap-8 md:grid-cols-2">
          {/* Venue Card */}
          <article className="velvet-card flex flex-col justify-between rounded-2xl p-6 sm:p-8">
            <div>
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/50 bg-gradient-to-br from-crimson-800 to-obsidian-950 text-gold-300 shadow-[0_0_25px_rgba(212,175,55,0.2)]">
                <MapPin className="h-5 w-5" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-semibold text-gold-100 sm:text-3xl">
                {t.contact.venueTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ivory-200/80">
                {t.contact.venueSubtitle}
              </p>
              <p className="mt-3 text-xs uppercase tracking-[0.2em] text-gold-400">
                {TROUPE_CONTACT.city}
              </p>
            </div>

            <div className="mt-6 border-t border-gold-500/20 pt-5">
              <a
                href={getVenueMapsUrl(TROUPE_CONTACT.venueName)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-crimson-700 via-crimson-600 to-gold-600 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white shadow transition hover:brightness-110"
              >
                <MapPin className="h-3.5 w-3.5" />
                {t.contact.openMaps}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>

          {/* Phone Numbers & Social Networks Card */}
          <article className="velvet-card flex flex-col justify-between rounded-2xl p-6 sm:p-8">
            <div>
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/50 bg-gradient-to-br from-crimson-800 to-obsidian-950 text-gold-300 shadow-[0_0_25px_rgba(212,175,55,0.2)]">
                <Share2 className="h-5 w-5" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-semibold text-gold-100 sm:text-3xl">
                {t.contact.channelsTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ivory-200/80">
                {t.contact.channelsBody}
              </p>

              <div className="mt-5 space-y-5">
                {/* Phone numbers */}
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
                    {t.contact.phonesLabel}
                  </p>
                  {TROUPE_CONTACT.phones.length > 0 ? (
                    <div className="mt-2 flex flex-col gap-2">
                      {TROUPE_CONTACT.phones.map((phone) => {
                        const phoneLabel =
                          locale === 'en' && phone.labelEn
                            ? phone.labelEn
                            : phone.label;
                        return (
                          <a
                            key={phone.number}
                            href={formatTelHref(phone.number)}
                            className="inline-flex items-center gap-2.5 rounded-xl border border-gold-500/35 bg-crimson-950/60 px-4 py-2.5 text-xs font-semibold text-gold-200 transition hover:border-gold-400 hover:bg-crimson-900"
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
                  ) : (
                    <p className="mt-2 rounded-xl border border-gold-500/20 bg-obsidian-900/60 px-4 py-2.5 text-xs text-ivory-200/70">
                      {t.contact.phonesEmpty}
                    </p>
                  )}
                </div>

                {/* Social networks */}
                <div>
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
                    {t.contact.socialLabel}
                  </p>
                  <SocialLinksBar size="md" />
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
