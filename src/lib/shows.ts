import 'server-only';
import { asc, eq } from 'drizzle-orm';
import { getDb, isDatabaseConfigured, performances, shows } from '@/db';
import { ARCHIVE_SHOWS, DEMO_SHOWS, type DemoShow } from '@/lib/demo-data';

function sortShowsByPerformanceDate(list: DemoShow[]): DemoShow[] {
  return [...list].sort((a, b) => {
    if (Boolean(a.dateTbd) !== Boolean(b.dateTbd)) {
      return a.dateTbd ? 1 : -1;
    }
    return new Date(a.nextDate).getTime() - new Date(b.nextDate).getTime();
  });
}

export async function loadAllShows(): Promise<{
  shows: DemoShow[];
  isDemoMode: boolean;
}> {
  const db = getDb();
  if (!db || !isDatabaseConfigured()) {
    return { shows: sortShowsByPerformanceDate(DEMO_SHOWS), isDemoMode: true };
  }

  try {
    const showRows = await db
      .select()
      .from(shows)
      .where(eq(shows.isPublished, true))
      .orderBy(asc(shows.createdAt));

    if (showRows.length === 0) {
      return { shows: DEMO_SHOWS, isDemoMode: true };
    }

    const result: DemoShow[] = [];
    for (const s of showRows) {
      const [perf] = await db
        .select()
        .from(performances)
        .where(eq(performances.showId, s.id))
        .orderBy(asc(performances.startsAt))
        .limit(1);

      if (!perf) continue;

      result.push({
        id: s.id,
        slug: s.slug,
        title: s.title,
        subtitle: s.subtitle,
        synopsis: s.synopsis,
        director: s.director,
        durationMinutes: s.durationMinutes,
        maskVariant:
          s.maskVariant === 'comedy' || s.maskVariant === 'tragedy'
            ? s.maskVariant
            : 'duet',
        posterUrl: s.posterUrl ?? undefined,
        nextDate: perf.startsAt.toISOString(),
        timeTbd: perf.timeTbd,
        venue: perf.venueName,
        cast: s.castMembers ?? [],
        photos: s.galleryPhotos ?? [],
      });
    }

    return result.length > 0
      ? { shows: sortShowsByPerformanceDate(result), isDemoMode: false }
      : { shows: sortShowsByPerformanceDate(DEMO_SHOWS), isDemoMode: true };
  } catch {
    return { shows: sortShowsByPerformanceDate(DEMO_SHOWS), isDemoMode: true };
  }
}

export async function loadShowBySlug(slug: string): Promise<{
  show: DemoShow | null;
  isDemoMode: boolean;
}> {
  const { shows: allShows, isDemoMode } = await loadAllShows();
  return {
    show:
      allShows.find((s) => s.slug === slug) ??
      ARCHIVE_SHOWS.find((s) => s.slug === slug) ??
      null,
    isDemoMode,
  };
}
