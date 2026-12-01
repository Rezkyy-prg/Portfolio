import { mkdirSync } from 'node:fs';
import { createClient } from '@libsql/client';
import { drizzle } from 'drizzle-orm/libsql';
import * as schema from './schema';

// local file by default; a libsql:// url (turso, sqld, …) turns this into a remote
// database. the TURSO_* names are the ones hosting dashboards usually hand out.
const url =
  process.env.DATABASE_URL ?? process.env.TURSO_DATABASE_URL ?? 'file:./database/portfolio.db';
const authToken = process.env.DATABASE_AUTH_TOKEN ?? process.env.TURSO_AUTH_TOKEN;

// a placeholder in the hosting dashboard is the most common deploy mistake: the
// url looks fine until libsql tries to parse it and dies with "Invalid URL".
if (/[<>]/.test(url) || /%3C|%3E/i.test(url)) {
  throw new Error(
    `DATABASE_URL still contains a placeholder: ${url}
` +
      "replace <slug> with your turso organization, e.g. libsql://rez-portfolio-yourorg.aws-ap-southeast-1.turso.io",
  );
}
if (!url.startsWith("file:")) {
  try {
    new URL(url.replace(/^libsql:/, "https:"));
  } catch {
    throw new Error(`DATABASE_URL is not a valid url: ${url}`);
  }
}

// libsql will not create the folder for a file: url, so do it once at boot.
if (url.startsWith('file:')) {
  try {
    mkdirSync('./data', { recursive: true });
  } catch {
    /* already there */
  }
}

const globalForDb = globalThis as unknown as {
  __rezClient?: ReturnType<typeof createClient>;
  __rezReady?: Promise<void>;
};

const client =
  globalForDb.__rezClient ??
  createClient({
    url,
    authToken,
  });

if (process.env.NODE_ENV !== 'production') globalForDb.__rezClient = client;

export const db = drizzle(client, { schema });
export { client as sqlite };

const DDL = `
CREATE TABLE IF NOT EXISTS testimonials (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  handle TEXT,
  role TEXT,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_testimonials_status ON testimonials (status, created_at DESC);
`;

/** Idempotent table bootstrap so the site runs on a fresh clone. */
export function ensureSchema(): Promise<void> {
  if (!globalForDb.__rezReady) {
    globalForDb.__rezReady = client
      .executeMultiple(DDL)
      .then(() => undefined)
      .catch((err) => {
        globalForDb.__rezReady = undefined;
        throw err;
      });
  }
  return globalForDb.__rezReady;
}
