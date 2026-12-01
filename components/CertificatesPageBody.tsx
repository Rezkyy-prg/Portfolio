'use client';

import Link from 'next/link';
import { Certificates } from '@/components/Certificates';
import { Icon } from '@/components/Icon';
import { useCopy } from '@/lib/use-copy';
import { SettingsButton } from '@/components/Settings';

export function CertificatesPageBody() {
  const copy = useCopy();
  const t = copy.ui.certs;

  return (
    <main className="certs">
      <div className="certs__bar">
        <Link href="/" className="certs__brand" aria-label="rez — home">
          rez<i>/prg</i>
        </Link>
        <span className="certs__crumb" aria-current="page">{t.crumb}</span>
        <nav className="certs__bar-mid" aria-label="site sections">
          <Link href="/#about">{copy.ui.nav.about}</Link>
          <Link href="/#skills">{copy.ui.nav.skills}</Link>
          <Link href="/#words">{copy.ui.nav.words}</Link>
        </nav>
        <div className="certs__bar-end">
          <Link className="back" href="/">
            <Icon name="arrow-left" />
            <span>{t.back}</span>
          </Link>
          <Link className="btn btn--sm btn--solid" href="/#contact">
            {copy.ui.nav.needMe}
            <Icon name="arrow-right" />
          </Link>
          <SettingsButton />
        </div>
      </div>

      <section className="certs__hero">
        <div>
          <div className="certs__kicker">
            <span className="marker" />
            {t.heroKicker}
          </div>
          <h1 className="certs__title">
            {t.titleA}
            <br />
            <em>{t.titleB}</em>
          </h1>
        </div>

        <div className="certs__side">
          <span className="certs__side-kicker">{t.sideKicker}</span>
          <p>{t.sideBody}</p>
          <div className="certs__counts">
            <div>
              <b>01</b>
              <span>{t.courses}</span>
            </div>
            <div>
              <b>03</b>
              <span>{t.exam}</span>
            </div>
            <div>
              <b>02</b>
              <span>{t.competition}</span>
            </div>
            <div>
              <b>06</b>
              <span>{t.records}</span>
            </div>
          </div>
          <Link className="btn btn--flat" href="/#about">
            {t.readAbout}
            <Icon name="arrow-right" />
          </Link>
        </div>
      </section>

      <section className="certs__wall" aria-label={t.wall}>
        <Certificates items={copy.certificates} />
      </section>

      <div className="certs__foot">
        <span>rez / {copy.site.locationShort} / {copy.site.year}</span>
        <Link href={`mailto:${copy.site.email}?subject=certificates`}>{t.ask}</Link>
      </div>
    </main>
  );
}
