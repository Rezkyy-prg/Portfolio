import { NextResponse } from 'next/server';
import { desc, eq } from 'drizzle-orm';
import { db, ensureSchema } from '@/lib/db';
import { testimonials } from '@/lib/schema';

export const dynamic = 'force-dynamic';

type Rate = { count: number; first: number };
const globalRate = globalThis as unknown as { __rezRate?: Map<string, Rate> };
const rates = (globalRate.__rezRate ??= new Map<string, Rate>());
const WINDOW = 60 * 60 * 1000;
const LIMIT = 4;

const clean = (v: unknown, max: number) =>
  typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '';

export async function GET() {
  await ensureSchema();
  const rows = await db
    .select()
    .from(testimonials)
    .where(eq(testimonials.status, 'approved'))
    .orderBy(desc(testimonials.createdAt))
    .limit(24);

  return NextResponse.json({
    items: rows.map((r) => ({
      id: r.id,
      name: r.name,
      handle: r.handle,
      role: r.role,
      message: r.message,
      createdAt: r.createdAt,
    })),
  });
}

export async function POST(request: Request) {
  await ensureSchema();

  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    request.headers.get('x-real-ip') ??
    'local';

  const now = Date.now();
  const entry = rates.get(ip);
  if (entry && now - entry.first < WINDOW && entry.count >= LIMIT) {
    return NextResponse.json(
      { ok: false, error: 'too many entries from this address. try again later.' },
      { status: 429 },
    );
  }
  if (!entry || now - entry.first >= WINDOW) rates.set(ip, { count: 1, first: now });
  else entry.count += 1;

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: 'unreadable payload.' }, { status: 400 });
  }

  // honeypot: real people never fill a field they cannot see
  if (clean(body.website, 40)) {
    return NextResponse.json({ ok: true, queued: true });
  }

  const name = clean(body.name, 48);
  const handle = clean(body.handle, 32);
  const role = clean(body.role, 48);
  const message = clean(body.message, 420);

  if (name.length < 2) {
    return NextResponse.json({ ok: false, error: 'a name, at least 2 characters.' }, { status: 400 });
  }
  if (message.length < 12) {
    return NextResponse.json(
      { ok: false, error: 'say a little more — 12 characters minimum.' },
      { status: 400 },
    );
  }

  await db.insert(testimonials).values({
    name,
    handle: handle || null,
    role: role || null,
    message,
    status: 'pending',
    createdAt: now,
  });

  return NextResponse.json({ ok: true, queued: true });
}
