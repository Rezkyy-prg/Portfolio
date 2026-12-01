'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Icon } from '@/components/Icon';
import { SettingsButton } from '@/components/Settings';
import { caseImages, casesFor, getCaseFor } from '@/lib/cases';
import { projects } from '@/lib/content';
import { useSettings } from '@/lib/settings';
import { useCopy } from '@/lib/use-copy';

export function CaseBody({ slug }: { slug: string }) {
  const { lang } = useSettings();
  const copy = useCopy();
  const t = copy.ui.cases;
  const item = getCaseFor(slug, lang);
  const router = useRouter();

  if (!item) return null;

  // on phones the case page gets a cross instead of the little back arrow
  const closeCase = () => {
    if (window.history.length > 1) router.back();
    else router.push('/');
  };

  const project = projects.find((p) => p.id === item.projectId);
  const others = casesFor(lang).filter((c) => c.slug !== item.slug);
  const shot = caseImages[item.slug] ?? '/img/thissite.png';
  const demoAnchor = item.demo.kind === 'scratch' ? 'demo' : 'links';

  return (
    <main className="certs pcase">
      <div className="certs__bar">
        <Link href="/" className="certs__brand" aria-label="rez — home">
          rez<i>/prg</i>
        </Link>
        <span className="certs__crumb" aria-current="page">
          {lang === 'id' ? '/ karya / ' : '/ works / '}
          {(lang === 'id' ? item.title[0] : item.slug.replace(/-/g, ' ')).toLowerCase()}
        </span>
        <nav className="certs__bar-mid" aria-label="case study sections">
          <a href="#background">{t.background}</a>
          <a href="#process">{t.process}</a>
          <a href="#features">{t.features}</a>
          <a href={`#${demoAnchor}`}>{item.demo.kind === 'scratch' ? t.demo : t.links}</a>
        </nav>
        <div className="certs__bar-end">
          <button
            type="button"
            className="pcase__close"
            onClick={closeCase}
            aria-label={copy.ui.panels.close}
          >
            <Icon name="close" />
          </button>
          <Link className="back" href="/">
            <Icon name="arrow-left" />
            <span>{t.back}</span>
          </Link>
          <a
            className="btn btn--sm btn--solid"
            href={item.primary.href}
            target={item.primary.external ? '_blank' : undefined}
            rel={item.primary.external ? 'noreferrer noopener' : undefined}
          >
            {item.primary.label}
            <Icon name={item.primary.external ? 'external' : 'arrow-right'} />
          </a>
          <SettingsButton />
        </div>
      </div>

      <section className="pcase__hero">
        <div className="pcase__hero-main">
          <div className="pcase__kicker">
            <span className="marker" />
            {item.kicker}
          </div>
          <h1 className="pcase__title">
            {item.title[0]}
            <br />
            <em>{item.title[1]}</em>
          </h1>
          <p className="pcase__lede">{item.lede}</p>
          <div className="pcase__actions">
            <a
              className="btn btn--solid"
              href={item.primary.href}
              target={item.primary.external ? '_blank' : undefined}
              rel={item.primary.external ? 'noreferrer noopener' : undefined}
            >
              {item.primary.label}
              <Icon name={item.primary.external ? 'external' : 'arrow-right'} />
            </a>
            <a className="btn" href={`#${demoAnchor}`}>
              {item.demo.kind === 'scratch' ? t.howToPlay : t.whereToLook}
              <Icon name="arrow-down" />
            </a>
          </div>
        </div>

        <aside className="pcase__specs">
          <div className="pcase__media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={shot} alt={`${item.title.join(' ')} — screen`} />
          </div>
          <dl className="pcase__facts">
            {item.facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      <section className="pcase__sec" id="background">
        <div className="sec-head">
          <span className="sec-head__label">
            <span className="marker" />
            01 / {t.background}
          </span>
          <span className="sec-head__line" />
          <span className="sec-head__note">{lang === 'id' ? 'dari mana mulainya' : 'where it started'}</span>
        </div>

        <div className="pcase__two">
          <div>
            <p className="pcase__lead">{item.background.lead}</p>
            <ul className="pcase__mini">
              {item.background.mini.map(([b, s]) => (
                <li key={s}>
                  <b>{b}</b>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="pcase__prose">
            {item.background.prose.map((p) => (
              <p key={p.slice(0, 28)}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="pcase__sec" id="process">
        <div className="sec-head">
          <span className="sec-head__label">
            <span className="marker" />
            02 / {t.process}
          </span>
          <span className="sec-head__line" />
          <span className="sec-head__note">{lang === 'id' ? 'enam langkah, berurutan' : 'six steps, in order'}</span>
        </div>

        <ol className="pcase__steps">
          {item.process.map((step) => (
            <li key={step.n}>
              <span className="pcase__num">{step.n}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="pcase__sec" id="features">
        <div className="sec-head">
          <span className="sec-head__label">
            <span className="marker" />
            03 / {t.features}
          </span>
          <span className="sec-head__line" />
          <span className="sec-head__note">{lang === 'id' ? 'isi build-nya' : 'what is in the build'}</span>
        </div>

        <div className="pcase__features">
          {item.features.map((f) => (
            <article key={f.n}>
              <span className="pcase__num">{f.n}</span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </section>

      {item.demo.kind === 'scratch' ? (
        <section className="pcase__sec" id="demo">
          <div className="sec-head">
            <span className="sec-head__label">
              <span className="marker" />
              04 / {t.demo}
            </span>
            <span className="sec-head__line" />
            <span className="sec-head__note">{lang === 'id' ? 'langsung di scratch' : 'live on scratch'}</span>
          </div>

          <div className="pcase__demo">
            <div className="pcase__embed">
              <iframe
                src={item.demo.embed}
                title={`${item.title.join(' ')} — playable on scratch`}
                width="485"
                height="402"
                loading="lazy"
                allowFullScreen
              />
              <div className="pcase__embed-bar">
                <span>{item.demo.caption}</span>
                <a href={item.demo.href} target="_blank" rel="noreferrer noopener">
                  {t.openTab}
                  <Icon name="external" />
                </a>
              </div>
            </div>

            <div className="pcase__demotext">
              <h3>{t.howToPlay}</h3>
              <ol>
                {item.demo.howto.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ol>
              <p className="pcase__note">{item.demo.note}</p>
              <a className="btn btn--solid" href={item.demo.href} target="_blank" rel="noreferrer noopener">
                {item.demo.cta}
                <Icon name="external" />
              </a>
            </div>
          </div>
        </section>
      ) : (
        <section className="pcase__sec" id="links">
          <div className="sec-head">
            <span className="sec-head__label">
              <span className="marker" />
              04 / {t.links}
            </span>
            <span className="sec-head__line" />
            <span className="sec-head__note">
              {item.primary.external ? (lang === 'id' ? 'buka di tab baru' : 'opens in a new tab') : lang === 'id' ? 'di situs ini' : 'on this site'}
            </span>
          </div>

          <div className="pcase__demo pcase__demo--links">
            <div className="pcase__linklist">
              {item.demo.rows.map((row) => (
                <a
                  key={row.label}
                  href={row.href}
                  target={row.external ? '_blank' : undefined}
                  rel={row.external ? 'noreferrer noopener' : undefined}
                >
                  <span className="pcase__linklabel">{row.label}</span>
                  <span className="pcase__linkvalue">{row.value}</span>
                  <span className="pcase__linknote">{row.note}</span>
                  <Icon name={row.external ? 'external' : 'arrow-right'} />
                </a>
              ))}
            </div>

            <div className="pcase__demotext">
              <h3>{t.whereToLook}</h3>
              <ol>
                {item.demo.howto.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ol>
              <p className="pcase__note">{item.demo.note}</p>
            </div>
          </div>
        </section>
      )}

      <section className="pcase__next" aria-label={t.next}>
        <span className="pcase__next-label">{t.next}</span>
        <div className="pcase__next-grid">
          {others.map((c) => {
            const name = copy.projects.find((p) => p.id === c.projectId)?.title ?? c.title[0];
            return (
              <Link key={c.slug} href={`/works/${c.slug}`}>
                <span>{c.kicker}</span>
                <b>{name}</b>
                <Icon name="arrow-right" />
              </Link>
            );
          })}
        </div>
      </section>

      <div className="pcase__foot">
        <span>
          rez / {copy.site.locationShort} / {copy.site.year}
        </span>
        <div className="pcase__foot-links">
          <Link href="/">
            <Icon name="arrow-left" />
            {t.back}
          </Link>
          <a href={`mailto:${copy.site.email}?subject=${encodeURIComponent(project?.title ?? 'case study')}`}>
            {t.ask}
          </a>
        </div>
      </div>
    </main>
  );
}
