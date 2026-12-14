import { describe, expect, it } from 'vitest';
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { AIRTABLE_MAPPING } from '../../src/airtable/field-mapping';
import { airtableGet, liveEnv, liveSchema } from './env';

/**
 * Records the fixtures the default suite validates the mapping against, from the base that
 * AIRTABLE_TOKEN points at. Run it on purpose, against the development base:
 *
 *   RECORD_FIXTURES=1 npm run test:live -w @solesurgeon/api
 *
 * It writes test/fixtures/services-sample.json (verbatim records) and test/fixtures/base-schema.json
 * (the mapped tables' real field names and types). It never writes the token or the base ID.
 */
const env = liveEnv();
const fixturesDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'fixtures');

describe.skipIf(!env || process.env.RECORD_FIXTURES !== '1')('record fixtures from the live base', () => {
  it('writes a Services sample and the mapped tables schema', async () => {
    const spec = AIRTABLE_MAPPING.catalog;
    const params = new URLSearchParams({ maxRecords: '100', pageSize: '100' });
    for (const field of Object.values(spec.fields)) params.append('fields[]', field.name);

    const res = await airtableGet(env!, spec.table, params);
    expect(res.status).toBe(200);
    const body = (await res.json()) as { records: Array<{ id: string; createdTime: string; fields: Record<string, unknown> }> };
    const records = pickSample(body.records);
    expect(records.length).toBeGreaterThan(0);

    const recordedAt = new Date().toISOString();
    writeFileSync(
      join(fixturesDir, 'services-sample.json'),
      `${JSON.stringify(
        {
          note: `Recorded from the real Airtable table "${spec.table}" through the Web API (story 107-004). Field names and value shapes are verbatim.`,
          recordedAt,
          table: spec.table,
          records,
        },
        null,
        2,
      )}\n`,
    );

    const schema = await liveSchema(env!);
    const tables = Object.entries(AIRTABLE_MAPPING).map(([key, tableSpec]) => {
      const real = schema.tables.find((t) => t.name === tableSpec.table);
      return {
        key,
        name: tableSpec.table,
        id: real?.id ?? null,
        fields: (real?.fields ?? []).map((field) => ({ name: field.name, type: field.type })),
      };
    });
    expect(tables.filter((t) => t.id === null)).toEqual([]);
    writeFileSync(
      join(fixturesDir, 'base-schema.json'),
      `${JSON.stringify(
        {
          note: 'Table, field names and field types of the mapped tables, read from the real base through the Meta API (story 107-004). Only the mapped tables are kept.',
          recordedAt,
          tables,
        },
        null,
        2,
      )}\n`,
    );
  });
});

/**
 * Picks a small sample that covers what the contract cares about: an orderable priced service, an
 * add-on without a price, one without a description, and a deactivated one.
 */
function pickSample(records: Array<{ id: string; fields: Record<string, unknown> }>) {
  const picked: typeof records = [];
  const seen = new Set<string>();
  const take = (predicate: (fields: Record<string, unknown>) => boolean, limit: number) => {
    for (const record of records) {
      if (picked.length >= 12 || limit <= 0) return;
      if (seen.has(record.id) || !predicate(record.fields)) continue;
      picked.push(record);
      seen.add(record.id);
      limit -= 1;
    }
  };
  const isActive = (fields: Record<string, unknown>) => fields['Active Status'] === 'Active';
  const hasPrice = (fields: Record<string, unknown>) => typeof fields['Retail Price'] === 'number';
  const hasDescription = (fields: Record<string, unknown>) =>
    typeof fields['Service Description'] === 'string' && (fields['Service Description'] as string).trim() !== '';

  take((fields) => isActive(fields) && hasPrice(fields) && hasDescription(fields), 6);
  take((fields) => isActive(fields) && !hasPrice(fields), 2);
  take((fields) => isActive(fields) && !hasDescription(fields), 1);
  take((fields) => fields['Active Status'] === 'Deactivated', 2);
  take(() => true, 12 - picked.length);
  return picked;
}
