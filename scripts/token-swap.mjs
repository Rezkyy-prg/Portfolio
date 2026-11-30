#!/usr/bin/env node
/**
 * Swap the Turso token in .env.local safely.
 *
 *   node scripts/token-swap.mjs --check            # is the token in .env.local still valid?
 *   node scripts/token-swap.mjs --set <new-token>  # verify it, then write it in
 *
 * The token is never printed: only its length and a 4-character fingerprint.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createClient } from '@libsql/client';

const ENV = '.env.local';

const load = () => {
  const map = new Map();
  if (!existsSync(ENV)) return map;
  for (const line of readFileSync(ENV, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/i);
    if (m) map.set(m[1].toUpperCase(), m[2].replace(/^['"]|['"]$/g, ''));
  }
  return map;
};

const env = load();
const url = env.get('DATABASE_URL');
if (!url || !url.startsWith('libsql://')) {
  console.error('DATABASE_URL in .env.local is not a libsql:// url.');
  process.exit(1);
}

const fingerprint = (t) => `${t.slice(0, 4)}…${t.slice(-4)} (${t.length} chars)`;

const probe = async (token) => {
  const db = createClient({ url, authToken: token });
  try {
    const res = await db.execute('select count(*) as n from testimonials');
    await db.close();
    return { ok: true, rows: Number(res.rows[0]?.n ?? 0) };
  } catch (err) {
    await db.close();
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
};

const arg = process.argv[2];
const value = process.argv[3];

if (arg === '--check') {
  const token = env.get('DATABASE_AUTH_TOKEN') ?? '';
  if (!token) {
    console.error('no DATABASE_AUTH_TOKEN in .env.local.');
    process.exit(1);
  }
  const res = await probe(token);
  console.log(`current token ${fingerprint(token)} →`, res.ok ? `valid, ${res.rows} row(s) visible` : `FAILED: ${res.error}`);
  process.exit(res.ok ? 0 : 1);
}

if (arg === '--set') {
  const next = (value ?? process.env.NEW_TURSO_TOKEN ?? '').trim();
  if (!next) {
    console.error('usage: node scripts/token-swap.mjs --set <token>');
    process.exit(1);
  }
  const res = await probe(next);
  if (!res.ok) {
    console.error(`new token rejected, nothing written. reason: ${res.error}`);
    process.exit(1);
  }
  const text = readFileSync(ENV, 'utf8');
  const updated = text.match(/^DATABASE_AUTH_TOKEN=/m)
    ? text.replace(/^DATABASE_AUTH_TOKEN=.*$/m, `DATABASE_AUTH_TOKEN=${next}`)
    : text.replace(/^(DATABASE_URL=.*)$/m, `$1\nDATABASE_AUTH_TOKEN=${next}`);
  writeFileSync(ENV, updated);
  console.log(`token replaced → ${fingerprint(next)} · ${res.rows} row(s) reachable`);
  console.log('next: restart the app, update the Vercel env var, redeploy, then revoke the old token.');
  process.exit(0);
}

console.error('usage: node scripts/token-swap.mjs --check | --set <token>');
process.exit(1);
