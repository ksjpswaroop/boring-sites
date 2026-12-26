import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// Site-specific config for the dragonborn name generator.
// For the full boring-sites stack rationale, see ../../../strategy/tech-stack.md

export default defineConfig({
  // Canonicals, og:url and the sitemap are built from this. Default is the current
  // Vercel URL; set PUBLIC_SITE_URL when a custom domain lands instead of editing code.
  site: process.env.PUBLIC_SITE_URL ?? 'https://boring-sites-dragonborn.vercel.app',
  output: 'static',
  integrations: [
    tailwind({ applyBaseStyles: false }),
    sitemap(),
  ],
  vite: {
    resolve: {
      alias: {
        '@boring-sites/design': new URL('../../packages/design/src', import.meta.url).pathname,
        '@boring-sites/legal': new URL('../../packages/legal/src', import.meta.url).pathname,
        '@boring-sites/analytics': new URL('../../packages/analytics/src', import.meta.url).pathname,
      },
    },
  },
  build: {
    inlineStylesheets: 'auto',
  },
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
});
