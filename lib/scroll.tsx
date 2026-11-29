// One smooth scroll engine for the whole site: locomotive. No lenis, no
// second system. Everything scroll-linked reads from here.

'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import gsap from 'gsap';

type FrameFn = (scrollY: number) => void;

type ScrollApi = {
  ready: boolean;
  reduced: boolean;
  scrollToId: (id: string, offset?: number) => void;
  scrollToTop: () => void;
  stop: () => void;
  start: () => void;
  refresh: () => void;
  subscribe: (fn: FrameFn) => () => void;
  getY: () => number;
  hasSmooth: () => boolean;
};

const ScrollContext = createContext<ScrollApi | null>(null);

const NAV_OFFSET = 68;

export function ScrollProvider({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLElement | null>(null);
  const locoRef = useRef<any>(null);
  const yRef = useRef(0);
  const subs = useRef(new Set<FrameFn>());
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);

  const subscribe = useCallback((fn: FrameFn) => {
    subs.current.add(fn);
    fn(yRef.current);
    return () => {
      subs.current.delete(fn);
    };
  }, []);

  useEffect(() => {
    containerRef.current = document.querySelector<HTMLElement>('[data-scroll-container]');
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const isReduced = mq.matches;
    setReduced(isReduced);

    let destroyed = false;
    let loco: any = null;
    let raf = 0;

    const frame = () => {
      const y = yRef.current;
      subs.current.forEach((fn) => fn(y));
      raf = requestAnimationFrame(frame);
    };

    const onNativeScroll = () => {
      yRef.current = window.scrollY;
    };

    if (isReduced) {
      window.addEventListener('scroll', onNativeScroll, { passive: true });
      onNativeScroll();
      setReady(true);
    } else {
      // locomotive is client-only and touches window, so load it lazily
      import('locomotive-scroll')
        .then(({ default: LocomotiveScroll }) => {
          if (destroyed || !containerRef.current) return;
          loco = new LocomotiveScroll({
            el: containerRef.current,
            smooth: true,
            lerp: 0.085,
            multiplier: 1,
            class: 'in-view',
            smartphone: { smooth: false },
            tablet: { smooth: false, breakpoint: 1024 },
            reloadOnContextChange: true,
          });
          locoRef.current = loco;
          (window as any).__rezLoco = loco;
          yRef.current = loco.scroll?.instance?.scroll?.y ?? 0;

          loco.on('scroll', (args: any) => {
            yRef.current = args.scroll.y;
          });

          setReady(true);

          // measurements change once fonts and the first images land
          const refresh = () => loco?.update?.();
          if (document.fonts?.ready) document.fonts.ready.then(refresh).catch(() => {});
          window.addEventListener('load', refresh, { once: true });
        })
        .catch(() => {
          // if the engine cannot load, fall back to native scrolling
          window.addEventListener('scroll', onNativeScroll, { passive: true });
          setReady(true);
        });
    }

    raf = requestAnimationFrame(frame);

    return () => {
      destroyed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onNativeScroll);
      if (loco) loco.destroy();
      locoRef.current = null;
      document.documentElement.classList.remove('has-scroll-smooth', 'has-scroll-dragging');
      document.body.style.overflow = '';
    };
  }, []);

  const scrollToId = useCallback(
    (id: string, offset = NAV_OFFSET) => {
      const el = document.getElementById(id);
      if (!el) return;
      const loco = locoRef.current;
      if (loco) {
        loco.scrollTo(el, { offset: -offset, duration: 1.1, easing: [0.22, 1, 0.36, 1] });
      } else {
        const top = el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    },
    [],
  );

  const scrollToTop = useCallback(() => {
    const loco = locoRef.current;
    if (loco) loco.scrollTo(0, { duration: 1.2, easing: [0.22, 1, 0.36, 1] });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const stop = useCallback(() => {
    locoRef.current?.stop();
    document.body.style.overflow = 'hidden';
  }, []);

  const start = useCallback(() => {
    locoRef.current?.start();
    document.body.style.overflow = '';
  }, []);

  const refresh = useCallback(() => {
    requestAnimationFrame(() => locoRef.current?.update());
  }, []);

  const api = useMemo<ScrollApi>(
    () => ({
      ready,
      reduced,
      scrollToId,
      scrollToTop,
      stop,
      start,
      refresh,
      subscribe,
      getY: () => yRef.current,
      hasSmooth: () => !!locoRef.current,
    }),
    [ready, reduced, scrollToId, scrollToTop, stop, start, refresh, subscribe],
  );

  return <ScrollContext.Provider value={api}>{children}</ScrollContext.Provider>;
}

export function useScroll() {
  const ctx = useContext(ScrollContext);
  if (!ctx) throw new Error('useScroll must be used inside <ScrollProvider>');
  return ctx;
}

/** Run a callback on every scroll frame (no react re-renders). */
export function useScrollFrame(fn: FrameFn) {
  const { subscribe } = useScroll();
  const ref = useRef(fn);
  ref.current = fn;
  useEffect(() => subscribe((y) => ref.current(y)), [subscribe]);
}

