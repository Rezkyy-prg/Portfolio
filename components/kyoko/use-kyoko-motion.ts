'use client';

import { useEffect, useRef, type RefObject } from 'react';
import gsap from 'gsap';
import type { SceneState } from './scene2d';

/**
 * Pointer → frame state, all of it tweened by gsap so the character never
 * snaps. The renderer reads the ref every frame; nothing here triggers a React
 * re-render.
 */
export function useKyokoMotion(enabled: boolean): RefObject<SceneState> {
  const frame = useRef<SceneState>({ x: 0, y: 0, spin: 0, float: 0, breath: 0, speed: 0, blink: 0 });

  useEffect(() => {
    if (!enabled) return;
    const f = frame.current;

    let idleTimer = 0;
    let lastX = 0;
    let lastY = 0;
    let primed = false;
    let xTo: ((v: number) => void) | null = null;
    let yTo: ((v: number) => void) | null = null;
    let spinTo: ((v: number) => void) | null = null;

    const settle = () => {
      xTo?.(0);
      yTo?.(0);
      spinTo?.(0);
    };

    const onMove = (e: PointerEvent) => {
      const nx = Math.max(-1, Math.min(1, (e.clientX / window.innerWidth - 0.5) * 2));
      const ny = Math.max(-1, Math.min(1, (e.clientY / window.innerHeight - 0.5) * 2));

      xTo?.(nx * 0.85);
      yTo?.(ny * 0.7);
      spinTo?.(nx * 2.4);

      // pointer speed only feeds the slice displacement
      const dist = primed ? Math.hypot(e.clientX - lastX, e.clientY - lastY) : 0;
      primed = true;
      lastX = e.clientX;
      lastY = e.clientY;
      f.speed = Math.min(1, dist / 34);
      gsap.to(f, { speed: 0, duration: 0.85, ease: 'power2.out', overwrite: 'auto' });

      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(settle, 900);
    };

    const onLeave = () => {
      f.speed = 0;
      settle();
    };

    // idle life: a slow float and a breath
    gsap.to(f, { float: 7, duration: 4.2, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    gsap.to(f, { breath: 0.006, duration: 3.4, yoyo: true, repeat: -1, ease: 'sine.inOut' });

    xTo = gsap.quickTo(f, 'x', { duration: 0.9, ease: 'power3.out' });
    yTo = gsap.quickTo(f, 'y', { duration: 0.9, ease: 'power3.out' });
    spinTo = gsap.quickTo(f, 'spin', { duration: 1.1, ease: 'power3.out' });

    // blinks at irregular intervals
    let blinkTimer: gsap.core.Tween | null = null;
    const blink = () => {
      blinkTimer = gsap.delayedCall(2.6 + Math.random() * 4.2, () => {
        gsap.to(f, {
          blink: 1,
          duration: 0.07,
          ease: 'power2.in',
          onComplete: () => {
            gsap.to(f, { blink: 0, duration: 0.19, ease: 'sine.out' });
          },
        });
        blink();
      });
    };
    blink();

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);
    window.addEventListener('pointercancel', onLeave);
    window.addEventListener('blur', onLeave);

    return () => {
      window.clearTimeout(idleTimer);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointercancel', onLeave);
      window.removeEventListener('blur', onLeave);
      blinkTimer?.kill();
      gsap.killTweensOf(f);
      f.x = 0;
      f.y = 0;
      f.spin = 0;
      f.speed = 0;
      f.blink = 0;
    };
  }, [enabled]);

  return frame;
}
