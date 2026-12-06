import 'server-only';
import { drizzle, type PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

const globalForDb = globalThis as unknown as {
  sqlClient?: postgres.Sql;
  drizzleDb?: PostgresJsDatabase<typeof schema>;
};

export function isDatabaseConfigured(): boolean {
  const url = process.env.DATABASE_URL;
  return Boolean(
    url &&
      !url.includes('postgres:postgres@localhost:5432/trupa_absolut') &&
      url.startsWith('postgres')
  );
}

export function getDb(): PostgresJsDatabase<typeof schema> | null {
  const url = process.env.DATABASE_URL;
  if (!url) return null;

  if (!globalForDb.drizzleDb) {
    const client =
      globalForDb.sqlClient ??
      postgres(url, {
        max: 10,
        idle_timeout: 20,
        connect_timeout: 5,
      });
    globalForDb.sqlClient = client;
    globalForDb.drizzleDb = drizzle(client, { schema });
  }

  return globalForDb.drizzleDb;
}

export * from './schema';
