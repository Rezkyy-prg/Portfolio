/**
 * Two-dimensional print treatment of the portrait.
 *
 * The photograph is converted once into a monochrome dot screen (ordered dither
 * + halftone), cached in two canvases — the whole figure and the eye band — and
 * then drawn every frame. Only the eye band is redrawn with an offset, which is
 * what makes the eyes follow the pointer.
 *
 * No React, no three.js: plain canvas 2d.
 */

export type SceneState = {
  /** -1 … 1 pointer x */
  x: number;
  /** -1 … 1 pointer y */
  y: number;
  /** degrees of tilt */
  spin: number;
  /** px of idle float */
  float: number;
  /** breathing scale, e.g. 0.006 */
  breath: number;
  /** 0 … 1 pointer speed */
  speed: number;
  /** 0 … 1 blink */
  blink: number;
};

export type Portrait = {
  canvas: HTMLCanvasElement;
  eye: HTMLCanvasElement;
  /** eye band rect inside the portrait canvas */
  eyeRect: { x: number; y: number; w: number; h: number };
  w: number;
  h: number;
};

export type Options = {
  /** how much of the viewport height the figure should cover */
  fit?: number;
  offsetX?: number;
  offsetY?: number;
  /** cell size in css px — the pixel grid of the print */
  cell?: number;
};

/** eye band, as a fraction of the image, measured from the top edge */
const EYE_BAND = { x0: 0.17, x1: 0.83, y0: 0.19, y1: 0.3 };

const inBand = (x: number, y: number, cols: number, rows: number, b: typeof EYE_BAND) =>
  x >= Math.floor(cols * b.x0) &&
  x < Math.ceil(cols * b.x1) &&
  y >= Math.floor(rows * b.y0) &&
  y < Math.ceil(rows * b.y1);

const bayer4 = (x: number, y: number) => {
  const m = [
    [0, 8, 2, 10],
    [12, 4, 14, 6],
    [3, 11, 1, 9],
    [15, 7, 13, 5],
  ];
  return m[y & 3][x & 3] / 16;
};

/** luminance -> ink, printed as a dot screen; returns an RGBA buffer at sample size */
function screenOf(
  lum: Float32Array,
  cols: number,
  rows: number,
  band?: typeof EYE_BAND,
  exclude?: typeof EYE_BAND,
): ImageData {
  const out = new ImageData(cols, rows);
  const px = out.data;

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const l = lum[y * cols + x];
      const ink = Math.pow(1 - l, 0.92);

      // a light photograph has a light background: keep only what is dark
      const silhouette = 1 - Math.min(1, Math.max(0, (l - 0.82) / 0.12));
      let cover = ink * silhouette;

      if (band && !inBand(x, y, cols, rows, band)) cover = 0;
      if (exclude && inBand(x, y, cols, rows, exclude)) cover = 0;
      if (band && ink < 0.22) cover = 0;

      const threshold = bayer4(x, y);
      const on = cover > threshold * 0.92 + 0.04 ? 1 : 0;

      const tone = 150 + Math.round(105 * Math.min(1, ink * 1.6));
      const i = (y * cols + x) * 4;
      px[i] = tone;
      px[i + 1] = tone;
      px[i + 2] = tone;
      px[i + 3] = on ? Math.round(255 * Math.min(1, cover * 1.6)) : 0;
    }
  }
  return out;
}

export function buildPortrait(img: HTMLImageElement, cell = 3): Portrait {
  const cols = Math.max(48, Math.round(img.naturalWidth / 2));
  const rows = Math.max(48, Math.round(cols * (img.naturalHeight / img.naturalWidth)));

  const sample = document.createElement('canvas');
  sample.width = cols;
  sample.height = rows;
  const sctx = sample.getContext('2d', { willReadFrequently: true });
  if (!sctx) throw new Error('2d context unavailable');
  sctx.imageSmoothingEnabled = true;
  sctx.drawImage(img, 0, 0, cols, rows);
  const data = sctx.getImageData(0, 0, cols, rows).data;

  // luminance grid, once — the screen works from this, not from the raw photo
  const lum = new Float32Array(cols * rows);
  for (let i = 0, p = 0; i < data.length; i += 4, p++) {
    const a = data[i + 3] / 255;
    const l = (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;
    // transparent pixels count as paper
    lum[p] = a < 1 ? 1 - (1 - l) * a : l;
  }

  const make = (band?: typeof EYE_BAND, exclude?: typeof EYE_BAND) => {
    const small = document.createElement('canvas');
    small.width = cols;
    small.height = rows;
    const s = small.getContext('2d');
    if (!s) throw new Error('2d context unavailable');
    s.putImageData(screenOf(lum, cols, rows, band, exclude), 0, 0);

    const big = document.createElement('canvas');
    big.width = cols * cell;
    big.height = rows * cell;
    const b = big.getContext('2d');
    if (!b) throw new Error('2d context unavailable');
    b.imageSmoothingEnabled = false;
    b.drawImage(small, 0, 0, big.width, big.height);
    return big;
  };

  // the body is printed without the eye band, so the band can move on its own
  const canvas = make(undefined, EYE_BAND);
  const eye = make(EYE_BAND);

  return {
    canvas,
    eye,
    eyeRect: {
      x: Math.floor(canvas.width * EYE_BAND.x0),
      y: Math.floor(canvas.height * EYE_BAND.y0),
      w: Math.ceil(canvas.width * (EYE_BAND.x1 - EYE_BAND.x0)),
      h: Math.ceil(canvas.height * (EYE_BAND.y1 - EYE_BAND.y0)),
    },
    w: canvas.width,
    h: canvas.height,
  };
}

export type Scene = {
  resize: () => void;
  render: (s: SceneState, time: number) => void;
  dispose: () => void;
  live: boolean;
};

const dotPattern = () => {
  const c = document.createElement('canvas');
  c.width = 12;
  c.height = 12;
  const x = c.getContext('2d');
  if (x) {
    x.fillStyle = 'rgba(255,255,255,0.05)';
    x.beginPath();
    x.arc(6, 6, 1.1, 0, Math.PI * 2);
    x.fill();
  }
  return c;
};

const noiseTile = (seed: number) => {
  const size = 96;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const x = c.getContext('2d');
  if (!x) return c;
  const d = x.createImageData(size, size);
  let n = seed * 7919 + 104729;
  for (let i = 0; i < d.data.length; i += 4) {
    n = (n * 1103515245 + 12345) % 2147483648;
    const v = 140 + ((n >> 16) % 115);
    d.data[i] = v;
    d.data[i + 1] = v;
    d.data[i + 2] = v;
    d.data[i + 3] = 255;
  }
  x.putImageData(d, 0, 0);
  return c;
};

export function createScene(
  canvas: HTMLCanvasElement,
  portrait: Portrait,
  opts: Options = {},
): Scene {
  const ctx = canvas.getContext('2d');
  if (!ctx) return { resize: () => {}, render: () => {}, dispose: () => {}, live: false };

  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const dots = ctx.createPattern(dotPattern(), 'repeat');
  const grain = [noiseTile(3), noiseTile(11), noiseTile(29), noiseTile(53)];
  let w = 1;
  let h = 1;

  const resize = () => {
    w = Math.max(1, canvas.clientWidth);
    h = Math.max(1, canvas.clientHeight);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const render = (s: SceneState, time: number) => {
    const t = time * 0.001;

    // ground
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#07070a';
    ctx.fillRect(0, 0, w, h);

    // halftone field, drifting with the pointer
    if (dots) {
      ctx.save();
      ctx.translate(-60 + s.x * 10 + Math.sin(t * 0.15) * 4, -60 + s.y * 8);
      ctx.fillStyle = dots;
      ctx.fillRect(-40, -40, w + 120, h + 120);
      ctx.restore();
    }

    // the figure fills the screen height
    const fit = opts.fit ?? 1.04;
    const scale = (h / portrait.h) * fit;
    const cx = w / 2 + (opts.offsetX ?? 0) * w + s.x * 14;
    const cy = h / 2 + (opts.offsetY ?? 0) * h + s.float + s.y * 8;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(((s.spin * 0.5 + Math.sin(t * 0.3) * 0.25) * Math.PI) / 180);
    ctx.scale(scale * (1 + s.breath), scale * (1 + s.breath));
    ctx.translate(-portrait.w / 2, -portrait.h / 2);
    ctx.imageSmoothingEnabled = false;

    // body
    ctx.drawImage(portrait.canvas, 0, 0);

    // eyes: the only thing that moves on its own
    const r = portrait.eyeRect;
    const shiftX = s.x * portrait.w * 0.022;
    const shiftY = s.y * portrait.h * 0.012;
    ctx.save();
    ctx.beginPath();
    ctx.rect(r.x - 6, r.y - 6, r.w + 12, r.h + 12);
    ctx.clip();
    ctx.drawImage(portrait.eye, shiftX, shiftY);
    ctx.restore();

    ctx.restore();

    // grain, cycled
    const g = grain[Math.floor(time / 100) % grain.length];
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 0.05 + s.speed * 0.05;
    const pat = ctx.createPattern(g, 'repeat');
    if (pat) {
      ctx.translate(Math.random() * 30, Math.random() * 30);
      ctx.fillStyle = pat;
      ctx.fillRect(-30, -30, w + 60, h + 60);
    }
    ctx.restore();

    // vignette
    const vig = ctx.createRadialGradient(
      w / 2,
      h * 0.45,
      Math.min(w, h) * 0.3,
      w / 2,
      h / 2,
      Math.max(w, h) * 0.75,
    );
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(0,0,0,0.8)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);
  };

  resize();
  return { resize, render, dispose: () => {}, live: true };
}
