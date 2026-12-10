---
story_id: 108-004
slug: guarantee-the-airtable-key-never-leaks-through-responses-log
epic_id: '108'
story_name: 'Guarantee the Airtable key never leaks through responses, logs or bundles'
story_status: pending
priority: high
story_points: 3
assignees: []
reporter: unknown
tags:
  - v1.1.0
  - backend
  - security
dependencies:
  - 108-001
created_at: '2026-12-09T06:42:48.813Z'
updated_at: '2026-12-09T06:42:48.813Z'
completed_at: null
uac_total: 5
uac_completed: 0
uac_pending: 5
uac_completion_pct: 0
uac_by_type:
  fe: 0
  be: 2
  db: 0
  devops: 2
  cli: 0
  test: 1
design_links: []
architecture_refs:
  - docs/150-tech-stacks-v1.1.0.md
  - docs/350-api-contract-v1.1.0.md
  - docs/175-c4-diagrams-v1.1.0.md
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
  - timestamp: '2026-12-09T06:42:48.813Z'
    action: created
    details: Story created via create-story-file.js
test_coverage: null
test_unit_status: pending
test_e2e_status: pending
test_integration_status: pending
---

## Description

As a business owner, I want proof that the Airtable API key can never reach a customer, so that the business data stays safe. Errors from Airtable can contain request details, so they must be mapped before leaving the Worker. Done means no response, log line or build output contains the token, and a test fails if one ever does.

## User Acceptance Criteria

- [ ] BE: A global error handler maps every Airtable or internal error to the documented error codes and never returns raw Airtable messages, headers or URLs.
- [ ] BE: Logging redacts the Authorization header and any value matching an Airtable token pattern, and logs include the request ID.
- [ ] DEVOPS: The Airtable token is bound only as a Worker secret with the least scopes (read and write records) on the one base, documented in the README with a rotation procedure.
- [ ] DEVOPS: The CI secret scan checks the built PWA bundle and fails the build if the token or base ID appears.
- [ ] TEST: Unit tests simulate Airtable 401, 403, 422 and 500 responses and assert the client sees only mapped errors; an end-to-end test greps real responses and logs from a test run for the token and finds none.

## Test Requirements
- **Unit Tests:** [Description needed]
- **E2E Tests:** [Description needed]

## Dependencies
- Story 108-001

## Notes

## Changelog
- **2026-12-09T06:42:48.813Z** — Story created via `create-story-file.js`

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
