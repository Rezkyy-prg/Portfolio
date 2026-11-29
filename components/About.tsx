'use client';

import Link from 'next/link';
import { Icon } from './Icon';
import { useUi } from './UiProvider';
import { ProfileFrame } from './ProfileFrame';
import { useCopy } from '@/lib/use-copy';

export function About() {
  const { openDrawer } = useUi();
  const copy = useCopy();
  const t = copy.ui.about;
  const words = copy.statement.split(' ');

  return (
    <section className="about" id="about" data-scroll-section>
      <div className="wrap">
        <div className="sec-head">
          <span className="sec-head__label">
            <span className="marker" />
            {t.label}
          </span>
          <span className="sec-head__note">{t.note}</span>
        </div>

        <div className="about__top">
          <ProfileFrame />

          <div className="about__note">
            <p className="about__note-lede">{t.lede}</p>
            <div className="about__note-body">
              {t.body.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </div>

          <dl className="about__facts">
            {t.facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="about__grid">
          <div className="about__side">
            <button
              type="button"
              className="btn dither-edge"
              onClick={() => openDrawer('works')}
              aria-haspopup="dialog"
            >
              {t.works}
              <Icon name="grid" />
            </button>
          </div>

          <h2 className="about__statement" data-reveal>
            {words.map((word, i) => (
              <span key={`${word}-${i}`}>
                <span className="word" style={{ transitionDelay: `${i * 16}ms` }}>
                  {word}
                </span>{' '}
              </span>
            ))}
          </h2>

          <div className="about__side about__side--right">
            <button
              type="button"
              className="btn dither-edge"
              onClick={() => openDrawer('info')}
              aria-haspopup="dialog"
            >
              {t.info}
              <Icon name="user" />
            </button>
          </div>
        </div>

        <div className="about__extra">
          <Link className="btn dither-edge" href="/certificates">
            {t.certs}
            <Icon name="star" />
          </Link>
        </div>

        <div className="about__meta">
          {copy.stats.map((s) => (
            <div key={s.label}>
              <b>{s.value}</b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
