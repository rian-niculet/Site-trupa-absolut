/**
 * Centralized venue, phone numbers, and social media links for Trupa Absolut.
 * Fill in phone numbers and social URLs below to activate them on /contact and in the Footer.
 */
export interface PhoneContactItem {
  label?: string;
  labelEn?: string;
  number: string;
}

export type SocialPlatformId = 'facebook' | 'instagram' | 'tiktok';

export interface SocialPlatformItem {
  id: SocialPlatformId;
  label: string;
  href?: string;
}

export interface TroupeContactInfo {
  venueName: string;
  city: string;
  phones: PhoneContactItem[];
  facebookUrl?: string;
  instagramUrl?: string;
  tiktokUrl?: string;
}

export const TROUPE_CONTACT: TroupeContactInfo = {
  venueName: 'Casa de Cultură a Studenților Galați',
  city: 'Galați, România',
  phones: [
    {
      label: 'Gabriela Lovin',
      labelEn: 'Gabriela Lovin',
      number: '0753 063 725',
    },
    {
      label: 'Alin Albu',
      labelEn: 'Alin Albu',
      number: '0758 131 438',
    },
    {
      label: 'Denisa Grigore',
      labelEn: 'Denisa Grigore',
      number: '0758 701 497',
    },
  ],
  facebookUrl: 'https://www.facebook.com/profile.php?id=61567848992784',
  instagramUrl: 'https://www.instagram.com/trupa_absolut/',
  tiktokUrl: 'https://www.tiktok.com/@trupa.absolut',
};

export function getSocialPlatforms(
  info: TroupeContactInfo = TROUPE_CONTACT
): SocialPlatformItem[] {
  return [
    { id: 'facebook', label: 'Facebook', href: info.facebookUrl },
    { id: 'instagram', label: 'Instagram', href: info.instagramUrl },
    { id: 'tiktok', label: 'TikTok', href: info.tiktokUrl },
  ];
}

export function formatTelHref(phoneNumber: string): string {
  return `tel:${phoneNumber.replace(/[^+\d]/g, '')}`;
}
