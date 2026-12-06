import { NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { z } from 'zod';
import { getDb, performances, shows } from '@/db';
import { requireAdmin } from '@/lib/auth';
import { getClientIpFromHeaders } from '@/lib/security/ip';
import { logAdminAudit } from '@/lib/security/audit';

const castItemSchema = z.object({
  actor: z.string().min(1).max(120),
  role: z.string().min(1).max(120),
});

const photoItemSchema = z.object({
  url: z.string().max(500).optional(),
  caption: z.string().min(1).max(200),
});

const createShowSchema = z.object({
  title: z.string().min(2).max(120),
  subtitle: z.string().min(2).max(160),
  synopsis: z.string().min(10).max(4000),
  director: z.string().min(2).max(120),
  durationMinutes: z.number().int().min(15).max(360),
  maskVariant: z.enum(['comedy', 'tragedy', 'duet']),
  venueName: z.string().min(2).max(140),
  startsAt: z.string().datetime(),
  timeTbd: z.boolean().optional(),
  cast: z.array(castItemSchema).max(30).optional(),
  photos: z.array(photoItemSchema).max(12).optional(),
});

const togglePublishSchema = z.object({
  showId: z.string().uuid(),
  isPublished: z.boolean(),
});

function toSlug(title: string): string {
  return title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export async function POST(request: Request) {
  let admin;
  try {
    admin = await requireAdmin();
  } catch {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const db = getDb();
  if (!db) {
    return NextResponse.json({ error: 'Database not configured' }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const parsed = createShowSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Date spectacol invalide.', issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const slug = `${toSlug(parsed.data.title)}-${Date.now().toString(36)}`;

  const created = await db.transaction(async (tx) => {
    const [show] = await tx
      .insert(shows)
      .values({
        slug,
        title: parsed.data.title.trim(),
        subtitle: parsed.data.subtitle.trim(),
        synopsis: parsed.data.synopsis.trim(),
        director: parsed.data.director.trim(),
        durationMinutes: parsed.data.durationMinutes,
        maskVariant: parsed.data.maskVariant,
        accentColor: '#D4AF37',
        castMembers: parsed.data.cast ?? [],
        galleryPhotos: parsed.data.photos ?? [],
        isPublished: true,
      })
      .returning();

    await tx.insert(performances).values({
      showId: show.id,
      startsAt: new Date(parsed.data.startsAt),
      timeTbd: Boolean(parsed.data.timeTbd),
      venueName: parsed.data.venueName.trim(),
      status: 'SCHEDULED',
    });

    return show;
  });

  await logAdminAudit({
    adminId: admin.id,
    action: 'CREATE_SHOW',
    targetType: 'show',
    targetId: created.id,
    ipAddress: getClientIpFromHeaders(request.headers),
    details: { title: created.title },
  });

  return NextResponse.json({ show: created }, { status: 201 });
}

export async function PATCH(request: Request) {
  let admin;
  try {
    admin = await requireAdmin();
  } catch {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const db = getDb();
  if (!db) {
    return NextResponse.json({ error: 'Database not configured' }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const parsed = togglePublishSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Payload invalid' }, { status: 400 });
  }

  const [updated] = await db
    .update(shows)
    .set({ isPublished: parsed.data.isPublished })
    .where(eq(shows.id, parsed.data.showId))
    .returning();

  if (!updated) {
    return NextResponse.json({ error: 'Spectacol negăsit' }, { status: 404 });
  }

  await logAdminAudit({
    adminId: admin.id,
    action: 'TOGGLE_SHOW_PUBLISH',
    targetType: 'show',
    targetId: updated.id,
    ipAddress: getClientIpFromHeaders(request.headers),
    details: { isPublished: updated.isPublished },
  });

  return NextResponse.json({ show: updated });
}
