'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Icon } from '@/components/Icon';

type Row = {
  id: number;
  name: string;
  handle: string | null;
  role: string | null;
  message: string;
  status: string;
  createdAt: number;
};

export default function AdminPage() {
  const [token, setToken] = useState('');
  const [ready, setReady] = useState(false);
  const [rows, setRows] = useState<Row[]>([]);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState<number | null>(null);

  useEffect(() => {
    const stored = window.sessionStorage.getItem('rez-admin-token');
    if (stored) {
      setToken(stored);
      void load(stored);
    } else {
      setReady(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const load = useCallback(async (t: string) => {
    setError('');
    try {
      const res = await fetch('/api/admin/testimonials', { headers: { 'x-admin-token': t } });
      const json = (await res.json()) as { ok?: boolean; items?: Row[]; error?: string };
      if (!res.ok || !json.ok) {
        setError(json.error ?? 'could not read the list.');
        setRows([]);
      } else {
        setRows(json.items ?? []);
        window.sessionStorage.setItem('rez-admin-token', t);
      }
    } catch {
      setError('network error.');
    } finally {
      setReady(true);
    }
  }, []);

  const setStatus = async (id: number, status: 'approved' | 'rejected' | 'pending') => {
    setBusy(id);
    try {
      const res = await fetch('/api/admin/testimonials', {
        method: 'PATCH',
        headers: { 'content-type': 'application/json', 'x-admin-token': token },
        body: JSON.stringify({ id, status }),
      });
      if (res.ok) {
        setRows((r) => r.map((row) => (row.id === id ? { ...row, status } : row)));
      } else {
        setError('that update failed.');
      }
    } finally {
      setBusy(null);
    }
  };

  const pending = rows.filter((r) => r.status === 'pending');
  const published = rows.filter((r) => r.status === 'approved');
  const rejected = rows.filter((r) => r.status === 'rejected');

  return (
    <main className="admin">
      <div className="wrap">
        <h1>guestbook admin</h1>
        <p className="t-small" style={{ maxWidth: '60ch', lineHeight: 1.7 }}>
          nothing on the words wall is public until you approve it here. entries land in
          data/portfolio.db. change ADMIN_TOKEN in .env.local before this goes anywhere public.
        </p>

        <form
          className="admin__bar"
          onSubmit={(e) => {
            e.preventDefault();
            void load(token);
          }}
        >
          <label className="field">
            <span>admin token</span>
            <input
              value={token}
              onChange={(e) => setToken(e.target.value)}
              type="password"
              autoComplete="off"
              placeholder="from .env.local"
            />
          </label>
          <button type="submit" className="btn btn--solid">
            unlock
            <Icon name="lock" />
          </button>
          <Link className="btn btn--sm" href="/">
            back to site
            <Icon name="arrow-left" />
          </Link>
        </form>

        {error ? (
          <p className="form-note" data-tone="err">
            {error}
          </p>
        ) : null}

        {ready && !error ? (
          <>
            <p className="t-small">
              {pending.length} pending / {published.length} published / {rejected.length} rejected
            </p>

            <div className="admin__list" style={{ marginTop: 14 }}>
              {rows.map((r) => (
                <div className="admin__row" key={r.id}>
                  <div>
                    <h3>
                      {r.name} <span>{r.handle ?? ''}</span>{' '}
                      <span className="admin__status" data-s={r.status}>
                        {r.status}
                      </span>
                    </h3>
                    {r.role ? <p style={{ marginTop: 2, color: '#6b6b6b' }}>{r.role}</p> : null}
                    <p>{r.message}</p>
                  </div>
                  <div className="admin__acts">
                    <button
                      type="button"
                      className="btn btn--sm btn--solid"
                      disabled={busy === r.id || r.status === 'approved'}
                      onClick={() => setStatus(r.id, 'approved')}
                    >
                      publish
                      <Icon name="check" />
                    </button>
                    <button
                      type="button"
                      className="btn btn--sm"
                      disabled={busy === r.id || r.status === 'rejected'}
                      onClick={() => setStatus(r.id, 'rejected')}
                    >
                      hide
                      <Icon name="minus" />
                    </button>
                  </div>
                </div>
              ))}
              {rows.length === 0 ? <p className="t-small">no entries yet.</p> : null}
            </div>
          </>
        ) : null}
      </div>
    </main>
  );
}
