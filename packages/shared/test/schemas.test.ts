import { describe, expect, it } from 'vitest';
import {
  catalogItemSchema,
  errorResponseSchema,
  normalizePhone,
  orderRequestSchema,
  orderResponseSchema,
} from '../src';

const sampleOrder = {
  customer: {
    fullName: 'Paolo Reyes',
    phone: '0917 123 4567',
    email: 'paolo@example.com',
    notes: 'Suede, please be gentle',
  },
  items: [
    { itemId: 'recEssential01', quantity: 2 },
    { itemId: 'recDeepClean02', quantity: 1 },
  ],
  clientTotal: 1697,
  turnstileToken: '0.abc',
  idempotencyKey: 'b1c8f0f4-0d1b-4e77-9d41-1f0f7d6a52e1',
  language: 'en',
};

describe('normalizePhone', () => {
  it.each([
    ['0917 123 4567', '+639171234567'],
    ['+63 917 123 4567', '+639171234567'],
    ['639171234567', '+639171234567'],
    ['+1 (415) 555-0100', '+14155550100'],
  ])('normalizes %s', (input, expected) => {
    expect(normalizePhone(input)).toBe(expected);
  });
});

describe('orderRequestSchema', () => {
  it('accepts the sample order from the API contract and normalizes the phone', () => {
    const parsed = orderRequestSchema.parse(sampleOrder);
    expect(parsed.customer.phone).toBe('+639171234567');
    expect(parsed.language).toBe('en');
  });

  it('rejects an invalid phone number', () => {
    const result = orderRequestSchema.safeParse({ ...sampleOrder, customer: { ...sampleOrder.customer, phone: '12' } });
    expect(result.success).toBe(false);
  });

  it('rejects quantity 0, quantity 100 and an empty item list', () => {
    expect(orderRequestSchema.safeParse({ ...sampleOrder, items: [{ itemId: 'a', quantity: 0 }] }).success).toBe(false);
    expect(orderRequestSchema.safeParse({ ...sampleOrder, items: [{ itemId: 'a', quantity: 100 }] }).success).toBe(false);
    expect(orderRequestSchema.safeParse({ ...sampleOrder, items: [] }).success).toBe(false);
  });

  it('rejects more than 50 line items', () => {
    const items = Array.from({ length: 51 }, (_, i) => ({ itemId: `rec${i}`, quantity: 1 }));
    expect(orderRequestSchema.safeParse({ ...sampleOrder, items }).success).toBe(false);
  });
});

describe('response schemas', () => {
  it('validates a catalog item with and without a photo', () => {
    const base = { id: 'rec1', code: 'SVC-001', name: 'Essential Cleaning', type: 'service', price: 499, currency: 'PHP', active: true };
    expect(catalogItemSchema.safeParse({ ...base, imageUrl: 'https://dl.airtable.com/x.jpg' }).success).toBe(true);
    expect(catalogItemSchema.safeParse({ ...base, imageUrl: null }).success).toBe(true);
  });

  it('validates the order response and the error format', () => {
    expect(
      orderResponseSchema.safeParse({
        orderId: 'recOrder123',
        reference: 'SS-20261209-0042',
        total: 998,
        currency: 'PHP',
        items: [{ itemId: 'recEssential01', name: 'Essential Cleaning', quantity: 2, unitPrice: 499, lineTotal: 998 }],
        createdAt: '2026-12-09T08:05:11Z',
      }).success,
    ).toBe(true);
    expect(
      errorResponseSchema.safeParse({ error: { code: 'VALIDATION_FAILED', message: 'bad', requestId: 'req_1' } }).success,
    ).toBe(true);
  });
});
