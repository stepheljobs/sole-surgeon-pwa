/**
 * Field mapping: the ONE file that knows the real Airtable table and field names.
 *
 * If the owner renames a table or field in Airtable, change the string here and nothing else.
 *
 * The names below were CONFIRMED against the live base "Sales Base" (appvkyZl3KEdlzKru) on
 * 2026-12-14 for story 107-004, reading the base schema through the Airtable Meta API. They replace
 * the proposed Catalog / Customers / Orders / Order Items names from the order form.
 *
 * Confirmed mapping (proposed name -> real table):
 *   Catalog     -> "Services"          (tbl6hSzdVeMrUWqP2)  services only; no products table exists
 *   Customers   -> "v2 Customer Info"  (tblgI02RNUGeJyHUr)
 *   Orders      -> "CX-JO Info"        (tblDoIxEGXX13F1Vt)
 *   Order Items -> "JO Detailed"       (tblL5HynW5oo5Bg1I)  one record per shoe pair
 *
 * Two fields the module writes do not exist in the base yet and are added by hand in Airtable
 * (story 107-004): "Source" and "Idempotency Key" on "CX-JO Info". They stay REQUIRED here on
 * purpose: the startup check then names them until they are added, instead of letting a write fail.
 *
 * `kind` is the Airtable field type the Worker expects. It is checked against live data by
 * verify-mapping.ts, against every record by map-catalog.ts, and against the recorded base schema
 * in test/mapping.test.ts.
 */

export type FieldKind =
  | 'text' // single line text, long text, email, phone, single select, date-time (JSON string)
  | 'number' // number, currency, rating, autonumber (JSON number)
  | 'checkbox' // JSON boolean (Airtable omits unchecked boxes)
  | 'attachment' // array of { url, ... }
  | 'link' // array of record IDs
  | 'textList' // multiple selects, lookups (array of strings)
  | 'scalar'; // text or number: formula, autonumber, or a text/select whose JSON type varies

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
  // Services, not "Catalog": the base sells services only (products live nowhere in this base).
  // There is no photo field, so the API contract's imageUrl is always null for now.
  catalog: {
    table: 'Services',
    fields: {
      code: { name: 'SKU', kind: 'text' },
      // Add-ons such as "Sole Protector" have no description; the mapper falls back to the SKU.
      name: { name: 'Service Description', kind: 'text', optional: true },
      // Add-ons such as "Sole Protector" have no retail price; the mapper falls back to 0.
      price: { name: 'Retail Price', kind: 'number', optional: true },
      category: { name: 'Service Category', kind: 'text', optional: true },
      // "Primary" vs "Add-on": the only product/service-like distinction the base has.
      addOn: { name: 'Primary or Add-on Service', kind: 'textList', optional: true },
      turnaround: { name: 'Turnaround Time', kind: 'text', optional: true },
      active: { name: 'Active Status', kind: 'text' },
    },
  },
  customers: {
    table: 'v2 Customer Info',
    fields: {
      firstName: { name: 'First Name', kind: 'text' },
      lastName: { name: 'Last Name', kind: 'text', optional: true },
      // The form's "phone number" and the module's primary match key.
      phone: { name: 'Mobile Phone', kind: 'text' },
      email: { name: 'Email', kind: 'text', optional: true },
      // Computed by Airtable from First + Last Name; read-only.
      fullName: { name: 'Customer', kind: 'scalar', optional: true },
    },
  },
  orders: {
    table: 'CX-JO Info',
    fields: {
      // Formula, read-only: the human-readable order number returned as `reference`.
      reference: { name: 'Job Order ID', kind: 'scalar' },
      customer: { name: 'v2 Customer ID', kind: 'link' },
      // The reverse link: JO Detailed is the line-item table.
      items: { name: 'JO Detailed', kind: 'link' },
      // What the website form already writes; kept so PWA orders look like form orders.
      subtotal: { name: 'Subtotal Bill_Website', kind: 'number', optional: true },
      // Formula, read-only: the bill Airtable computes from the line items.
      total: { name: 'Total Bill_Website', kind: 'scalar', optional: true },
      notes: { name: 'Order Notes', kind: 'text', optional: true },
      websitePhone: { name: 'Website Phone', kind: 'text', optional: true },
      receivingMethod: { name: 'Receiving Method', kind: 'text', optional: true },
      branch: { name: 'Branch', kind: 'text', optional: true },
      // Added by hand in Airtable for story 107-004; required so the check names them while missing.
      source: { name: 'Source', kind: 'text' },
      idempotencyKey: { name: 'Idempotency Key', kind: 'text' },
    },
  },
  // Decision (107-004, confirmed by the owner): one JO Detailed record per shoe pair.
  // Quantity 2 writes two records, so each pair gets its own production status and due date.
  orderItems: {
    table: 'JO Detailed',
    fields: {
      order: { name: 'Job Order ID', kind: 'link' },
      service: { name: 'Service', kind: 'link' },
      // Single select Open | Credit | Cancelled | Refunded | Closed | Returned; new pairs are Open.
      status: { name: 'Order Status_Shoe Level', kind: 'text', optional: true },
    },
  },
} as const satisfies Record<string, TableSpec>;

export type MappingKey = keyof typeof AIRTABLE_MAPPING;

/**
 * Fields the module writes that the base does not have yet; the owner adds them by hand in
 * Airtable (story 107-004). They stay REQUIRED in the mapping and in the startup check, so the
 * Worker names them instead of failing a write. The recorded-schema test allows exactly these to
 * be absent; the live check against the development base does not.
 */
export const FIELDS_PENDING_ADDITION: readonly string[] = ['CX-JO Info.Source', 'CX-JO Info.Idempotency Key'];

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
    case 'textList':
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
