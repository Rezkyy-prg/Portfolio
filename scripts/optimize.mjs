// Converts any jpg / jpeg / png in public/img to a webp next to it, then moves
// the original into assets/source-images/ so the served folder stays light.
// Run after dropping new scans/screenshots in:  node scripts/optimize.mjs
import sharp from 'sharp';
import { readdir, mkdir, rename } from 'node:fs/promises';
import path from 'node:path';

const dir = 'public/img';
const archive = 'assets/source-images';
await mkdir(dir, { recursive: true });
await mkdir(archive, { recursive: true });

const files = (await readdir(dir)).filter((f) => /\.(jpe?g|png)$/i.test(f));

for (const f of files) {
  const base = f.replace(/\.(jpe?g|png)$/i, '');
  const out = path.join(dir, `${base}.webp`);
  const info = await sharp(path.join(dir, f))
    .rotate()
    .resize({ width: 1400, height: 1400, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 80, effort: 5 })
    .toFile(out);
  await rename(path.join(dir, f), path.join(archive, f));
  console.log(`${f} -> ${base}.webp ${(info.size / 1024).toFixed(0)}kb ${info.width}x${info.height}`);
}
