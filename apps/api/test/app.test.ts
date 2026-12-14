import { describe, expect, it, vi } from 'vitest';
import { errorResponseSchema, healthResponseSchema } from '@solesurgeon/shared';
import { createApp } from '../src/app';
import type { Env } from '../src/env';

const env: Env = {
  AIRTABLE_TOKEN: 'pat_test_token',
  AIRTABLE_BASE_ID: 'appTEST000000000',
  TURNSTILE_SECRET: 'test_turnstile_secret',
  ALLOWED_ORIGIN: 'https://pwa.example.com',
  AIRTABLE_MAPPING_CHECK: 'false',
};

const okFetch = () => vi.fn(async () => new Response(JSON.stringify({ records: [] }), { status: 200 }));

describe('GET /api/v1/health', () => {
  it('returns status ok and airtable reachable when the base check succeeds', async () => {
    const fetchSpy = okFetch();
    const app = createApp({ fetch: fetchSpy });
    const res = await app.request('/api/v1/health', {}, env);
    expect(res.status).toBe(200);
    const body = healthResponseSchema.parse(await res.json());
    expect(body).toEqual({ status: 'ok', airtable: 'reachable' });
    const [url, init] = fetchSpy.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toContain('/appTEST000000000/Services');
    expect((init.headers as Record<string, string>).Authorization).toBe('Bearer pat_test_token');
  });

  it('still answers 200 with airtable unreachable when Airtable errors or times out', async () => {
    for (const impl of [
      async () => new Response('{}', { status: 503 }),
      async () => {
        throw new Error('network down');
      },
    ]) {
      const app = createApp({ fetch: vi.fn(impl) });
      const res = await app.request('/api/v1/health', {}, env);
      expect(res.status).toBe(200);
      expect(await res.json()).toEqual({ status: 'ok', airtable: 'unreachable' });
    }
  });
});

describe('request ID and CORS', () => {
  it('adds a unique request ID to every response, including errors', async () => {
    const app = createApp({ fetch: okFetch() });
    const a = await app.request('/api/v1/health', {}, env);
    const b = await app.request('/api/v1/nope', {}, env);
    const idA = a.headers.get('X-Request-Id');
    const idB = b.headers.get('X-Request-Id');
    expect(idA).toMatch(/^req_[0-9a-f]{32}$/);
    expect(idB).toMatch(/^req_[0-9a-f]{32}$/);
    expect(idA).not.toBe(idB);
  });

  it('allows only the configured PWA origin', async () => {
    const app = createApp({ fetch: okFetch() });
    const allowed = await app.request('/api/v1/health', { headers: { Origin: env.ALLOWED_ORIGIN } }, env);
    expect(allowed.headers.get('Access-Control-Allow-Origin')).toBe(env.ALLOWED_ORIGIN);
    const denied = await app.request('/api/v1/health', { headers: { Origin: 'https://evil.example.com' } }, env);
    expect(denied.headers.get('Access-Control-Allow-Origin')).toBeNull();
  });

  it('answers a preflight request for the allowed origin only', async () => {
    const app = createApp({ fetch: okFetch() });
    const init = (origin: string) => ({
      method: 'OPTIONS',
      headers: { Origin: origin, 'Access-Control-Request-Method': 'POST', 'Access-Control-Request-Headers': 'content-type' },
    });
    const ok = await app.request('/api/v1/orders', init(env.ALLOWED_ORIGIN), env);
    expect(ok.status).toBe(204);
    expect(ok.headers.get('Access-Control-Allow-Origin')).toBe(env.ALLOWED_ORIGIN);
    const bad = await app.request('/api/v1/orders', init('https://evil.example.com'), env);
    expect(bad.headers.get('Access-Control-Allow-Origin')).toBeNull();
  });
});

describe('error format', () => {
  it('returns 404 in the documented shape for an unknown route', async () => {
    const app = createApp({ fetch: okFetch() });
    const res = await app.request('/api/v1/does-not-exist', {}, env);
    expect(res.status).toBe(404);
    const body = errorResponseSchema.parse(await res.json());
    expect(body.error.code).toBe('NOT_FOUND');
    expect(body.error.requestId).toBe(res.headers.get('X-Request-Id'));
  });

  it('returns 400 for a malformed JSON body without a stack trace', async () => {
    const app = createApp({ fetch: okFetch() });
    const res = await app.request(
      '/api/v1/orders',
      { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"customer": ' },
      env,
    );
    expect(res.status).toBe(400);
    const text = await res.text();
    const body = errorResponseSchema.parse(JSON.parse(text));
    expect(body.error.code).toBe('VALIDATION_FAILED');
    expect(text).not.toMatch(/at\s.+\(|SyntaxError|stack/i);
  });

  it('returns a sanitized 500 for an unexpected failure', async () => {
    const app = createApp({ fetch: okFetch() });
    app.get('/api/v1/boom', () => {
      throw new Error('secret internals pat123');
    });
    const res = await app.request('/api/v1/boom', {}, env);
    expect(res.status).toBe(500);
    const text = await res.text();
    expect(errorResponseSchema.parse(JSON.parse(text)).error.code).toBe('INTERNAL_ERROR');
    expect(text).not.toContain('secret internals');
  });
});

describe('typed environment', () => {
  it('fails with a clear message naming each missing setting, never its value', async () => {
    const app = createApp({ fetch: okFetch() });
    const partial = { ...env, AIRTABLE_TOKEN: '', TURNSTILE_SECRET: undefined } as unknown as Env;
    const res = await app.request('/api/v1/health', {}, partial);
    expect(res.status).toBe(500);
    const body = errorResponseSchema.parse(await res.json());
    expect(body.error.message).toContain('AIRTABLE_TOKEN');
    expect(body.error.message).toContain('TURNSTILE_SECRET');
    expect(body.error.message).not.toContain('appTEST000000000');
  });
});
