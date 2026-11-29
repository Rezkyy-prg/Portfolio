'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon';
import { useCopy } from '@/lib/use-copy';
import { useScroll, useScrollFrame } from '@/lib/scroll';

const BARS = 12;

/**
 * Horizontal rail of thin skill rows. The rail is not pinned with a library —
 * the stage is translated to sit in the viewport and the rail moves with scroll
 * progress, which survives a transformed scroll container.
 */
export function Skills() {
  const { reduced } = useScroll();
  const hold = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const mobile = useRef(false);

  useEffect(() => {
    const measure = () => {
      const el = hold.current;
      const railEl = rail.current;
      if (!el || !railEl) return;
      mobile.current = window.innerWidth <= 900;
      if (mobile.current) {
        el.style.height = 'auto';
        el.style.removeProperty('--hold');
        return;
      }
      const extra = Math.max(0, railEl.scrollWidth - window.innerWidth) + window.innerHeight * 0.25;
      el.style.height = `${Math.round(window.innerHeight + extra)}px`;
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (rail.current) ro.observe(rail.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  useScrollFrame(() => {
    const el = hold.current;
    const stageEl = stage.current;
    const railEl = rail.current;
    if (!el || !stageEl || !railEl || mobile.current) return;

    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const total = rect.height - vh;
    if (total <= 0) return;

    const stick = Math.min(Math.max(-rect.top, 0), total);
    const p = stick / total;

    stageEl.style.transform = `translate3d(0, ${stick}px, 0)`;

    const travel = Math.max(0, railEl.scrollWidth - window.innerWidth + 32);
    if (!reduced) {
      railEl.style.transform = `translate3d(${-p * travel}px, 0, 0)`;
    }
    if (bar.current) bar.current.style.transform = `scaleX(${p})`;
  });

  const copy = useCopy();
  const t = copy.ui.skills;
  const skills = copy.skills;
  const open = skills.find((s) => s.name === openId) ?? null;

  return (
    <section className="skills" id="skills" data-scroll-section>
      <div className="skills__hold" ref={hold}>
        <div className="skills__stage" ref={stage}>
          <div className="skills__head">
            <h2> {t.heading}</h2>
            <span className="t-small">{t.hint}</span>
          </div>

          <div className="skills__rail" ref={rail}>
            {skills.map((s, i) => (
              <button
                type="button"
                key={s.name}
                className={`sk ${s.span === 'tall' ? 'sk--tall' : s.span === 'wide' ? 'sk--wide' : ''} dither-edge`}
                data-open={openId === s.name}
                aria-expanded={openId === s.name}
                aria-controls="skill-detail"
                onClick={() => setOpenId((v) => (v === s.name ? null : s.name))}
              >
                <span>
                  <span className="sk__top">
                    <span>{String(i + 1).padStart(2, '0')}</span>
                    <span>{s.note}</span>
                  </span>
                  <span className="sk__name">{s.name}</span>
                </span>
                <span>
                  <span className="sk__bar" aria-hidden="true">
                    {Array.from({ length: BARS }).map((_, b) => (
                      <i key={b} data-on={b < Math.round((s.value / 100) * BARS)} />
                    ))}
                  </span>
                  <span className="sk__foot">
                    <span>{s.value}%</span>
                    <span>
                      {t.detail} <Icon name="chevron-right" />
                    </span>
                  </span>
                </span>
              </button>
            ))}
          </div>

          <div className="skills__detail" id="skill-detail" data-open={!!open}>
            <div>
              <div className="skills__detail-inner">
                <span className="t-small">
                  {open ? `${open.name} / ${open.value}%` : ''}
                  <br />
                  {t.assessed}
                </span>
                <p>{open ? open.detail : ''}</p>
                <button
                  type="button"
                  className="skills__detail-close"
                  onClick={() => setOpenId(null)}
                  aria-label={t.collapse}
                >
                  <Icon name="close" />
                </button>
              </div>
            </div>
          </div>

          <div className="skills__hint">
            <span>{t.caption}</span>
            <span className="skills__progress" aria-hidden="true">
              <span className="track">
                <i ref={bar} />
              </span>
              <span>{t.scroll}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
