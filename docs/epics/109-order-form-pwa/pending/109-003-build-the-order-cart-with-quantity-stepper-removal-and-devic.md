---
story_id: 109-003
slug: build-the-order-cart-with-quantity-stepper-removal-and-devic
epic_id: '109'
story_name: 'Build the order cart with quantity stepper, removal and device persistence'
story_status: pending
priority: high
story_points: 5
assignees: []
reporter: unknown
tags:
  - v1.1.0
  - frontend
dependencies:
  - 109-002
created_at: '2026-12-09T06:42:51.033Z'
updated_at: '2026-12-09T06:42:51.745Z'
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
  - docs/125-design-system-v1.1.0.md
  - docs/100-userflows-v1.1.0.md
  - docs/150-tech-stacks-v1.1.0.md
prd_feature: Order Builder (Add to Order)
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
  - timestamp: '2026-12-09T06:42:51.033Z'
    action: created
    details: Story created via create-story-file.js
  - timestamp: '2026-12-09T06:42:51.416Z'
    action: updated
    details: 'note added: Mockup gap: skipped by --no-mocks'
test_coverage: null
test_unit_status: pending
test_e2e_status: pending
test_integration_status: pending
---

## Description

As a customer, I want to change quantities, remove items and not lose my order if I close the page, so that I can build a mixed order of products and services at my own pace. Bianca may add several services for several pairs. Done means the cart supports add, increase, decrease and remove, shows a running total in a sticky bar, and survives reloads from device storage.

## User Acceptance Criteria

- [ ] FE: The quantity stepper (minus, count, plus) appears on an added item, allows quantities 1 to 99, and removes the item when decreased below 1.
- [ ] FE: A sticky CartBar shows the item count and running total in pesos and scrolls the user to the customer information section when tapped.
- [ ] FE: The cart and typed customer details are saved to localStorage on every change and restored on reload, and are cleared after a successful order.
- [ ] FE: If a stored item is no longer in the catalog or has been deactivated, it is flagged 'No longer available' and excluded from the total until removed.
- [ ] FE: If a stored item's price has changed, the cart uses the new price and shows a notice that prices were updated.
- [ ] FE: Empty state: removing the last item returns the cart to empty, hides the CartBar and disables Submit.
- [ ] TEST: Zustand store unit tests cover add, increase, decrease, remove, persistence and stale items; a Playwright E2E test reloads the page mid-order and confirms the cart is restored.
- [ ] FE: Generate and attach the concept mockup

## Test Requirements
- **Unit Tests:** [Description needed]
- **E2E Tests:** [Description needed]

## Dependencies
- Story 109-002

## Notes

- Mockup gap: skipped by --no-mocks
## Changelog
- **2026-12-09T06:42:51.745Z** — UAC added: FE: Generate and attach the concept mockup
- **2026-12-09T06:42:51.416Z** — note added: Mockup gap: skipped by --no-mocks
- **2026-12-09T06:42:51.033Z** — Story created via `create-story-file.js`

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
