import type { Config } from 'drizzle-kit';

// a local file, or a remote libsql database (turso) with its token.
const url = process.env.DATABASE_URL ?? process.env.TURSO_DATABASE_URL ?? 'file:./database/portfolio.db';
const authToken = process.env.DATABASE_AUTH_TOKEN ?? process.env.TURSO_AUTH_TOKEN;

// drizzle-kit types sqlite credentials as { url } only; the libsql client behind
// it reads the token too, so it is attached here and passed as a value.
const dbCredentials = authToken ? { url, authToken } : { url };

export default {
  schema: './lib/schema.ts',
  out: './drizzle',
  dialect: 'sqlite',
  dbCredentials,
} satisfies Config;
