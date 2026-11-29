"use client";

import Link from "next/link";
import { Icon } from "./Icon";
import { Drawer } from "./Drawer";
import { useUi } from "./UiProvider";
import { useCopy } from "@/lib/use-copy";

export function WorksPanel() {
  const { drawer, closeDrawer, openProject } = useUi();
  const copy = useCopy();
  const t = copy.ui.panels;
  const open = drawer === "works";

  return (
    <Drawer side="left" open={open} title={t.worksTitle} onClose={closeDrawer}>
      <div className="drawer__intro">
        <span className="drawer__kicker">
          {t.worksKicker}
        </span>
        <h2 className="drawer__big">{t.worksBig}</h2>
        <p>{t.worksBody}</p>
      </div>

      <ul>
        {copy.projects.map((p) => (
          <li key={`${p.id}-${p.index}`}>
            <button
              type="button"
              className="workrow"
              onClick={() => openProject(p.id)}
            >
              <span className="workrow__idx">{p.index}</span>
              <span>
                <span className="workrow__title">{p.title}</span>
                <span className="workrow__meta">
                  <span>{p.year}</span>
                  <span>{p.role}</span>
                  <span>{p.metric}</span>
                </span>
              </span>
              {p.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  className="workrow__thumb"
                  src={p.image}
                  alt={`${p.title} cover`}
                  loading="lazy"
                />
              ) : (
                <span className="workrow__thumb workrow__thumb--empty">
                  no image
                </span>
              )}
              <span className="workrow__arrow" aria-hidden="true">
                <Icon name="arrow-right" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Link className="drawer__all" href="/works">
        <span>{t.allWorks}</span>
        <Icon name="search" />
      </Link>

      <div className="drawer__end">
        <h3>{t.worksEndTitle}</h3>
        <p>{t.worksEndBody}</p>
        <a
          className="btn btn--solid"
          href={`mailto:${copy.site.email}?subject=Let%27s%20Collaborate`}
        >
          {t.send}
          <Icon name="mail" />
        </a>
      </div>
    </Drawer>
  );
}

export function InfoPanel() {
  const { drawer, closeDrawer } = useUi();
  const copy = useCopy();
  const t = copy.ui.panels;
  const open = drawer === "info";

  return (
    <Drawer
      side="right"
      open={open}
      title={t.infoTitle}
      onClose={closeDrawer}
    >
      <div className="drawer__intro">
        <span className="drawer__kicker">
          {t.infoKicker}
        </span>
        <h2 className="drawer__big">{t.infoBig}</h2>
        <p>{t.infoBody}</p>
      </div>

      {copy.experience.map((e) => (
        <article className="exp" key={`${e.year}-${e.title}`}>
          <div className="exp__year">
            <span>{e.year}</span>
            <span>{e.kind}</span>
          </div>
          <h3 className="exp__title">{e.title}</h3>
          <p className="exp__org">{e.org}</p>
          <p className="exp__note">{e.note}</p>
          {e.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={e.image} alt={`${e.org} — ${e.title}`} loading="lazy" />
          ) : null}
        </article>
      ))}

      <div className="drawer__end">
        <h3>{t.infoEndTitle}</h3>
      </div>
    </Drawer>
  );
}
