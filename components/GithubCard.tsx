'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useCopy } from '@/lib/use-copy';
import { Icon } from './Icon';
import type { GithubProfile } from '@/lib/github';

export function GithubCard({ profile }: { profile: GithubProfile }) {
  const t = useCopy().ui.hero;
  const wrap = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = card.current;
    if (!el) return;
    const coarse = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (coarse || reduced) return;

    const rx = gsap.quickTo(el, 'rotationX', { duration: 0.55, ease: 'power3.out' });
    const ry = gsap.quickTo(el, 'rotationY', { duration: 0.55, ease: 'power3.out' });
    const ty = gsap.quickTo(el, 'y', { duration: 0.55, ease: 'power3.out' });

    gsap.set(el, { transformPerspective: 900, transformOrigin: 'center' });

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      rx(-py * 9);
      ry(px * 11);
      ty(-4);
    };

    const onLeave = () => {
      rx(0);
      ry(0);
      ty(0);
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const total = profile.languages.reduce((s, l) => s + l.count, 0) || 1;

  return (
    <div className="hero__right" ref={wrap}>
      <div
        className="ghcard"
        ref={card}
        data-cursor="grow"
        role="group"
        aria-label={`github snapshot for ${profile.login}`}
      >
        <div className="ghcard__top">
          {/* a real avatar from the github api, not a stand-in */}
          <img
            className="ghcard__avatar"
            src={profile.avatar}
            alt={`${profile.name} on github`}
            width={56}
            height={56}
            loading="eager"
          />
          <div className="ghcard__id">
            <strong>{profile.name.toLowerCase()}</strong>
            <span>@{profile.login.toLowerCase()}</span>
          </div>
          <span className="ghcard__badge">{profile.live ? 'live' : 'cached'}</span>
        </div>

        <div className="ghcard__stats">
          <div className="ghcard__stat">
            <b>{String(profile.repos).padStart(2, '0')}</b>
            <span>{t.ghRepos}</span>
          </div>
          <div className="ghcard__stat">
            <b>{String(profile.followers).padStart(2, '0')}</b>
            <span>{t.ghFollowers}</span>
          </div>
          <div className="ghcard__stat">
            <b>{profile.joined}</b>
            <span>{t.ghJoined}</span>
          </div>
        </div>

        <div className="ghcard__langs" aria-hidden="true">
          {profile.languages.map((l) => (
            <i key={l.name} style={{ width: `${(l.count / total) * 100}%` }} />
          ))}
        </div>
        <div className="ghcard__langlist">
          {profile.languages.map((l) => (
            <span key={l.name}>/{l.name}</span>
          ))}
        </div>

        <ul className="ghcard__repos">
          {profile.topRepos.map((r) => (
            <li key={r.name}>
              <a href={r.url} target="_blank" rel="noreferrer noopener">
                <span>{r.name.toLowerCase()}</span>
                <em>{r.language}</em>
              </a>
            </li>
          ))}
        </ul>

        <div className="ghcard__foot">
          <span>{profile.live ? '' : 'cached copy'}</span>
          <a href={profile.url} target="_blank" rel="noreferrer noopener">
            open profile <Icon name="external" />
          </a>
        </div>
      </div>
    </div>
  );
}
