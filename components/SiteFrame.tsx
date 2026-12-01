'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Nav } from './Nav';
import { KyokoSiteBg } from './background/KyokoScene';
import { Cursor } from './Cursor';
import { WorksPanel, InfoPanel } from './Panels';
import { ProjectSheet } from './ProjectSheet';
import { useUi } from './UiProvider';
import { useScroll } from '@/lib/scroll';
import { Icon } from './Icon';
import { useCopy } from '@/lib/use-copy';

/** keep in step with the `max-width: 900px` rules in styles/ */
const MOBILE_MAX = 900;

export function SiteFrame({ children }: { children: ReactNode }) {
  const copy = useCopy();
  const { drawer, closeDrawer, projectId, closeProject, inverted, toggleInvert } =
    useUi();
  const { stop, start, refresh } = useScroll();
  const [toast, setToast] = useState<string | null>(null);
  const keys = useRef<string[]>([]);

  const side = drawer === 'works' ? 'right' : drawer === 'info' ? 'left' : 'none';

  useEffect(() => {
    const apply = () => {
      const vw = window.innerWidth;
      const w = Math.min(680, vw);
      // under the mobile breakpoint the drawer already covers the viewport, so
      // pushing the shell adds nothing — and it widens the document past the
      // screen, which makes mobile browsers inflate the layout viewport and
      // shove fixed overlays (the project sheet) off to the right.
      const push = vw <= MOBILE_MAX ? 0 : w;
      document.documentElement.style.setProperty('--push', drawer ? `${push}px` : '0px');
    };
    apply();
    window.addEventListener('resize', apply);
    return () => window.removeEventListener('resize', apply);
  }, [drawer]);

  const locked = !!drawer || !!projectId;

  useEffect(() => {
    if (locked) {
      stop();
      const t = window.setTimeout(refresh, 1050);
      return () => window.clearTimeout(t);
    }
    start();
    refresh();
  }, [locked, stop, start, refresh]);

  useEffect(() => {
    document.documentElement.dataset.invert = String(inverted);
  }, [inverted]);

  // reveals: intersection observer, so nothing depends on the scroll engine
  useEffect(() => {
    const html = document.documentElement;
    html.classList.add('rv-on');
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-rv],[data-reveal]'));
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in-view'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('in-view');
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.01 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (projectId) closeProject();
        else if (drawer) closeDrawer();
        return;
      }

      keys.current.push(e.key.toLowerCase());
      keys.current = keys.current.slice(-10);
      const seq = keys.current.join('');
      if (seq.endsWith('arrowuparrowuparrowdownarrowdownarrowleftarrowrightarrowleftarrowrightba')) {
        keys.current = [];
        toggleInvert();
        setToast(inverted ? 'easter egg 02 / back to normal' : 'easter egg 02 / inverted. press it again');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [projectId, drawer, closeDrawer, closeProject, toggleInvert, inverted]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  return (
    <>
      <a className="skip" href="#about">
        {copy.ui.skip}
      </a>
      <KyokoSiteBg />
      <Nav />
      <div className="push-catcher" data-open={!!drawer} onClick={closeDrawer} aria-hidden="true" />
      <main className="shell" data-push={side} id="shell">
        <div data-scroll-container>{children}</div>
      </main>

      <WorksPanel />
      <InfoPanel />
      <ProjectSheet />
      <Cursor />

      <div
        className="form-note"
        role="status"
        style={{
          position: 'fixed',
          left: 16,
          bottom: 16,
          zIndex: 130,
          background: '#0a0a0a',
          maxWidth: 320,
          display: toast ? 'flex' : 'none',
          gap: 8,
          alignItems: 'center',
        }}
      >
        <Icon name="sparkle" /> {toast}
      </div>
    </>
  );
}
