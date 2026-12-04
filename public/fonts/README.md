# Fonts

Brand fonts are served by Adobe Fonts (kit `kbh6yza`), linked in `src/layouts/BaseLayout.astro`:

- `sol-pro` — headlines (tokens: `font.family.display`)
- `magistral` — body, labels, metadata (`font.family.body`)
- `magistral-condensed` — navigation, footer (`font.family.condensed`)

Add the production domain(s) to the kit's allowed domains in Adobe Fonts, or the fonts will not load there.
