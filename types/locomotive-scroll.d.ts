declare module 'locomotive-scroll' {
  type Options = {
    el?: HTMLElement | null;
    name?: string;
    offset?: number;
    repeat?: boolean;
    smooth?: boolean;
    initPosition?: { x: number; y: number };
    direction?: 'vertical' | 'horizontal';
    lerp?: number;
    class?: string;
    multiplier?: number;
    reloadOnContextChange?: boolean;
    smartphone?: { smooth?: boolean; direction?: string; gestureDirection?: string; breakpoint?: number };
    tablet?: { smooth?: boolean; direction?: string; gestureDirection?: string; breakpoint?: number };
  };
  export default class LocomotiveScroll {
    constructor(options?: Options);
    update(): void;
    destroy(): void;
    start(): void;
    stop(): void;
    scrollTo(target: any, options?: any): void;
    on(event: string, fn: (args: any) => void): void;
    scroll: any;
  }
}
