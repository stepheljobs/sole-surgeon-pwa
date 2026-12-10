# Tech Stacks v1.1.0

**Project:** SoleSurgeon
**Version:** v1.1.0
**Previous Version:** v1.0.0
**Date:** 2026-12-09

> v1.1.0 re-scopes the stack to the Sales Module: a PWA order form plus a stateless Hono.js proxy that holds the Airtable API key. Airtable is the only database. Cloudflare D1, R2, Supabase, Twilio and payment gateways from v1.0.0 are removed from the active stack (see ADR-003).

## Frontend

| Technology | Version | Justification |
|-----------|---------|---------------|
| Framework | React 18 with Vite 6 (single-page app) | The product is one form flow with no server rendering need. A static SPA is the smallest, fastest thing that works, and deploys to Cloudflare Pages with no server. |
| Language | TypeScript 5.6 | Shared types with the backend for catalog items, order payloads and error shapes. |
| Styling | Tailwind CSS 3.4 | Design tokens for the Sole Surgeon look (indigo header, black logo banner, green prices) with small bundle size. |
| Server State | TanStack Query v5 | Fetches and caches the catalog; handles loading, error and retry states. |
| Form State | React Hook Form 7 with Zod 3.23 | Validates customer information and the order in the browser using the same schema the backend uses. |
| Order State | Zustand v5 persisted to localStorage | Keeps the cart and typed customer details on the device, so a reload or dropped connection does not lose the order. |
| Internationalization | i18next | Powers the language selector shown in the form header. |
| PWA | vite-plugin-pwa (Workbox) | Manifest, install prompt, app-shell precaching and runtime caching of the catalog and product photos. |

## Backend

| Technology | Version | Justification |
|-----------|---------|---------------|
| Framework | Hono v4.6 | Small, standards-based framework that runs natively on Cloudflare Workers; typed RPC client shared with the PWA. |
| Runtime | Cloudflare Workers (workerd) | Edge runtime with secret bindings, so the Airtable key is stored as a Worker secret and never reaches the browser. |
| Validation | Zod 3.23 | Validates every request body and every Airtable response before use. |
| Airtable Access | Direct REST calls via fetch (Airtable Web API v0) with a thin typed client | Fewer dependencies than the Airtable SDK, which targets Node. Handles pagination, batching of 10 records and 429 backoff. |
| Abuse Protection | Cloudflare Turnstile and Workers rate limiting | The order endpoint is public; this blocks bots and floods without a login. |
| Authentication | None for customers (public form) | Anything beyond the public form is out of scope for this release. |

## Database

| Technology | Version | Justification |
|-----------|---------|---------------|
| System of record | Existing Sole Surgeon Airtable base (Web API v0) | The single source of truth and the only database. Staff keep managing products, prices and orders in Airtable. |
| Edge cache | Cloudflare Cache API (or Workers KV) | Caches the catalog read for about 60 seconds to stay under Airtable's 5 requests per second limit. This is a cache, not a database: it can be emptied at any time with no data loss. |

## Testing Tools

| Layer | Tool | Justification |
|-------|------|---------------|
| Unit (FE) | Vitest and React Testing Library | Cart math, form validation, catalog search. |
| Unit (BE) | Vitest with @cloudflare/vitest-pool-workers | Runs Hono routes in a faithful Workers environment. |
| Integration | Vitest with Mock Service Worker | Simulates Airtable responses, including 422, 429 and expired attachment URLs. |
| E2E | Playwright (Chromium and Mobile Safari viewports) | Full order journey: pick items, fill details, see total, submit. |
| Contract | Hono RPC types and Zod schemas shared in one package | Prevents drift between PWA and backend. |

## DevOps & Infrastructure

| Area | Technology | Justification |
|------|-----------|---------------|
| Hosting (PWA) | Cloudflare Pages | Static hosting with preview deployments per branch. |
| Hosting (API) | Cloudflare Workers | Same platform as the PWA, one account, one bill. |
| Secrets | Wrangler secrets (`AIRTABLE_TOKEN`, `AIRTABLE_BASE_ID`, `TURNSTILE_SECRET`) | Keeps credentials out of source control and out of the browser. |
| Config | `wrangler.jsonc` | Declarative bindings and environment variables. |
| CI/CD | GitHub Actions | Lint, typecheck, unit tests, Playwright smoke test, deploy. |
| Monitoring | Cloudflare Web Analytics and Workers logs | Request errors, Airtable failure rate and latency. |

## Third-Party Services

| Service | Purpose | Notes |
|---------|---------|-------|
| Airtable Web API | Catalog reads and order writes | Called only from the Worker. Scoped personal access token with access to the one base, and only the scopes it needs (read records, write records). |
| Cloudflare Turnstile | Bot protection on submit | Free; invisible challenge. |

## SLA Requirements

| Metric | Target | Notes |
|--------|--------|-------|
| Catalog read p95 | under 300 ms | Served from edge cache; cold read goes to Airtable. |
| Order submit p95 | under 1.5 s | Includes the Airtable writes. |
| Uptime | 99.9% | Cloudflare edge; Airtable availability is the limiting dependency. |
| Error rate | under 0.5% | 5xx responses excluding Airtable-side outages. |

## Architecture Diagram

```mermaid
graph TD
    Customer["Customer or staff<br/>(phone browser / installed PWA)"]
    PWA["Sales Module PWA<br/>React + Vite, on Cloudflare Pages"]
    API["Hono.js proxy<br/>Cloudflare Worker<br/>holds Airtable API key"]
    Cache["Edge cache<br/>(catalog, about 60 s)"]
    Airtable[("Existing Airtable base<br/>source of truth")]
    Turnstile["Cloudflare Turnstile"]

    Customer --> PWA
    PWA -->|"GET /catalog"| API
    PWA -->|"POST /orders + Turnstile token"| API
    API --> Cache
    API -->|"verify token"| Turnstile
    API -->|"Airtable Web API (secret token)"| Airtable
```

## Technology Decisions & Justifications

### ADR-001: Installable PWA, built as a Vite single-page app

**Decision:** Build the Sales Module as a React and Vite SPA with a service worker, not as a Next.js app and not as a native app.

**Justification:**
- The product is a short, linear form. Server rendering adds cost without benefit.
- A PWA reaches customers by link or QR code with no app store, and staff can install it to a home screen.
- The cart is persisted on the device, so a flaky connection does not lose an order.

### ADR-002: Hono.js on Cloudflare Workers as the Airtable proxy

**Decision:** All Airtable access goes through a Hono.js Worker.

**Justification:**
- The Airtable API key is a secret that grants write access to the business's data; it cannot be shipped to a browser.
- The Worker is the right place to validate input, recompute totals from authoritative prices, rate limit, and translate Airtable's field names into a stable API for the PWA.
- Workers have no servers to maintain and give the PWA and API one deployment platform.

### ADR-003: Airtable is the only database (supersedes v1.0.0 ADR-003)

**Decision:** Remove Cloudflare D1, KV-as-store, and the two-way sync design. Keep Airtable as the single source of truth. Use a short-lived edge cache for catalog reads only.

**Justification:**
- The client already runs on Airtable and wants to keep it. A second database creates conflict, drift and reconciliation work that the Sales Module does not need.
- The orders the module creates are small (one order record plus its line items), well within Airtable's limits.
- The only real constraint, 5 requests per second per base, is addressed by caching reads and batching writes.

**Trade-offs:** if Airtable is down, order submission fails and the customer is asked to retry (the cart is preserved on the device). Accepted for this release.

### ADR-004: Prices are always recomputed on the server

**Decision:** The browser sends item identifiers and quantities only. The Worker reads current prices from Airtable and computes the total.

**Justification:** prevents a modified client from lowering a price, and guarantees the total the customer saw matches what is stored, because the preview total uses the same catalog data.

### ADR-005: Shared types and schemas

**Decision:** One TypeScript package holds Zod schemas and types for the catalog item, order request and error response, used by both the PWA and the Worker.

**Justification:** a change to the contract fails the build on whichever side was not updated.

---
*Generated by AIDA — AI Dev Agency*
