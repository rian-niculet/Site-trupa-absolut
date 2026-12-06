import { existsSync } from 'node:fs';
import { eq } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';
import { hashPassword } from '../lib/password';
import { DEMO_SHOWS } from '../lib/demo-data';

if (existsSync('.env.local') && typeof process.loadEnvFile === 'function') {
  process.loadEnvFile('.env.local');
}

async function seed() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    console.error('DATABASE_URL is not set. Aborting seed.');
    process.exit(1);
  }

  const client = postgres(url, { max: 1 });
  const db = drizzle(client, { schema });

  const adminEmail = (process.env.SEED_ADMIN_EMAIL ?? 'admin@trupa-absolut.local').toLowerCase();
  const adminPassword = process.env.SEED_ADMIN_PASSWORD ?? 'ChangeMeNow!123';

  const existingAdmin = await db
    .select({ id: schema.users.id })
    .from(schema.users)
    .where(eq(schema.users.email, adminEmail))
    .limit(1);

  if (existingAdmin.length === 0) {
    await db.insert(schema.users).values({
      email: adminEmail,
      passwordHash: hashPassword(adminPassword),
      fullName: 'Director Trupa Absolut',
      role: 'ADMIN',
      isActive: true,
    });
    console.log(`Seeded ADMIN account: ${adminEmail}`);
  } else {
    await db
      .update(schema.users)
      .set({
        passwordHash: hashPassword(adminPassword),
        role: 'ADMIN',
        isActive: true,
        updatedAt: new Date(),
      })
      .where(eq(schema.users.id, existingAdmin[0].id));
    console.log(`Updated ADMIN account: ${adminEmail}`);
  }

  for (const item of DEMO_SHOWS) {
    const existingShow = await db
      .select({ id: schema.shows.id })
      .from(schema.shows)
      .where(eq(schema.shows.slug, item.slug))
      .limit(1);

    if (existingShow.length > 0) continue;

    const [createdShow] = await db
      .insert(schema.shows)
      .values({
        slug: item.slug,
        title: item.title,
        subtitle: item.subtitle,
        synopsis: item.synopsis,
        director: item.director,
        durationMinutes: item.durationMinutes,
        maskVariant: item.maskVariant,
        posterUrl: item.posterUrl ?? null,
        accentColor: '#D4AF37',
        castMembers: item.cast,
        galleryPhotos: item.photos,
        isPublished: true,
      })
      .returning();

    await db.insert(schema.performances).values({
      showId: createdShow.id,
      startsAt: new Date(item.nextDate),
      timeTbd: item.timeTbd,
      venueName: item.venue,
      status: 'SCHEDULED',
    });

    console.log(`Seeded show: ${item.title}`);
  }

  await client.end();
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
