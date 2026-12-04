#!/usr/bin/env node
/**
 * fetch-figma-assets.mjs — replaces the grey placeholders in src/assets/images
 * with the real photography from Figma 'StillForm' › Page 2.
 *
 *   npm run figma:assets
 *
 * The Figma MCP export URLs below are temporary (they expire ~7 days after
 * 2026-11-06). If they have expired, re-export the images from Figma and drop
 * them into src/assets/images/ using the same file names — nothing else changes.
 *
 * Images are converted to black and white, resized to max 2400px and saved as high-quality JPEG. Astro then
 * generates responsive AVIF/WebP variants at build time.
 */
import { mkdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = resolve(root, 'src/assets/images');

const HOME = 'https://www.figma.com/api/mcp/asset/d01c4e07-9f2a-4c14-ac1e-7516adce0ba9';
const WORK2 = 'https://www.figma.com/api/mcp/asset/49266994-b741-483f-ab16-1ea5a2a1cd3e';
const WORK3 = 'https://www.figma.com/api/mcp/asset/91218da7-0e2e-4df7-bf96-0ba2e45ce3ee';

/** local file name → Figma asset URL */
const assets = {
  'stair-ribbons': `${HOME}/c78fb.png`,
  'concrete-frame': `${HOME}/b8fa2.png`,
  'striped-facade': `${HOME}/6d085.png`,
  'block-sculpture': `${HOME}/1175a.png`,
  'hillside-form': `${HOME}/37836.png`,
  'sky-slot': `${HOME}/0026b.png`,
  'curved-balconies': `${HOME}/4f1fb.png`,
  'concrete-wall': `${HOME}/90976.png`,
  'white-volumes': `${HOME}/b8456.png`,
  'white-cantilever': `${HOME}/67fe5.png`,
  'spiral-walkway': `${HOME}/25100.png`,
  'white-spiral': `${HOME}/1de10.png`,
  'spiral-stair': `${HOME}/1acf0.png`,
  'angular-white': `${WORK2}/81835.png`,
  'curved-railings': `${WORK2}/cf2f5.png`,
  'spiral-ramp': `${WORK2}/1a51d.png`,
  'striped-balconies': `${WORK3}/0c613.png`,
  'ramp-figure': `${WORK3}/e91bc.png`,
  'round-balconies': `${WORK3}/fbf25.png`,
};

// Client-supplied photography (already in src/assets/images) — never overwrite.
const keep = new Set([
  'framed-balcony-warm', 'banded-tower-warm', 'curved-tiles-warm', 'oval-opening-warm', 'wave-balconies-warm', 'white-house-warm',
  'stair-ribbons-warm', 'spiral-ramp-warm', 'block-sculpture-warm', 'white-spiral-warm', 'white-volumes-warm',
  'stair-ribbons', 'spiral-ramp', 'block-sculpture', 'white-spiral', 'white-volumes',
  'curved-tiles', 'wave-balconies', 'striped-tower', 'hillside-house', 'framed-balcony']);

await mkdir(outDir, { recursive: true });
let ok = 0;
for (const [name, url] of Object.entries(assets)) {
  if (keep.has(name)) continue;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    await sharp(buf)
      .grayscale()
      .resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 86, mozjpeg: true })
      .toFile(resolve(outDir, `${name}.jpg`));
    ok++;
    console.log(`✓ ${name}.jpg`);
  } catch (err) {
    console.warn(`✗ ${name} — ${err.message} (placeholder kept)`);
  }
}
console.log(`\n${ok}/${Object.keys(assets).length} images updated in src/assets/images`);
