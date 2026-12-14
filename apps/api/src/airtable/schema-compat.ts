import type { FieldKind } from './field-mapping';

/**
 * Which JSON value an Airtable field type returns, expressed as the mapping `kind` that can read it.
 * Used by test/mapping.test.ts (against a recorded base schema) and by scripts/check-base.mjs
 * (against a live base), so a mapping that names a real field with a wrong kind is caught.
 */
const KINDS_BY_AIRTABLE_TYPE: Record<string, readonly FieldKind[]> = {
  singleLineText: ['text', 'scalar'],
  multilineText: ['text', 'scalar'],
  richText: ['text', 'scalar'],
  email: ['text', 'scalar'],
  phoneNumber: ['text', 'scalar'],
  url: ['text', 'scalar'],
  singleSelect: ['text', 'scalar'],
  date: ['text', 'scalar'],
  dateTime: ['text', 'scalar'],
  createdTime: ['text', 'scalar'],
  lastModifiedTime: ['text', 'scalar'],
  autoNumber: ['number', 'scalar'],
  number: ['number', 'scalar'],
  currency: ['number', 'scalar'],
  percent: ['number', 'scalar'],
  rating: ['number', 'scalar'],
  duration: ['number', 'scalar'],
  count: ['number', 'scalar'],
  checkbox: ['checkbox'],
  multipleAttachments: ['attachment'],
  multipleRecordLinks: ['link'],
  multipleSelects: ['textList', 'scalar'],
  multipleLookupValues: ['textList', 'scalar'],
  // A formula's or rollup's result type is not in the schema; only the live value can be checked.
  formula: ['text', 'number', 'scalar', 'textList', 'link', 'attachment', 'checkbox'],
  rollup: ['text', 'number', 'scalar', 'textList', 'link', 'attachment', 'checkbox'],
};

/** True when a value of `airtableType` can be read by a mapping field declared as `kind`. */
export function kindCompatibleWithAirtableType(kind: FieldKind, airtableType: string): boolean {
  return (KINDS_BY_AIRTABLE_TYPE[airtableType] ?? []).includes(kind);
}
