'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon';
import { useCopy } from '@/lib/use-copy';

export type Word = {
  id: number;
  name: string;
  handle: string | null;
  role: string | null;
  message: string;
  createdAt: number;
};

type Status = 'idle' | 'sending' | 'ok' | 'err';

export function Words({ initial }: { initial: Word[] }) {
  const [items, setItems] = useState(initial);
  const [offset, setOffset] = useState(0);
  const copy = useCopy();
  const t = copy.ui.words;
  const [paused, setPaused] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [note, setNote] = useState('');
  const [length, setLength] = useState(0);
  const reduce = useRef(false);

  useEffect(() => {
    reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  // the page is revalidated on a timer; this keeps the wall honest the moment an
  // entry is approved, instead of waiting for that window to pass.
  useEffect(() => {
    let alive = true;
    fetch('/api/testimonials', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((json: { items?: Word[] } | null) => {
        if (!alive || !json?.items) return;
        const fresh = json.items;
        setItems((prev) =>
          prev.length === fresh.length && prev.every((p, i) => p.id === fresh[i].id && p.message === fresh[i].message)
            ? prev
            : fresh,
        );
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (items.length < 3 || paused) return;
    const id = window.setInterval(() => {
      setOffset((o) => o + 1);
    }, 7000);
    return () => window.clearInterval(id);
  }, [items.length, paused]);

  const n = items.length;
  const at = (i: number) => items[(i % n + n) % n];

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus('sending');
    setNote('');

    try {
      const res = await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          handle: data.get('handle'),
          role: data.get('role'),
          message: data.get('message'),
          website: data.get('website'),
        }),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setStatus('err');
        setNote(json.error ?? t.err);
        return;
      }
      setStatus('ok');
      setLength(0);
      setNote(t.ok);
      form.reset();
    } catch {
      setStatus('err');
      setNote(t.net);
    }
  };

  const card = (w: Word, i: number, ghost = false) => (
    <article className={`tcard ${ghost ? 'tcard--ghost' : ''}`} key={`${w.id}-${i}-${ghost}`}>
      <p className="tcard__quote">“{w.message}”</p>
      <div className="tcard__by">
        <span>
          <b>{w.name}</b>
          <span>{w.role ?? t.guest}</span>
        </span>
        <span className="tcard__idx">{String((i % n) + 1).padStart(2, '0')}</span>
      </div>
    </article>
  );

  return (
    <section className="sec" id="words" data-scroll-section>
      <div className="wrap">
        <div className="sec-head">
          <span className="sec-head__label">
            <span className="marker" />
          {t.label}
          </span>
          <span className="sec-head__note">
            {n > 0 ? `${String(n).padStart(2, '0')} ${t.published}` : t.nothing}
          </span>
        </div>

        <div
          className="words__grid"
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="words__col words__col--left" aria-live="polite">
            {n === 0 ? (
              <p className="words__empty">{t.empty}</p>
            ) : (
              <>
                {card(at(offset), offset)}
                {n > 3 ? card(at(offset + 2), offset + 2, true) : null}
              </>
            )}
          </div>

          <div className="words__form-col">
            <form className="words__form" onSubmit={onSubmit} noValidate={false}>
              <h3>{t.formTitle}</h3>
              <span className="t-small">{t.formBody}</span>

              <label className="field">
                <span>{t.name} *</span>
                <input name="name" required minLength={2} maxLength={48} autoComplete="name" />
              </label>

              <div className="field field--split">
                <label>
                  <span>{t.handle}</span>
                  <input name="handle" maxLength={32} placeholder={t.handlePlaceholder} />
                </label>
                <label>
                  <span>{t.role}</span>
                  <input name="role" maxLength={48} placeholder={t.rolePlaceholder} />
                </label>
              </div>

              <label className="field">
                <span>{t.message} *</span>
                <textarea
                  name="message"
                  required
                  minLength={12}
                  maxLength={420}
                  onChange={(e) => setLength(e.target.value.length)}
                />
              </label>
              <div className="field__count">
                <span>{t.required}</span>
                <span>
                  <b>{String(length).padStart(3, '0')}</b> / 420
                </span>
              </div>

              <label className="hp" aria-hidden="true">
                website
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>

              <div className="words__form-foot">
                <span className="t-small">{t.rate}</span>
                <button type="submit" className="btn btn--sm btn--solid dither-edge" disabled={status === 'sending'}>
                  {status === 'sending' ? t.sending : t.submit}
                  <Icon name={status === 'sending' ? 'clock' : 'send'} />
                </button>
              </div>

              {note ? (
                <p className="form-note" data-tone={status === 'ok' ? 'ok' : 'err'} role="status">
                  {note}
                </p>
              ) : null}
            </form>

          </div>

          <div className="words__col words__col--right" aria-live="polite">
            {n >= 2 ? (
              <>
                {card(at(offset + 1), offset + 1)}
                {n > 4 ? card(at(offset + 3), offset + 3, true) : null}
              </>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
