#!/usr/bin/env node
/**
 * build-tokens.mjs — zero-dependency token compiler.
 *
 *   tokens/tokens.json  (W3C DTCG, the source of truth — also what you import into Figma)
 *        │
 *        ├─► src/styles/tokens/_colors.scss      $colors
 *        ├─► src/styles/tokens/_typography.scss  $typography, $text-styles
 *        ├─► src/styles/tokens/_spacing.scss     $spacing
 *        ├─► src/styles/tokens/_layout.scss      $layout, $breakpoints
 *        ├─► src/styles/tokens/_effects.scss     $effects
 *        ├─► src/styles/tokens/_motion.scss      $motion
 *        ├─► src/styles/tokens/_icons.scss       $icons
 *        └─► src/lib/tokens.ts                   icons, breakpoints, motion (for scripts/components)
 *
 * Every token becomes a CSS custom property named after its path:
 *   color.bg.page → --color-bg-page      font.size.700 → --font-size-700
 * References ("{color.neutral.0}") become var() references, so semantic tokens
 * stay aliased in CSS exactly as they are in Figma.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = JSON.parse(readFileSync(resolve(root, 'tokens/tokens.json'), 'utf8'));

const ROOT_PX = 16;
const FLUID = { minVw: 375, maxVw: 1728 }; // mobile → Figma frame width
const FLUID_KEY = 'com.stillform.fluid';
const TRANSFORM_KEY = 'com.stillform.textTransform';

const kebab = (s) => String(s).replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
const varName = (path) => path.map(kebab).join('-');
const refToVar = (ref) => `var(--${varName(ref.split('.'))})`;
const isRef = (v) => typeof v === 'string' && /^\{[^}]+\}$/.test(v);
const round = (n) => Math.round(n * 10000) / 10000;
const px = (v) => parseFloat(v);
const toRem = (v) => `${round(px(v) / ROOT_PX)}rem`;

/** Flatten the DTCG tree into a list of { path, type, value, extensions }. */
function flatten(node, path = [], inheritedType) {
  const out = [];
  const type = node.$type ?? inheritedType;
  if (Object.prototype.hasOwnProperty.call(node, '$value')) {
    out.push({ path, type, value: node.$value, ext: node.$extensions ?? {} });
    return out;
  }
  for (const [key, child] of Object.entries(node)) {
    if (key.startsWith('$') || typeof child !== 'object' || child === null) continue;
    out.push(...flatten(child, [...path, key], type));
  }
  return out;
}

/** Path-based rules: which dimensions stay in px. */
const keepPx = (path) =>
  path[0] === 'border' || path[0] === 'breakpoint' || path[0] === 'layout' && path[1] === 'maxWidth';

function fluid(minV, maxV) {
  const min = px(minV), max = px(maxV);
  const slope = (max - min) / (FLUID.maxVw - FLUID.minVw);
  const intercept = min - slope * FLUID.minVw;
  return `clamp(${toRem(min)}, ${round(intercept / ROOT_PX)}rem + ${round(slope * 100)}vw, ${toRem(max)})`;
}

function toCss(token) {
  const { type, value, ext, path } = token;
  if (isRef(value)) return refToVar(value.slice(1, -1));
  switch (type) {
    case 'color':
      return value;
    case 'fontFamily':
      return (Array.isArray(value) ? value : [value])
        .map((f) => (/\s/.test(f) && !/^(system-ui|sans-serif|serif)$/.test(f) ? `'${f}'` : f))
        .join(', ');
    case 'dimension': {
      if (typeof value !== 'string' || !value.endsWith('px')) return String(value);
      if (ext[FLUID_KEY]) return fluid(ext[FLUID_KEY].min, value);
      return keepPx(path) ? value : toRem(value);
    }
    case 'duration':
    case 'fontWeight':
    case 'number':
      return String(value);
    case 'cubicBezier':
      return `cubic-bezier(${value.join(', ')})`;
    case 'shadow': {
      const list = Array.isArray(value) ? value : [value];
      if (!list.length) return 'none';
      return list
        .map((s) => {
          const color = isRef(s.color) ? refToVar(s.color.slice(1, -1)) : s.color;
          return `${s.inset ? 'inset ' : ''}${s.offsetX} ${s.offsetY} ${s.blur} ${s.spread} ${color}`;
        })
        .join(', ');
    }
    default:
      return String(value);
  }
}

const tokens = flatten(source);

const buckets = {
  colors: { file: '_colors.scss', map: '$colors', test: (p) => p[0] === 'color' },
  typography: { file: '_typography.scss', map: '$typography', test: (p) => p[0] === 'font' },
  spacing: { file: '_spacing.scss', map: '$spacing', test: (p) => p[0] === 'space' },
  layout: { file: '_layout.scss', map: '$layout', test: (p) => ['layout', 'breakpoint', 'z'].includes(p[0]) },
  effects: { file: '_effects.scss', map: '$effects', test: (p) => ['border', 'radius', 'shadow', 'opacity'].includes(p[0]) },
  motion: { file: '_motion.scss', map: '$motion', test: (p) => ['duration', 'easing', 'motion'].includes(p[0]) },
  icons: { file: '_icons.scss', map: '$icons', test: (p) => p[0] === 'icon' && p[1] === 'size' },
};

const sassString = (s) => `"${String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;
const header = (what) =>
  `// ─────────────────────────────────────────────────────────────\n` +
  `// ${what}\n` +
  `// GENERATED by scripts/build-tokens.mjs from tokens/tokens.json.\n` +
  `// Do not edit by hand — edit the JSON and run \`npm run tokens\`.\n` +
  `// Each entry is emitted once as a CSS custom property (--name)\n` +
  `// in base/_root.scss. Components read var(--name).\n` +
  `// ─────────────────────────────────────────────────────────────\n\n`;

const outDir = resolve(root, 'src/styles/tokens');
mkdirSync(outDir, { recursive: true });

for (const [key, bucket] of Object.entries(buckets)) {
  const entries = tokens.filter((t) => bucket.test(t.path) && t.type !== 'typography');
  let scss = header(`${key} tokens`);
  scss += `${bucket.map}: (\n`;
  scss += entries.map((t) => `  "${varName(t.path)}": ${sassString(toCss(t))},`).join('\n');
  scss += `\n);\n`;

  if (key === 'layout') {
    const bps = tokens.filter((t) => t.path[0] === 'breakpoint');
    scss += `\n// Raw values for media queries (custom properties can't be used in @media).\n`;
    scss += `$breakpoints: (\n${bps.map((t) => `  ${t.path[1]}: ${t.value},`).join('\n')}\n);\n`;
  }

  if (key === 'typography') {
    const styles = tokens.filter((t) => t.type === 'typography');
    const prop = { fontFamily: 'family', fontWeight: 'weight', fontSize: 'size', lineHeight: 'line-height', letterSpacing: 'letter-spacing' };
    scss += `\n// Composite text styles — consumed by @include text(<name>) in utilities/_mixins.scss.\n`;
    scss += `// Mirrors Figma text styles one-to-one.\n$text-styles: (\n`;
    for (const s of styles) {
      const name = s.path.slice(1).join('-');
      const parts = Object.entries(s.value).map(
        ([k, v]) => `"${prop[k]}": ${sassString(isRef(v) ? refToVar(v.slice(1, -1)) : v)}`
      );
      if (s.ext[TRANSFORM_KEY]) parts.push(`"transform": ${sassString(s.ext[TRANSFORM_KEY])}`);
      scss += `  "${name}": (${parts.join(', ')}),\n`;
    }
    scss += `);\n`;
  }

  writeFileSync(resolve(outDir, bucket.file), scss);
}

// Barrel
writeFileSync(
  resolve(outDir, '_index.scss'),
  header('Token barrel') +
    Object.values(buckets).map((b) => `@forward '${b.file.replace(/^_|\.scss$/g, '')}';`).join('\n') +
    '\n'
);

// TypeScript mirror for scripts and components
const iconNames = tokens.filter((t) => t.path[0] === 'icon' && t.path[1] === 'name');
const bps = tokens.filter((t) => t.path[0] === 'breakpoint');
const durations = tokens.filter((t) => t.path[0] === 'duration');
const ts =
  `// GENERATED by scripts/build-tokens.mjs from tokens/tokens.json — do not edit.\n\n` +
  `/** Semantic icon name → Phosphor (Light) icon id. */\n` +
  `export const icons = {\n${iconNames.map((t) => `  '${t.path[2]}': '${t.value}',`).join('\n')}\n} as const;\n` +
  `export type IconName = keyof typeof icons;\n\n` +
  `/** Breakpoints in px (min-width). */\n` +
  `export const breakpoints = {\n${bps.map((t) => `  ${t.path[1]}: ${px(t.value)},`).join('\n')}\n} as const;\n\n` +
  `/** Durations in ms. */\n` +
  `export const durations = {\n${durations.map((t) => `  ${t.path[1]}: ${parseFloat(t.value)},`).join('\n')}\n} as const;\n`;
mkdirSync(resolve(root, 'src/lib'), { recursive: true });
writeFileSync(resolve(root, 'src/lib/tokens.ts'), ts);

console.log(`✓ ${tokens.length} tokens → src/styles/tokens/*.scss + src/lib/tokens.ts`);
