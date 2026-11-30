'use client';

import { useEffect, useRef } from 'react';

const BAYER = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60,
  28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47,
  7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21,
];

/**
 * A blocky light-to-dark seam. Ordered dither, so the transition from paper
 * white to ink happens in hard squares instead of a gradient.
 */
export function DitherBand({ from = 'light', height = 44 }: { from?: 'light' | 'dark'; height?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = 0;
    let H = 0;

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      W = Math.max(60, Math.floor(rect.width / 4));
      H = Math.max(6, Math.floor(height / 4));
      canvas.width = W;
      canvas.height = H;
      ctx.clearRect(0, 0, W, H);

      for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
          const t = BAYER[(y % 8) * 8 + (x % 8)] / 64;
          // light at the top of the band, ink at the bottom (or reversed)
          const ramp = from === 'light' ? 1 - y / (H - 1) : y / (H - 1);
          const wave = 0.08 * Math.sin((x / W) * Math.PI * 2 + y * 0.3);
          if (ramp + wave > t) {
            const fade = Math.min(1, ramp * 1.6);
            ctx.fillStyle = `rgba(245,245,245,${(0.15 + fade * 0.85).toFixed(3)})`;
            ctx.fillRect(x, y, 1, 1);
          }
        }
      }
    };

    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [from, height]);

  return (
    <div className="dither" style={{ height }} aria-hidden="true" data-scroll-section>
      <canvas ref={ref} />
    </div>
  );
}
