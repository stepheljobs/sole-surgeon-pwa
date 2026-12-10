import { describe, expect, it, vi } from 'vitest';
import { orderRequestSchema } from '@solesurgeon/shared';
import { createApp } from '../src/app';
import { AIRTABLE_MAPPING, MappingError, assertRecordFields } from '../src/airtable/field-mapping';
import { mapCatalogRecord } from '../src/airtable/map-catalog';
import { MappingCheckSkipped, verifyMapping } from '../src/airtable/verify-mapping';
import sample from './fixtures/catalog-sample.json';

const env = { AIRTABLE_TOKEN: 'pat_test', AIRTABLE_BASE_ID: 'appTEST000000000' };

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });

describe('shared contract', () => {
  it('validates a sample order request with the same schema the PWA uses', () => {
    const parsed = orderRequestSchema.parse({
      customer: { fullName: 'Paolo Reyes', phone: '09171234567' },
      items: [{ itemId: 'recEssential01', quantity: 2 }],
      turnstileToken: '0.abc',
      idempotencyKey: 'b1c8f0f4-0d1b-4e77-9d41',
    });
    expect(parsed.customer.phone).toBe('+639171234567');
  });
});

describe('field mapping against a recorded Airtable response', () => {
  it('every field name in the recorded Catalog sample is declared in the mapping, and types match', () => {
    const declared = new Set<string>(Object.values(AIRTABLE_MAPPING.catalog.fields).map((f) => f.name));
    for (const record of sample.records) {
      for (const name of Object.keys(record.fields)) expect(declared.has(name)).toBe(true);
      expect(() => assertRecordFields(AIRTABLE_MAPPING.catalog, record.fields)).not.toThrow();
    }
  });

  it('maps records to the API contract, including an item without a photo and an inactive item', () => {
    const items = sample.records.map(mapCatalogRecord);
    expect(items[0]).toMatchObject({
      id: 'recEssential01',
      code: 'SVC-001',
      type: 'service',
      price: 499,
      currency: 'PHP',
      imageUrl: 'https://dl.airtable.com/.attachments/abc/essential.jpg',
      active: true,
    });
    expect(items[1]).toMatchObject({ type: 'product', imageUrl: null });
    expect(items[2]).toMatchObject({ code: '4', active: false });
  });

  it('names the field when a value has the wrong type', () => {
    const bad = { id: 'rec1', fields: { Code: 'X', Name: 'N', Type: 'Service', Price: '499', Active: true } };
    expect(() => mapCatalogRecord(bad)).toThrow(/field "Price" in table "Catalog"/);
  });

  it('rejects an unexpected Type value rather than passing it through', () => {
    const bad = { id: 'rec1', fields: { Code: 'X', Name: 'N', Type: 'Gadget', Price: 1, Active: true } };
    expect(() => mapCatalogRecord(bad)).toThrow(/"Type".*"Product" or "Service"/);
  });
});

describe('verifyMapping', () => {
  it('passes when the base has every mapped field with the right types', async () => {
    const fetchFn = vi.fn(async () => json(sample));
    await expect(verifyMapping(env, fetchFn)).resolves.toBeUndefined();
    expect(fetchFn).toHaveBeenCalledTimes(Object.keys(AIRTABLE_MAPPING).length);
    const url = (fetchFn.mock.calls[0] as unknown as [string])[0];
    expect(decodeURIComponent(url)).toContain('fields[]=Code');
    expect(decodeURIComponent(url)).not.toContain('fields[]=Sort Order');
  });

  it('fails naming the field when Airtable reports an unknown field', async () => {
    const fetchFn = vi.fn(async () => json({ error: { type: 'UNKNOWN_FIELD_NAME', message: 'Unknown field name: "Idempotency Key"' } }, 422));
    await expect(verifyMapping(env, fetchFn, { orders: AIRTABLE_MAPPING.orders })).rejects.toThrow(
      'Airtable field "Idempotency Key" is missing from table "Orders"',
    );
  });

  it('fails naming the table when it does not exist', async () => {
    const fetchFn = vi.fn(async () => json({ error: { type: 'TABLE_NOT_FOUND' } }, 404));
    await expect(verifyMapping(env, fetchFn)).rejects.toThrow(/table "Catalog" was not found/);
  });

  it('fails naming the field when a returned value has the wrong type', async () => {
    const fetchFn = vi.fn(async () => json({ records: [{ id: 'rec1', fields: { Price: 'free' } }] }));
    await expect(verifyMapping(env, fetchFn)).rejects.toBeInstanceOf(MappingError);
    await expect(verifyMapping(env, fetchFn)).rejects.toThrow(/"Price"/);
  });

  it('treats network and auth failures as a skipped check, not a mapping error', async () => {
    await expect(verifyMapping(env, vi.fn(async () => json({ error: 'AUTHENTICATION_REQUIRED' }, 401)))).rejects.toBeInstanceOf(MappingCheckSkipped);
    await expect(
      verifyMapping(
        env,
        vi.fn(async () => {
          throw new Error('offline');
        }),
      ),
    ).rejects.toBeInstanceOf(MappingCheckSkipped);
  });
});

describe('startup mapping guard in the Worker', () => {
  const guardedEnv = { ...env, TURNSTILE_SECRET: 's', ALLOWED_ORIGIN: 'https://pwa.example.com', AIRTABLE_MAPPING_CHECK: 'true' };

  it('fails requests with a message naming the missing field, but keeps /health answering', async () => {
    const fetchFn = vi.fn(async (url: string) =>
      url.includes('/Catalog')
        ? json({ records: [] })
        : json({ error: { type: 'UNKNOWN_FIELD_NAME', message: 'Unknown field name: "Full Name"' } }, 422),
    );
    const app = createApp({ fetch: fetchFn });
    const res = await app.request('/api/v1/anything', {}, guardedEnv);
    expect(res.status).toBe(500);
    const text = await res.text();
    expect(text).toContain('Full Name');
    expect(text).not.toContain('pat_test');

    const health = await app.request('/api/v1/health', {}, guardedEnv);
    expect(health.status).toBe(200);
  });

  it('lets traffic through (404 here) when the mapping is valid', async () => {
    const app = createApp({ fetch: vi.fn(async () => json({ records: [] })) });
    const res = await app.request('/api/v1/anything', {}, guardedEnv);
    expect(res.status).toBe(404);
  });
});
