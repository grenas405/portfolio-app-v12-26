import { defineConfig } from '@cloudflare/config/public';

export default defineConfig({
  worker: {
    name: 'pedromdominguez-dev',
    compatibilityDate: '2026-12-12',
    observability: {
      enabled: true,
    },
    // Ready for backend phase (D1 + Durable Objects):
    // env: {
    //   DB: bindings.d1({ name: 'portfolio-leads' }),
    //   DEMO_ROOM: bindings.durableObject({ className: 'DemoRoom' }),
    // },
  },
});
