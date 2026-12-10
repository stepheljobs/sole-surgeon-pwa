import { z } from 'zod';
import { isE164, normalizePhone } from './phone';

/** Error codes from docs/350-api-contract (v1.1.1). */
export const ERROR_CODES = [
  'VALIDATION_FAILED',
  'BOT_CHECK_FAILED',
  'ITEM_NOT_FOUND',
  'NOT_FOUND',
  'PRICE_CHANGED',
  'RATE_LIMITED',
  'UPSTREAM_ERROR',
  'SERVICE_UNAVAILABLE',
  'INTERNAL_ERROR',
] as const;

export const errorCodeSchema = z.enum(ERROR_CODES);

export const catalogItemSchema = z.object({
  id: z.string().min(1),
  code: z.string().min(1),
  name: z.string().min(1),
  type: z.enum(['product', 'service']),
  price: z.number().nonnegative(),
  currency: z.literal('PHP'),
  imageUrl: z.string().url().nullable(),
  description: z.string().optional(),
  active: z.boolean(),
});

export const catalogResponseSchema = z.object({
  items: z.array(catalogItemSchema),
  cachedAt: z.string(),
});

export const phoneSchema = z
  .string()
  .trim()
  .transform(normalizePhone)
  .refine(isE164, { message: 'Enter a valid phone number' });

export const customerSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  phone: phoneSchema,
  email: z.string().trim().email().optional(),
  notes: z.string().max(1000).optional(),
});

export const orderLineSchema = z.object({
  itemId: z.string().min(1),
  quantity: z.number().int().min(1).max(99),
});

export const orderRequestSchema = z.object({
  customer: customerSchema,
  items: z.array(orderLineSchema).min(1).max(50),
  clientTotal: z.number().nonnegative().optional(),
  turnstileToken: z.string().min(1),
  idempotencyKey: z.string().min(8).max(100),
  language: z.enum(['en', 'fil']).default('en'),
});

export const orderResponseSchema = z.object({
  orderId: z.string().min(1),
  reference: z.string().min(1),
  total: z.number().nonnegative(),
  currency: z.literal('PHP'),
  items: z.array(
    z.object({
      itemId: z.string().min(1),
      name: z.string().min(1),
      quantity: z.number().int().min(1),
      unitPrice: z.number().nonnegative(),
      lineTotal: z.number().nonnegative(),
    }),
  ),
  createdAt: z.string(),
});

export const errorResponseSchema = z.object({
  error: z.object({
    code: errorCodeSchema,
    message: z.string(),
    fields: z.record(z.string()).optional(),
    requestId: z.string(),
  }),
});

export const healthResponseSchema = z.object({
  status: z.literal('ok'),
  airtable: z.enum(['reachable', 'unreachable']),
});

export type ErrorCode = z.infer<typeof errorCodeSchema>;
export type CatalogItem = z.infer<typeof catalogItemSchema>;
export type CatalogResponse = z.infer<typeof catalogResponseSchema>;
export type Customer = z.infer<typeof customerSchema>;
export type OrderLine = z.infer<typeof orderLineSchema>;
export type OrderRequest = z.infer<typeof orderRequestSchema>;
export type OrderRequestInput = z.input<typeof orderRequestSchema>;
export type OrderResponse = z.infer<typeof orderResponseSchema>;
export type ErrorResponse = z.infer<typeof errorResponseSchema>;
export type HealthResponse = z.infer<typeof healthResponseSchema>;
