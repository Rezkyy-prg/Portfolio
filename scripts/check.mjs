import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox','--hide-scrollbars'] });
const out = {};

// 1. functionality on desktop
const p = await browser.newPage();
await p.setViewport({ width: 1440, height: 900 });
const errs = [];
p.on('pageerror', e => errs.push(e.message));
await p.goto('http://127.0.0.1:3000', { waitUntil: 'networkidle2' });
await p.evaluate(() => new Promise(r => setTimeout(r, 2000)));

out.headline = await p.evaluate(() => {
  const chars = Array.from(document.querySelectorAll('.hero__title .ch'));
  const hidden = chars.filter(c => getComputedStyle(c).opacity === '0').length;
  const h1 = document.querySelector('.hero__title').getBoundingClientRect();
  return { chars: chars.length, hidden, h1: [Math.round(h1.x), Math.round(h1.y), Math.round(h1.width), Math.round(h1.height)] };
});
out.viewportFit = await p.evaluate(() => ({
  heroH: Math.round(document.querySelector('.hero').getBoundingClientRect().height),
  vh: window.innerHeight,
  docW: document.body.scrollWidth,
  winW: window.innerWidth,
  heroInnerH: Math.round(document.querySelector('.hero__inner').getBoundingClientRect().height),
  strip: Math.round(document.querySelector('.hero__strip').getBoundingClientRect().height),
}));
out.nav = await p.evaluate(() => ({
  h: Math.round(document.querySelector('.nav').getBoundingClientRect().height),
  links: Array.from(document.querySelectorAll('.nav__links button')).map(b => b.textContent.trim()),
  overflow: document.querySelector('.nav').scrollWidth > window.innerWidth + 1,
}));

// dino: start + jump + score
await p.evaluate(() => {
  const btn = Array.from(document.querySelectorAll('.dino button')).find(b => b.textContent.includes('play'));
  btn.click();
});
await p.evaluate(() => new Promise(r => setTimeout(r, 1400)));
out.dino = await p.evaluate(() => {
  const hud = document.querySelector('.dino__hud').textContent;
  const cv = document.querySelector('.dino canvas');
  return { hud, canvas: [cv.width, cv.height], overlayHidden: document.querySelector('.dino__overlay').hidden };
});

// drawer push measurement
await p.evaluate(() => {
  const loco = window.__rezLoco;
  loco.scrollTo(0, { duration: 0 });
});
await p.evaluate(() => new Promise(r => setTimeout(r, 500)));
await p.evaluate(() => {
  Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('more about me'))?.click();
});
await p.evaluate(() => new Promise(r => setTimeout(r, 1500)));
out.push = await p.evaluate(() => {
  const shell = document.querySelector('.shell');
  const drawer = document.querySelector('.drawer--right');
  return {
    pushVar: getComputedStyle(document.documentElement).getPropertyValue('--push'),
    shellTransform: getComputedStyle(shell).transform,
    drawerTransform: getComputedStyle(drawer).transform,
    drawerX: Math.round(drawer.getBoundingClientRect().x),
    navShift: document.querySelector('.nav').dataset.shift,
    bodyOverflow: document.body.style.overflow,
  };
});
await p.keyboard.press('Escape');
await p.evaluate(() => new Promise(r => setTimeout(r, 1200)));
out.afterEsc = await p.evaluate(() => ({
  shellTransform: getComputedStyle(document.querySelector('.shell')).transform,
  bodyOverflow: document.body.style.overflow,
  drawerX: Math.round(document.querySelector('.drawer--right').getBoundingClientRect().x),
}));

// keyboard: tab to first nav control and check focus ring exists
out.focus = await p.evaluate(() => {
  const el = document.querySelector('.nav__brand');
  el.focus();
  const s = getComputedStyle(el);
  return { active: document.activeElement?.className, outline: s.outlineWidth + ' ' + s.outlineStyle };
});
out.errors = errs;

// 2. no-js
const ctx = await browser.createBrowserContext();
const nj = await ctx.newPage();
await nj.setJavaScriptEnabled(false);
await nj.setViewport({ width: 1440, height: 900 });
await nj.goto('http://127.0.0.1:3000', { waitUntil: 'domcontentloaded' });
await nj.evaluate ? null : null;
out.noJs = await nj.$$eval('h1.hero__title, .hero__lede, .about__statement, .sec-head__label', els => els.map(e => ({
  cls: e.className, text: e.textContent.trim().slice(0, 30), opacity: getComputedStyle(e).opacity,
})));
await nj.screenshot({ path: '.cache/shots/40-nojs.png' });

// 3. mobile overflow
const m = await browser.newPage();
await m.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
await m.goto('http://127.0.0.1:3000', { waitUntil: 'networkidle2' });
await m.evaluate(() => new Promise(r => setTimeout(r, 1500)));
out.mobile = await m.evaluate(() => ({
  docW: document.body.scrollWidth, winW: window.innerWidth,
  navW: document.querySelector('.nav').scrollWidth,
  overflowing: Array.from(document.querySelectorAll('section, div')).filter(el => el.getBoundingClientRect().right > window.innerWidth + 4).map(el => el.className).slice(0, 8),
}));

console.log(JSON.stringify(out, null, 1));
await browser.close();
