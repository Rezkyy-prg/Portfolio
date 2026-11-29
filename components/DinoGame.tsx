'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Icon } from './Icon';
import { useScroll } from '@/lib/scroll';
import { useCopy } from '@/lib/use-copy';

type State = 'idle' | 'run' | 'over';

const PX = 4; // one game pixel = 4 css px
const H = 38; // internal height in game pixels

/** A real, playable dino. Space or tap to jump. Best score is kept locally. */
export function DinoGame() {
  const t = useCopy().ui.dino;
  const { reduced } = useScroll();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef<State>('idle');
  const [state, setState] = useState<State>('idle');
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const scoreRef = useRef(0);
  const jumpRef = useRef<() => void>(() => {});
  const resetRef = useRef<() => void>(() => {});

  useEffect(() => {
    const stored = Number(window.localStorage.getItem('rez-dino-best') ?? 0);
    if (Number.isFinite(stored)) setBest(stored);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = 300;
    let raf = 0;
    let last = 0;
    let visible = true;
    let speed = 1.1;
    let tiles: { x: number; h: number; w: number; kind: 0 | 1 }[] = [];
    let nextSpawn = 60;
    const ground = H - 6;

    const dino = { x: 16, y: 0, vy: 0, onGround: true, legs: 0 };
    const GRAV = 0.42;
    const JUMP = 6.4;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      W = Math.max(120, Math.floor(rect.width / PX));
      canvas.width = W;
      canvas.height = H;
      canvas.style.height = `${H * PX}px`;
    };

    const reset = () => {
      tiles = [];
      speed = 1.1;
      nextSpawn = 46;
      dino.y = 0;
      dino.vy = 0;
      dino.onGround = true;
      scoreRef.current = 0;
      setScore(0);
    };

    resetRef.current = reset;

    const jump = () => {
      if (stateRef.current === 'idle') return;
      if (stateRef.current === 'over') {
        reset();
        stateRef.current = 'run';
        setState('run');
        dino.vy = JUMP;
        dino.onGround = false;
        return;
      }
      if (dino.onGround) {
        dino.vy = JUMP;
        dino.onGround = false;
      }
    };
    jumpRef.current = jump;

    const px = (x: number, y: number, w: number, h: number, color = '#f5f5f5') => {
      ctx.fillStyle = color;
      ctx.fillRect(Math.round(x), Math.round(y), w, h);
    };

    const drawDino = () => {
      const x = dino.x;
      const y = ground - 15 - dino.y;
      px(x + 1, y, 8, 1); // head top
      px(x + 9, y + 1, 2, 5); // snout
      px(x, y + 1, 2, 4); // back of head
      px(x + 2, y + 2, 7, 4); // head block
      px(x + 3, y + 3, 1, 1, '#0a0a0a'); // eye
      px(x + 1, y + 5, 9, 5); // body
      px(x - 2, y + 6, 4, 2); // tail
      px(x - 3, y + 5, 2, 2);
      px(x + 2, y + 3, 1, 1, '#0a0a0a'); // nostril
      const step = Math.floor(Date.now() / 110) % 2;
      if (!dino.onGround) {
        px(x + 1, y + 10, 2, 3);
        px(x + 7, y + 10, 2, 2);
      } else if (step === 0) {
        px(x + 1, y + 10, 2, 4);
        px(x + 7, y + 10, 2, 3);
      } else {
        px(x + 1, y + 10, 2, 3);
        px(x + 7, y + 10, 2, 4);
      }
    };

    const drawCactus = (t: { x: number; h: number; w: number; kind: 0 | 1 }) => {
      const y = ground - t.h;
      px(t.x, y, t.w, t.h);
      if (t.kind === 0) {
        px(t.x - 2, y + 4, 2, 5);
        px(t.x + t.w, y + 7, 2, 4);
      } else {
        px(t.x + 1, y - 2, 2, 3);
        px(t.x + t.w - 3, y - 3, 2, 4);
      }
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || document.hidden) return;
      const dt = Math.min(40, now - last || 16);
      last = now;

      ctx.clearRect(0, 0, W, H);

      // ground: broken dashes so it reads as a pixel floor
      for (let x = 0; x < W; x += 6) px(x, ground, 3, 1, 'rgba(245,245,245,0.7)');
      px(0, ground + 1, W, 1, 'rgba(245,245,245,0.22)');

      if (stateRef.current === 'run') {
        const stepFactor = dt / 16;
        const dx = speed * stepFactor;

        if (!dino.onGround) {
          dino.vy -= GRAV * stepFactor;
          dino.y += dino.vy * stepFactor;
          if (dino.y <= 0) {
            dino.y = 0;
            dino.vy = 0;
            dino.onGround = true;
          }
        }

        scoreRef.current += dx * 0.34;
        setScore(Math.floor(scoreRef.current));
        speed = Math.min(3.1, 1.1 + scoreRef.current / 320);

        nextSpawn -= dx;
        if (nextSpawn <= 0) {
          const kind: 0 | 1 = Math.random() > 0.55 ? 1 : 0;
          const h = kind === 0 ? 8 + Math.floor(Math.random() * 5) : 11 + Math.floor(Math.random() * 4);
          tiles.push({ x: W + 6, h, w: kind === 0 ? 4 : 3, kind });
          nextSpawn = 52 + Math.random() * 62 - Math.min(28, scoreRef.current / 22);
        }

        for (const t of tiles) t.x -= dx;
        tiles = tiles.filter((t) => t.x > -10);

        const dinoBox = { x: dino.x, y: ground - dino.y - 15, w: 11, h: 15 };
        for (const t of tiles) {
          const tx = t.x - (t.kind === 0 ? 2 : 0);
          const tw = t.w + (t.kind === 0 ? 4 : 0);
          const ty = ground - t.h;
          if (
            dinoBox.x + dinoBox.w > tx + 1 &&
            dinoBox.x < tx + tw - 1 &&
            dinoBox.y + dinoBox.h > ty + 1
          ) {
            stateRef.current = 'over';
            setState('over');
            const final = Math.floor(scoreRef.current);
            setBest((b) => {
              const nb = Math.max(b, final);
              window.localStorage.setItem('rez-dino-best', String(nb));
              return nb;
            });
          }
        }

        drawDino();
        tiles.forEach(drawCactus);
      } else {
        drawDino();
      }

      // idle: a few idle pixels so the strip is never dead
      if (stateRef.current !== 'run') {
        const t = Math.floor(Date.now() / 260) % 3;
        px(W - 24 - t * 12, ground - 2, 3, 2, 'rgba(245,245,245,0.25)');
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver((e) => {
      visible = e[0]?.isIntersecting ?? true;
    });
    io.observe(canvas);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [reduced]);

  const start = useCallback(() => {
    if (stateRef.current === 'run') return;
    resetRef.current();
    stateRef.current = 'run';
    setState('run');
    wrapRef.current?.focus({ preventScroll: true });
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.code === 'Space' || e.code === 'ArrowUp' || e.key === 'Enter') {
      e.preventDefault();
      if (stateRef.current === 'idle') start();
      else jumpRef.current();
    }
  };

  return (
    <div
      className="dino"
      ref={wrapRef}
      tabIndex={0}
      role="application"
      aria-label={t.aria}
      onKeyDown={onKey}
      data-cursor="grow"
    >
      <div className="dino__hud">
        <span>
          {t.egg} <b>{state === 'run' ? t.running : state === 'over' ? t.hit : t.idle}</b>
        </span>
        <span>
          {t.score} <b>{String(score).padStart(4, '0')}</b> · {t.best}{' '}
          <b>{String(best).padStart(4, '0')}</b>
        </span>
      </div>

      <canvas
        ref={canvasRef}
        onClick={() => {
          if (stateRef.current === 'idle') start();
          else jumpRef.current();
        }}
        aria-hidden="true"
      />

      <div className="dino__overlay" hidden={state === 'run'}>
        <button type="button" className="btn btn--sm btn--solid" onClick={start}>
          {state === 'over' ? t.again : t.play}
          <Icon name="gamepad" />
        </button>
      </div>
    </div>
  );
}
