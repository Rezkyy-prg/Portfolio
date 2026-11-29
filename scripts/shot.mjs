// local visual check: drives the real production build in the installed chrome
// and writes the shots listed below. dev-only.
import puppeteer from 'puppeteer-core';
import { mkdir } from 'node:fs/promises';

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const BASE = process.env.BASE ?? 'http://127.0.0.1:3000';
const OUT = '.cache/shots';

await mkdir(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--no-sandbox', '--hide-scrollbars', '--force-device-scale-factor=1'],
});

const errors = [];

async function page(width = 1440, height = 900, mobile = false) {
  const p = await browser.newPage();
  await p.setViewport({ width, height, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
  p.on('console', (m) => {
    if (m.type() === 'error' && !m.text().includes('404')) errors.push(`[console] ${m.text()}`);
  });
  p.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`));
  return p;
}

const wait = (p, ms = 900) => p.evaluate((t) => new Promise((r) => setTimeout(r, t)), ms);
const shot = async (p, name) => {
  await p.screenshot({ path: `${OUT}/${name}.png` });
  console.log('shot', name);
};

async function goTo(p, selector, extra = 0) {
  // pass the element to locomotive instead of a computed y: the internal scroll
  // value lags behind after a layout change, which used to overshoot sections.
  await p.evaluate(
    async (sel, ex) => {
      const el = document.querySelector(sel);
      if (!el) return;
      const loco = window.__rezLoco;
      if (loco?.scrollTo) {
        loco.scrollTo(el, { offset: ex, duration: 0, disableLerp: true });
      } else {
        const y = el.getBoundingClientRect().top + window.scrollY + ex;
        window.scrollTo(0, y);
      }
      return new Promise((r) => setTimeout(r, 60));
    },
    selector,
    extra,
  );
}

const d = await page();
await d.goto(BASE, { waitUntil: 'networkidle2', timeout: 60000 });
await wait(d, 2400);
await shot(d, '01-hero');

await goTo(d, '#about', -60);
await wait(d, 1400);
await shot(d, '02-about');

await d.evaluate(() => {
  Array.from(document.querySelectorAll('button'))
    .find((b) => b.textContent?.includes('my works'))
    ?.click();
});
await wait(d, 1800);
await shot(d, '03-works-drawer');

await d.evaluate(() => document.querySelector('.workrow')?.click());
await wait(d, 1400);
await shot(d, '04-project');

await d.evaluate(() => document.querySelector('.pmodal .drawer__close')?.click());
await wait(d, 500);
await d.evaluate(() => document.querySelector('.drawer .drawer__close')?.click());
await wait(d, 1200);

await goTo(d, '#skills', 0);
await wait(d, 300);
await goTo(d, '#skills', 520);
await wait(d, 1200);
await shot(d, '05-skills');

await d.evaluate(() => document.querySelectorAll('.sk')[2]?.click());
await wait(d, 900);
await shot(d, '06-skills-open');

// close the detail again so the next jump is not measured against an expanded rail
await d.evaluate(() => document.querySelectorAll('.sk')[2]?.click());
await wait(d, 700);

await goTo(d, '#words', -40);
await wait(d, 1300);
await shot(d, '07-words');

await goTo(d, '#contact', -40);
await wait(d, 1300);
await shot(d, '08-contact');

await goTo(d, '.footer__boot', -400);
await wait(d, 1400);
await shot(d, '09-footer');

await d.evaluate(() => {
  Array.from(document.querySelectorAll('.dino button'))
    .find((b) => b.textContent?.includes('play'))
    ?.click();
});
await wait(d, 500);
await d.keyboard.press('Space');
await wait(d, 600);
await shot(d, '10-dino');

// walk the whole page once so every reveal has had a chance to fire
await d.evaluate(async () => {
  const l = window.__rezLoco;
  const h = document.querySelector("[data-scroll-container]").scrollHeight;
  for (let y = 0; y <= h; y += 400) {
    l.scrollTo(y, { duration: 0, disableLerp: true });
    await new Promise((r) => setTimeout(r, 60));
  }
});
await wait(d, 800);

// a11y / no-js sanity: is any content hidden by reveal classes after load?
const hidden = await d.evaluate(() =>
  Array.from(document.querySelectorAll('[data-rv],[data-reveal]')).filter(
    (el) => !el.classList.contains('in-view'),
  ).length,
);
console.log('reveal elements still hidden:', hidden);

// ---- mobile
const m = await page(390, 844, true);
await m.goto(BASE, { waitUntil: 'networkidle2', timeout: 60000 });
await wait(m, 2200);
await shot(m, '20-m-hero');
await goTo(m, '#about', -40);
await wait(m, 1200);
await shot(m, '21-m-about');
await m.evaluate(() => document.querySelector('.nav__index-btn')?.click());
await wait(m, 400);
await shot(m, '22-m-nav');
await m.evaluate(() => document.querySelector('.nav__index-btn')?.click());
await goTo(m, '#skills', 0);
await wait(m, 1100);
await shot(m, '23-m-skills');
await goTo(m, '#words', -40);
await wait(m, 1100);
await shot(m, '24-m-words');

// ---- reduced motion
const r = await page(1280, 800);
await r.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
await r.goto(BASE, { waitUntil: 'networkidle2', timeout: 60000 });
await wait(r, 1200);
await shot(r, '30-reduced');
const hiddenReduced = await r.evaluate(
  () => document.querySelector('.hero__title .ch') && getComputedStyle(document.querySelector('.hero__title .ch')).opacity,
);
console.log('reduced: headline char opacity', hiddenReduced);

console.log(errors.length ? `ERRORS:\n${errors.join('\n')}` : 'no console errors');
await browser.close();
