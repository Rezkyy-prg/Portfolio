'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Icon } from '@/components/Icon';
import { SettingsButton } from '@/components/Settings';
import { projectCategories, type ProjectCategory } from '@/lib/content';
import { useCopy } from '@/lib/use-copy';

type Filter = ProjectCategory | 'all';

export function WorksPageBody() {
  const copy = useCopy();
  const t = copy.ui.works;
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const inputRef = useRef<HTMLInputElement>(null);

  // the chips only offer categories that actually hold something
  const chips = useMemo(() => {
    const counts = new Map<ProjectCategory, number>();
    projectCategories.forEach((c) => {
      const n = copy.projects.filter((p) => p.categories.includes(c)).length;
      if (n > 0) counts.set(c, n);
    });
    return [...counts.entries()];
  }, [copy.projects]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return copy.projects.filter((p) => {
      const inCategory = filter === 'all' || p.categories.includes(filter);
      if (!inCategory) return false;
      if (!q) return true;
      const haystack = [p.title, p.summary, p.role, p.metric, p.year, p.stack.join(' '), p.categories.join(' ')]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [copy.projects, filter, query]);

  // "/" focuses the field, escape clears it — same reflex as a terminal
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      const typing = tag === 'INPUT' || tag === 'TEXTAREA';
      if (e.key === '/' && !typing) {
        e.preventDefault();
        inputRef.current?.focus();
      }
      if (e.key === 'Escape' && typing) {
        setQuery('');
        inputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const total = copy.projects.length;
  const filtered = filter !== 'all' || query.trim().length > 0;

  return (
    <main className="certs works">
      <div className="certs__bar">
        <Link href="/" className="certs__brand" aria-label="rez — home">
          rez<i>/prg</i>
        </Link>
        <span className="certs__crumb" aria-current="page">
          {t.crumb}
        </span>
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
            {t.kicker}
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
          <span className="works__hint">{t.hint}</span>
        </div>
      </section>

      <section className="works__tools" aria-label={t.filter}>
        <div className="works__search">
          <label className="works__search-label" htmlFor="works-q">
            {t.search}
          </label>
          <span className="works__search-field">
            <Icon name="search" />
            <input
              ref={inputRef}
              id="works-q"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              autoComplete="off"
              spellCheck={false}
            />
            {query ? (
              <button type="button" className="works__clear" onClick={() => setQuery('')} aria-label={t.reset}>
                <Icon name="close" />
              </button>
            ) : null}
          </span>
        </div>

        <div className="works__chips" role="group" aria-label={t.filter}>
          <span className="works__chips-label">{t.filter}</span>
          <button
            type="button"
            className="works__chip"
            data-on={filter === 'all' ? 'true' : 'false'}
            aria-pressed={filter === 'all'}
            onClick={() => setFilter('all')}
          >
            {t.all}
            <i>{String(total).padStart(2, '0')}</i>
          </button>
          {chips.map(([cat, n]) => (
            <button
              key={cat}
              type="button"
              className="works__chip"
              data-on={filter === cat ? 'true' : 'false'}
              aria-pressed={filter === cat}
              onClick={() => setFilter(filter === cat ? 'all' : cat)}
            >
              {cat}
              <i>{String(n).padStart(2, '0')}</i>
            </button>
          ))}
        </div>
      </section>

      <p className="works__count" aria-live="polite">
        {String(results.length).padStart(2, '0')} / {String(total).padStart(2, '0')} {t.projectsLabel}
        {filtered ? (
          <button
            type="button"
            className="works__reset"
            onClick={() => {
              setQuery('');
              setFilter('all');
            }}
          >
            {t.reset}
          </button>
        ) : null}
      </p>

      {results.length ? (
        <section className="works__grid" aria-label={t.projectsLabel}>
          {results.map((p) => (
            <article className="wcard" key={p.id}>
              <div className="wcard__media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt={`${p.title} — cover`} loading="lazy" />
              </div>

              <div className="wcard__body">
                <div className="wcard__row">
                  <span>
                    {p.index} / {p.year}
                  </span>
                  <span className="wcard__cats">{p.categories.join(' · ')}</span>
                </div>
                <h2 className="wcard__title">{p.title}</h2>
                <p className="wcard__sum">{p.summary}</p>

                <ul className="wcard__stack">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>

                <div className="wcard__links">
                  {p.caseStudy ? (
                    <Link className="btn btn--sm btn--solid" href={p.caseStudy}>
                      {t.readCase}
                      <Icon name="arrow-right" />
                    </Link>
                  ) : null}
                  {p.repo ? (
                    <a className="btn btn--sm" href={p.repo} target="_blank" rel="noreferrer noopener">
                      {t.repo}
                      <Icon name="external" />
                    </a>
                  ) : null}
                  {p.live ? (
                    <a className="btn btn--sm" href={p.live} target="_blank" rel="noreferrer noopener">
                      {t.live}
                      <Icon name="external" />
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </section>
      ) : (
        <section className="works__empty" aria-live="polite">
          <p>{t.empty}</p>
          <button
            type="button"
            className="btn btn--sm"
            onClick={() => {
              setQuery('');
              setFilter('all');
            }}
          >
            {t.reset}
            <Icon name="close" />
          </button>
        </section>
      )}

      <div className="certs__foot">
        <span>
          rez / {copy.site.locationShort} / {copy.site.year}
        </span>
        <div className="works__foot-links">
          <Link href="/">
            <Icon name="arrow-left" />
            {t.back}
          </Link>
          <a href={`mailto:${copy.site.email}?subject=projects`}>{t.ask}</a>
        </div>
      </div>
    </main>
  );
}
