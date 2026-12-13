import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  site: 'https://pedromdominguez.dev',
  output: 'static',
  adapter: cloudflare(),
  build: {
    // Emit external /_astro/*.css so CSP can forbid 'unsafe-inline' styles too.
    inlineStylesheets: 'never',
  },
  vite: {
    build: {
      // Emit external /_astro/*.js so strict HTTP CSP `script-src 'self'` works with zero inline scripts.
      assetsInlineLimit: 0,
    },
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
