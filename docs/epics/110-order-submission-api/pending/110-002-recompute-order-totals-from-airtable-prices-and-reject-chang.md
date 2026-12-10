---
story_id: 110-002
slug: recompute-order-totals-from-airtable-prices-and-reject-chang
epic_id: '110'
story_name: Recompute order totals from Airtable prices and reject changed prices
story_status: pending
priority: high
story_points: 5
assignees: []
reporter: unknown
tags:
  - v1.1.0
  - backend
dependencies:
  - 110-001
  - 108-002
created_at: '2026-12-09T06:42:54.218Z'
updated_at: '2026-12-09T06:42:54.218Z'
completed_at: null
uac_total: 5
uac_completed: 0
uac_pending: 5
uac_completion_pct: 0
uac_by_type:
  fe: 0
  be: 4
  db: 0
  devops: 0
  cli: 0
  test: 1
design_links: []
architecture_refs:
  - docs/350-api-contract-v1.1.0.md
  - docs/150-tech-stacks-v1.1.0.md
  - docs/175-c4-diagrams-v1.1.0.md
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
  - timestamp: '2026-12-09T06:42:54.218Z'
    action: created
    details: Story created via create-story-file.js
test_coverage: null
test_unit_status: pending
test_e2e_status: pending
test_integration_status: pending
---

## Description

As a business owner, I want the server to decide the price of every order, so that nobody can change what they pay by editing the page. The Worker reads current catalog prices, computes line totals and compares the total with what the customer saw. Done means every order total comes from Airtable prices and a mismatch returns the new total so the customer can confirm.

## User Acceptance Criteria

- [ ] BE: The pricing service resolves each itemId against the cached active catalog and computes unit price, line total and order total in whole centavos.
- [ ] BE: An unknown or inactive itemId returns 404 ITEM_NOT_FOUND naming the item.
- [ ] BE: If clientTotal is present and differs from the server total, the endpoint returns 409 PRICE_CHANGED with the new items and total and creates nothing in Airtable.
- [ ] BE: The client-provided unit prices are ignored entirely; the request schema does not accept them.
- [ ] TEST: Unit tests cover correct totals, rounding, unknown items and price mismatch; an end-to-end test with mocked Airtable changes a price between page load and submit and expects 409.

## Test Requirements
- **Unit Tests:** [Description needed]
- **E2E Tests:** [Description needed]

## Dependencies
- Story 110-001
- Story 108-002

## Notes

## Changelog
- **2026-12-09T06:42:54.218Z** — Story created via `create-story-file.js`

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
