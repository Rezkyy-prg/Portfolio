'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { Icon, ScratchMark } from './Icon';
import { useUi } from './UiProvider';
import { useCopy } from '@/lib/use-copy';

/** The project card that slides in from the right over the pushed page. */
export function ProjectSheet() {
  const { projectId, closeProject, openProject } = useUi();
  const copy = useCopy();
  const projects = copy.projects;
  const t = copy.ui.panels;
  const open = !!projectId;
  const index = projects.findIndex((p) => p.id === projectId);
  const project = index >= 0 ? projects[index] : null;
  const next = project ? projects[(index + 1) % projects.length] : null;
  const closeRef = useRef<HTMLButtonElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) cardRef.current?.focus({ preventScroll: true });
  }, [open]);

  return (
    <>
      <div className="scrim" data-open={open} onClick={closeProject} aria-hidden="true" />
      <div className="pmodal" data-open={open} role="dialog" aria-modal="true" aria-label="project">
        <div className="pmodal__card" ref={cardRef} tabIndex={-1}>
          <div className="pmodal__head">
            <span className="drawer__title">
              <b>{project ? `${project.index} / ${project.year} — ${project.title}` : t.projects}</b>
            </span>
            <button
              type="button"
              className="drawer__close"
              onClick={closeProject}
              ref={closeRef}
              aria-label={t.close}
            >
              <Icon name="close" />
            </button>
          </div>

          {project ? (
            <>
              {project.image ? (
                <div className="pmodal__media">
                  <img src={project.image} alt={`${project.title} — cover`} loading="lazy" />
                </div>
              ) : null}

              <div className="pmodal__body">
                <h2 className="pmodal__title">{project.title}</h2>
                <p className="pmodal__summary">{project.summary}</p>

                <div className="pmodal__meta">
                  <div>
                    <span>{t.metaYear}</span>
                    <b>{project.year}</b>
                  </div>
                  <div>
                    <span>{t.metaRole}</span>
                    <b>{project.role}</b>
                  </div>
                  <div>
                    <span>{t.metaScale}</span>
                    <b>{project.metric}</b>
                  </div>
                </div>

                <div className="pmodal__text">
                  {project.body.map((para) => (
                    <p key={para.slice(0, 24)}>{para}</p>
                  ))}
                </div>

                <div className="pmodal__stack">
                  {project.stack.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>

                <div className="pmodal__links">
                  {project.caseStudy ? (
                    <Link className="btn btn--sm btn--solid" href={project.caseStudy}>
                      {t.readCase}
                      <Icon name="arrow-right" />
                    </Link>
                  ) : null}
                  {project.repo ? (
                    <a className="btn btn--sm" href={project.repo} target="_blank" rel="noreferrer noopener">
                      {t.source}
                      {project.repo.includes('scratch.mit.edu') ? <ScratchMark /> : <Icon name="github" />}
                    </a>
                  ) : (
                    <span className="pmodal__note">{t.noSource}</span>
                  )}
                  {project.live ? (
                    <a className="btn btn--sm" href={project.live} target="_blank" rel="noreferrer noopener">
                      {t.live}
                      <Icon name="external" />
                    </a>
                  ) : null}
                </div>

                <div className="pmodal__next">
                  <span>{t.next} — {next?.title}</span>
                  <button type="button" onClick={() => next && openProject(next.id)}>
                    {t.open}
                    <Icon name="arrow-right" />
                  </button>
                </div>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </>
  );
}
