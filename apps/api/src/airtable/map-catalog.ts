import type { CatalogItem } from '@solesurgeon/shared';
import { AIRTABLE_MAPPING, MappingError, assertRecordFields } from './field-mapping';

export interface AirtableRecord {
  id: string;
  createdTime?: string;
  fields: Record<string, unknown>;
}

const C = AIRTABLE_MAPPING.catalog;

/** The only active-state value that means "orderable": Active Status is Active | Deactivated. */
export const ACTIVE_STATUS = 'Active';

/**
 * Maps one raw Airtable Services record to the API contract's catalog item.
 *
 * Confirmed base (107-004): the base sells services only, so `type` is always "service"; there is
 * no photo field yet, so `imageUrl` is null; add-ons such as "Sole Protector" have neither a
 * description nor a retail price, so the name falls back to the SKU and the price to 0.
 *
 * Throws MappingError (naming the field) for a wrong-typed or empty required value, never raw
 * Airtable text.
 */
export function mapCatalogRecord(record: AirtableRecord): CatalogItem {
  assertRecordFields(C, record.fields);
  const f = record.fields;

  const code = typeof f[C.fields.code.name] === 'string' ? String(f[C.fields.code.name]).trim() : '';
  if (code === '') {
    throw new MappingError(
      `Airtable field "${C.fields.code.name}" in table "${C.table}" is empty; the catalog needs a code`,
      C.table,
      C.fields.code.name,
    );
  }

  const rawDescription = f[C.fields.name.name];
  const name = typeof rawDescription === 'string' && rawDescription.trim() !== '' ? rawDescription.trim() : code;
  const rawPrice = f[C.fields.price.name];
  const price = typeof rawPrice === 'number' && Number.isFinite(rawPrice) ? rawPrice : 0;

  return {
    id: record.id,
    code,
    name,
    type: 'service',
    price,
    currency: 'PHP',
    imageUrl: null,
    active: f[C.fields.active.name] === ACTIVE_STATUS,
  };
}
