---
story_id: 109-004
slug: build-the-customer-information-form-with-validation
epic_id: '109'
story_name: Build the customer information form with validation
story_status: pending
priority: high
story_points: 3
assignees: []
reporter: unknown
tags:
  - v1.1.0
  - frontend
dependencies:
  - 109-001
created_at: '2026-12-09T06:42:51.914Z'
updated_at: '2026-12-09T06:42:52.682Z'
completed_at: null
uac_total: 8
uac_completed: 0
uac_pending: 8
uac_completion_pct: 0
uac_by_type:
  fe: 7
  be: 0
  db: 0
  devops: 0
  cli: 0
  test: 1
design_links: []
architecture_refs:
  - docs/100-userflows-v1.1.0.md
  - docs/125-design-system-v1.1.0.md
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
  - timestamp: '2026-12-09T06:42:51.914Z'
    action: created
    details: Story created via create-story-file.js
  - timestamp: '2026-12-09T06:42:52.341Z'
    action: updated
    details: 'note added: Mockup gap: skipped by --no-mocks'
test_coverage: null
test_unit_status: pending
test_e2e_status: pending
test_integration_status: pending
---

## Description

As a customer, I want to enter my name, phone number, email and notes easily, so that Sole Surgeon can contact me about my order. The fields are full name, phone number, email and notes. Done means the Customer information section validates input in the browser using the shared schema, with clear inline messages and touch-friendly inputs.

## User Acceptance Criteria

- [ ] FE: The Customer information section contains four fields: Full name (required), Phone number (required), Email (optional) and Notes (optional multi-line).
- [ ] FE: Validation uses the shared Zod schema: name 2 to 120 characters, Philippine phone formats (09xx, +639xx) normalized, valid email, notes up to 1000 characters, with inline messages shown after the field is touched or on submit.
- [ ] FE: Inputs use the right mobile keyboards (tel for phone, email for email), autocomplete attributes, and at least 48 px touch height.
- [ ] FE: Typed values are retained when the user changes language or reloads the page.
- [ ] FE: Pasting a phone number with spaces or dashes is accepted and normalized.
- [ ] FE: Invalid input (letters in the phone field, a malformed email, a name that is too short) shows an inline error and blocks submit.
- [ ] TEST: Unit tests cover each validation rule and normalization; a Playwright E2E test fills the form with valid and invalid values and checks the messages.
- [ ] FE: Generate and attach the concept mockup

## Test Requirements
- **Unit Tests:** [Description needed]
- **E2E Tests:** [Description needed]

## Dependencies
- Story 109-001

## Notes

- Mockup gap: skipped by --no-mocks
## Changelog
- **2026-12-09T06:42:52.682Z** — UAC added: FE: Generate and attach the concept mockup
- **2026-12-09T06:42:52.341Z** — note added: Mockup gap: skipped by --no-mocks
- **2026-12-09T06:42:51.914Z** — Story created via `create-story-file.js`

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
