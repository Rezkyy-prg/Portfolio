#!/usr/bin/env node
/**
 * Move the guestbook to a remote libsql database (turso, sqld, anything that
 * speaks the protocol).
 *
 *   node scripts/db-remote.mjs status   # what is local, what is remote
 *   node scripts/db-remote.mjs push     # create the table + index remotely
 *   node scripts/db-remote.mjs copy     # copy local rows up (keeps ids + status)
 *   node scripts/db-remote.mjs pull     # copy remote rows down into ./data
 *
 * Reads DATABASE_URL / DATABASE_AUTH_TOKEN, or TURSO_DATABASE_URL /
 * TURSO_AUTH_TOKEN, from the environment (.env.local is loaded below).
 */
import { existsSync, readFileSync } from 'node:fs';
import { createClient } from '@libsql/client';

/* ---------- load .env.local the way next does (no extra dependency) ---------- */
if (existsSync('.env.local')) {
  for (const line of readFileSync('.env.local', 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/i);
    if (!m) continue;
    const [, key, raw] = m;
    if (process.env[key]) continue;
    process.env[key] = raw.replace(/^['"]|['"]$/g, '');
  }
}

const LOCAL = 'file:./database/portfolio.db';
const remoteUrl = process.env.DATABASE_URL ?? process.env.TURSO_DATABASE_URL;
const authToken = process.env.DATABASE_AUTH_TOKEN ?? process.env.TURSO_AUTH_TOKEN;
const command = process.argv[2] ?? 'status';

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

const tally = (list) => {
  const count = (status) => list.filter((row) => row.status === status).length;
  return `${list.length} rows (${count('pending')} pending, ${count('approved')} approved, ${count('rejected')} rejected)`;
};

const rows = async (client) => {
  try {
    const res = await client.execute('select * from testimonials order by id');
    return res.rows;
  } catch {
    return [];
  }
};

/* ---------- status works with no remote at all ---------- */
if (!remoteUrl || remoteUrl === LOCAL) {
  if (command !== 'status') {
    console.error('set DATABASE_URL (or TURSO_DATABASE_URL) to the remote url first.');
    process.exit(1);
  }
  const local = createClient({ url: LOCAL });
  console.log('no remote configured — local file only');
  console.log('  ' + tally(await rows(local)));
  await local.close();
  process.exit(0);
}

if (remoteUrl.startsWith('file:')) console.warn('note: this target is a local file (dry run only).');
if (remoteUrl.startsWith('libsql://') && !authToken) {
  console.error('a libsql:// url needs a token: set DATABASE_AUTH_TOKEN (or TURSO_AUTH_TOKEN).');
  process.exit(1);
}

const remote = createClient({ url: remoteUrl, authToken });
const local = createClient({ url: LOCAL });

if (command === 'push') {
  await remote.executeMultiple(DDL);
  console.log('remote schema ready.');
} else if (command === 'copy' || command === 'pull') {
  const [from, to, label] = command === 'copy' ? [local, remote, 'local -> remote'] : [remote, local, 'remote -> local'];
  await to.executeMultiple(DDL);
  const source = await rows(from);
  if (!source.length) {
    console.log(`${label}: nothing to copy (0 rows).`);
  } else {
    await to.batch(
      source.map((r) => ({
        sql: `insert into testimonials (id, name, handle, role, message, status, created_at)
              values (?, ?, ?, ?, ?, ?, ?)
              on conflict(id) do update set
                name = excluded.name, handle = excluded.handle, role = excluded.role,
                message = excluded.message, status = excluded.status, created_at = excluded.created_at`,
        args: [r.id, r.name, r.handle, r.role, r.message, r.status, r.created_at],
      })),
      'write',
    );
    console.log(`${label}: ${source.length} row(s) written.`);
  }
} else if (command !== 'status') {
  console.error(`unknown command "${command}" — use status | push | copy | pull`);
  process.exit(1);
}

if (command !== 'push') {
  console.log('local :', tally(await rows(local)));
  console.log('remote:', tally(await rows(remote)));
}

await remote.close();
await local.close();
