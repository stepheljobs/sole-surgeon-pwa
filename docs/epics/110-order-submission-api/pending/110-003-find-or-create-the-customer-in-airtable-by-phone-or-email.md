---
story_id: 110-003
slug: find-or-create-the-customer-in-airtable-by-phone-or-email
epic_id: '110'
story_name: Find or create the customer in Airtable by phone or email
story_status: pending
priority: high
story_points: 3
assignees: []
reporter: unknown
tags:
  - v1.1.0
  - backend
dependencies:
  - 108-001
created_at: '2026-12-09T06:42:54.655Z'
updated_at: '2026-12-09T06:42:54.655Z'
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
  - docs/375-database-schema-v1.1.0.md
  - docs/350-api-contract-v1.1.0.md
prd_feature: Customer Information Section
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
  - timestamp: '2026-12-09T06:42:54.655Z'
    action: created
    details: Story created via create-story-file.js
test_coverage: null
test_unit_status: pending
test_e2e_status: pending
test_integration_status: pending
---

## Description

As a Sole Surgeon staff member, I want returning customers linked to their existing Airtable record, so that the customer list stays clean. The Worker matches by normalized phone, then by email, and creates a new customer only when none is found. Done means an order always links to exactly one customer record, with no duplicates for the same phone number.

## User Acceptance Criteria

- [ ] BE: The customer service searches the Customers table by normalized phone number first and by email second and returns the matching record ID.
- [ ] BE: If the Airtable lookup fails with a 5xx error or times out, the endpoint returns 502 UPSTREAM_ERROR and creates neither a customer nor an order.
- [ ] DB: When no match exists a Customers record is created with Full Name, Phone, Email and Notes.
- [ ] DB: When a match exists the stored name is not overwritten, and new notes are appended with a date stamp rather than replacing old notes.
- [ ] BE: If two customers match the same phone, the oldest record is used and a warning is logged without the personal data.
- [ ] TEST: Unit tests cover match by phone, match by email, no match and duplicate match; an end-to-end test with mocked Airtable verifies exactly one create call for a new customer and none for an existing one.

## Test Requirements
- **Unit Tests:** [Description needed]
- **E2E Tests:** [Description needed]

## Dependencies
- Story 108-001

## Notes

## Changelog
- **2026-12-09T06:42:54.655Z** — Story created via `create-story-file.js`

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
