# C4 Architecture Diagrams v1.0.0

**Project:** SoleSurgeon
**Version:** v1.0.0
**Date:** 2026-11-30

This document defines the C4 architectural models for SoleSurgeon, an offline-first Progressive Web Application (PWA) Point-of-Sale (POS) and operations tracking platform engineered specifically for professional sneaker cleaning, restoration, and shoe care ateliers. These diagrams map the structural topology across System Context (Level 1), Container (Level 2), and Component (Level 3) perspectives, detailing how decentralized counter kiosks, centralized restoration hubs, and external service ecosystems interact.

---

## Level 1: System Context

The System Context diagram establishes the operational perimeter of the SoleSurgeon platform. It illustrates the primary human actors—Kiosk Counter Specialists, Hub Cleaning Technicians, Atelier Operations Managers, and End Customers—and maps all external enterprise dependencies, including Airtable (the core operational database), Supabase Auth, Cloudflare R2 object storage, payment processing rails, and omnichannel messaging gateways.

```mermaid
graph TB
  classDef person fill:#c7d2fe,stroke:#4f46e5,stroke-width:2px,color:#1e1b4b;
  classDef system fill:#bfdbfe,stroke:#2563eb,stroke-width:2px,color:#1e3a8a;
  classDef container fill:#99f6e4,stroke:#0d9488,stroke-width:2px,color:#134e4a;
  classDef database fill:#fde68a,stroke:#b45309,stroke-width:2px,color:#713f12;
  classDef external fill:#e2e8f0,stroke:#64748b,stroke-width:2px,color:#1e293b;

  counterSpecialist(["<b>Counter Specialist</b><br/><i>Person</i><br/>Kiosk staff executing intake, defect mapping, and bag-tag pairing"]):::person
  cleaningTechnician(["<b>Cleaning Technician</b><br/><i>Person</i><br/>Hub restorer executing cleaning stages and updating work orders"]):::person
  operationsManager(["<b>Operations Manager</b><br/><i>Person</i><br/>Atelier owner monitoring volume, SLA turnaround, and ledger balance"]):::person
  endCustomer(["<b>End Customer</b><br/><i>Person</i><br/>Client signing intake assessment and tracking pair restoration"]):::person

  solesurgeon["<b>SoleSurgeon Platform</b><br/><i>System</i><br/>Offline-capable POS and operations tracking platform for sneaker ateliers"]:::system

  airtable["<b>Airtable</b><br/><i>External System</i><br/>Operational core relational database, master catalog, and staff tables"]:::external
  supabaseAuth["<b>Supabase Auth</b><br/><i>External System</i><br/>Role-based identity, session management, and cryptographic JWT issuance"]:::external
  r2Storage["<b>Cloudflare R2</b><br/><i>External System</i><br/>S3-compatible object store for intake condition photos and signed waivers"]:::external
  messagingGateway["<b>Messaging Gateway</b><br/><i>External System</i><br/>Twilio SMS & WhatsApp Business API for milestone alerts and pickup links"]:::external
  paymentGateway["<b>Payment Gateway</b><br/><i>External System</i><br/>Stripe Terminal & Payment Intents for card-present counter transactions"]:::external

  counterSpecialist -- "Performs intake, defect mapping, tag scanning via HTTPS" --> solesurgeon
  cleaningTechnician -- "Updates restoration stages and logs treatments via HTTPS" --> solesurgeon
  operationsManager -- "Oversees atelier throughput, revenue, and queue health via HTTPS" --> solesurgeon
  endCustomer -- "Reviews condition photos, signs waiver, and tracks progress via HTTPS" --> solesurgeon

  solesurgeon -- "Synchronizes orders, items, and audit logs via REST API" --> airtable
  solesurgeon -- "Validates staff tokens and role permissions" --> supabaseAuth
  solesurgeon -- "Streams high-resolution condition images and signed waivers" --> r2Storage
  solesurgeon -- "Dispatches transactional SMS and WhatsApp notifications" --> messagingGateway
  solesurgeon -- "Initializes terminal payments and captures charge intents" --> paymentGateway
```

### Context Narrative

SoleSurgeon acts as the operational nervous system connecting retail intake kiosks to the central cleaning hub. Counter Specialists process customer drop-offs on touch tablets, logging pre-existing defects, taking photographs, capturing digital signatures, and pairing footwear with physical QR bag tags. Cleaning Technicians at the central hub scan these tags to bring up digital work orders, updating milestones from wash and dry to deep restorative treatments (e.g., un-yellowing, suede redye, stitching). Operations Managers leverage integrated views to balance workloads across kiosks and hubs. 

External integrations support critical platform guarantees:
- **Airtable** serves as the central operational system-of-record, providing staff with familiar spreadsheet interfaces while synchronizing with the custom POS.
- **Supabase Auth** enforces strict role-based access control (RBAC) across kiosk counter, technician workstation, and admin roles.
- **Cloudflare R2** hosts tamper-proof photographic condition records and signed liability release waivers.
- **Messaging Gateways (Twilio & WhatsApp)** deliver automated, friction-free milestone updates directly to customer mobile devices.
- **Payment Gateways (Stripe)** manage in-person payment capture at counter drop-off or pickup.

---

## Level 2: Container Diagram

The Container diagram decomposes the SoleSurgeon system into its high-level execution boundaries, data stores, and client runtimes. It illustrates the dual-tier architecture: an offline-first client application running in modern web browsers alongside a serverless edge backend hosted on the Cloudflare Workers ecosystem.

```mermaid
graph TB
  classDef person fill:#c7d2fe,stroke:#4f46e5,stroke-width:2px,color:#1e1b4b;
  classDef system fill:#bfdbfe,stroke:#2563eb,stroke-width:2px,color:#1e3a8a;
  classDef container fill:#99f6e4,stroke:#0d9488,stroke-width:2px,color:#134e4a;
  classDef database fill:#fde68a,stroke:#b45309,stroke-width:2px,color:#713f12;
  classDef external fill:#e2e8f0,stroke:#64748b,stroke-width:2px,color:#1e293b;

  staff(["<b>Atelier Staff</b><br/><i>Person</i><br/>Counter Specialists and Hub Technicians"]):::person
  customer(["<b>End Customer</b><br/><i>Person</i><br/>Footwear owner signing waivers or tracking orders"]):::person

  subgraph solesurgeonBoundary["SoleSurgeon Platform"]
    pwaApp["<b>Progressive Web App (PWA)</b><br/><i>Container</i><br/>[Next.js 15.1, React 19, Serwist]<br/>Responsive counter POS, hub station, and customer tracking portal"]:::container
    dexieDb[("<b>Client IndexedDB</b><br/><i>Container: Database</i><br/>[Dexie.js 4.0 & MiniSearch]<br/>Local pair cache, offline mutation queue, and client-side bag-tag search")]:::database

    edgeApi["<b>Edge API Worker</b><br/><i>Container</i><br/>[Cloudflare Workers & Hono v4.6]<br/>Edge routing, RPC endpoints, auth validation, and intake coordinator"]:::container
    d1Ledger[("<b>Edge SQLite Database</b><br/><i>Container: Database</i><br/>[Cloudflare D1]<br/>Transactional staging ledger, mutation replay store, and idempotency keys")]:::database
    kvStore[("<b>Workers KV Cache</b><br/><i>Container: Database</i><br/>[Cloudflare Workers KV]<br/>Cached price catalog, service menus, and customer profiles (60s TTL)")]:::database
    syncQueueWorker["<b>Airtable Sync & Queue Worker</b><br/><i>Container</i><br/>[Cloudflare Workers & Queues]<br/>Background reconciliation engine, 5 req/sec throttler, and retry handler"]:::container
  end
  style solesurgeonBoundary fill:#eef2ff,stroke:#818cf8,stroke-width:1px,color:#334155;

  supabaseAuth["<b>Supabase Auth</b><br/><i>External System</i><br/>Role-based identity and JWT token issuing"]:::external
  airtable["<b>Airtable REST API</b><br/><i>External System</i><br/>Operational data core (Orders, Pairs, Services, Inventory)"]:::external
  r2Storage["<b>Cloudflare R2</b><br/><i>External System</i><br/>S3-compatible object store for defect photos and signature vectors"]:::external
  messagingGateway["<b>Messaging Gateway</b><br/><i>External System</i><br/>Twilio SMS & WhatsApp Business API"]:::external
  paymentGateway["<b>Payment Gateway</b><br/><i>External System</i><br/>Stripe Terminal & Payment Intents"]:::external

  staff -- "Conducts intake, scans QR tags, logs restoration via HTTPS" --> pwaApp
  customer -- "Digitally signs intake waiver & checks /track/:id via HTTPS" --> pwaApp

  pwaApp -- "Persists local mutations and reads offline state" --> dexieDb
  pwaApp -- "Dispatches synced mutations and calls API via HTTPS / Hono RPC" --> edgeApi

  edgeApi -- "Validates cryptographic JWT tokens via JWKS" --> supabaseAuth
  edgeApi -- "Records transactional staging and verifies idempotency keys" --> d1Ledger
  edgeApi -- "Queries cached catalog, services, and profile data" --> kvStore
  edgeApi -- "Enqueues background sync events and photo ingestion jobs" --> syncQueueWorker
  edgeApi -- "Generates pre-signed upload URLs and streams media" --> r2Storage
  edgeApi -- "Initializes terminal sessions and charges cards" --> paymentGateway

  syncQueueWorker -- "Batches mutations with strict rate limit (5 req/sec)" --> airtable
  syncQueueWorker -- "Pulls Airtable updates and refreshes KV cache" --> kvStore
  syncQueueWorker -- "Triggers automated milestone SMS & WhatsApp alerts" --> messagingGateway
  syncQueueWorker -- "Reads pending mutations and updates sync status" --> d1Ledger
```

### Container Responsibilities

1. **Progressive Web App (PWA):** Built with Next.js 15.1 and Serwist Service Worker runtime. Delivers an app-like 60 FPS counter POS experience optimized for 10-inch to 13-inch touch displays (iPad and Android tablets). Features zero-latency offline intake flows, camera-based QR code scanning for pre-printed bag tags, an interactive canvas for defect mapping, and signature collection.
2. **Client IndexedDB (Dexie.js & MiniSearch):** Embedded client-side storage maintaining complete offline survivability. Caches active service price books, open customer records, and locally staged intakes. Includes MiniSearch for offline sub-millisecond bag-tag and customer phone lookups.
3. **Edge API Worker (Hono v4.6 on Cloudflare Workers):** Ultra-low-latency edge compute node deployed across Cloudflare's global edge network. Handles route coordination, request validation with Zod schemas, Supabase JWT verification, pre-signed upload URL generation for R2, and transactional staging.
4. **Edge SQLite Database (Cloudflare D1):** Distributed serverless relational database operating at the edge. Serves as a transactional buffer and write-ahead log for intake orders, preventing data loss during network hiccups and guaranteeing strictly ordered, idempotent replay.
5. **Workers KV Cache:** Ultra-fast key-value store serving static operational data (service menus, cleaning add-ons, pricing rules, and kiosk configurations) with edge read latencies under 15ms.
6. **Airtable Sync & Queue Worker:** Asynchronous worker processing Cloudflare Queue messages to synchronize staged edge transactions into Airtable. Strictly enforces Airtable's 5 requests/second per-base rate limit with exponential backoff and dead-letter queue (DLQ) safeguards.

---

## Level 3: Component Diagram

The Component diagram inspects the internal anatomy of the SoleSurgeon Edge Backend containers (the **Edge API Worker** and the **Airtable Sync & Queue Worker**). It reveals the modular TypeScript services, middleware pipelines, and data adapters coordinating business operations.

```mermaid
graph TB
  classDef person fill:#c7d2fe,stroke:#4f46e5,stroke-width:2px,color:#1e1b4b;
  classDef system fill:#bfdbfe,stroke:#2563eb,stroke-width:2px,color:#1e3a8a;
  classDef container fill:#99f6e4,stroke:#0d9488,stroke-width:2px,color:#134e4a;
  classDef database fill:#fde68a,stroke:#b45309,stroke-width:2px,color:#713f12;
  classDef external fill:#e2e8f0,stroke:#64748b,stroke-width:2px,color:#1e293b;

  pwaClient["<b>Progressive Web App</b><br/><i>Container</i><br/>Client-side application"]:::container

  subgraph edgeWorkerBoundary["Edge API Worker Container [Cloudflare Workers / Hono]"]
    httpRouter["<b>HTTP Router & Middleware</b><br/><i>Component</i><br/>[Hono v4.6]<br/>Request routing, CORS, compression, and global error handling"]:::container
    authGuard["<b>Auth & RBAC Guard</b><br/><i>Component</i><br/>[Hono Middleware & Supabase JWT]<br/>Cryptographic JWT signature verification and role claims validation"]:::container
    zodValidator["<b>Schema Validation Guard</b><br/><i>Component</i><br/>[Zod 3.23]<br/>Runtime request payload validation and sanitization"]:::container

    intakeService["<b>Intake & Order Service</b><br/><i>Component</i><br/>[TypeScript Service]<br/>Order assembly, pricing computation, and bag-tag assignment"]:::container
    defectService["<b>Defect & Media Service</b><br/><i>Component</i><br/>[TypeScript Service]<br/>Defect coordinate mapping, signature waiver assembly, R2 signing"]:::container
    hubService["<b>Hub Operations Service</b><br/><i>Component</i><br/>[TypeScript Service]<br/>Workstation queue transitions, treatment logging, and SLA tracking"]:::container
    cacheService["<b>Cache & Catalog Service</b><br/><i>Component</i><br/>[TypeScript Service]<br/>Workers KV access, catalog read caching, and cache invalidation"]:::container

    idempotencyStore["<b>Idempotency & Staging DAO</b><br/><i>Component</i><br/>[D1 Query Client]<br/>Atomic transaction writes, replay deduplication, and staging"]:::container
    queueProducer["<b>Mutation Queue Producer</b><br/><i>Component</i><br/>[Cloudflare Queues SDK]<br/>Enqueues batch mutation envelopes for asynchronous sync"]:::container
  end
  style edgeWorkerBoundary fill:#eef2ff,stroke:#818cf8,stroke-width:1px,color:#334155;

  subgraph syncWorkerBoundary["Airtable Sync & Queue Worker Container [Cloudflare Workers]"]
    queueConsumer["<b>Queue Message Consumer</b><br/><i>Component</i><br/>[Cloudflare Queues Handler]<br/>Batch dequeue, message unmarshaling, and retry state handling"]:::container
    rateThrottler["<b>Token Bucket Rate Throttler</b><br/><i>Component</i><br/>[TypeScript Rate Limiter]<br/>Ensures max 5 requests/sec throughput to Airtable API"]:::container
    airtableAdapter["<b>Airtable SDK Adapter</b><br/><i>Component</i><br/>[Airtable TypeScript SDK]<br/>Bi-directional record transformation, batch upserts, field mapping"]:::container
    notificationService["<b>Notification Dispatcher</b><br/><i>Component</i><br/>[Twilio / WhatsApp Client]<br/>Renders message templates and triggers customer SMS/WhatsApp alerts"]:::container
    dlqHandler["<b>Dead Letter Queue Handler</b><br/><i>Component</i><br/>[TypeScript Handler]<br/>Captures persistent failures and triggers alerts for manual resolution"]:::container
  end
  style syncWorkerBoundary fill:#eef2ff,stroke:#818cf8,stroke-width:1px,color:#334155;

  d1Db[("<b>Edge SQLite (D1)</b><br/><i>Container: Database</i><br/>Staging & Ledger")]:::database
  kvDb[("<b>Workers KV</b><br/><i>Container: Database</i><br/>Catalog Cache")]:::database
  r2Bucket["<b>Cloudflare R2 Bucket</b><br/><i>External System</i><br/>Condition photos & waivers"]:::external
  airtableApi["<b>Airtable REST API</b><br/><i>External System</i><br/>Primary master database"]:::external
  messagingGateway["<b>Messaging Gateway</b><br/><i>External System</i><br/>Twilio & WhatsApp API"]:::external
  supabaseJwks["<b>Supabase JWKS</b><br/><i>External System</i><br/>Public keys for token verification"]:::external

  pwaClient -- "HTTPS requests with Bearer JWT" --> httpRouter
  httpRouter --> authGuard
  authGuard -- "Verifies signature against public keys" --> supabaseJwks
  authGuard --> zodValidator
  zodValidator --> intakeService
  zodValidator --> defectService
  zodValidator --> hubService

  intakeService --> cacheService
  cacheService -- "Reads pricing and service menus" --> kvDb
  intakeService --> idempotencyStore
  defectService --> idempotencyStore
  defectService -- "Issues pre-signed R2 PUT URLs" --> r2Bucket
  hubService --> idempotencyStore

  idempotencyStore -- "Commits staged transactions" --> d1Db
  idempotencyStore --> queueProducer
  queueProducer -- "Dispatches mutation messages" --> queueConsumer

  queueConsumer --> rateThrottler
  rateThrottler --> airtableAdapter
  airtableAdapter -- "Executes batch records upsert via REST" --> airtableApi
  airtableAdapter --> idempotencyStore
  airtableAdapter --> notificationService
  notificationService -- "Sends milestone SMS/WhatsApp" --> messagingGateway
  rateThrottler --> dlqHandler
```

### Component Details

- **HTTP Router & Middleware (Hono v4.6):** Provides high-performance, edge-native request parsing with sub-millisecond route dispatching and integrated security headers.
- **Auth & RBAC Guard:** Verifies incoming Supabase JWTs locally using cached JWKS public keys. Enforces role checks (`kiosk_staff`, `hub_technician`, `atelier_manager`) before controllers execute.
- **Schema Validation Guard (Zod 3.23):** Enforces strict types on all request bodies, query params, and mutation payloads, blocking malformed data at the edge boundary.
- **Intake & Order Service:** Computes multi-pair pricing totals, service duration estimates, and add-on itemization, and pairs footwear items with pre-printed physical bag-tag QR codes.
- **Defect & Media Service:** Translates touch canvas coordinate markers (e.g., sole scuff, toe crease, suede bleed) into structured defect metadata. Generates short-lived, pre-signed Cloudflare R2 upload URLs for direct client media streaming.
- **Hub Operations Service:** Manages cleaning lifecycle transitions across five standard stages: Intake Confirmed, Transit to Hub, Cleaning in Progress, Quality Inspection Passed, and Ready for Pickup.
- **Token Bucket Rate Throttler:** Ensures all outbound communications to the Airtable REST API never exceed the strict platform rate limit of 5 requests per second per base, dynamically smoothing traffic bursts during peak kiosk intake windows.
- **Notification Dispatcher:** Listens for milestone changes emitted during successful syncs and formats localized customer notifications via SMS or WhatsApp, embedding personalized tracking URLs.

---

## Data Flow Descriptions

### Flow 1: Rapid-Touch Offline Intake & Photo Sign-off

```
Counter Specialist → PWA UI → Dexie.js (IndexedDB) → Camera Capture (Photo & Signature) → Edge API (Hono) → Cloudflare R2 (Photo Upload) & D1 (Staging)
```

1. **Service Selection:** The Counter Specialist selects the customer profile, enters pair details (Brand: *Air Jordan 1*, Colorway: *Chicago*), and taps the primary service tier (*Deep Clean + Sole Deoxidation*).
2. **Interactive Defect Assessment:** The specialist takes high-resolution intake photos directly within the PWA. Using the defect mapping tool, the specialist taps on visual regions of the 2D shoe silhouette (e.g., lateral midsole, toe box), tagging pre-existing defects (*scuffed paint*, *creased toe box*, *salt stains*).
3. **Physical Bag Tag QR Binding:** The specialist scans a pre-printed waterproof bag tag using the device camera (`BarcodeDetector` API). The PWA binds tag `TAG-88219` to the footwear intake record.
4. **Digital Customer Waiver Sign-off:** The counter tablet pivots to the customer, who reviews the photographic defect summary and signs their legal waiver on the touchscreen canvas.
5. **Local Persistence:** The entire intake bundle is committed immediately to client IndexedDB via Dexie.js, unlocking instant POS readiness for the next customer in under 60 seconds total counter time.
6. **Edge Synchronization:** If network connectivity is present, the PWA background sync sends the payload to `POST /api/v1/intake/orders`. The Edge API Worker generates pre-signed R2 upload URLs, uploads the photo/signature binaries, and writes the staged order record to Cloudflare D1.

### Flow 2: Offline Mutation Queue Synchronization & Airtable Reconciliation

```
Serwist BackgroundSync → Edge API (POST /api/v1/sync/replay) → Cloudflare D1 (Idempotent Staging) → Cloudflare Queue → Airtable Sync Worker → Airtable REST API
```

1. **Connectivity Restoration:** Serwist Service Worker detects the browser `online` event and triggers the offline queue flush.
2. **Batched Mutation Dispatch:** The client retrieves pending mutations from Dexie's `offlineQueue` table, sorting by timestamp, and sends a batch payload to `POST /api/v1/sync/replay` with client-generated idempotency UUIDs.
3. **Edge Verification & D1 Staging:** The Hono Edge Worker validates each mutation with Zod, checks Cloudflare D1's `idempotency_keys` table to discard duplicate submissions, and stores valid records in the D1 `staged_orders` table.
4. **Queue Enqueueing:** The API worker enqueues a message batch onto `sole-surgeon-airtable-sync-queue`.
5. **Throttled Airtable Ingestion:** The Queue Worker dequeues the batch. The Token Bucket Throttler regulates outbound calls to Airtable at ≤ 5 requests per second. The worker performs batch upserts (up to 10 records per call) against the `Orders`, `Footwear Pairs`, and `Condition Logs` tables.
6. **Sync Settlement:** Upon successful HTTP 200 from Airtable, the worker marks the D1 staging record as `SYNCED`, returns confirmation back to the PWA, and clears the local Dexie.js queue.

### Flow 3: Hub Restoration Milestone Update & Customer Notification

```
Hub Restorer → PWA Hub View → PATCH /api/v1/hub/pairs/:id/stage → Edge API → Airtable Sync Queue → Airtable Updated → Messaging Gateway (Twilio/WhatsApp) → Customer Mobile
```

1. **Physical Tag Scan:** A Hub Cleaning Technician scans bag tag `TAG-88219` at their cleaning station. The PWA instantly surfaces the digital work order, condition photos, technician notes, and special instructions.
2. **Stage Progression:** The technician finishes the restoration cycle, snaps a post-treatment verification photo, and advances the status from `IN_CLEANING` to `READY_FOR_PICKUP`.
3. **API Dispatch:** The PWA transmits `PATCH /api/v1/hub/pairs/PAIR-4412/stage` with payload `{ stage: "READY_FOR_PICKUP", postCleaningMediaId: "r2-img-9921" }`.
4. **Queue & Record Update:** The Edge API writes to D1 and enqueues an Airtable update. The Sync Worker updates the status field in Airtable's `Footwear Pairs` table.
5. **Automated Notification Trigger:** The stage transition triggers `NotificationDispatcher`, which compiles a template: *"SoleSurgeon Update: Your Air Jordan 1s are clean, restored, and ready for pickup! View final photos: https://solesurgeon.app/track/TRK-88219"*.
6. **Customer Receipt:** The message is delivered via WhatsApp/SMS in real time. The customer clicks the secure tokenized tracking link to review before-and-after condition photos.

### Flow 4: Bag Tag QR Scanning & Rapid Lookup

```
Kiosk/Hub Camera → BarcodeDetector API → Dexie.js MiniSearch Index (<15ms) → Fallback to Workers KV / D1 (<50ms) → PWA Order View
```

1. **Camera Stream Scan:** At either a kiosk or hub workstation, the user taps the scan button. The hardware camera feed is decoded natively via the web `BarcodeDetector` API.
2. **Local Client Lookup:** The extracted QR tag payload (`TAG-88219`) is queried against the local Dexie.js IndexedDB store using the MiniSearch client index. If the pair was ingested or cached locally, the pair details load in under 15 milliseconds without network latency.
3. **Edge Cache Fallback:** If the tag was ingested at another kiosk and is not present in local IndexedDB, the PWA falls back to `GET /api/v1/pairs/by-tag/TAG-88219`.
4. **KV / D1 Query:** The Edge API Worker checks Cloudflare Workers KV (under 15ms), followed by Cloudflare D1. The complete pair record, customer identity, and defect history are returned as JSON.
5. **Workstation Hydration:** The PWA caches the returned record in Dexie.js for subsequent offline access and renders the full work order.

---

## Architecture Notes & Decisions

### ADR-001: Cloudflare Edge Worker + Hono Architecture
- **Context:** Kiosk tablets are distributed across multiple retail locations with varying cellular/broadband quality. Traditional centralized server backends introduce latency and cold starts that degrade counter intake velocity.
- **Decision:** Deploy the backend on Cloudflare Workers using the ultra-lightweight Hono v4.6 framework.
- **Consequences:** Eliminates cold-start delays (<1ms startup), provides 300+ global edge deployment nodes, minimizes infrastructure maintenance, and enables end-to-end TypeScript RPC between client and server.

### ADR-002: Dual-Tier Offline Storage (Dexie.js IndexedDB + Cloudflare D1)
- **Context:** Kiosks face frequent network drops, but intake must never fail or block a customer at the counter. However, Airtable cannot be written to directly from disconnected clients and lacks transactional idempotency.
- **Decision:** Implement Dexie.js 4.0 in the browser PWA to store offline mutations locally, paired with Cloudflare D1 at the edge to serve as a write-ahead log and transactional staging area before Airtable synchronization.
- **Consequences:** The counter POS maintains 100% intake survivability during prolonged offline periods. When connectivity resumes, mutations are played into D1 idempotently, ensuring zero duplicate orders and guaranteed delivery.

### ADR-003: Airtable Rate Limiting & Queue Buffer
- **Context:** Airtable's REST API enforces a strict rate limit of 5 requests per second per base. Exceeding this threshold results in HTTP 429 errors and blocked operations. During peak weekend drop-off spikes across multiple kiosks, simultaneous requests could easily exceed this limit.
- **Decision:** Decouple edge API endpoints from direct Airtable mutations by introducing Cloudflare Queues with a dedicated Token Bucket Rate Throttler in the worker runtime.
- **Consequences:** Kiosks experience instantaneous intake confirmations regardless of Airtable API status. The queue worker smooths traffic spikes into a steady stream of batched writes (up to 10 records per request), operating safely within Airtable's 5 req/sec ceiling with automated exponential retries and dead-letter queues.

### ADR-004: Pre-Printed Physical Bag Tag Workflow
- **Context:** On-demand thermal label printing at small retail kiosks is prone to hardware jams, Bluetooth disconnection, and ribbon exhaustion, creating severe counter bottlenecks.
- **Decision:** Utilize roll-fed, pre-printed, durable waterproof bag tags encoded with unique sequential QR codes and human-readable alphanumeric IDs. Kiosk staff simply grab a pre-printed tag and scan it to bind it to the pair in under 2 seconds.
- **Consequences:** Removes all physical printer hardware dependencies from retail kiosks, lowers kiosk deployment costs, eliminates paper jam delays, and ensures immediate custodial tracking from drop-off through hub transit.

### ADR-005: Cloudflare R2 Direct Pre-Signed Uploads for Defect Media
- **Context:** High-resolution intake photos (lateral, medial, outsole, toe box) and signed waiver vectors produce multi-megabyte payloads. Streaming these files through the API worker consumes excessive worker execution limits and memory.
- **Decision:** The PWA requests short-lived pre-signed PUT URLs from the Edge API and streams image binaries directly to Cloudflare R2 buckets.
- **Consequences:** Zero worker bandwidth bottleneck, zero egress fees with Cloudflare R2, reduced API latency, and tamper-resistant storage for legal liability protection.

---

*Generated by AIDA — AI Dev Agency*
