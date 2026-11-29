import { timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';
import { desc, eq } from 'drizzle-orm';
import { db, ensureSchema } from '@/lib/db';
import { testimonials } from '@/lib/schema';

export const dynamic = 'force-dynamic';

// no default password: if ADMIN_TOKEN is not set the gate stays closed instead of
// falling back to a value anyone could guess from the repo.
const token = () => process.env.ADMIN_TOKEN ?? '';

function authorised(request: Request) {
  const given = request.headers.get('x-admin-token') ?? '';
  const expected = token();
  if (!expected || !given) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function GET(request: Request) {
  if (!authorised(request)) {
    return NextResponse.json({ ok: false, error: 'wrong token.' }, { status: 401 });
  }
  await ensureSchema();
  const rows = await db.select().from(testimonials).orderBy(desc(testimonials.createdAt)).limit(200);
  return NextResponse.json({ ok: true, items: rows });
}

export async function PATCH(request: Request) {
  if (!authorised(request)) {
    return NextResponse.json({ ok: false, error: 'wrong token.' }, { status: 401 });
  }
  await ensureSchema();

  let body: { id?: number; status?: string };
  try {
    body = (await request.json()) as { id?: number; status?: string };
  } catch {
    return NextResponse.json({ ok: false, error: 'unreadable payload.' }, { status: 400 });
  }

  const id = Number(body.id);
  const status = body.status;
  if (!Number.isInteger(id) || !status || !['approved', 'pending', 'rejected'].includes(status)) {
    return NextResponse.json({ ok: false, error: 'id + status required.' }, { status: 400 });
  }

  await db.update(testimonials).set({ status }).where(eq(testimonials.id, id));
  return NextResponse.json({ ok: true });
}
