import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://pedromdominguez.dev',
  output: 'static',
  adapter: cloudflare(),
  integrations: [react()],
  build: {
    // Emit external /_astro/*.css so CSP style-src-elem can forbid inline <style> tags.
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
