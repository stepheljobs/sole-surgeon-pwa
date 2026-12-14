import { SELF, fetchMock } from 'cloudflare:test';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { healthResponseSchema } from '@solesurgeon/shared';

// Runs the real Worker (src/index.ts) inside workerd with the bindings from vitest.config.ts.
describe('Worker integration (workerd)', () => {
  beforeAll(() => {
    fetchMock.activate();
    fetchMock.disableNetConnect();
  });
  afterEach(() => fetchMock.assertNoPendingInterceptors());

  it('serves /api/v1/health and reports Airtable reachable', async () => {
    fetchMock
      .get('https://api.airtable.com')
      .intercept({ path: (p) => p.startsWith('/v0/appTEST000000000/Services'), method: 'GET' })
      .reply(200, { records: [] });

    const res = await SELF.fetch('https://example.com/api/v1/health');
    expect(res.status).toBe(200);
    expect(res.headers.get('X-Request-Id')).toMatch(/^req_/);
    expect(healthResponseSchema.parse(await res.json())).toEqual({ status: 'ok', airtable: 'reachable' });
  });

  it('returns the documented 404 shape for an unknown route', async () => {
    const res = await SELF.fetch('https://example.com/api/v1/unknown');
    expect(res.status).toBe(404);
    const body = (await res.json()) as { error: { code: string; requestId: string } };
    expect(body.error.code).toBe('NOT_FOUND');
    expect(body.error.requestId).toBe(res.headers.get('X-Request-Id'));
  });
});
