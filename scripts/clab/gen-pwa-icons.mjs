#!/usr/bin/env node
// C-LAB Geo Desk: render the PWA install icons from the brand mark.
// "any" icons: mark at 80% of the canvas. "maskable" icons: mark inside the
// central 80% safe circle (mark box = 60% of canvas; the round coin stays inside it) on an opaque theme bg.
import { readFileSync } from 'node:fs';
import sharp from 'sharp';

const root = new URL('../../', import.meta.url);
const theme = JSON.parse(readFileSync(new URL('src/theme/theme.json', root), 'utf8'));
const bg = theme.colors.dark.bg;
// Source art: the full-resolution Carbel coin emblem (build-only, not shipped).
// The header mark (theme.logo.mark) is a small raster and would blur at 512px+.
const mark = readFileSync(new URL('scripts/clab/assets/carbel-emblem.png', root));

async function render(size, scale, file) {
  const inner = Math.round(size * scale);
  const art = await sharp(mark, { density: 1200 }).resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: bg } })
    .composite([{ input: art, gravity: 'center' }])
    .flatten({ background: bg })
    .png()
    .toFile(new URL(`public/brand/${file}`, root).pathname);
}

for (const size of [192, 384, 512, 1024]) {
  await render(size, 0.8, `icon-${size}.png`);
  await render(size, 0.6, `maskable-${size}.png`);
}
console.log('PWA icons written to public/brand/');
