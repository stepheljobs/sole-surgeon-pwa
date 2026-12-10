---
story_id: 109-006
slug: build-the-submit-flow-error-recovery-and-confirmation-screen
epic_id: '109'
story_name: 'Build the submit flow, error recovery and confirmation screen'
story_status: pending
priority: high
story_points: 5
assignees: []
reporter: unknown
tags:
  - v1.1.0
  - frontend
dependencies:
  - 109-005
  - 110-004
created_at: '2026-12-09T06:42:55.513Z'
updated_at: '2026-12-09T06:42:56.375Z'
completed_at: null
uac_total: 7
uac_completed: 0
uac_pending: 7
uac_completion_pct: 0
uac_by_type:
  fe: 6
  be: 0
  db: 0
  devops: 0
  cli: 0
  test: 1
design_links: []
architecture_refs:
  - docs/100-userflows-v1.1.0.md
  - docs/350-api-contract-v1.1.0.md
  - docs/125-design-system-v1.1.0.md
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
  - timestamp: '2026-12-09T06:42:55.513Z'
    action: created
    details: Story created via create-story-file.js
  - timestamp: '2026-12-09T06:42:55.942Z'
    action: updated
    details: 'note added: Mockup gap: skipped by --no-mocks'
test_coverage: null
test_unit_status: pending
test_e2e_status: pending
test_integration_status: pending
---

## Description

As a customer, I want a clear Submit button and a clear result, so that I know my order was received or can easily retry. Submitting calls POST /api/v1/orders and shows a confirmation with the order reference. Done means the happy path, validation errors, a changed price, and network or Airtable failures all end in a clear screen without losing the customer's order.

## User Acceptance Criteria

- [ ] FE: The Submit button is disabled until the cart is non-empty and required fields are valid, shows a sending state, and locks against double taps.
- [ ] FE: A successful POST /api/v1/orders shows the ConfirmationScreen with the order reference, items, total and a 'Place another order' button, and clears the cart and details.
- [ ] FE: A 409 PRICE_CHANGED response shows the updated items and total and asks the customer to confirm before sending again.
- [ ] FE: A network failure or 502 UPSTREAM_ERROR shows 'We could not send your order. Your items are saved. Try again.' and keeps the cart, details and the same idempotency key for the retry.
- [ ] FE: A 400 VALIDATION_FAILED response highlights the offending fields from the response, and a Turnstile failure re-runs the challenge with a friendly message.
- [ ] TEST: Unit tests cover each response path with a mocked API; a Playwright end-to-end test submits a full order and a retried order after a simulated failure.
- [ ] FE: Generate and attach the concept mockup

## Test Requirements
- **Unit Tests:** [Description needed]
- **E2E Tests:** [Description needed]

## Dependencies
- Story 109-005
- Story 110-004

## Notes

- Mockup gap: skipped by --no-mocks
## Changelog
- **2026-12-09T06:42:56.375Z** — UAC added: FE: Generate and attach the concept mockup
- **2026-12-09T06:42:55.942Z** — note added: Mockup gap: skipped by --no-mocks
- **2026-12-09T06:42:55.513Z** — Story created via `create-story-file.js`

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
