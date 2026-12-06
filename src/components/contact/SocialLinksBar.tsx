'use client';

import type { SocialPlatformId } from '@/lib/contact';
import { getSocialPlatforms } from '@/lib/contact';
import { useLanguage } from '@/components/i18n/LanguageProvider';

function SocialBrandIcon({ id }: { id: SocialPlatformId }) {
  switch (id) {
    case 'facebook':
      return (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="h-5 w-5 fill-current"
        >
          <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V4.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V11H7.5v3h2.6v8h3.4Z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="h-5 w-5 fill-none stroke-current"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.3" cy="6.7" r="1" className="fill-current stroke-none" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="h-5 w-5 fill-current"
        >
          <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.43 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.7 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.25-1.48Z" />
        </svg>
      );
  }
}

const BRAND_ACCENT: Record<SocialPlatformId, string> = {
  facebook: 'hover:border-[#1877F2] hover:bg-[#1877F2]/15 hover:text-[#60A5FA]',
  instagram: 'hover:border-[#E4405F] hover:bg-[#E4405F]/15 hover:text-[#F472B6]',
  tiktok: 'hover:border-[#25F4EE] hover:bg-[#25F4EE]/10 hover:text-[#5EEAD4]',
};

export function SocialLinksBar({
  size = 'md',
}: {
  size?: 'sm' | 'md';
}) {
  const { locale } = useLanguage();
  const platforms = getSocialPlatforms();
  const hasAnyUrl = platforms.some((item) => Boolean(item.href));

  const buttonSize = size === 'sm' ? 'h-10 w-10' : 'h-11 w-11';
  const pendingTitle =
    locale === 'ro'
      ? 'linkul urmează să fie adăugat'
      : 'link coming soon';

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        {platforms.map((platform) => {
          const baseClass = `inline-flex ${buttonSize} items-center justify-center rounded-xl border border-gold-500/40 bg-crimson-950/60 text-gold-200 transition ${BRAND_ACCENT[platform.id]}`;

          if (platform.href) {
            return (
              <a
                key={platform.id}
                href={platform.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={platform.label}
                title={platform.label}
                className={baseClass}
              >
                <SocialBrandIcon id={platform.id} />
              </a>
            );
          }

          return (
            <span
              key={platform.id}
              role="img"
              aria-label={`${platform.label} (${pendingTitle})`}
              title={`${platform.label} — ${pendingTitle}`}
              className={`${baseClass} cursor-default opacity-80`}
            >
              <SocialBrandIcon id={platform.id} />
            </span>
          );
        })}
      </div>

      {!hasAnyUrl && (
        <p className="mt-2 text-[11px] text-ivory-200/55">
          {locale === 'ro'
            ? 'Facebook · Instagram · TikTok (linkurile urmează să fie adăugate)'
            : 'Facebook · Instagram · TikTok (links coming soon)'}
        </p>
      )}
    </div>
  );
}
