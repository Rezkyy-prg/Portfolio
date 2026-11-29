'use client';

import Link from 'next/link';
import { Icon } from './Icon';
import { useCopy } from '@/lib/use-copy';

export function Contact() {
  const content = useCopy();
  const site = content.site;
  const t = content.ui.contact;
  return (
    <section className="contact" id="contact" data-scroll-section>
      <div className="wrap">
        <div className="contact__intro">
          <h2 className="contact__headline" data-rv>
            {t.heading}
          </h2>
          <p className="t-body">{content.ui.panels.infoBody}</p>
        </div>

        <div className="contact__rows">
          <a
            className="crow slide"
            href={site.github}
            target="_blank"
            rel="noreferrer noopener"
            data-scroll
            data-rv
          >
            <span className="crow__label">github</span>
            <span className="crow__value">@{site.handle.toLowerCase()}</span>
            <span className="crow__meta">public repos / source</span>
            <Icon name="arrow-up" className="slide__arrow" />
          </a>

          <a
            className="crow slide"
            href={`mailto:${site.email}?subject=Let%27s%20work%20together`}
            aria-label={`${t.email}: ${site.email}`}
            data-scroll
            data-rv
          >
            <span className="crow__label">{t.email}</span>
            <span className="crow__value">{site.email}</span>
            <span className="crow__meta">{t.mailOpen}</span>
            <Icon name="mail" />
          </a>

          <div className="crow" style={{ cursor: 'default' }}>
            <span className="crow__label">{t.based}</span>
            <span className="crow__value">{site.location}</span>
            <span className="crow__meta">{site.locale.split('—')[1]?.trim() ?? 'gmt+8'}</span>
            <Icon name="map" />
          </div>

          <Link className="crow slide" href="/certificates">
            <span className="crow__label">{t.notBrief}</span>
            <span className="crow__value">{t.paper}</span>
            <span className="crow__meta">{t.records}</span>
            <Icon name="star" />
          </Link>
        </div>
      </div>
    </section>
  );
}
