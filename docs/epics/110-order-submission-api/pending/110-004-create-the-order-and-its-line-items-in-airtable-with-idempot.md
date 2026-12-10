---
story_id: 110-004
slug: create-the-order-and-its-line-items-in-airtable-with-idempot
epic_id: '110'
story_name: Create the order and its line items in Airtable with idempotency
story_status: pending
priority: high
story_points: 5
assignees: []
reporter: unknown
tags:
  - v1.1.0
  - backend
dependencies:
  - 110-002
  - 110-003
created_at: '2026-12-09T06:42:55.074Z'
updated_at: '2026-12-09T06:42:55.074Z'
completed_at: null
uac_total: 6
uac_completed: 0
uac_pending: 6
uac_completion_pct: 0
uac_by_type:
  fe: 0
  be: 3
  db: 2
  devops: 0
  cli: 0
  test: 1
design_links: []
architecture_refs:
  - docs/350-api-contract-v1.1.0.md
  - docs/375-database-schema-v1.1.0.md
  - docs/175-c4-diagrams-v1.1.0.md
prd_feature: Order Submission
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
  - timestamp: '2026-12-09T06:42:55.074Z'
    action: created
    details: Story created via create-story-file.js
test_coverage: null
test_unit_status: pending
test_e2e_status: pending
test_integration_status: pending
---

## Description

As a Sole Surgeon staff member, I want each submitted order to appear in Airtable with its items and total, so that I can start working on it without re-typing. The Worker creates the Orders record and its line items in batches and uses the idempotency key to prevent duplicates on retry. Done means a successful POST /api/v1/orders returns the documented 201 response and the order is visible in Airtable with Status New and Source Sales PWA.

## User Acceptance Criteria

- [ ] BE: POST /api/v1/orders returns 201 with orderId, reference, total, currency, items and createdAt as defined in the API contract.
- [ ] DB: An Orders record is created with Customer link, Total, Customer Notes, Status New, Source Sales PWA and the Idempotency Key.
- [ ] DB: Order Items records (or the structure confirmed in the foundation story) are created in batches of at most 10 with name snapshot, quantity, unit price and line total.
- [ ] BE: Before creating, the service looks up an Orders record with the same Idempotency Key and, if found, returns the original response instead of creating a second order.
- [ ] BE: If the order is created but a line item batch fails, the service retries, and if it still fails it returns 502 with the order reference so staff can repair it; the failure is logged with the request ID.
- [ ] TEST: Unit tests cover the batching and idempotency paths; an integration test with mocked Airtable covers success, retry and partial failure; an end-to-end test against the development base creates one order and finds it in Airtable.

## Test Requirements
- **Unit Tests:** [Description needed]
- **E2E Tests:** [Description needed]

## Dependencies
- Story 110-002
- Story 110-003

## Notes

## Changelog
- **2026-12-09T06:42:55.074Z** — Story created via `create-story-file.js`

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
