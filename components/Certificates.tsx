'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon';
import type { Certificate } from '@/lib/content';
import { useCopy } from '@/lib/use-copy';

/**
 * The certificate wall. Cards open a sheet that slides in from the right, the
 * same language the project list uses, so the sub-page still feels like the site.
 */
export function Certificates({ items }: { items: Certificate[] }) {
  const copy = useCopy();
  const t = copy.ui.certs;
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const open = openIndex !== null;
  const active = open ? items[openIndex] : null;

  useEffect(() => {
    const els = Array.from(gridRef.current?.querySelectorAll<HTMLElement>('[data-rv]') ?? []);
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in-view'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('in-view');
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.01 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => cardRef.current?.focus({ preventScroll: true }), 260);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (openIndex === null) return;
      if (e.key === 'Escape') setOpenIndex(null);
      if (e.key === 'ArrowRight') setOpenIndex((i) => (i === null ? i : (i + 1) % items.length));
      if (e.key === 'ArrowLeft')
        setOpenIndex((i) => (i === null ? i : (i - 1 + items.length) % items.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openIndex, items.length]);

  return (
    <>
      <div className="certs__grid" ref={gridRef}>
        {items.map((cert, i) => (
          <button
            type="button"
            className="cert"
            key={cert.id}
            data-rv
            style={{ ['--d' as string]: `${i * 55}ms` }}
            onClick={() => setOpenIndex(i)}
            aria-haspopup="dialog"
          >
            <span className="cert__media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={cert.image} alt={`${cert.title} — certificate scan`} loading="lazy" />
              <span className="cert__idx">{cert.index}</span>
            </span>
            <span className="cert__body">
              <span className="cert__row">
                <span className="cert__issuer">
                  {cert.issuer} / {cert.year}
                </span>
                {cert.hours ? <span className="cert__hours">{cert.hours}</span> : null}
              </span>
              <span className="cert__title">{cert.title}</span>
              <span className="cert__tags">
                {cert.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </span>
            </span>
            <span className="cert__open">
              {t.openScan}
              <Icon name="arrow-right" />
            </span>
          </button>
        ))}
      </div>

      <div className="scrim" data-open={open} onClick={() => setOpenIndex(null)} aria-hidden="true" />
      <div className="certsheet" data-open={open} role="dialog" aria-modal="true" aria-label="certificate">
        <div className="certsheet__card" ref={cardRef} tabIndex={-1}>
          <div className="certsheet__head">
            <span className="drawer__title">
              <b>{active ? `record ${active.index} / 06` : 'record'}</b>
            </span>
            <div className="certsheet__head-actions">
              <button
                type="button"
                className="certsheet__nav"
                onClick={() =>
                  setOpenIndex((i) => (i === null ? i : (i - 1 + items.length) % items.length))
                }
                aria-label="previous certificate"
              >
                <Icon name="arrow-left" />
              </button>
              <button
                type="button"
                className="certsheet__nav"
                onClick={() => setOpenIndex((i) => (i === null ? i : (i + 1) % items.length))}
                aria-label="next certificate"
              >
                <Icon name="arrow-right" />
              </button>
              <button
                type="button"
                className="drawer__close"
                onClick={() => setOpenIndex(null)}
                aria-label="close certificate"
              >
                <Icon name="close" />
              </button>
            </div>
          </div>

          {active ? (
            <div className="certsheet__scroll">

              <div className="certsheet__media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={active.image} alt={`${active.title} — scan`} />
              </div>
              <div className="certsheet__body">
                <h2 className="certsheet__title">{active.title}</h2>
                <p className="certsheet__summary">{active.summary}</p>

                <div className="certsheet__meta">
                  <div>
                    <span>{t.issuer}</span>
                    <b>{active.issuer}</b>
                  </div>
                  <div>
                    <span>{t.issued}</span>
                    <b>{active.year}</b>
                  </div>
                  <div>
                    <span>{t.basis}</span>
                    <b>{active.hours ?? active.ref}</b>
                  </div>
                </div>

                <div className="certsheet__covers">
                  <span className="t-small">{t.covered}</span>
                  <ul>
                    {active.covers.map((c) => (
                      <li key={c}>
                        <Icon name="check" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="certsheet__stack">
                  {active.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>

                <div className="certsheet__foot">
                  <span>
                    {t.credentialId} — <b>{active.credential}</b>
                  </span>
                  <span>{active.ref}</span>
                </div>
              </div>
            </div>
          ) : null}
          <div className="certsheet__footbar">
            <span>{t.arrows}</span>
            <span>{t.esc}</span>
          </div>
        </div>
      </div>
    </>
  );
}
