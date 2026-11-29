'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { Icon } from './Icon';

type Props = {
  side: 'left' | 'right';
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
};

/**
 * A panel that slides in and pushes the whole page sideways. The white sparks
 * leave the panel edge and drift into the page, so the two halves are tied.
 */
export function Drawer({ side, open, title, onClose, children }: Props) {
  const panel = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const sparks = useRef<HTMLCanvasElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement | null;
    const timer = window.setTimeout(() => panel.current?.focus({ preventScroll: true }), 320);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const panelEl = panel.current;
    if (!panelEl) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const focusable = panelEl.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    panelEl.addEventListener('keydown', onKey);
    return () => panelEl.removeEventListener('keydown', onKey);
  }, [open]);

  // pixel sparks from the panel seam into the page
  useEffect(() => {
    if (!open) return;
    const canvas = sparks.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const resize = () => {
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    };
    resize();

    const edge = Math.min(680, window.innerWidth);
    const startX = side === 'left' ? edge : window.innerWidth - edge;
    const dir = side === 'left' ? 1 : -1;

    type P = { x: number; y: number; vx: number; vy: number; s: number; life: number; max: number };
    const parts: P[] = [];
    for (let i = 0; i < 90; i++) {
      const max = 700 + Math.random() * 900;
      parts.push({
        x: startX + (Math.random() - 0.5) * 6,
        y: Math.random() * window.innerHeight,
        vx: dir * (0.9 + Math.random() * 3.2),
        vy: (Math.random() - 0.55) * 1.7,
        s: Math.random() > 0.78 ? 4 : 2,
        life: 0,
        max,
      });
    }

    let raf = 0;
    let prev = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(48, now - prev);
      prev = now;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of parts) {
        p.life += dt;
        if (p.life > p.max) continue;
        alive = true;
        p.x += p.vx * (dt / 16);
        p.y += p.vy * (dt / 16);
        p.vy += 0.012 * (dt / 16);
        p.vx *= 0.998;
        const fade = 1 - p.life / p.max;
        ctx.fillStyle = `rgba(245,245,245,${(fade * 0.85).toFixed(3)})`;
        ctx.fillRect(p.x * dpr, p.y * dpr, p.s * dpr, p.s * dpr);
      }
      if (alive) raf = requestAnimationFrame(loop);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [open, side]);

  useEffect(() => {
    if (open) return;
    if (lastFocus.current?.isConnected) lastFocus.current.focus({ preventScroll: true });
  }, [open]);

  return (
    <>
      <canvas className="drawer__sparks" ref={sparks} aria-hidden="true" />
      <aside
        className={`drawer drawer--${side}`}
        ref={panel}
        data-open={open}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        aria-hidden={!open}
        inert={!open ? true : undefined}
        tabIndex={-1}
      >
        <div className="drawer__head">
          <span className="drawer__title">
            <b>{title}</b>
          </span>
          <button
            type="button"
            className="drawer__close"
            onClick={onClose}
            ref={closeRef}
            aria-label={`close ${title}`}
          >
            <Icon name="close" />
          </button>
        </div>
        <div className="drawer__scroll">{children}</div>
      </aside>
    </>
  );
}
