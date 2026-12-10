---
story_id: 107-001
slug: scaffold-the-hono-js-worker-api-with-health-check-and-error-
epic_id: '107'
story_name: Scaffold the Hono.js Worker API with health check and error format
story_status: qa
priority: high
story_points: 3
assignees:
  - sub: f97aa5ac-20c1-70f5-7388-b5903c5bbb47
    displayName: alontechnologiesph@gmail.com
reporter: unknown
tags:
  - v1.1.0
  - backend
dependencies: []
created_at: '2026-12-09T06:42:46.473Z'
updated_at: '2026-12-10T01:41:51.676Z'
completed_at: null
uac_total: 6
uac_completed: 0
uac_pending: 6
uac_completion_pct: 0
uac_by_type:
  fe: 0
  be: 4
  db: 0
  devops: 1
  cli: 0
  test: 1
design_links: []
architecture_refs:
  - docs/150-tech-stacks-v1.1.0.md
  - docs/175-c4-diagrams-v1.1.0.md
  - docs/350-api-contract-v1.1.0.md
prd_feature: Airtable Proxy Backend
related_docs:
  prd: docs/002-prd-v1.1.0.md
  userflows: docs/100-userflows-v1.1.0.md
  design_system: docs/125-design-system-v1.1.0.md
  frontend: docs/300-frontend-v1.0.0.md
  backend: docs/325-backend-v1.0.0.md
  api_contract: docs/350-api-contract-v1.1.0.md
  database: docs/375-database-schema-v1.1.0.md
  testing: docs/400-testing-strategy-v1.0.0.md
  devops: docs/425-devops-v1.0.0.md
changelog:
  - timestamp: '2026-12-09T06:42:46.473Z'
    action: created
    details: Story created via create-story-file.js
  - timestamp: '2026-12-10T01:15:31.852Z'
    action: updated
    details: >-
      assignee added: alontechnologiesph@gmail.com (started work); status:
      pending → in-progress
  - timestamp: '2026-12-10T01:41:51.676Z'
    action: updated
    details: 'status: in-progress → qa'
test_coverage: null
test_unit_status: pending
test_e2e_status: pending
test_integration_status: pending
started_at: '2026-12-10T01:15:31.852Z'
comments:
  - id: cmt-20261210T014210Z-a211
    author: alontechnologiesph@gmail.com
    body: >-
      Built: apps/api Hono Worker (health route, request IDs, CORS limited to
      ALLOWED_ORIGIN, typed env check naming missing settings, documented error
      format incl. malformed JSON and 404, wrangler.jsonc with
      dev/staging/production), plus packages/shared Zod schemas. Verified in the
      sandbox (exit 0): npm ci; npm --prefix apps/api run typecheck / test (23
      tests incl. real workerd integration) / run build (wrangler dry-run) / run
      test:e2e (boots wrangler dev, checks health, 404, 400, CORS, request ID).
      All 6 UACs are met in code and tests. The board refused to tick the UAC
      boxes (its run-verify gate stays red, most likely because the Playwright
      browser cannot start in this sandbox for story 107-002), so the boxes are
      unticked; please tick after review. Note: a Worker has no startup phase,
      so the missing-setting failure happens on the first /api/v1 request, with
      the setting named in the 500 message.
    created_at: '2026-12-10T01:42:10.154Z'
    via: agent
---

## Description

As a developer on the Sole Surgeon team, I want a Hono.js Worker project with a health route and a consistent error format, so that every later endpoint has a safe, tested foundation. The Worker is the only component that will ever hold the Airtable API key, so its configuration and secret handling are set up first. Done means the Worker runs locally with Wrangler, a typed environment binding exists for the Airtable secrets, and every error leaves the Worker in the documented error shape.

## User Acceptance Criteria

- [ ] BE: GET /api/v1/health returns HTTP 200 with {"status":"ok"} and an "airtable" field of "reachable" or "unreachable" based on a lightweight base check.
- [ ] BE: A typed environment binding declares AIRTABLE_TOKEN, AIRTABLE_BASE_ID, TURNSTILE_SECRET and ALLOWED_ORIGIN, and startup fails with a clear message if one is missing.
- [ ] BE: Middleware adds a request ID to every response and CORS allows only the configured PWA origin.
- [ ] BE: Malformed JSON bodies and unknown routes return the documented error format ({error:{code,message,requestId}}) with HTTP 400 and 404, never a stack trace.
- [ ] DEVOPS: wrangler.jsonc defines dev and production environments, and secrets are read from a local .dev.vars file that is git-ignored.
- [ ] TEST: A Vitest unit test (Workers pool) covers the health route, request ID and error shape; an end-to-end check boots Wrangler dev and requests /api/v1/health and an unknown route.

## Test Requirements
- **Unit Tests:** [Description needed]
- **E2E Tests:** [Description needed]

## Dependencies
- None

## Notes

## Changelog
- **2026-12-10T01:41:51.676Z** — status: in-progress → qa
- **2026-12-10T01:15:31.852Z** — assignee added: alontechnologiesph@gmail.com (started work); status: pending → in-progress
- **2026-12-09T06:42:46.473Z** — Story created via `create-story-file.js`

## Related Documentation
- Prd: [v1.1.0.](../../002-prd-v1.1.0.md)
- Userflows: [v1.1.0.](../../100-userflows-v1.1.0.md)
- Design System: [v1.1.0.](../../125-design-system-v1.1.0.md)
- Frontend: [v1.0.0.](../../300-frontend-v1.0.0.md)
- Backend: [v1.0.0.](../../325-backend-v1.0.0.md)
- Api Contract: [v1.1.0.](../../350-api-contract-v1.1.0.md)
- Database: [v1.1.0.](../../375-database-schema-v1.1.0.md)
- Testing: [v1.0.0.](../../400-testing-strategy-v1.0.0.md)
- Devops: [v1.0.0.](../../425-devops-v1.0.0.md)
