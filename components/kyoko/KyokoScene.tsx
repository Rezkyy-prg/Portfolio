'use client';

import { useEffect, useRef, useState } from 'react';
import { buildPortrait, createScene, type Scene } from './scene2d';
import { useKyokoMotion } from './use-kyoko-motion';

type Variant = 'stage' | 'backdrop' | 'site';

function KyokoCanvas({ variant }: { variant: Variant }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [reduced, setReduced] = useState(false);
  const [ready, setReady] = useState(false);
  const motion = useKyokoMotion(!reduced);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReduced(mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let disposed = false;
    let raf = 0;
    let last = 0;
    let scene: Scene | null = null;
    const ro = new ResizeObserver(() => scene?.resize());
    ro.observe(canvas);

    const boot = async () => {
      const img = new Image();
      img.src = '/img/kyoko-hori.png';
      try {
        await img.decode();
      } catch {
        return;
      }
      if (disposed) return;

      const portrait = buildPortrait(img, variant === 'stage' ? 3 : 2);
      scene = createScene(canvas, portrait, {
        fit: variant === 'stage' ? 1.04 : 1,
        offsetX: variant === 'stage' ? 0 : 0.12,
      });
      if (disposed || !scene.live) return;

      setReady(true);
      scene.resize();

      if (reduced) {
        // one still frame, no loop
        scene.render(motion.current, 0);
        return;
      }

      const loop = (now: number) => {
        raf = window.requestAnimationFrame(loop);
        if (document.hidden) return;
        if (now - last < 1000 / (variant === 'site' ? 30 : 45)) return;
        last = now;
        scene?.render(motion.current, now);
      };
      raf = window.requestAnimationFrame(loop);
    };

    void boot();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(raf);
      ro.disconnect();
      scene = null;
    };
  }, [reduced, motion, variant]);

  return (
    <canvas
      ref={canvasRef}
      className={`kyoko-canvas kyoko-canvas--${variant}`}
      data-ready={ready}
      role={variant === 'stage' ? 'img' : undefined}
      aria-label={
        variant === 'stage'
          ? 'a monochrome two-dimensional portrait study of kyoko hori, eyes following the pointer'
          : undefined
      }
      aria-hidden={variant === 'backdrop' || variant === 'site' ? true : undefined}
    />
  );
}

/** the /kyoko experiment: the portrait owns the whole page */
export function KyokoStage() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('kyoko');
    return () => root.classList.remove('kyoko');
  }, []);

  return (
    <main className="kyoko-stage">
      <KyokoCanvas variant="stage" />
      <div className="kyoko-stage__grain" aria-hidden="true" />
    </main>
  );
}

/** the whole portfolio sits on top of this */
export function KyokoSiteBg() {
  const [go, setGo] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const idle = window.requestIdleCallback?.(() => setGo(true), { timeout: 2200 });
    if (idle === undefined) setGo(true);
    return () => {
      if (idle !== undefined) window.cancelIdleCallback?.(idle);
    };
  }, []);

  return (
    <div className="site-bg" aria-hidden="true">
      {go ? <KyokoCanvas variant="site" /> : null}
      <div className="site-bg__scrim" />
    </div>
  );
}

/**
 * the portfolio hero version: mounted once the browser is idle, so it never
 * competes with the first paint of the page
 */
export function KyokoBackdrop() {
  const [go, setGo] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const idle = window.requestIdleCallback?.(() => setGo(true), { timeout: 2000 });
    if (idle === undefined) setGo(true);
    return () => {
      if (idle !== undefined) window.cancelIdleCallback?.(idle);
    };
  }, []);

  if (!go) return null;
  return <KyokoCanvas variant="backdrop" />;
}
