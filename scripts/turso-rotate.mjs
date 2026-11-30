#!/usr/bin/env node
/**
 * Rotate the turso database token: invalidate everything, mint one new token,
 * verify it, and write it into .env.local.
 *
 * turso has no "delete one token" — `rotate` invalidates every token issued for
 * the database, so this runs both steps back to back to keep the outage short.
 *
 *   npm run db:token:rotate -- --org <organization-slug> [--db rez-portfolio] [--print]
 *
 * The platform api token (dashboard → settings → api tokens) can be exported
 * (TURSO_API_TOKEN) or, easier on windows, pasted into .env.local:
 *   TURSO_API_TOKEN=...
 *   TURSO_ORG=...
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { createClient } from '@libsql/client';

const API = 'https://api.turso.tech/v1';
const ENV = '.env.local';

const arg = (name, fallback = '') => {
  const i = process.argv.indexOf(`--${name}`);
  const next = process.argv[i + 1];
  return i > -1 && next && !next.startsWith('--') ? next : fallback;
};

const envFile = readFileSync(ENV, 'utf8');
const fromEnvFile = (key) => {
  const match = envFile.match(new RegExp(`^${key}=(.*)$`, 'm'));
  return match ? match[1].trim() : '';
};

const apiToken = process.env.TURSO_API_TOKEN || fromEnvFile('TURSO_API_TOKEN');
const org = arg('org', process.env.TURSO_ORG || fromEnvFile('TURSO_ORG'));
const db = arg('db', process.env.TURSO_DB || fromEnvFile('TURSO_DB') || 'rez-portfolio');

if (!apiToken) {
  console.error('missing TURSO_API_TOKEN — export it, or add this line to .env.local:');
  console.error('  TURSO_API_TOKEN=<platform token from dashboard → Settings → API Tokens>');
  process.exit(1);
}
if (!org) {
  console.error('missing --org <slug> — the name in your dashboard url, e.g. turso.tech/app/orgs/<slug>');
  process.exit(1);
}

const url = (envFile.match(/^DATABASE_URL=(.*)$/m)?.[1] ?? '').trim();
if (!url.startsWith('libsql://')) {
  console.error('DATABASE_URL in .env.local is not a libsql:// url');
  process.exit(1);
}

const call = async (path) => {
  const res = await fetch(`${API}${path}`, {
    method: 'POST',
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
  console.error('check the organization slug and database name — they must match the dashboard exactly.');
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
  console.error('could not mint a new token — create one in the dashboard, then:');
  console.error('  node scripts/token-swap.mjs --set <token>');
  process.exit(1);
}

/* ---------- 3. prove it works before touching the file ---------- */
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
  console.error('nothing written. create a token in the dashboard and run token-swap --set.');
  process.exit(1);
}

/* ---------- 4. write it in ---------- */
const updated = /^DATABASE_AUTH_TOKEN=/m.test(envFile)
  ? envFile.replace(/^DATABASE_AUTH_TOKEN=.*$/m, `DATABASE_AUTH_TOKEN=${jwt}`)
  : envFile.replace(/^(DATABASE_URL=.*)$/m, `$1\nDATABASE_AUTH_TOKEN=${jwt}`);

writeFileSync(ENV, updated);
console.log(`new token written → ${fingerprint(jwt)} · ${check.rows} row(s) reachable`);

if (process.argv.includes('--print')) console.log(`\nDATABASE_AUTH_TOKEN=${jwt}\n`);

console.log('');
console.log('still to do:');
console.log('  1. restart the app locally (npm start)');
console.log('  2. paste that token into Vercel → DATABASE_AUTH_TOKEN → redeploy');
console.log('  3. remove the TURSO_API_TOKEN line from .env.local');
