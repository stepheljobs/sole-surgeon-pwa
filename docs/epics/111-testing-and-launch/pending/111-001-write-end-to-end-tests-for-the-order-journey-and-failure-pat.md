---
story_id: 111-001
slug: write-end-to-end-tests-for-the-order-journey-and-failure-pat
epic_id: '111'
story_name: Write end-to-end tests for the order journey and failure paths
story_status: pending
priority: high
story_points: 5
assignees: []
reporter: unknown
tags:
  - v1.1.0
  - test
dependencies:
  - 109-006
  - 110-004
created_at: '2026-12-09T06:42:58.081Z'
updated_at: '2026-12-09T06:42:58.081Z'
completed_at: null
uac_total: 5
uac_completed: 0
uac_pending: 5
uac_completion_pct: 0
uac_by_type:
  fe: 0
  be: 2
  db: 0
  devops: 1
  cli: 0
  test: 2
design_links: []
architecture_refs:
  - docs/100-userflows-v1.1.0.md
  - docs/150-tech-stacks-v1.1.0.md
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
  - timestamp: '2026-12-09T06:42:58.081Z'
    action: created
    details: Story created via create-story-file.js
test_coverage: null
test_unit_status: pending
test_e2e_status: pending
test_integration_status: pending
---

## Description

As a developer, I want automated end-to-end tests of the whole order journey, so that a change never silently breaks ordering. The tests run the PWA against the Worker with mocked Airtable on phone-sized viewports. Done means the happy path and every failure path in the user flows are covered and run in CI.

## User Acceptance Criteria

- [ ] TEST: Unit tests cover the test fixtures and a Playwright E2E test covers the happy path: load the form, search, add a product and a service, change quantity, fill name, phone, email and notes, check the total and submit, then see the confirmation reference.
- [ ] BE: Failure paths (invalid input, an empty cart, a 409 price change, an Airtable 5xx failure with a successful retry using the same idempotency key, and a deactivated item in the cart) each have a Playwright test asserting the on-screen result.
- [ ] TEST: Unit tests for the Airtable mock harness verify it simulates success, 4xx and 5xx responses, and the E2E tests in the Playwright suite (happy path; invalid input; empty cart; price change 409; failed request with retry; deactivated item) runs on Chromium and a Mobile Safari viewport at 390 px wide on every pull request in CI.
- [ ] BE: A test harness runs the Worker with a mocked Airtable service that can return 4xx and 5xx failures on demand, so end-to-end tests never touch the real base.
- [ ] DEVOPS: CI uploads Playwright traces and screenshots as artifacts for any failing run.

## Test Requirements
- **Unit Tests:** [Description needed]
- **E2E Tests:** [Description needed]

## Dependencies
- Story 109-006
- Story 110-004

## Notes

## Changelog
- **2026-12-09T06:42:58.081Z** — Story created via `create-story-file.js`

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
