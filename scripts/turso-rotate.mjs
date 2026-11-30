#!/usr/bin/env node
/**
 * Rotate the turso database token: invalidate everything, mint one new token,
 * verify it, and write it into .env.local.
 *
 * turso has no "delete one token" — `rotate` invalidates every token issued for
 * the database. so this does both steps back to back to keep the outage short.
 *
 *   node scripts/turso-rotate.mjs --org <organization-slug> [--db rez-portfolio]
 *
 * needs a PLATFORM api token (dashboard → settings → api tokens), passed as
 * TURSO_API_TOKEN, never as an argument:
 *
 *   TURSO_API_TOKEN=... node scripts/turso-rotate.mjs --org rezkyy-prg
 */
import { readFileSync, writeFileSync } from 'node:fs';

const API = 'https://api.turso.tech/v1';
const ENV = '.env.local';

const arg = (name, fallback = '') => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 && process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[i + 1] : fallback;
};

const apiToken = process.env.TURSO_API_TOKEN ?? '';
const org = arg('org', process.env.TURSO_ORG ?? '');
const db = arg('db', process.env.TURSO_DB ?? 'rez-portfolio');

if (!apiToken) {
  console.error('missing TURSO_API_TOKEN (dashboard → Settings → API Tokens → Create Token)');
  process.exit(1);
}
if (!org) {
  console.error('missing --org <slug> — it is the name in your dashboard url, e.g. turso.tech/app/orgs/<slug>');
  process.exit(1);
}

const envText = readFileSync(ENV, 'utf8');
const url = (envText.match(/^DATABASE_URL=(.*)$/m)?.[1] ?? '').trim();
if (!url.startsWith('libsql://')) {
  console.error('DATABASE_URL in .env.local is not a libsql:// url');
  process.exit(1);
}

const call = async (path, method = 'POST') => {
  const res = await fetch(`${API}${path}`, {
    method,
    headers: { authorization: `Bearer ${apiToken}` },
  });
  const text = await res.text();
  let body = null;
  try {
    body = text ? JSON.parse(text) : null;
  } catch {
    body = { raw: text };
  }
  return { ok: res.ok, status: res.status, body };
};

const fingerprint = (t) => `${t.slice(0, 4)}…${t.slice(-4)} (${t.length} chars)`;

/* ---------- 1. invalidate every token for this database ---------- */
console.log(`invalidating every token for ${org}/${db} …`);
const rotate = await call(`/organizations/${org}/databases/${db}/auth/rotate`);
if (!rotate.ok) {
  console.error(`rotate failed (${rotate.status}):`, rotate.body?.error ?? rotate.body?.message ?? rotate.body);
  console.error('check the organization slug and database name (they must match the dashboard exactly).');
  process.exit(1);
}
console.log('old tokens invalidated.');

/* ---------- 2. mint a fresh full-access token ---------- */
let jwt = '';
for (let attempt = 1; attempt <= 5 && !jwt; attempt++) {
  const created = await call(
    `/organizations/${org}/databases/${db}/auth/tokens?expiration=never&authorization=full-access`,
  );
  if (created.ok && created.body?.jwt) {
    jwt = created.body.jwt;
    break;
  }
  console.warn(`create attempt ${attempt} failed (${created.status}), retrying…`);
  await new Promise((r) => setTimeout(r, 1500));
}
if (!jwt) {
  console.error('could not mint a new token — create one in the dashboard and run:');
  console.error('  node scripts/token-swap.mjs --set <token>');
  process.exit(1);
}

/* ---------- 3. prove the new token works before touching the file ---------- */
const { createClient } = await import('@libsql/client');
const probe = async (token) => {
  const client = createClient({ url, authToken: token });
  try {
    const res = await client.execute('select count(*) as n from testimonials');
    await client.close();
    return { ok: true, rows: Number(res.rows[0]?.n ?? 0) };
  } catch (err) {
    await client.close();
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
};

let check = await probe(jwt);
for (let i = 0; i < 4 && !check.ok; i++) {
  await new Promise((r) => setTimeout(r, 1500));
  check = await probe(jwt);
}
if (!check.ok) {
  console.error('new token minted but the database still rejects it:', check.error);
  console.error('nothing written. paste the jwt into .env.local manually once it works.');
  process.exit(1);
}

/* ---------- 4. write it in ---------- */
const updated = envText.match(/^DATABASE_AUTH_TOKEN=/m)
  ? envText.replace(/^DATABASE_AUTH_TOKEN=.*$/m, `DATABASE_AUTH_TOKEN=${jwt}`)
  : envText.replace(/^(DATABASE_URL=.*)$/m, `$1\nDATABASE_AUTH_TOKEN=${jwt}`);

writeFileSync(ENV, updated);
console.log(`new token written → ${fingerprint(jwt)} · ${check.rows} row(s) reachable`);
// the jwt is only echoed when explicitly asked for, because hosting needs it
if (process.argv.includes("--print")) console.log(`
DATABASE_AUTH_TOKEN=${jwt}
`);
console.log('');
console.log('still to do:');
console.log('  1. restart the app locally (npm start)');
console.log('  2. paste the same token into Vercel → DATABASE_AUTH_TOKEN → redeploy');
console.log('  3. the leaked token is dead from this moment on');
