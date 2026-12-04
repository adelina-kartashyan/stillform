// @ts-check
import { defineConfig } from 'astro/config';
import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
  site: 'https://stillform.com',
  trailingSlash: 'ignore',
  integrations: [
    // Phosphor icons are inlined as SVG at build time — no icon font, no runtime JS.
    icon({ include: { ph: ['*'] } }),
  ],
  image: {
    // Responsive widths generated for every <Picture>.
    breakpoints: [480, 768, 1080, 1440, 1920, 2400],
  },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  vite: {
    css: {
      modules: { localsConvention: 'camelCaseOnly' },
    },
  },
});
