// Generates .webp siblings for heavy raster images (originals are kept for OG/social cards).
import { readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const roots = ['public/projects', 'public/designs', 'public/textures'];
const MIN_BYTES = 60 * 1024;
const MAX_W = 1600;

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}

let made = 0, saved = 0;
for (const root of roots) {
  for await (const file of walk(root)) {
    if (!/\.(png|jpe?g)$/i.test(file)) continue;
    const src = await stat(file);
    if (src.size < MIN_BYTES) continue;
    const out = file.replace(/\.(png|jpe?g)$/i, '.webp');
    const existing = await stat(out).catch(() => null);
    if (existing && existing.mtimeMs >= src.mtimeMs) continue;
    const info = await sharp(file).resize({ width: MAX_W, withoutEnlargement: true }).webp({ quality: 82, effort: 5 }).toFile(out);
    made++; saved += src.size - info.size;
    console.log(`webp ${path.relative('.', out)}  ${(src.size / 1024) | 0}KB -> ${(info.size / 1024) | 0}KB`);
  }
}
console.log(`optimize-images: ${made} created, ${(saved / 1024) | 0}KB saved`);
