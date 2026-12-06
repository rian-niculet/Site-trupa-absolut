import {
  bigserial,
  boolean,
  inet,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';

export const userRoleEnum = pgEnum('user_role', ['USER', 'ADMIN']);
export const performanceStatusEnum = pgEnum('performance_status', [
  'SCHEDULED',
  'CANCELLED',
]);
export const ipEventTypeEnum = pgEnum('ip_event_type', [
  'PAGE_VIEW',
  'AUTH_SUCCESS',
  'AUTH_FAIL',
  'RATE_LIMITED',
  'BANNED_HIT',
  'ADMIN_ACTION',
]);

export interface CastMember {
  actor: string;
  role: string;
}

export interface GalleryPhoto {
  url?: string;
  caption: string;
}

export const users = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  fullName: text('full_name').notNull(),
  role: userRoleEnum('role').default('USER').notNull(),
  isActive: boolean('is_active').default(true).notNull(),
  lastLoginAt: timestamp('last_login_at', { withTimezone: true }),
  lastLoginIp: inet('last_login_ip'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

export const sessions = pgTable('sessions', {
  id: text('id').primaryKey(), // SHA-256 hash of opaque 256-bit token
  userId: uuid('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  ipAddress: inet('ip_address'),
  userAgent: text('user_agent'),
  expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
  revokedAt: timestamp('revoked_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const shows = pgTable('shows', {
  id: uuid('id').defaultRandom().primaryKey(),
  slug: text('slug').notNull().unique(),
  title: text('title').notNull(),
  subtitle: text('subtitle').notNull(),
  synopsis: text('synopsis').notNull(),
  director: text('director').notNull(),
  durationMinutes: integer('duration_minutes').notNull(),
  maskVariant: text('mask_variant').default('duet').notNull(),
  posterUrl: text('poster_url'),
  accentColor: varchar('accent_color', { length: 16 }).default('#D4AF37').notNull(),
  castMembers: jsonb('cast_members').$type<CastMember[]>().default([]).notNull(),
  galleryPhotos: jsonb('gallery_photos').$type<GalleryPhoto[]>().default([]).notNull(),
  isPublished: boolean('is_published').default(true).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const performances = pgTable('performances', {
  id: uuid('id').defaultRandom().primaryKey(),
  showId: uuid('show_id')
    .notNull()
    .references(() => shows.id, { onDelete: 'cascade' }),
  startsAt: timestamp('starts_at', { withTimezone: true }).notNull(),
  timeTbd: boolean('time_tbd').default(false).notNull(),
  venueName: text('venue_name').notNull(),
  status: performanceStatusEnum('status').default('SCHEDULED').notNull(),
});

export const ipActivityLogs = pgTable('ip_activity_logs', {
  id: bigserial('id', { mode: 'number' }).primaryKey(),
  ipAddress: inet('ip_address').notNull(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'set null' }),
  method: varchar('method', { length: 12 }).notNull(),
  path: text('path').notNull(),
  statusCode: integer('status_code').notNull(),
  eventType: ipEventTypeEnum('event_type').notNull(),
  userAgent: text('user_agent'),
  metadata: jsonb('metadata').$type<Record<string, unknown>>(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const ipBans = pgTable('ip_bans', {
  id: uuid('id').defaultRandom().primaryKey(),
  ipOrCidr: text('ip_or_cidr').notNull().unique(),
  reason: text('reason').notNull(),
  bannedBy: uuid('banned_by').references(() => users.id, { onDelete: 'set null' }),
  expiresAt: timestamp('expires_at', { withTimezone: true }),
  isActive: boolean('is_active').default(true).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const adminAuditLogs = pgTable('admin_audit_logs', {
  id: bigserial('id', { mode: 'number' }).primaryKey(),
  adminId: uuid('admin_id').references(() => users.id, { onDelete: 'set null' }),
  action: text('action').notNull(),
  targetType: text('target_type').notNull(),
  targetId: text('target_id').notNull(),
  details: jsonb('details').$type<Record<string, unknown>>(),
  ipAddress: inet('ip_address'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});
