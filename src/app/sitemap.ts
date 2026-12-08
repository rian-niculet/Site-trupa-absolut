import type { MetadataRoute } from 'next';
import { ARCHIVE_SHOWS, DEMO_SHOWS } from '@/lib/demo-data';

const BASE_URL =
  process.env.NEXT_PUBLIC_APP_URL || 'https://trupa-absolut.ro';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE_URL}/echipa`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/istoric`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/privacy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
  ];

  const showRoutes: MetadataRoute.Sitemap = [...DEMO_SHOWS, ...ARCHIVE_SHOWS].map(
    (show) => ({
      url: `${BASE_URL}/shows/${show.slug}`,
      lastModified: now,
      changeFrequency: show.isArchive ? 'monthly' : 'weekly',
      priority: show.isArchive ? 0.6 : 0.9,
    })
  );

  return [...staticRoutes, ...showRoutes];
}
