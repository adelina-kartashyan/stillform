# STILLFORM — website

Architecture & spatial design studio site, built from the Figma file
**StillForm › Page 2** (frames 21:3 Home, 21:59 Work 2-col, 21:95 Work 3-col).

**Stack:** Astro 5 · SCSS Modules · Phosphor Icons (Light) · zero runtime dependencies.
Pages ship as static HTML; the only JavaScript is a few small, dependency-free modules
(carousel, filters, gallery, menu, form, reveal), plus Astro's page-transition router.

## Getting started (VS Code)

```bash
npm install
npm run figma:assets   # replace grey placeholders with the Figma photography (see note)
npm run dev            # http://localhost:4321
npm run build          # static site → dist/
```

Recommended extension: **Astro** (`astro-build.astro-vscode`), suggested automatically by `.vscode/extensions.json`.

> **Images:** `src/assets/images/*.jpg` are flat `#e0e0e0` placeholders. `npm run figma:assets`
> downloads the real photographs from Figma. The export links expire around **13 Nov 2026**;
> after that, export the images from Figma and drop them in with the same file names.
>
> **Fonts:** add the licensed brand fonts to `public/fonts/` (see `public/fonts/README.md`).
>
> **Contact form:** copy `.env.example` to `.env` and set `PUBLIC_FORM_ENDPOINT`.

## Design system

Everything visual is driven by **one file: `tokens/tokens.json`** (W3C Design Tokens format).

```
tokens/tokens.json  ──npm run tokens──►  src/styles/tokens/_*.scss  →  :root { --custom-properties }
                                         src/lib/tokens.ts           (icons, breakpoints, durations for JS)
```

| Group        | Examples                                                             | Source in Figma                          |
| ------------ | -------------------------------------------------------------------- | ---------------------------------------- |
| `color`      | `neutral.0/150/200/1000`, `sand.400` → semantic `bg`, `text`, `border` | #fff, #e0e0e0, #d9d9d9, #000, #bfa38b    |
| `font`       | families, weights, sizes 100–700 (fluid), line-height, tracking       | Sol Pro, Geom Graphic, Magistral (Cond)  |
| `typography` | text styles: display, heading-1/2, lead, body, label, nav, meta…      | one per recurring Figma text treatment   |
| `space`      | 4 → 240 scale + fluid `section.md/lg`                                  | Padding/20, 40px filter gap, 129px cols  |
| `layout`     | max width 1728, fluid gutter 20→141px, gaps, breakpoints, z-index     | frame width, page margin, grid gaps      |
| `border` / `radius` / `shadow` / `opacity` | hairline 1px, regular 2px; radius 0/12   | rules, progress bar, Corner radius/12    |
| `duration` / `easing` / `motion` | fast → reveal, standard / out / in-out, hover scale | —                              |
| `icon`       | sizes + semantic name → Phosphor id                                   | arrows, social logos                     |

**To change the design globally**, edit `tokens/tokens.json` and run `npm run tokens`. Never edit
the generated SCSS by hand. Semantic tokens reference primitives (`{color.neutral.1000}`), and those
references survive into CSS as `var()` aliases, exactly as Figma variables alias each other.

**Sending tokens to Figma:** `tokens.json` is in the DTCG format that Figma variable import and the
Tokens Studio plugin both read. Primitive and semantic colours, numbers and text styles map onto
Figma collections one-to-one.

### Styles

```
src/styles/
├── tokens/        generated — _colors, _typography, _spacing, _layout, _effects, _motion, _icons
├── base/          _fonts, _root (emits every token once), _reset, _globals
├── utilities/     _mixins (no output), _helpers, _animations (reveal + page-transition presets)
└── main.scss      imported once by BaseLayout
```

Each component keeps its own `*.module.scss` next to its `.astro` file and pulls in shared helpers with
`@use '../../styles/utilities/mixins' as *;`:

- `@include text(label)`: applies a token text style
- `@include mq(md)` / `mq-down(md)`: mobile-first breakpoints
- `@include container`, `section-space(lg)`, `rule()`, `media-fill`
- `@include transition((opacity, transform), slow, out)`: motion presets, reduced-motion aware
- `@include hover { … }`: hover only on devices that can hover
- `@include draw-underline`, `focus-ring`, `visually-hidden`, `button-reset`

### Components

`src/components/<Name>/<Name>.astro` + `<Name>.module.scss`

| Component        | Role                                                                    |
| ---------------- | ----------------------------------------------------------------------- |
| Header, Footer, Logo | site chrome (footer variants: `contact` / `invite`, as in Figma)    |
| Icon             | Phosphor Light icons, inlined at build time via token names             |
| Button           | `cta` (START A CONVERSATION ↗), `arrow` (→), `text`                     |
| SectionLabel, PageIntro | label / display heading / rule + lead pattern from the Work frame |
| Media            | every photo: AVIF/WebP, responsive sizes, clip reveal, view-transition name |
| HeroCarousel     | Home hero with drag/keyboard carousel, progress bar, counter            |
| Mosaic           | asymmetric "selected projects" composition from Figma coordinates       |
| ProjectCard, ProjectGrid, FilterBar, FeaturedProject | Work page with filters + 2/3-column toggle |
| ProjectGallery   | asymmetric gallery + `<dialog>` lightbox                                |
| MetaList, ProjectPager | project metadata, technical info, previous/next                   |
| ExpertiseList, ContactInvite | numbered rows, contact invitation                            |
| IndexList        | filterable archive with hover previews                                  |
| Field, ChoiceGroup | contact form controls with inline validation                          |

Pages are thin routes in `src/pages/` that render views from `src/views/<Page>/`.

### Content

All copy and data live in `src/data/` (`site.ts`, `projects.ts`, `archive.ts`, `studio.ts`, `images.ts`),
so content can be edited, or moved to a CMS, without touching markup.

## Pages

| Route              | View                                                                            |
| ------------------ | ------------------------------------------------------------------------------- |
| `/`                | Hero carousel · selected projects · studio intro · expertise · contact invite  |
| `/work`            | Intro · featured project · filterable grid (2 or 3 columns)                     |
| `/work/[slug]`     | Hero + metadata · concept · gallery · design thinking + drawings · materials · prev/next |
| `/studio`          | Philosophy · principles · approach · services · studio info · team              |
| `/archive` (Index) | Archive of projects, journal, notes, materials · `/archive/[slug]` entries      |
| `/contact`         | Inquiry form with project-type selection · studios · social links               |

## Accessibility & performance

- Semantic landmarks, skip link, visible focus, labelled controls, live regions for carousel and filters
- Carousel works with keyboard (← →), buttons, drag and click; it never autoplays
- `prefers-reduced-motion` disables reveals, transitions and the page morph
- Responsive images (AVIF/WebP, `sizes`), lazy loading below the fold, fonts with `font-display: swap`
- Per-page titles, descriptions, canonical URLs, Open Graph and JSON-LD (studio, projects, articles)
