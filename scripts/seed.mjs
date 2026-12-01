// Seeds the local sqlite file with a few guestbook entries so the words
// section has something to lay out. Replace these with real ones later.
import { mkdir } from 'node:fs/promises';
import { createClient } from '@libsql/client';

const url = process.env.DATABASE_URL ?? 'file:./database/portfolio.db';
if (url.startsWith('file:')) await mkdir('./data', { recursive: true });

const db = createClient({ url });

await db.executeMultiple(`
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
`);

const { rows } = await db.execute('SELECT COUNT(*) as c FROM testimonials');
if (Number(rows[0].c) > 0) {
  console.log('table already has entries, skipping seed.');
  process.exit(0);
}

const now = Date.now();
const day = 86_400_000;

// no sample quotes: the wall starts empty on purpose. real entries arrive
// through the form on the site and are published from /admin.
const entries = [];

for (const e of entries) {
  await db.execute({
    sql: `INSERT INTO testimonials (name, handle, role, message, status, created_at)
          VALUES (?, ?, ?, ?, ?, ?)`,
    args: [e.name, e.handle, e.role, e.message, e.status, e.createdAt],
  });
}

console.log("seeded " + entries.length + " entries — the wall is empty until someone writes.");
