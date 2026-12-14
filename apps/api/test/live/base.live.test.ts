import { describe, expect, it } from 'vitest';
import { AIRTABLE_MAPPING } from '../../src/airtable/field-mapping';
import { kindCompatibleWithAirtableType } from '../../src/airtable/schema-compat';
import { mapCatalogRecord } from '../../src/airtable/map-catalog';
import { verifyMapping } from '../../src/airtable/verify-mapping';
import { airtableGet, liveEnv, liveSchema } from './env';

/**
 * Live checks against the real base, run with `npm run test:live -w @solesurgeon/api`.
 * Skipped when no token is configured, so `npm test` and CI never touch Airtable.
 *
 * Run these against the DEVELOPMENT base (107-004), never production. They only read.
 */
const env = liveEnv();

describe.skipIf(!env)('live Airtable base', () => {
  it('every mapped table and field exists in the base with a readable type', async () => {
    const schema = await liveSchema(env!);
    const problems: string[] = [];
    for (const [key, spec] of Object.entries(AIRTABLE_MAPPING)) {
      const table = schema.tables.find((t) => t.name === spec.table);
      if (!table) {
        problems.push(`${key}: table "${spec.table}" does not exist`);
        continue;
      }
      for (const [fieldKey, field] of Object.entries(spec.fields)) {
        const real = table.fields.find((f) => f.name === field.name);
        if (!real) {
          if (!field.optional) problems.push(`${key}.${fieldKey}: field "${field.name}" is missing from "${spec.table}"`);
          continue;
        }
        if (!kindCompatibleWithAirtableType(field.kind, real.type)) {
          problems.push(`${key}.${fieldKey}: field "${field.name}" is ${real.type}, mapping expects ${field.kind}`);
        }
      }
    }
    expect(problems).toEqual([]);
  });

  it('the startup mapping check passes against the base', async () => {
    await expect(verifyMapping(env!, (input, init) => fetch(input, init))).resolves.toBeUndefined();
  });

  it('an end-to-end read of the base returns at least one catalog record', async () => {
    const spec = AIRTABLE_MAPPING.catalog;
    const params = new URLSearchParams({ maxRecords: '10', pageSize: '10' });
    for (const field of Object.values(spec.fields)) params.append('fields[]', field.name);

    const res = await airtableGet(env!, spec.table, params);
    expect(res.status).toBe(200);
    const body = (await res.json()) as { records: Array<{ id: string; fields: Record<string, unknown> }> };
    expect(body.records.length).toBeGreaterThan(0);

    const items = body.records.map(mapCatalogRecord);
    expect(items.length).toBeGreaterThan(0);
    for (const item of items) {
      expect(item.type).toBe('service');
      expect(item.currency).toBe('PHP');
      expect(item.code).not.toBe('');
      expect(item.name).not.toBe('');
    }
  });
});
