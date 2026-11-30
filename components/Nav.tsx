'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Icon } from './Icon';
import { useScroll, useScrollFrame } from '@/lib/scroll';
import { useUi } from './UiProvider';
import { useCopy } from '@/lib/use-copy';
import { SettingsButton } from './Settings';

const SECTION_IDS = ['hero', 'about', 'skills', 'words', 'contact'];

export function Nav() {
  const { scrollToId } = useScroll();
  const { drawer } = useUi();
  const copy = useCopy();
  const [active, setActive] = useState('hero');
  const [sheet, setSheet] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);
  const readoutRef = useRef<HTMLElement>(null);
  const stateRef = useRef({ active: 'hero', docH: 1, winH: 1 });

  useScrollFrame((y) => {
    const progress = progressRef.current;
    if (progress) {
      const container = document.querySelector<HTMLElement>('[data-scroll-container]');
      const height = container?.scrollHeight || document.documentElement.scrollHeight;
      const max = height - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      progress.style.transform = `scaleX(${ratio})`;
      if (readoutRef.current) readoutRef.current.style.transform = `scaleX(${ratio})`;
    }

    let current = 'hero';
    const line = 150;
    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= line && rect.bottom > line) {
        current = id;
        break;
      }
    }
    if (current !== stateRef.current.active) {
      stateRef.current.active = current;
      setActive(current);
    }
  });

  useEffect(() => {
    if (!sheet) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSheet(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sheet]);

  useEffect(() => {
    setSheet(false);
  }, [drawer]);

  const go = (id: string) => {
    setSheet(false);
    scrollToId(id);
  };

  return (
    <>
      <header className="nav" data-shift={drawer ? (drawer === 'works' ? 'right' : 'left') : 'none'}>
        <a
          href="#hero"
          className="nav__brand"
          onClick={(e) => {
            e.preventDefault();
            go('hero');
          }}
          aria-label="rez — back to the top"
        >
          <span className="nav__logo">
            rez
            <i>/prg</i>
          </span>
          <span className="nav__meta">
            {copy.site.role}
            <br />
            {copy.site.locationShort}
          </span>
        </a>

        <nav className="nav__links" aria-label="sections">
          <button type="button" className="nav__link nav__link--home" onClick={() => go('hero')}>
            <Icon name="arrow-up" />
           {copy.ui.nav.backToTop}
          </button>
          {copy.site.nav.map((item) => (
            <button
              type="button"
              key={item.id}
              className="nav__link"
              aria-current={active === item.id ? 'true' : undefined}
              onClick={() => go(item.id)}
            >
              <span className="idx">{item.index}</span>
              {copy.ui.nav[item.id as 'about' | 'skills' | 'words' | 'contact'] ?? item.label}
            </button>
          ))}
          <Link className="nav__link nav__link--ext" href="/certificates">
            <span className="idx">05</span>
            {copy.ui.nav.certificates}
            <Icon name="external" />
          </Link>
          <span className="nav__readout" aria-hidden="true">
            <span className="nav__readout-idx">/ {active}</span>
            <span className="nav__readout-bar">
              <i ref={readoutRef} />
            </span>
          </span>
        </nav>

        <div className="nav__end">
          <span className="t-small">{copy.ui.hero.reply}…</span>
          <button type="button" className="btn btn--sm btn--solid" onClick={() => go('contact')}>
            {copy.ui.nav.needMe}
            <Icon name="arrow-right" />
          </button>
          <div className="nav__tools">
            <SettingsButton />
            <button
              type="button"
              className="nav__burger"
              aria-expanded={sheet}
              aria-controls="nav-sheet"
              aria-label={sheet ? copy.ui.panels.close : copy.ui.nav.index}
              onClick={() => setSheet((v) => !v)}
            >
              <span className="nav__burger-lines" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>

        <div className="nav__progress" aria-hidden="true">
          <span ref={progressRef} />
        </div>
      </header>

      <div className="nav__sheet" id="nav-sheet" data-open={sheet} aria-hidden={!sheet}>
        <a
          href="#hero"
          tabIndex={sheet ? 0 : -1}
          onClick={(e) => {
            e.preventDefault();
            go('hero');
          }}
        >
          <span>{copy.ui.nav.backToTop}</span>
          <span>00</span>
        </a>
        {copy.site.nav.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            tabIndex={sheet ? 0 : -1}
            onClick={(e) => {
              e.preventDefault();
              go(item.id);
            }}
          >
            <span>{copy.ui.nav[item.id as 'about' | 'skills' | 'words' | 'contact'] ?? item.label}</span>
            <span>{item.index}</span>
          </a>
        ))}
        <Link href="/certificates" tabIndex={sheet ? 0 : -1} className="nav__sheet-link">
          <span>{copy.ui.nav.certificates}</span>
          <span>
            05 <Icon name="external" />
          </span>
        </Link>
        <div className="nav__sheet-foot">
          <span>{copy.site.locationShort}</span>
          <span>{copy.site.status}</span>
        </div>
      </div>
    </>
  );
}

