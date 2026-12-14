import { defineConfig } from 'vitest/config';

/**
 * Live checks against a real Airtable base (see test/live/). They need a token and are run on
 * purpose, never as part of `npm test`:
 *
 *   npm run test:live -w @solesurgeon/api
 *
 * Uses the Node environment (real fetch, real .dev.vars) rather than the Workers pool.
 */
export default defineConfig({
  test: {
    include: ['test/live/**/*.live.test.ts'],
    environment: 'node',
    testTimeout: 30_000,
    hookTimeout: 30_000,
  },
});
