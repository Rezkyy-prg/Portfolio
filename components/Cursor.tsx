'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/** A square cursor that inverts whatever it is over, plus one lagging outline. */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced || !dot.current || !ring.current) return;

    const dotEl = dot.current;
    const ringEl = ring.current;
    document.documentElement.classList.add('cursor-on');
    gsap.set([dotEl, ringEl], { xPercent: 0, yPercent: 0, x: window.innerWidth / 2, y: window.innerHeight / 2 });

    const dotX = gsap.quickTo(dotEl, 'x', { duration: 0.08, ease: 'power2.out' });
    const dotY = gsap.quickTo(dotEl, 'y', { duration: 0.08, ease: 'power2.out' });
    const ringX = gsap.quickTo(ringEl, 'x', { duration: 0.5, ease: 'power3.out' });
    const ringY = gsap.quickTo(ringEl, 'y', { duration: 0.5, ease: 'power3.out' });

    let visible = true;
    const onMove = (e: PointerEvent) => {
      if (!visible) {
        visible = true;
        gsap.to([dotEl, ringEl], { autoAlpha: 1, duration: 0.2 });
      }
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
    };

    const setGrow = (grow: boolean) => {
      ringEl.dataset.grow = String(grow);
    };

    const onOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      setGrow(!!target?.closest('a, button, [data-cursor="grow"], input, textarea, summary'));
    };

    const onLeave = () => {
      visible = false;
      gsap.to([dotEl, ringEl], { autoAlpha: 0, duration: 0.25 });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('blur', onLeave);

    return () => {
      document.documentElement.classList.remove('cursor-on');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('blur', onLeave);
    };
  }, []);

  return (
    <>
      <div className="cursor" ref={dot} aria-hidden="true" />
      <div className="cursor__ring" ref={ring} aria-hidden="true" />
    </>
  );
}
