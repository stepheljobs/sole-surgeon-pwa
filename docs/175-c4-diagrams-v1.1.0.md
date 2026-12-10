# C4 Architecture Diagrams v1.1.0

**Project:** SoleSurgeon
**Version:** v1.1.0
**Previous Version:** v1.0.0
**Date:** 2026-12-09

This document describes the architecture of the **Sales Module**: an order-taking PWA, a Hono.js proxy that holds the Airtable API key, and the client's existing Airtable base as the only source of truth. It replaces the v1.0.0 diagrams, which covered the hub, tagging, payments, notifications and a second database; those are deferred.

---

## Level 1: System Context

```mermaid
graph TB
  classDef person fill:#c7d2fe,stroke:#4f46e5,stroke-width:2px,color:#1e1b4b;
  classDef system fill:#bfdbfe,stroke:#2563eb,stroke-width:2px,color:#1e3a8a;
  classDef external fill:#e2e8f0,stroke:#64748b,stroke-width:2px,color:#1e293b;

  customer(["<b>Customer</b><br/>Orders cleaning services and products from a phone"]):::person
  staff(["<b>Counter Staff</b><br/>Fills in the same form for walk-in customers"]):::person
  owner(["<b>Owner / Operations</b><br/>Manages catalog, prices and orders in Airtable"]):::person

  sales["<b>Sales Module</b><br/>PWA order form and Airtable proxy"]:::system

  airtable["<b>Airtable</b><br/>Existing base. Source of truth and only database"]:::external
  turnstile["<b>Cloudflare Turnstile</b><br/>Bot check on order submit"]:::external

  customer -- "Browses catalog, builds order, submits (HTTPS)" --> sales
  staff -- "Takes orders on a phone or tablet (HTTPS)" --> sales
  sales -- "Reads catalog, writes orders (Airtable Web API, secret token)" --> airtable
  sales -- "Verifies submit token" --> turnstile
  owner -- "Edits catalog and works orders directly" --> airtable
```

### Context Narrative

The Sales Module is the only part of the system customers touch. Owners and staff continue to work inside Airtable: they edit products, services and prices there, and they see submitted orders there. The module does not sync data to anywhere else, because nothing else stores data.

---

## Level 2: Container Diagram

```mermaid
graph TB
  classDef container fill:#99f6e4,stroke:#0d9488,stroke-width:2px,color:#134e4a;
  classDef database fill:#fde68a,stroke:#b45309,stroke-width:2px,color:#713f12;
  classDef external fill:#e2e8f0,stroke:#64748b,stroke-width:2px,color:#1e293b;

  user(["Customer or staff"])

  subgraph Browser ["User device"]
    pwa["<b>Sales PWA</b><br/>React + Vite SPA<br/>catalog, cart, order form"]:::container
    sw["<b>Service Worker</b><br/>app shell and image caching"]:::container
    local[("<b>localStorage</b><br/>cart and typed details")]:::database
  end

  subgraph Cloudflare ["Cloudflare"]
    pages["<b>Cloudflare Pages</b><br/>static PWA assets"]:::container
    worker["<b>Hono.js Worker</b><br/>Airtable proxy<br/>holds AIRTABLE_TOKEN secret"]:::container
    cache[("<b>Edge cache</b><br/>catalog, about 60 s")]:::database
  end

  airtable[("<b>Airtable base</b><br/>Catalog, Customers, Orders, Order Items")]:::external
  turnstile["Cloudflare Turnstile"]:::external

  user --> pwa
  pages -- "serves" --> pwa
  pwa --> sw
  pwa --> local
  pwa -- "GET /catalog, POST /orders" --> worker
  worker --> cache
  worker -- "verify" --> turnstile
  worker -- "REST, rate limited to 5 req/s" --> airtable
```

### Container Responsibilities

| Container | Responsibility |
|-----------|----------------|
| Sales PWA | Renders the form, search, cart and total preview; validates input; stores the in-progress order on the device; submits the order. |
| Service Worker | Precaches the app shell; caches product photos and the last catalog response so the form opens fast on a weak connection. |
| Hono.js Worker | Only component that knows the Airtable token. Reads and maps the catalog, validates orders, recomputes totals, finds or creates customers, writes orders and line items, applies rate limits, returns safe errors. |
| Edge cache | Short-lived cache of the catalog. Holds no business data that is not also in Airtable. |
| Airtable base | The system of record for catalog, customers and orders. |

---

## Level 3: Component Diagram (Hono.js Worker)

```mermaid
graph LR
  classDef comp fill:#99f6e4,stroke:#0d9488,stroke-width:2px,color:#134e4a;
  classDef external fill:#e2e8f0,stroke:#64748b,stroke-width:2px,color:#1e293b;

  req["Incoming request"]
  mw["<b>Middleware</b><br/>CORS, rate limit, request ID, error mapper"]:::comp
  catalogRoute["<b>Catalog route</b><br/>GET /catalog"]:::comp
  orderRoute["<b>Orders route</b><br/>POST /orders"]:::comp
  bot["<b>Bot check</b><br/>Turnstile verify"]:::comp
  pricing["<b>Pricing service</b><br/>recompute total from catalog"]:::comp
  customerSvc["<b>Customer service</b><br/>match by phone or email, or create"]:::comp
  orderSvc["<b>Order service</b><br/>idempotency check, create order and items"]:::comp
  at["<b>Airtable client</b><br/>typed fetch, paging, batching of 10, 429 backoff, field mapping"]:::comp
  airtable["Airtable"]:::external

  req --> mw
  mw --> catalogRoute
  mw --> orderRoute
  orderRoute --> bot
  orderRoute --> pricing
  orderRoute --> customerSvc
  orderRoute --> orderSvc
  catalogRoute --> at
  pricing --> at
  customerSvc --> at
  orderSvc --> at
  at --> airtable
```

### Component Details

| Component | Details |
|-----------|---------|
| Middleware | Allows only the PWA origin; limits requests per IP; attaches a request ID; converts thrown errors into the standard error format and strips any Airtable internals. |
| Airtable client | The only module that reads `AIRTABLE_TOKEN`. Maps Airtable field names to the API contract in one place, so a renamed field is a one-file change. |
| Pricing service | Loads the active catalog (from cache when fresh), checks each item, computes line totals and the total, and compares with the client's displayed total. |
| Order service | Looks up the idempotency key, creates the order, then creates line items in batches of 10. |

---

## Data Flow Descriptions

### Flow 1: Load the order form

1. The customer opens the link or installed app. Cloudflare Pages serves the app shell.
2. The PWA calls `GET /catalog`. The Worker returns the cached catalog or reads it from Airtable, maps it, caches it, and responds.
3. The PWA shows items with photo, name and price. Search filters the list in the browser.

### Flow 2: Submit an order

```mermaid
sequenceDiagram
  participant U as Customer
  participant P as Sales PWA
  participant W as Hono Worker
  participant T as Turnstile
  participant A as Airtable

  U->>P: Add items, enter name, phone, email, notes
  P->>P: Validate, show total
  U->>P: Tap Submit
  P->>W: POST /orders (items, customer, token, idempotencyKey)
  W->>T: Verify token
  W->>A: Read catalog prices (or cache)
  W->>W: Recompute total
  alt total differs from what customer saw
    W-->>P: 409 PRICE_CHANGED with new total
  else total matches
    W->>A: Find or create customer
    W->>A: Create order
    W->>A: Create order items (batched)
    W-->>P: 201 order reference and total
    P-->>U: Confirmation screen
  end
```

### Flow 3: Owner changes a price

The owner edits the price in Airtable. Within about 60 seconds the edge cache expires, and the next catalog read returns the new price. No deployment is needed.

---

## Architecture Notes & Decisions

- **The Airtable key never leaves the Worker.** It is a Wrangler secret, scoped to the one base with read and write record scopes only.
- **One source of truth.** There is no D1, no sync queue, and no reconciliation. The only cache is the catalog read cache, which is safe to lose.
- **Server-authoritative pricing.** The browser never decides a price.
- **Failure behaviour.** If Airtable fails, the Worker returns a 502 with a retryable code; the PWA keeps the cart and customer details and lets the user retry with the same idempotency key.
- **Deferred.** Hub tracking, tagging, defect mapping, payments and notifications are out of this architecture and will get their own diagrams when they return.

---

*Generated by AIDA — AI Dev Agency*
