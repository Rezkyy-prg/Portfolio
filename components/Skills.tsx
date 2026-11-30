'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Icon } from './Icon';
import { useCopy } from '@/lib/use-copy';
import { useScroll, useScrollFrame } from '@/lib/scroll';

const BARS = 12;

/**
 * Two rails: hard skills on top, soft skills underneath. The stage is pinned to
 * the viewport and the rails slide sideways with scroll progress, so the whole
 * wall of skill cards is readable without a second scroll direction.
 */
export function Skills() {
  const { reduced } = useScroll();
  const root = useRef<HTMLElement>(null);
  const hold = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const hardRail = useRef<HTMLDivElement>(null);
  const softRail = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [inView, setInView] = useState(false);
  const mobile = useRef(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const measure = () => {
      const el = hold.current;
      if (!el) return;
      mobile.current = window.innerWidth <= 900;
      if (mobile.current) {
        el.style.height = 'auto';
        el.style.removeProperty('--hold');
        return;
      }
      const widest = Math.max(
        hardRail.current?.scrollWidth ?? 0,
        softRail.current?.scrollWidth ?? 0,
      );
      const extra = Math.max(0, widest - window.innerWidth) + window.innerHeight * 0.25;
      el.style.height = `${Math.round(window.innerHeight + extra)}px`;
    };
    measure();
    const ro = new ResizeObserver(measure);
    [hardRail.current, softRail.current].forEach((r) => r && ro.observe(r));
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  useScrollFrame(() => {
    const el = hold.current;
    const stageEl = stage.current;
    if (!el || !stageEl || mobile.current) return;

    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const total = rect.height - vh;
    if (total <= 0) return;

    const stick = Math.min(Math.max(-rect.top, 0), total);
    const p = stick / total;

    stageEl.style.transform = `translate3d(0, ${stick}px, 0)`;

    const rails = [hardRail.current, softRail.current].filter(Boolean) as HTMLDivElement[];
    if (rails.length) {
      const widest = Math.max(...rails.map((r) => r.scrollWidth));
      const travel = Math.max(0, widest - window.innerWidth + 32);
      if (!reduced) {
        for (const r of rails) r.style.transform = `translate3d(${-p * travel}px, 0, 0)`;
      }
    }
    if (bar.current) bar.current.style.transform = `scaleX(${p})`;
  });

  const copy = useCopy();
  const t = copy.ui.skills;
  const skills = copy.skills;
  const open = skills.find((s) => s.name === openId) ?? null;

  const groups = [
    { key: 'hard', label: t.hard, rail: hardRail, items: skills.filter((s) => s.group === 'hard') },
    { key: 'soft', label: t.soft, rail: softRail, items: skills.filter((s) => s.group === 'soft') },
  ];

  let counter = 0;

  return (
    <section className="skills" id="skills" data-scroll-section ref={root} data-in={inView}>
      <div className="skills__hold" ref={hold}>
        <div className="skills__stage" ref={stage}>
          <div className="skills__head">
            <h2> {t.heading}</h2>
            <span className="t-small">{t.hint}</span>
          </div>

          <div className="skills__groups">
            {groups.map((g) => (
              <div className="skills__group" key={g.key}>
                <div className="skills__label">
                  <span>{g.label}</span>
                  <span>{String(g.items.length).padStart(2, '0')}</span>
                </div>
                <div className="skills__rail" ref={g.rail}>
                  {g.items.map((s) => {
                    const index = counter++;
                    return (
                      <button
                        type="button"
                        key={s.name}
                        className="sk dither-edge"
                        style={{ '--i': index } as CSSProperties}
                        data-open={openId === s.name}
                        aria-expanded={openId === s.name}
                        aria-controls="skill-detail"
                        onClick={() => setOpenId((v) => (v === s.name ? null : s.name))}
                      >
                        <span>
                          <span className="sk__top">
                            <span>{String(index + 1).padStart(2, '0')}</span>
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
                    );
                  })}
                </div>
              </div>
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
