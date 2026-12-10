# Tech Stacks v1.0.0

**Project:** SoleSurgeon
**Version:** v1.0.0
**Date:** 2026-11-30

## Frontend

| Technology | Version | Justification |
|-----------|---------|---------------|
| Framework | Next.js 15.1 (App Router) | High-performance React framework supporting Progressive Web App (PWA) architecture, server components for fast landing/portal rendering, and client components for interactive counter intake. |
| Language | TypeScript 5.6 | End-to-end static typing, preventing runtime errors in pricing, pair counts, and defect metadata across counter intake and hub workflows. |
| Styling | Tailwind CSS 3.4 & shadcn/ui | Utility-first CSS engine delivering rapid design token implementation (Clinical Mint palette, DM Sans typography), zero-runtime overhead, and pre-built accessible Radix UI primitives. |
| State Management | TanStack Query v5 + Zustand v5 + Dexie.js 4.0 | TanStack Query manages asynchronous server state; Zustand coordinates fast in-memory counter intake sessions; Dexie.js wraps IndexedDB for offline mutation queues and local pair caching. |
| Routing | Next.js App Router | Structured layout hierarchies for segregated operational zones: counter POS (`/pos`), cleaning hub workstation (`/hub`), and public customer tracking (`/track/[id]`). |
| Build Tool | Turbopack & @serwist/next 9.0 | Sub-second local builds and optimized production bundling; Serwist provides modern Service Worker generation, precaching, and background sync runtime for offline resilience. |

## Backend

| Technology | Version | Justification |
|-----------|---------|---------------|
| Framework | Hono v4.6 | Lightweight, standards-compliant web framework optimized for Cloudflare Workers isolates; provides sub-millisecond cold starts, minimal bundle footprint (<20KB), and end-to-end typed RPC. |
| Language / Runtime | TypeScript 5.6 on Cloudflare Workers Runtime (workerd) | Edge execution runtime deployed across 300+ global locations, ensuring ultra-low latency for counter tablets and kiosks globally without server management. |
| Authentication | Supabase Auth (GoTrue) & JWT | Secure role-based access control (Kiosk Specialist, Hub Restorer, Operations Manager) using cryptographically signed JSON Web Tokens verified at the Cloudflare edge. |
| ORM / Query Builder | Airtable TypeScript SDK + Zod 3.23 | Strict schema validation layer interfacing with Airtable REST API; transforms external table records into strongly typed models with built-in rate-limit queuing. |

## Database

| Technology | Version | Justification |
|-----------|---------|---------------|
| Primary DB | Airtable (REST API v0) | Existing operational core database and collaborative spreadsheet UI utilized by atelier staff for operational tracking, customer profiles, order items, and cleaning logs. |
| Cache & Edge Queue | Cloudflare Workers KV & Cloudflare D1 | Workers KV caches static price books, service menus, and customer profiles with 60-second TTL; D1 (edge SQLite) provides transactional staging for offline mutation replay and idempotency logs. |
| Search | MiniSearch 7.1 & Cloudflare Workers KV Indexes | Lightweight client-side fuzzy search running inside the PWA for instant bag tag, customer phone, and order lookup even when disconnected; indexed edge lookup for server queries. |

## Testing Tools

| Layer | Tool | Version | Justification |
|-------|------|---------|---------------|
| Unit (FE) | Vitest & React Testing Library | 2.1 | Fast Vite-native test runner providing instant feedback for UI components, service price calculators, and condition map state. |
| Unit (BE) | Vitest with @cloudflare/vitest-pool-workers | 2.1 | Executes backend Hono unit tests inside an accurate Miniflare simulation of the real Cloudflare Workers environment. |
| Integration | Vitest & Mock Service Worker (MSW) | 2.6 | Intercepts HTTP calls to Airtable, Cloudflare R2, and payment gateways, testing edge retry logic, rate limit handling, and sync reconciliation. |
| E2E | Playwright | 1.49 | Automates complete user journeys across Chromium and Mobile Safari viewports, testing camera intake, signature capture, and offline service worker disconnection. |
| API Testing | Hono Client Test Utilities (`app.request()`) | 4.6 | Enables headless, in-memory HTTP verification of Hono routes, middleware pipelines, and Zod input validation schemas without network overhead. |

## DevOps & Infrastructure

| Area | Technology | Justification |
|------|-----------|---------------|
| Cloud Provider | Cloudflare (Pages, Workers, KV, D1, R2) | Unified, serverless edge platform offering zero-egress photo storage, global content distribution, edge compute, and integrated security with minimal operational burden. |
| Containers | Docker & Dev Containers (Node.js 22 LTS) | Ensures standardized local development environments across the co-founding team, embedding Miniflare, Wrangler CLI, and package dependencies. |
| CI/CD | GitHub Actions | Automated continuous integration running linting, TypeScript compilation, Vitest test suites, Playwright smoke tests, and branch preview deployments via Cloudflare Pages. |
| IaC | Cloudflare Wrangler (`wrangler.jsonc`) | Declarative, version-controlled configuration for Cloudflare Workers bindings (KV namespaces, D1 databases, R2 buckets, and environment variables). |
| Monitoring | Cloudflare Web Analytics & Sentry | Real-time frontend Core Web Vitals tracking and edge error telemetry capturing exception stack traces, network timeouts, and offline sync anomalies. |
| Logging | Cloudflare Workers Tail & Axiom Logpush | Centralized log ingestion providing structured JSON log analysis, audit trails for intake condition updates, and sync latency metrics. |

## Third-Party Services

| Service | Purpose | Notes |
|---------|---------|-------|
| Airtable REST API | Operational database and business UI | Legacy data backbone; accessed via rate-limited edge proxy with exponential backoff to respect Airtable's 5 req/sec limit. |
| Cloudflare R2 | Defect photo, condition assessment, and signature storage | S3-compatible object storage with zero egress fees, storing intake high-res shoe photos and customer intake sign-offs. |
| Twilio & WhatsApp Cloud API | Omnichannel customer notifications | Automated transactional messaging dispatching drop-off receipts, condition review links, progress milestones, and ready-for-pickup alerts. |
| Stripe & Maya / GCash API | Payment gateway integration | Supports multi-currency card processing alongside local digital wallet integrations for downpayments, balances, and digital tip settlement. |
| html5-qrcode / ZXing | Barcode and QR code scanning library | High-speed, camera-based scanning inside the PWA browser context for instant bag tag pairing and drop-slip retrieval. |

## SLA Requirements

| Metric | Target | Notes |
|--------|--------|-------|
| p95 Latency | < 150 ms | Edge API responses served directly from Cloudflare Workers isolates for cached catalog and intake mutations. |
| p99 Latency | < 350 ms | Includes edge-to-Airtable queued writes and Cloudflare R2 pre-signed image upload url generation. |
| Uptime | 99.95% | Backed by Cloudflare's distributed edge infrastructure and PWA offline-first operational fallback. |
| Error Rate | < 0.1% | Measured as failed HTTP 5xx responses excluding client-side offline retryable submissions. |
| Throughput | 500 req/sec | Peak aggregate intake transaction capacity across all distributed kiosks and cleaning hub workstations. |

## Architecture Diagram

```mermaid
graph TD
    subgraph Client_Layer ["Client Layer (Kiosk & Hub PWA)"]
        PWA["SoleSurgeon Next.js PWA<br/>(Tailwind, Serwist, Zustand)"]
        SW["Service Worker<br/>(@serwist/next)"]
        IDB["IndexedDB (Dexie.js)<br/>Offline Mutation Queue"]
        PWA --> SW
        SW --> IDB
    end

    subgraph Edge_Infrastructure ["Cloudflare Edge Platform"]
        CF_Pages["Cloudflare Pages<br/>Static Assets & PWA Shell"]
        CF_Worker["Hono.js API Gateway<br/>(Cloudflare Workers)"]
        CF_KV["Cloudflare KV<br/>Read-Through Catalog Cache"]
        CF_D1["Cloudflare D1<br/>Sync Queue & Idempotency"]
        CF_R2["Cloudflare R2<br/>Photo & Signature Storage"]

        PWA -->|HTTPS / Hono RPC| CF_Worker
        SW -.->|Background Sync| CF_Worker
        CF_Worker --> CF_KV
        CF_Worker --> CF_D1
        CF_Worker --> CF_R2
    end

    subgraph External_Services ["External Services & Legacy Backend"]
        Airtable["Airtable REST API<br/>(Master Operational Records)"]
        Messaging["Twilio / WhatsApp API<br/>(Milestone Notifications)"]
        Payment["Stripe / Maya / GCash<br/>(Payment Processing)"]

        CF_Worker -->|Rate-Limited Queue| Airtable
        CF_Worker -->|Webhooks / Events| Messaging
        CF_Worker -->|SDK / REST| Payment
    end
```

## Technology Decisions & Justifications

### ADR-001: Next.js PWA with Service Worker & IndexedDB vs. Native Mobile Apps

**Decision:** Build SoleSurgeon as a Progressive Web Application (PWA) using Next.js 15, Serwist, and Dexie.js rather than native iOS/Android or Flutter applications.

**Justification:**
- **Zero-Friction Deployment:** Kiosks and cleaning hubs operate heterogeneous hardware (iPad Airs at flagship counters, Android tablets at satellite kiosks, ruggedized touch monitors at hub wash stations). A PWA runs identically across all platforms without App Store review cycles, binary updates, or device provisioning.
- **Offline Continuity:** Retail kiosks frequently experience intermittent cellular and Wi-Fi drops. Serwist precaches application bundles and static assets, while Dexie.js buffers intake records, defect mappings, and digital signatures locally in IndexedDB. When connectivity drops, staff continue processing walk-in customers uninterrupted; mutations flush idempotently when connectivity restores.
- **Unified Codebase:** Public customer tracking (`/track/[id]`), counter POS (`/pos`), and hub queue management (`/hub`) reside within a single TypeScript codebase, sharing domain models, pricing engines, and design tokens.

### ADR-002: Hono.js on Cloudflare Workers vs. Traditional Node.js/Express on AWS/GCP

**Decision:** Deploy Hono.js on the Cloudflare Workers edge runtime rather than containerized Node.js (Express/Fastify) on virtual servers or managed container platforms.

**Justification:**
- **Zero Cold Starts and Global Distribution:** Cloudflare Workers run on V8 isolates with cold start times under 5 milliseconds across 300+ edge data centers. For staff operating kiosks in Southeast Asia, North America, or Europe, response latency remains under 50 milliseconds regardless of server location.
- **Typed RPC Architecture:** Hono provides built-in RPC capabilities (`hono/client`). The Next.js frontend imports the Hono application type definition, producing fully type-safe API calls without generating separate OpenAPI client libraries or risking contract drift between front-of-house intake and edge services.
- **Operational Efficiency:** Cloudflare Workers eliminate server patching, OS maintenance, container clustering, and auto-scaling configuration. This fits the co-founding team's technical focus by offloading infrastructure management entirely.

### ADR-003: Airtable Master Persistence with Edge Caching & D1 Queue Reconciliation

**Decision:** Preserve Airtable as the client's operational backend while shielding it behind Cloudflare Workers KV and Cloudflare D1.

**Justification:**
- **Business Continuity:** The atelier's existing operations, cleaning staff, and management rely on Airtable's native spreadsheet interface, automations, and reporting views. Replatforming the entire business off Airtable would introduce significant operational disruption.
- **Rate-Limit Shielding:** Airtable enforces a strict rate limit of 5 requests per second per base. Direct POS client communication would immediately exceed this threshold during peak intake hours. Hono buffers mutations inside Cloudflare D1, dispatching asynchronous scheduled writes to Airtable via an exponential backoff queue.
- **Sub-Second Read Latency:** Price lists, active service tiers, customer loyalty profiles, and kiosk inventories are read from Cloudflare Workers KV in less than 15 milliseconds, refreshing asynchronously when Airtable webhooks trigger cache invalidation.

### ADR-004: Cloudflare R2 for High-Volume Defect Photo Storage

**Decision:** Store counter intake defect photos, inspection captures, and customer sign-off receipts in Cloudflare R2 with pre-signed upload URLs.

**Justification:**
- **Zero Egress Fees:** Shoe intake requires capturing 4 to 8 high-resolution photos per pair to prevent pre-existing damage liability disputes. Cloudflare R2 eliminates S3 egress fees, allowing hub technicians and customers to inspect high-resolution images repeatedly without cost accumulation.
- **Direct Edge Uploads:** The Hono API generates time-limited, pre-signed upload URLs, allowing the PWA client to stream photo binaries directly to R2. This bypasses API memory limits and guarantees snappy counter performance.

### ADR-005: Type-Safe Contracts and Shared Domain Logic

**Decision:** Enforce TypeScript and Zod 3.23 across all frontend models, edge API routes, and Airtable record schemas.

**Justification:**
- **Co-Founding Team Scalability:** As a collaborative co-founding team, strict typing provides executable documentation. Backend schema modifications immediately flag compile-time errors in the frontend POS components, eliminating regressions during rapid iteration.
- **Runtime Validation:** Zod validates complex intake payloads (pair dimensions, material classifications, condition annotations, and split payment objects) at the edge boundary before processing.

### Why This Stack for This Team

The SoleSurgeon technical stack is specifically architected for a high-velocity co-founding engineering team operating with full software development focus:
- **Low Operational Overhead:** The serverless combination of Next.js on Cloudflare Pages and Hono on Cloudflare Workers requires zero Kubernetes maintenance, database vacuuming, or operating system patches. Infrastructure maintenance is virtually zero.
- **Maximum Developer Velocity:** A single TypeScript language boundary spans client components, service worker caching rules, edge middleware, and Airtable serialization. Developers switch contexts effortlessly without context switching across languages or deployment patterns.
- **Pragmatic Modernization:** Rather than forcing an expensive and disruptive migration away from Airtable, this architecture preserves the client's beloved operational workflows while wrapping them in an enterprise-grade, offline-capable, high-speed edge frontend.

---
*Generated by AIDA — AI Dev Agency*
