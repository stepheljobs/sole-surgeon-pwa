---
story_id: 108-001
slug: build-the-typed-airtable-client-with-paging-batching-and-rat
epic_id: '108'
story_name: 'Build the typed Airtable client with paging, batching and rate-limit backoff'
story_status: pending
priority: high
story_points: 5
assignees: []
reporter: unknown
tags:
  - v1.1.0
  - backend
dependencies:
  - 107-001
  - 107-004
created_at: '2026-12-09T06:42:47.673Z'
updated_at: '2026-12-09T06:42:47.673Z'
completed_at: null
uac_total: 6
uac_completed: 0
uac_pending: 6
uac_completion_pct: 0
uac_by_type:
  fe: 0
  be: 4
  db: 1
  devops: 0
  cli: 0
  test: 1
design_links: []
architecture_refs:
  - docs/150-tech-stacks-v1.1.0.md
  - docs/175-c4-diagrams-v1.1.0.md
  - docs/375-database-schema-v1.1.0.md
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
  - timestamp: '2026-12-09T06:42:47.673Z'
    action: created
    details: Story created via create-story-file.js
test_coverage: null
test_unit_status: pending
test_e2e_status: pending
test_integration_status: pending
---

## Description

As a developer, I want one typed Airtable client inside the Worker, so that every Airtable call handles paging, batching and rate limits the same way. Airtable allows 5 requests per second per base and 10 records per create call, so the client must queue, batch and back off. Done means catalog and order code can call the client without knowing about Airtable limits, and the client is the only module that reads the Airtable token.

## User Acceptance Criteria

- [ ] BE: The client lists records for a table with automatic offset paging (100 records per page) and returns a single typed array.
- [ ] BE: The client creates records in batches of at most 10 per request and returns the created record IDs in order.
- [ ] BE: On HTTP 429 or 503 from Airtable the client retries with exponential backoff and jitter up to a limit, then throws an UPSTREAM_ERROR.
- [ ] BE: Responses are validated with Zod and mapped through the field-mapping file; an unexpected field type raises a mapped error rather than leaking raw Airtable text.
- [ ] DB: The client supports filterByFormula lookups for Customers by phone and email and for Orders by Idempotency Key, with values escaped against formula injection.
- [ ] TEST: Vitest unit tests with mocked fetch cover paging, batching, 429 retry and escaping; an end-to-end test with Mock Service Worker runs a full read and create against simulated Airtable responses.

## Test Requirements
- **Unit Tests:** [Description needed]
- **E2E Tests:** [Description needed]

## Dependencies
- Story 107-001
- Story 107-004

## Notes

## Changelog
- **2026-12-09T06:42:47.673Z** — Story created via `create-story-file.js`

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
