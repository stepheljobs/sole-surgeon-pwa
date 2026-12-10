# API Contract v1.1.1

**Project:** SoleSurgeon
**Version:** v1.1.1
**Previous Version:** v1.1.0
**Date:** 2026-12-10

## Overview

- **Base URL:** `http://localhost:8787/api/v1` (dev) / `https://api.<sole-surgeon-domain>/api/v1` (prod, to be set)
- **Protocol:** REST over HTTPS
- **Format:** JSON (`Content-Type: application/json`)
- **Versioning:** URL prefix `/v1/`
- **Purpose:** a proxy in front of the existing Airtable base. The Airtable API key is held only by the Worker; no endpoint returns it and no browser ever sends it.
- **CORS:** only the Sales Module PWA origin is allowed.

## Authentication

There is no customer login. The public order endpoint is protected by a Cloudflare Turnstile token and rate limiting.

| Endpoint | Protection |
|----------|-----------|
| `GET /catalog`, `GET /catalog/:id` | Rate limited per IP. No token. |
| `POST /orders` | Turnstile token required in the body; rate limited per IP and per phone number. |
| `GET /health` | Open. |

## Endpoints

### Catalog

#### GET `/catalog`

Returns every active product and service, read from Airtable (cached at the edge for about 60 seconds).

Query parameters:

| Param | Description |
|-------|-------------|
| `q` | Optional search text, matched against item ID and name (case-insensitive). |
| `type` | Optional filter: `product` or `service`. |

Response 200:

```json
{
  "items": [
    {
      "id": "recEssential01",
      "code": "SVC-001",
      "name": "Essential Cleaning",
      "type": "service",
      "price": 499,
      "currency": "PHP",
      "imageUrl": "https://dl.airtable.com/.attachments/...",
      "description": "Optional text",
      "active": true
    }
  ],
  "cachedAt": "2026-12-09T08:00:00Z"
}
```

`id` is the Airtable record ID. `code` is the human-readable ID the search box matches on. Fields shown above are the proposed contract; the mapping from real Airtable field names is in the database schema doc.

#### GET `/catalog/:id`

Returns a single item. 404 if it does not exist or is inactive.

### Orders

#### POST `/orders`

Creates an order in Airtable: one customer lookup or create, one order record, and its line items.

Request:

```json
{
  "customer": {
    "fullName": "Paolo Reyes",
    "phone": "+639171234567",
    "email": "paolo@example.com",
    "notes": "Suede, please be gentle"
  },
  "items": [
    { "itemId": "recEssential01", "quantity": 2 },
    { "itemId": "recDeepClean02", "quantity": 1 }
  ],
  "clientTotal": 1697,
  "turnstileToken": "0.abc...",
  "idempotencyKey": "b1c8f0f4-0d1b-4e77-9d41-1f0f7d6a52e1",
  "language": "en"
}
```

Validation rules:

| Field | Rule |
|-------|------|
| `customer.fullName` | Required, 2 to 120 characters. |
| `customer.phone` | Required, normalized to E.164; Philippine numbers (09xx, +639xx) accepted. |
| `customer.email` | Optional, valid email. |
| `customer.notes` | Optional, up to 1000 characters. |
| `items` | 1 to 50 entries; `quantity` is an integer from 1 to 99; every `itemId` must be an active catalog item. |
| `clientTotal` | Optional. The total the customer saw. If it differs from the server total, the order is rejected with `PRICE_CHANGED` so the customer can review the new price. |
| `idempotencyKey` | Required. A repeat of the same key within 24 hours returns the original response instead of creating a duplicate order. |

Response 201:

```json
{
  "orderId": "recOrder123",
  "reference": "SS-20261209-0042",
  "total": 1697,
  "currency": "PHP",
  "items": [
    { "itemId": "recEssential01", "name": "Essential Cleaning", "quantity": 2, "unitPrice": 499, "lineTotal": 998 },
    { "itemId": "recDeepClean02", "name": "Surgical Deep Clean", "quantity": 1, "unitPrice": 699, "lineTotal": 699 }
  ],
  "createdAt": "2026-12-09T08:05:11Z"
}
```

Idempotency note: the Worker holds no database, so the key is written to the Airtable order record (an "Idempotency Key" field) and looked up before creating; see schema doc.

### Health

#### GET `/health`

Response 200: `{ "status": "ok", "airtable": "reachable" | "unreachable" }`.

The route always answers 200 while the Worker is running. `airtable` is `reachable` when a one-record read of the Catalog table succeeds within 2 seconds, otherwise `unreachable`. Every response from every route carries an `X-Request-Id` header (`req_` followed by 32 hex characters) that matches `error.requestId` on error bodies. CORS allows only the configured PWA origin.

## Error Response Format

```json
{
  "error": {
    "code": "VALIDATION_FAILED",
    "message": "Phone number is not valid",
    "fields": { "customer.phone": "Enter a valid phone number" },
    "requestId": "req_01H..."
  }
}
```

| HTTP | Code | Meaning |
|------|------|---------|
| 400 | `VALIDATION_FAILED` | Body failed schema validation. `fields` lists each problem. |
| 403 | `BOT_CHECK_FAILED` | Turnstile token missing or invalid. |
| 404 | `ITEM_NOT_FOUND` | An item does not exist or is inactive. |
| 404 | `NOT_FOUND` | The route does not exist. |
| 409 | `PRICE_CHANGED` | Server total differs from `clientTotal`. Response includes the new `total` and updated items. |
| 429 | `RATE_LIMITED` | Too many requests. `Retry-After` header is set. |
| 502 | `UPSTREAM_ERROR` | Airtable returned an error or was unreachable after retries. The cart is not lost; the client may retry with the same `idempotencyKey`. |
| 500 | `INTERNAL_ERROR` | Unexpected failure, or a server configuration problem (a missing setting or a mapped Airtable field that is missing or the wrong type; the message names the setting or field, never a value). |

Malformed JSON in a request body returns 400 `VALIDATION_FAILED` before any route logic runs. No response ever contains a stack trace.

The Airtable API key, base ID and raw Airtable error bodies are never included in any response.

## Pagination

The catalog is expected to be small (tens of items) and is returned in one response. The Worker pages through Airtable internally (100 records per page). If the catalog grows past a few hundred items, add `?cursor=` pagination.

## Rate Limits

| Route | Limit |
|-------|-------|
| `GET /catalog` | 60 requests per minute per IP |
| `POST /orders` | 5 per minute per IP, 10 per hour per phone number |

Outbound to Airtable: no more than 5 requests per second per base, enforced in the Worker with backoff on 429.

## Changelog

- **v1.1.1 (2026-12-10):** Added the `NOT_FOUND` error code, documented health route behavior, the `X-Request-Id` header, malformed-JSON handling and configuration errors, matching the Worker built in story 107-001. No endpoint shapes changed.
