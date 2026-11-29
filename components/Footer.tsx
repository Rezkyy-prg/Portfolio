'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Icon } from './Icon';
import { DinoGame } from './DinoGame';
import { useScroll, useScrollFrame } from '@/lib/scroll';
import { useCopy } from '@/lib/use-copy';

function LocalClock() {
  const [time, setTime] = useState('--:--:--');
  useEffect(() => {
    const tick = () => {
      try {
        setTime(
          new Intl.DateTimeFormat('en-GB', {
            timeZone: 'Asia/Makassar',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false,
          }).format(new Date()),
        );
      } catch {
        setTime(new Date().toTimeString().slice(0, 8));
      }
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return <span>{time} wita</span>;
}

export function Footer() {
  const copy = useCopy();
  const site = copy.site;
  const t = copy.ui.footer;
  const { scrollToTop, scrollToId } = useScroll();
  const wordRef = useRef<HTMLSpanElement>(null);

  useScrollFrame(() => {
    const el = wordRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const shift = (r.top + r.height / 2 - window.innerHeight / 2) * -0.035;
    el.style.transform = `translate3d(0, ${Math.max(-40, Math.min(40, shift)).toFixed(2)}px, 0)`;
  });

  return (
    <footer className="footer" data-scroll-section>
      <div className="footer__top">
        <div>
          <span className="t-small">{copy.ui.contact.kicker}</span>
          <h2 className="t-h2" style={{ marginTop: 10, maxWidth: '22ch' }}>
            {t.heading}
          </h2>
        </div>
        <div className="footer__side">
          <div className="footer__card">
            <div>
              <span>{t.available}</span>
              <b>freelance + full time</b>
            </div>
            <div>
              <span>{t.based}</span>
              <b>{site.locationShort}</b>
            </div>
            <div>
              <span>{t.reply}</span>
              <b>~1 day</b>
            </div>
          </div>
          <button type="button" className="btn dither-edge" onClick={() => scrollToTop()} data-cursor="grow">
            {t.backTop}
            <Icon name="arrow-up" />
          </button>
        </div>
      </div>

      <span className="footer__word" aria-hidden="true" ref={wordRef}>
        rez<span className="footer__dot" />
      </span>

      <div className="footer__cols">
        <div className="footer__col">
          <h4>{t.index}</h4>
          {copy.site.nav.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToId(n.id);
              }}
            >
              <span className="t-small" style={{ color: 'var(--grey-3)' }}>
                {n.index}
              </span>
              {copy.ui.nav[n.id as 'about' | 'skills' | 'words' | 'contact'] ?? n.label}
            </a>
          ))}
        </div>

        <div className="footer__col">
          <h4>{t.elsewhere}</h4>
          <a href={site.github} target="_blank" rel="noreferrer noopener">
            <Icon name="github" /> github
          </a>
          <a href={`mailto:${site.email}`}>
            <Icon name="mail" /> email
          </a>
          <Link href="/works">
            <Icon name="grid" /> {copy.ui.works.crumb.replace('/ ', '')}
          </Link>
          <Link href="/certificates">
            <Icon name="star" /> {copy.ui.nav.certificates}
          </Link>
        </div>

        <div className="footer__col">
          <h4>{t.colophon}</h4>
          <p>{t.colophonBody}</p>
        </div>

        <div className="footer__col">
          <h4>{t.localTime}</h4>
          <p style={{ color: 'var(--paper)', fontSize: 12 }}>
            <LocalClock />
          </p>
          <p>{t.openFor}</p>
          <p style={{ marginTop: 8 }}>{t.konami}</p>
        </div>
      </div>

      <DinoGame />

      <div className="footer__boot">
        <span className="set">
          <span>© {site.year} rez</span>
          <span>{t.builtIn}</span>
          <span>{t.noGradients}</span>
        </span>
        <span className="set">
          <span>
            <b>0</b> rounded corners
          </span>
          <span>
            <b>1</b> smooth scroll engine
          </span>
          <span>
            <b>3</b> easter eggs
          </span>
        </span>
      </div>
    </footer>
  );
}

export function Marquee() {
  const items = useCopy().ui.footer.marquee;
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__row">
        {[...items, ...items, ...items, ...items].map((t, i) => (
          <span key={`${t}-${i}`}>
            <b>{i % 3 === 0 ? '//' : '/'}</b> {t}
          </span>
        ))}
      </div>
    </div>
  );
}
