'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useCopy } from '@/lib/use-copy';

const SCALE = 1.5;

/**
 * A 9:16 portrait the visitor can drag. The photo is wider and taller than the
 * frame, so it can be moved in any direction; `reset` puts it back in the middle.
 */
export function ProfileFrame() {
  const copy = useCopy();
  const frame = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const drag = useRef<{ id: number; sx: number; sy: number; ox: number; oy: number } | null>(null);
  const [dragging, setDragging] = useState(false);
  const [broken, setBroken] = useState(false);

  const apply = useCallback(() => {
    const el = frame.current;
    if (!el) return;
    const maxX = (el.clientWidth * (SCALE - 1)) / 2;
    const maxY = (el.clientHeight * (SCALE - 1)) / 2;
    pos.current.x = Math.max(-maxX, Math.min(maxX, pos.current.x));
    pos.current.y = Math.max(-maxY, Math.min(maxY, pos.current.y));
    if (layer.current) {
      layer.current.style.transform = `translate3d(${pos.current.x.toFixed(1)}px, ${pos.current.y.toFixed(1)}px, 0) scale(${SCALE})`;
    }
  }, []);

  useEffect(() => {
    apply();
    const ro = new ResizeObserver(apply);
    if (frame.current) ro.observe(frame.current);
    return () => ro.disconnect();
  }, [apply]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { id: e.pointerId, sx: e.clientX, sy: e.clientY, ox: pos.current.x, oy: pos.current.y };
    setDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    pos.current = { x: d.ox + (e.clientX - d.sx), y: d.oy + (e.clientY - d.sy) };
    apply();
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    drag.current = null;
    setDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* already released */
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 56 : 20;
    const moves: Record<string, [number, number]> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    };
    const m = moves[e.key];
    if (!m) return;
    e.preventDefault();
    pos.current = { x: pos.current.x + m[0], y: pos.current.y + m[1] };
    apply();
  };

  const reset = () => {
    pos.current = { x: 0, y: 0 };
    apply();
  };

  return (
    <figure
      className="pf"
      ref={frame}
      data-drag={dragging}
      data-broken={broken}
      tabIndex={0}
      role="group"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDown={onKeyDown}
      aria-label="portrait — drag it or use the arrow keys"
    >
      <div className="pf__layer" ref={layer}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/img/profile.webp"
          alt="rez"
          draggable={false}
          onError={() => setBroken(true)}
          onLoad={() => setBroken(false)}
        />
      </div>

      <figcaption className="pf__hud">
        <span className="pf__label">{copy.ui.about.photoLabel}</span>
        <button type="button" onClick={reset} aria-label="centre the portrait again">
          reset
        </button>
      </figcaption>
    </figure>
  );
}
