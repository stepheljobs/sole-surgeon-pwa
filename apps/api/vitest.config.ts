import { defineWorkersConfig } from '@cloudflare/vitest-pool-workers/config';

export default defineWorkersConfig({
  test: {
    include: ['test/**/*.test.ts'],
    // Live checks hit a real base and run under vitest.live.config.ts only.
    exclude: ['test/live/**', 'node_modules/**', 'dist/**'],
    poolOptions: {
      workers: {
        wrangler: { configPath: './wrangler.jsonc' },
        miniflare: {
          // Test-only values. Real secrets never appear in tests.
          bindings: {
            AIRTABLE_TOKEN: 'pat_test_token',
            AIRTABLE_BASE_ID: 'appTEST000000000',
            TURNSTILE_SECRET: 'test_turnstile_secret',
            ALLOWED_ORIGIN: 'http://localhost:5173',
            AIRTABLE_MAPPING_CHECK: 'false',
          },
        },
      },
    },
  },
});
