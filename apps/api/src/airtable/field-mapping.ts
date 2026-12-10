/**
 * Field mapping: the ONE file that knows the real Airtable table and field names.
 *
 * If the owner renames a table or field in Airtable, change the string here and nothing else.
 * Names below are PROPOSED from the order form (docs/375-database-schema-v1.1.0.md) until the
 * owner confirms them against the real base (story 107-004).
 *
 * `kind` is the Airtable field type the Worker expects. It is checked against live data by
 * verify-mapping.ts, and against every record by map-catalog.ts.
 */

export type FieldKind =
  | 'text' // single line text, long text, email, phone, single select, date-time (JSON string)
  | 'number' // number, currency, rating (JSON number)
  | 'checkbox' // JSON boolean (Airtable omits unchecked boxes)
  | 'attachment' // array of { url, ... }
  | 'link' // array of record IDs
  | 'scalar'; // text or number: formula, autonumber, or "single line text or autonumber"

export interface FieldSpec {
  /** Exact Airtable field name. */
  readonly name: string;
  readonly kind: FieldKind;
  /** The base may legitimately lack this field; verification skips it. */
  readonly optional?: boolean;
}

export interface TableSpec {
  /** Exact Airtable table name. */
  readonly table: string;
  readonly fields: Readonly<Record<string, FieldSpec>>;
}

export const AIRTABLE_MAPPING = {
  catalog: {
    table: 'Catalog',
    fields: {
      code: { name: 'Code', kind: 'scalar' },
      name: { name: 'Name', kind: 'text' },
      type: { name: 'Type', kind: 'text' },
      price: { name: 'Price', kind: 'number' },
      photo: { name: 'Photo', kind: 'attachment' },
      description: { name: 'Description', kind: 'text', optional: true },
      active: { name: 'Active', kind: 'checkbox' },
      sortOrder: { name: 'Sort Order', kind: 'number', optional: true },
    },
  },
  customers: {
    table: 'Customers',
    fields: {
      fullName: { name: 'Full Name', kind: 'text' },
      phone: { name: 'Phone', kind: 'text' },
      email: { name: 'Email', kind: 'text' },
      notes: { name: 'Notes', kind: 'text' },
    },
  },
  orders: {
    table: 'Orders',
    fields: {
      reference: { name: 'Reference', kind: 'scalar', optional: true },
      customer: { name: 'Customer', kind: 'link' },
      items: { name: 'Items', kind: 'link' },
      total: { name: 'Total', kind: 'number' },
      customerNotes: { name: 'Customer Notes', kind: 'text' },
      status: { name: 'Status', kind: 'text' },
      source: { name: 'Source', kind: 'text' },
      idempotencyKey: { name: 'Idempotency Key', kind: 'text' },
    },
  },
  // Decision (107-004): line items live in a separate Order Items table, as in the schema doc.
  orderItems: {
    table: 'Order Items',
    fields: {
      order: { name: 'Order', kind: 'link' },
      catalogItem: { name: 'Catalog Item', kind: 'link' },
      nameSnapshot: { name: 'Name Snapshot', kind: 'text' },
      quantity: { name: 'Quantity', kind: 'number' },
      unitPrice: { name: 'Unit Price', kind: 'number' },
      lineTotal: { name: 'Line Total', kind: 'number' },
    },
  },
} as const satisfies Record<string, TableSpec>;

export type MappingKey = keyof typeof AIRTABLE_MAPPING;

/** Thrown when the mapping names a table or field the base does not have, or a value has the wrong type. */
export class MappingError extends Error {
  readonly table: string;
  readonly field: string | null;

  constructor(message: string, table: string, field: string | null) {
    super(message);
    this.name = 'MappingError';
    this.table = table;
    this.field = field;
  }
}

/** Returns true if a JSON value from Airtable is acceptable for the declared kind. */
export function valueMatchesKind(value: unknown, kind: FieldKind): boolean {
  switch (kind) {
    case 'text':
      return typeof value === 'string';
    case 'number':
      return typeof value === 'number' && Number.isFinite(value);
    case 'checkbox':
      return typeof value === 'boolean';
    case 'attachment':
      return Array.isArray(value) && value.every((v) => typeof v === 'object' && v !== null && typeof (v as { url?: unknown }).url === 'string');
    case 'link':
      return Array.isArray(value) && value.every((v) => typeof v === 'string');
    case 'scalar':
      return typeof value === 'string' || (typeof value === 'number' && Number.isFinite(value));
  }
}

/** Validates the present fields of one record against a table spec. Absent fields are fine: Airtable omits empty cells. */
export function assertRecordFields(spec: TableSpec, fields: Record<string, unknown>): void {
  for (const field of Object.values(spec.fields) as FieldSpec[]) {
    const value = fields[field.name];
    if (value === undefined || value === null) continue;
    if (!valueMatchesKind(value, field.kind)) {
      throw new MappingError(
        `Airtable field "${field.name}" in table "${spec.table}" has the wrong type: expected ${field.kind}, got ${describe(value)}`,
        spec.table,
        field.name,
      );
    }
  }
}

function describe(value: unknown): string {
  if (Array.isArray(value)) return 'array';
  return typeof value;
}
