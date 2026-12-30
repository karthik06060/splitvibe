import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is not defined: database requests will fail');
}

const client = postgres(process.env.DATABASE_URL || 'postgresql://database-url-not-set.invalid/none');
export const db = drizzle(client, { schema });

export type Database = typeof db;
