import type { CatalogItem } from '@solesurgeon/shared';
import { AIRTABLE_MAPPING, MappingError, assertRecordFields } from './field-mapping';

export interface AirtableRecord {
  id: string;
  createdTime?: string;
  fields: Record<string, unknown>;
}

const C = AIRTABLE_MAPPING.catalog;

/**
 * Maps one raw Airtable Catalog record to the API contract's catalog item.
 * Throws MappingError (naming the field) for a wrong-typed or unexpected value, never raw Airtable text.
 */
export function mapCatalogRecord(record: AirtableRecord): CatalogItem {
  assertRecordFields(C, record.fields);
  const f = record.fields;

  const rawType = f[C.fields.type.name];
  const type = typeof rawType === 'string' ? rawType.trim().toLowerCase() : '';
  if (type !== 'product' && type !== 'service') {
    throw new MappingError(
      `Airtable field "${C.fields.type.name}" in table "${C.table}" must be "Product" or "Service"`,
      C.table,
      C.fields.type.name,
    );
  }

  const attachments = f[C.fields.photo.name] as Array<{ url: string }> | undefined;
  const description = f[C.fields.description.name];

  return {
    id: record.id,
    code: String(f[C.fields.code.name] ?? ''),
    name: String(f[C.fields.name.name] ?? ''),
    type,
    price: Number(f[C.fields.price.name] ?? 0),
    currency: 'PHP',
    imageUrl: attachments?.[0]?.url ?? null,
    ...(typeof description === 'string' && description !== '' ? { description } : {}),
    active: f[C.fields.active.name] === true,
  };
}
