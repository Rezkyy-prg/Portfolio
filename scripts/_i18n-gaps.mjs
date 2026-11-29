import fs from 'node:fs';

/* ---------- new keys ---------- */
let types = fs.readFileSync('lib/i18n.types.ts', 'utf8');
types = types.replace(
  '    colophonBody: string;',
  '    colophonBody: string;\n    heading: string;',
);
types = types.replace(
  '  about: { label: string; note: string; works: string; info: string; certs: string; hint: string; facts: [string, string][]; lede: string; body: string[] };',
  '  about: { label: string; note: string; works: string; info: string; certs: string; hint: string; photoLabel: string; facts: [string, string][]; lede: string; body: string[] };',
);
types = types.replace(
  "  nav: { about: string;",
  "  skip: string;\n  nav: { about: string;",
);
fs.writeFileSync('lib/i18n.types.ts', types);

let en = fs.readFileSync('lib/i18n.ts', 'utf8');
en = en.replace(
  "    colophonBody: 'type: JetBrains Mono.",
  "    heading: 'need a page that holds up in daylight?',\n    colophonBody: 'type: JetBrains Mono.",
);
en = en.replace(
  "    hint: 'drag · arrows · shift',",
  "    hint: 'drag · arrows · shift',\n    photoLabel: 'the person / 2026',",
);
en = en.replace(
  "  nav: {",
  "  skip: 'skip to the content',\n  nav: {",
);
fs.writeFileSync('lib/i18n.ts', en);

let id = fs.readFileSync('lib/i18n.id.ts', 'utf8');
id = id.replace(
  "    colophonBody:",
  "    heading: 'butuh halaman yang tetap enak dilihat di siang hari?',\n    colophonBody:",
);
id = id.replace(
  "    hint: 'geser · panah · shift',",
  "    hint: 'geser · panah · shift',\n    photoLabel: 'orangnya / 2026',",
);
id = id.replace(
  "  nav: {",
  "  skip: 'lompat ke isi',\n  nav: {",
);
fs.writeFileSync('lib/i18n.id.ts', id);

/* ---------- components use them ---------- */
let footer = fs.readFileSync('components/Footer.tsx', 'utf8');
footer = footer.replace(
  '<span className="t-small">the end of the page — not of the work</span>',
  '<span className="t-small">{copy.ui.contact.kicker}</span>',
);
footer = footer.replace(
  `          <h2 className="t-h2" style={{ marginTop: 10, maxWidth: '22ch' }}>
            need a page that holds up in daylight?
          </h2>`,
  `          <h2 className="t-h2" style={{ marginTop: 10, maxWidth: '22ch' }}>
            {t.heading}
          </h2>`,
);
fs.writeFileSync('components/Footer.tsx', footer);

let frame = fs.readFileSync('components/SiteFrame.tsx', 'utf8');
if (!frame.includes('useCopy')) throw new Error('SiteFrame has no useCopy');
frame = frame.replace(
  `      <a className="skip" href="#about">
        skip to the content
      </a>`,
  `      <a className="skip" href="#about">
        {useCopy().ui.skip}
      </a>`,
);
fs.writeFileSync('components/SiteFrame.tsx', frame);

let profile = fs.readFileSync('components/ProfileFrame.tsx', 'utf8');
profile = profile.replace(
  '<span className="pf__label">the person / 2026</span>',
  '<span className="pf__label">{copy.ui.about.photoLabel}</span>',
);
if (!profile.includes('useCopy')) {
  profile = profile.replace(
    "import { useCallback, useEffect, useRef, useState } from 'react';",
    "import { useCallback, useEffect, useRef, useState } from 'react';\nimport { useCopy } from '@/lib/use-copy';",
  );
  profile = profile.replace(
    'export function ProfileFrame() {',
    'export function ProfileFrame() {\n  const copy = useCopy();',
  );
}
fs.writeFileSync('components/ProfileFrame.tsx', profile);

console.log('types:', types.includes('photoLabel: string') && types.includes('  skip: string;'));
console.log('en:', en.includes("heading: 'need a page that holds up in daylight?'"), en.includes("skip: 'skip to the content'"));
console.log('id:', id.includes('butuh halaman yang tetap enak'), id.includes("skip: 'lompat ke isi'"));
console.log('footer:', footer.includes('copy.ui.contact.kicker'), footer.includes('{t.heading}'));
console.log('profile:', profile.includes('copy.ui.about.photoLabel'), profile.includes('useCopy'));
