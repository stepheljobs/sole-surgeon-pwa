---
story_id: 100-001
slug: initialize-cloudflare-workers-and-hono-js-edge-api-scaffold
epic_id: '100'
story_name: 'Initialize Cloudflare Workers and Hono.js Edge API scaffold'
story_status: pending
priority: high
story_points: 3
assignees: []
reporter: 'f97aa5ac-20c1-70f5-7388-b5903c5bbb47'
tags:
  - v1.0.0
dependencies: []
created_at: '2026-11-30T10:51:33.370Z'
updated_at: '2026-11-30T10:51:33.370Z'
completed_at: null
uac_total: 5
uac_completed: 0
uac_pending: 5
uac_completion_pct: 0
uac_by_type:
  fe: 0
  be: 3
  db: 1
  devops: 0
  cli: 0
  test: 1
design_links: []
architecture_refs: ['docs/150-tech-stacks-v1.0.0.md', 'docs/175-c4-diagrams-v1.0.0.md']
prd_feature: null
changelog:
  - timestamp: '2026-11-30T10:51:33.370Z'
    action: created
    details: Story created during guided project setup
test_coverage: null
test_unit_status: pending
test_e2e_status: pending
test_integration_status: pending
---

## Description

As Mark Rivera, I want a high-performance local edge API environment, so that counter intake and queue operations process with sub-100ms latency. The edge service serves as the core orchestration runtime for all order mutations and sync jobs. Done means the local Wrangler development environment boots, runs Hono.js with structured request logging, and serves a verified healthcheck endpoint with environment config validation.

## User Acceptance Criteria

- [ ] BE: GET /api/v1/health returns HTTP 200 with JSON payload {"status":"ok","service":"solesurgeon-edge","timestamp":<iso-8601>}.
- [ ] BE: Hono middleware validates request headers, enforces CORS for local dev hosts, and injects a unique X-Request-ID into every response.
- [ ] DB: Local SQLite/D1 binding initializes schema migrations for core tables (customers, orders, pairs, defects, sync_log) on server boot.
- [ ] BE: Requests with malformed JSON bodies to edge endpoints return HTTP 400 Bad Request with a structured error detail payload.
- [ ] TEST: A Vitest unit test verifies healthcheck route response schemas; an integration test verifies that Wrangler edge runtime boots and handles concurrent requests without dropped connections.

## Test Requirements
- **Unit Tests:** A Vitest unit test verifies healthcheck route response schemas; an integration test verifies that Wrangler edge runtime boots and handles concurrent requests without dropped connections.
- **E2E Tests:** A Vitest unit test verifies healthcheck route response schemas; an integration test verifies that Wrangler edge runtime boots and handles concurrent requests without dropped connections.

## Dependencies
- None

## Notes

## Changelog
- **2026-11-30T10:51:33.370Z** — Story created during guided project setup
