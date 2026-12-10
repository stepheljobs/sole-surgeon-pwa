---
story_id: 109-005
slug: build-the-order-summary-with-total-price-before-sending
epic_id: '109'
story_name: Build the order summary with total price before sending
story_status: pending
priority: high
story_points: 3
assignees: []
reporter: unknown
tags:
  - v1.1.0
  - frontend
dependencies:
  - 109-003
  - 109-004
created_at: '2026-12-09T06:42:52.850Z'
updated_at: '2026-12-09T06:42:53.622Z'
completed_at: null
uac_total: 6
uac_completed: 0
uac_pending: 6
uac_completion_pct: 0
uac_by_type:
  fe: 5
  be: 0
  db: 0
  devops: 0
  cli: 0
  test: 1
design_links: []
architecture_refs:
  - docs/100-userflows-v1.1.0.md
  - docs/125-design-system-v1.1.0.md
prd_feature: Order Summary and Total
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
  - timestamp: '2026-12-09T06:42:52.850Z'
    action: created
    details: Story created via create-story-file.js
  - timestamp: '2026-12-09T06:42:53.264Z'
    action: updated
    details: 'note added: Mockup gap: skipped by --no-mocks'
test_coverage: null
test_unit_status: pending
test_e2e_status: pending
test_integration_status: pending
---

## Description

As a customer, I want to see everything I am about to order and the total price before I send it, so that there are no surprises. The summary lists each line with quantity and line total and ends with the total price. Done means the summary matches the cart exactly and the total is computed with the same pesos rounding the backend uses.

## User Acceptance Criteria

- [ ] FE: The OrderSummary lists each item with name, quantity, unit price and line total, and ends with a clearly emphasised Total price in pesos.
- [ ] FE: Each summary line has a quick control to edit the quantity or remove the item, updating the total immediately.
- [ ] FE: An empty cart shows 'Add at least one item' with a link back to the product list, and the summary is hidden from submit until the cart has an item.
- [ ] FE: Prices are formatted as Philippine pesos with thousands separators, and totals are computed in whole centavos to avoid rounding errors.
- [ ] TEST: Unit tests cover total calculation, formatting and the empty state; a Playwright E2E test adds items and compares the displayed total to the expected value.
- [ ] FE: Generate and attach the concept mockup

## Test Requirements
- **Unit Tests:** [Description needed]
- **E2E Tests:** [Description needed]

## Dependencies
- Story 109-003
- Story 109-004

## Notes

- Mockup gap: skipped by --no-mocks
## Changelog
- **2026-12-09T06:42:53.622Z** — UAC added: FE: Generate and attach the concept mockup
- **2026-12-09T06:42:53.264Z** — note added: Mockup gap: skipped by --no-mocks
- **2026-12-09T06:42:52.850Z** — Story created via `create-story-file.js`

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
