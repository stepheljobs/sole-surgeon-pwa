import { describe, expect, it, vi } from 'vitest';
import { orderRequestSchema } from '@solesurgeon/shared';
import { createApp } from '../src/app';
import {
  AIRTABLE_MAPPING,
  FIELDS_PENDING_ADDITION,
  MappingError,
  assertRecordFields,
} from '../src/airtable/field-mapping';
import { kindCompatibleWithAirtableType } from '../src/airtable/schema-compat';
import { mapCatalogRecord } from '../src/airtable/map-catalog';
import { MappingCheckSkipped, verifyMapping } from '../src/airtable/verify-mapping';
import sample from './fixtures/services-sample.json';
import baseSchema from './fixtures/base-schema.json';

const env = { AIRTABLE_TOKEN: 'pat_test', AIRTABLE_BASE_ID: 'appTEST000000000' };

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });

const recordByCode = (code: string) => {
  const record = sample.records.find((r) => r.fields.SKU === code);
  if (!record) throw new Error(`No recorded Services sample with SKU "${code}"`);
  return record;
};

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

describe('field mapping against the recorded Services response', () => {
  it('every field name Airtable returned is declared in the mapping, with a matching kind', () => {
    const declared = new Set<string>(Object.values(AIRTABLE_MAPPING.catalog.fields).map((f) => f.name));
    expect(sample.records.length).toBeGreaterThan(0);
    for (const record of sample.records) {
      for (const name of Object.keys(record.fields)) expect(declared.has(name)).toBe(true);
      expect(() => assertRecordFields(AIRTABLE_MAPPING.catalog, record.fields)).not.toThrow();
    }
  });

  it('maps a priced, described service to the API contract', () => {
    const item = mapCatalogRecord(recordByCode('Repaint + Surgical-Clean'));
    expect(item).toEqual({
      id: recordByCode('Repaint + Surgical-Clean').id,
      code: 'Repaint + Surgical-Clean',
      name: 'Repainting with Surgical Deep-Clean',
      type: 'service',
      price: 1299,
      currency: 'PHP',
      imageUrl: null,
      active: true,
    });
  });

  it('maps an add-on with no description and no price without inventing values', () => {
    const item = mapCatalogRecord(recordByCode('Sole Protector'));
    expect(item).toMatchObject({ code: 'Sole Protector', name: 'Sole Protector', price: 0, active: true, imageUrl: null });
  });

  it('marks a deactivated service inactive rather than dropping it silently here', () => {
    expect(mapCatalogRecord(recordByCode('v1 Lux Bag Clean (S)')).active).toBe(false);
  });

  it('keeps a free service at zero rather than treating 0 as missing', () => {
    expect(mapCatalogRecord(recordByCode('FOC_Essential-Clean')).price).toBe(0);
  });

  it('names the field when a value has the wrong type', () => {
    const bad = { id: 'rec1', fields: { SKU: 'X', 'Service Description': 'N', 'Retail Price': '499', 'Active Status': 'Active' } };
    expect(() => mapCatalogRecord(bad)).toThrow(/field "Retail Price" in table "Services"/);
  });

  it('fails naming the field when the SKU is empty, instead of returning an item with no code', () => {
    const bad = { id: 'rec1', fields: { SKU: '  ', 'Service Description': 'N', 'Active Status': 'Active' } };
    expect(() => mapCatalogRecord(bad)).toThrow(/field "SKU" in table "Services" is empty/);
  });
});

describe('field mapping against the recorded base schema', () => {
  it('every mapped table exists under that exact name', () => {
    for (const spec of Object.values(AIRTABLE_MAPPING)) {
      expect(baseSchema.tables.map((t) => t.name)).toContain(spec.table);
    }
  });

  it('every mapped field exists under that exact name, and its Airtable type fits the declared kind', () => {
    const problems: string[] = [];
    for (const [key, spec] of Object.entries(AIRTABLE_MAPPING)) {
      const table = baseSchema.tables.find((t) => t.name === spec.table);
      const types = new Map(table?.fields.map((f) => [f.name, f.type]));
      for (const [fieldKey, field] of Object.entries(spec.fields)) {
        const type = types.get(field.name);
        if (type === undefined) {
          if (!field.optional && !FIELDS_PENDING_ADDITION.includes(`${spec.table}.${field.name}`)) {
            problems.push(`${key}.${fieldKey}: field "${field.name}" is missing from "${spec.table}"`);
          }
          continue;
        }
        if (!kindCompatibleWithAirtableType(field.kind, type)) {
          problems.push(`${key}.${fieldKey}: field "${field.name}" is ${type}, mapping expects ${field.kind}`);
        }
      }
    }
    expect(problems).toEqual([]);
  });
});

describe('verifyMapping', () => {
  it('passes when the base has every mapped field with the right types', async () => {
    const fetchFn = vi.fn(async () => json(sample));
    await expect(verifyMapping(env, fetchFn)).resolves.toBeUndefined();
    expect(fetchFn).toHaveBeenCalledTimes(Object.keys(AIRTABLE_MAPPING).length);
    const url = decodeURIComponent((fetchFn.mock.calls[0] as unknown as [string])[0]);
    expect(url).toContain('/Services?');
    expect(url).toContain('fields[]=SKU');
    // Optional fields are not asked for, so a base without them is not a failure.
    expect(url).not.toContain('fields[]=Retail Price');
  });

  it('fails naming the field when Airtable reports an unknown field', async () => {
    const fetchFn = vi.fn(async () => json({ error: { type: 'UNKNOWN_FIELD_NAME', message: 'Unknown field name: "Source"' } }, 422));
    await expect(verifyMapping(env, fetchFn, { orders: AIRTABLE_MAPPING.orders })).rejects.toThrow(
      'Airtable field "Source" is missing from table "CX-JO Info"',
    );
  });

  it('fails naming the table when it does not exist', async () => {
    const fetchFn = vi.fn(async () => json({ error: { type: 'TABLE_NOT_FOUND' } }, 404));
    await expect(verifyMapping(env, fetchFn)).rejects.toThrow(/table "Services" was not found/);
  });

  it('names the table when a records-scoped token cannot see it (Airtable answers 403)', async () => {
    const fetchFn = vi.fn(async () =>
      json({ error: { type: 'INVALID_PERMISSIONS_OR_MODEL_NOT_FOUND', message: 'Invalid permissions' } }, 403),
    );
    await expect(verifyMapping(env, fetchFn)).rejects.toThrow(/table "Services" was not found.*token cannot read it/);
  });

  it('fails naming the field when a returned value has the wrong type', async () => {
    const fetchFn = vi.fn(async () => json({ records: [{ id: 'rec1', fields: { 'Retail Price': 'free' } }] }));
    await expect(verifyMapping(env, fetchFn)).rejects.toBeInstanceOf(MappingError);
    await expect(verifyMapping(env, fetchFn)).rejects.toThrow(/"Retail Price"/);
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
      url.includes('/Services')
        ? json({ records: [] })
        : json({ error: { type: 'UNKNOWN_FIELD_NAME', message: 'Unknown field name: "Mobile Phone"' } }, 422),
    );
    const app = createApp({ fetch: fetchFn });
    const res = await app.request('/api/v1/anything', {}, guardedEnv);
    expect(res.status).toBe(500);
    const text = await res.text();
    expect(text).toContain('Mobile Phone');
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
