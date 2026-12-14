import { airtableGet, type FetchFn } from './http';
import { AIRTABLE_MAPPING, MappingError, assertRecordFields, type FieldSpec, type TableSpec } from './field-mapping';
import type { Env } from '../env';

/** The check could not run (network, auth, rate limit). It is not a mapping problem; try again later. */
export class MappingCheckSkipped extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'MappingCheckSkipped';
  }
}

interface AirtableErrorBody {
  error?: { type?: string; message?: string } | string;
}

/**
 * Verifies every table and field named in the mapping against the live base, using only the
 * records scopes the Worker token already has (no schema scope needed):
 *   - asking for a field that does not exist makes Airtable answer 422 UNKNOWN_FIELD_NAME;
 *   - asking for a table that does not exist makes Airtable answer 404 TABLE_NOT_FOUND, or
 *     403 INVALID_PERMISSIONS_OR_MODEL_NOT_FOUND with a records-scoped token;
 *   - values that come back are type-checked against the declared kind.
 * Throws MappingError naming the offending table or field. Throws MappingCheckSkipped if Airtable
 * cannot be asked (so a network blip never reads as a mapping failure).
 */
export async function verifyMapping(
  env: Pick<Env, 'AIRTABLE_TOKEN' | 'AIRTABLE_BASE_ID'>,
  fetchFn: FetchFn,
  mapping: Record<string, TableSpec> = AIRTABLE_MAPPING,
): Promise<void> {
  for (const spec of Object.values(mapping)) {
    const required = (Object.values(spec.fields) as FieldSpec[]).filter((f) => !f.optional);
    const params = new URLSearchParams({ maxRecords: '10', pageSize: '10' });
    for (const field of required) params.append('fields[]', field.name);

    let res: Response;
    try {
      res = await airtableGet(env, fetchFn, spec.table, params);
    } catch {
      throw new MappingCheckSkipped(`Airtable was not reachable while checking table "${spec.table}"`);
    }

    if (res.ok) {
      const body = (await res.json()) as { records?: Array<{ fields?: Record<string, unknown> }> };
      for (const record of body.records ?? []) assertRecordFields(spec, record.fields ?? {});
      continue;
    }

    const body = (await res.json().catch(() => ({}))) as AirtableErrorBody;
    const type = typeof body.error === 'object' ? body.error?.type : body.error;
    const message = typeof body.error === 'object' ? (body.error?.message ?? '') : '';

    if (res.status === 422 && type === 'UNKNOWN_FIELD_NAME') {
      const named = required.find((f) => message.includes(`"${f.name}"`));
      const fieldName = named?.name ?? /"([^"]+)"/.exec(message)?.[1] ?? 'unknown';
      throw new MappingError(`Airtable field "${fieldName}" is missing from table "${spec.table}"`, spec.table, fieldName);
    }
    if (res.status === 404 || type === 'TABLE_NOT_FOUND' || type === 'NOT_FOUND') {
      throw new MappingError(`Airtable table "${spec.table}" was not found in the base`, spec.table, null);
    }
    // A records-scoped token cannot tell a wrong table name apart from a token without access to
    // this base: Airtable answers both with 403 INVALID_PERMISSIONS_OR_MODEL_NOT_FOUND.
    if (res.status === 403 && (type === 'INVALID_PERMISSIONS_OR_MODEL_NOT_FOUND' || type === 'NOT_AUTHORIZED')) {
      throw new MappingError(
        `Airtable table "${spec.table}" was not found in the base, or the Worker's token cannot read it (check the table name in the mapping and the token's base access)`,
        spec.table,
        null,
      );
    }
    throw new MappingCheckSkipped(`Airtable answered ${res.status} while checking table "${spec.table}"`);
  }
}
