'use client';

import { useEffect, useRef } from 'react';
import { useScroll, useScrollFrame } from '@/lib/scroll';

/**
 * The animated pixel floor behind the hero. Drawn on a tiny buffer and scaled
 * up by CSS so every dot stays a hard square. ~12fps, paused off screen.
 */
export function PixelField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { reduced } = useScroll();
  const parallaxRef = useRef(0);

  useScrollFrame((y) => {
    parallaxRef.current = y * 0.045;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let cols = 0;
    let rows = 0;
    let raf = 0;
    let visible = true;
    let t = 0;
    let lastDraw = 0;
    let pointer = { x: -999, y: -999, on: false };

    const hash = (x: number, y: number) => {
      const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
      return n - Math.floor(n);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const cell = rect.width < 700 ? 10 : 13;
      cols = Math.max(24, Math.min(240, Math.floor(rect.width / cell)));
      rows = Math.max(18, Math.min(160, Math.floor(rect.height / cell)));
      canvas.width = cols;
      canvas.height = rows;
    };

    const draw = () => {
      ctx.clearRect(0, 0, cols, rows);
      const rect = canvas.getBoundingClientRect();
      const px = pointer.on ? Math.floor((pointer.x / rect.width) * cols) : -999;
      const py = pointer.on ? Math.floor((pointer.y / rect.height) * rows) : -999;
      const shift = Math.floor(parallaxRef.current) % 6;

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const n = hash(x + shift * 0.5, y + 3);
          const wave = Math.sin(x * 0.11 + t * 0.55) * 0.5 + Math.sin(y * 0.17 - t * 0.34) * 0.5;
          let v = n * 0.62 + wave * 0.22 + 0.2;

          if (pointer.on) {
            const dx = (x - px) / 9;
            const dy = (y - py) / 9;
            const d = Math.sqrt(dx * dx + dy * dy);
            if (d < 1.6) v += (1 - d / 1.6) * 0.5;
          }

          if (v > 0.72) {
            ctx.fillStyle = `rgba(245,245,245,${Math.min(0.5, (v - 0.72) * 1.5).toFixed(3)})`;
            ctx.fillRect(x, y, 1, 1);
          } else if (v > 0.63) {
            ctx.fillStyle = 'rgba(245,245,245,0.07)';
            ctx.fillRect(x, y, 1, 1);
          }
        }
      }
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden) return;
      if (now - lastDraw < 78) return;
      lastDraw = now;
      t += 0.035;
      draw();
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top, on: true };
    };
    const onOut = () => {
      pointer.on = false;
    };

    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    });
    io.observe(canvas);

    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(canvas);

    resize();
    draw();

    if (!reduced) {
      raf = requestAnimationFrame(frame);
      window.addEventListener('pointermove', onMove, { passive: true });
      window.addEventListener('pointerleave', onOut);
    }

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onOut);
    };
  }, [reduced]);

  return (
    <div className="hero__field" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
