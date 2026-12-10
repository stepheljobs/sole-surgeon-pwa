---
story_id: 109-002
slug: build-the-product-list-with-search-and-add-to-order-buttons
epic_id: '109'
story_name: Build the product list with search and add-to-order buttons
story_status: pending
priority: high
story_points: 5
assignees: []
reporter: unknown
tags:
  - v1.1.0
  - frontend
dependencies:
  - 109-001
  - 108-002
created_at: '2026-12-09T06:42:50.135Z'
updated_at: '2026-12-09T06:42:50.864Z'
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
  - docs/125-design-system-v1.1.0.md
  - docs/100-userflows-v1.1.0.md
  - docs/350-api-contract-v1.1.0.md
prd_feature: Product and Service Catalog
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
  - timestamp: '2026-12-09T06:42:50.135Z'
    action: created
    details: Story created via create-story-file.js
  - timestamp: '2026-12-09T06:42:50.540Z'
    action: updated
    details: 'note added: Mockup gap: skipped by --no-mocks'
test_coverage: null
test_unit_status: pending
test_e2e_status: pending
test_integration_status: pending
---

## Description

As a customer, I want to browse products and services with photos and prices and add them with one tap, so that building an order is quick. Each row has a photo, a name, a green price and a round plus button, inside a Product list card with a Product info subtitle, and a pill search field above it labelled ID / Product name. Done means the list loads from GET /api/v1/catalog, search filters it as the user types, and tapping plus adds the item to the order.

## User Acceptance Criteria

- [ ] FE: The Product list card shows 'Product list' with the subtitle 'Product info', and one ProductRow per catalog item with a rounded square photo, the name, the price in pesos in green, and a round outlined plus button.
- [ ] FE: The pill-shaped search field with a magnifier icon and placeholder 'ID / Product name' filters the list as the user types, matching code and name, with a clear button and a 'No items match' empty state.
- [ ] FE: Each row shows a Product or Service badge and, when the item is already in the order, the plus button is replaced by the quantity stepper.
- [ ] FE: While the catalog loads a skeleton list is shown; if the request fails an error banner with a retry button appears and the last cached catalog is used when available.
- [ ] FE: Items with no photo show a neutral placeholder image, and long names wrap without pushing the price or button off screen.
- [ ] TEST: Unit tests cover filtering, empty state and loading and error states with a mocked catalog; a Playwright E2E test searches for an item and adds it.
- [ ] FE: Generate and attach the concept mockup

## Test Requirements
- **Unit Tests:** [Description needed]
- **E2E Tests:** [Description needed]

## Dependencies
- Story 109-001
- Story 108-002

## Notes

- Mockup gap: skipped by --no-mocks
## Changelog
- **2026-12-09T06:42:50.864Z** — UAC added: FE: Generate and attach the concept mockup
- **2026-12-09T06:42:50.540Z** — note added: Mockup gap: skipped by --no-mocks
- **2026-12-09T06:42:50.135Z** — Story created via `create-story-file.js`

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
