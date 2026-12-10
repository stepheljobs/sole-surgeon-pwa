---
story_id: 108-002
slug: serve-the-product-and-service-catalog-from-get-catalog-with-
epic_id: '108'
story_name: Serve the product and service catalog from GET /catalog with edge caching
story_status: pending
priority: high
story_points: 5
assignees: []
reporter: unknown
tags:
  - v1.1.0
  - backend
dependencies:
  - 108-001
created_at: '2026-12-09T06:42:48.052Z'
updated_at: '2026-12-09T06:42:48.052Z'
completed_at: null
uac_total: 6
uac_completed: 0
uac_pending: 6
uac_completion_pct: 0
uac_by_type:
  fe: 0
  be: 4
  db: 1
  devops: 0
  cli: 0
  test: 1
design_links: []
architecture_refs:
  - docs/350-api-contract-v1.1.0.md
  - docs/375-database-schema-v1.1.0.md
  - docs/175-c4-diagrams-v1.1.0.md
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
  - timestamp: '2026-12-09T06:42:48.052Z'
    action: created
    details: Story created via create-story-file.js
test_coverage: null
test_unit_status: pending
test_e2e_status: pending
test_integration_status: pending
---

## Description

As a customer, I want the product and service list to load quickly and show current prices, so that I can choose what to order. The Worker reads the Catalog table from Airtable, keeps only active items and caches the result for about 60 seconds at the edge. Done means GET /api/v1/catalog returns the documented JSON, a price edited in Airtable appears within the cache window, and Airtable is called at most once per cache period under load.

## User Acceptance Criteria

- [ ] BE: GET /api/v1/catalog returns {items, cachedAt} where each item has id, code, name, type, price, currency PHP, imageUrl, description and active, as defined in the API contract.
- [ ] BE: Only records with Active checked are returned, ordered by Sort Order and then by name.
- [ ] BE: The response is cached at the edge for 60 seconds; concurrent requests during a refresh share one Airtable read.
- [ ] BE: If Airtable fails and a stale cached copy exists, the stale copy is returned with a stale flag; if there is no copy, the endpoint returns 502 UPSTREAM_ERROR.
- [ ] DB: The first attachment of the Photo field is used as imageUrl, and items with no photo return a null imageUrl.
- [ ] TEST: Unit tests cover mapping, filtering of inactive items and cache behaviour; an integration test with mocked Airtable verifies the stale fallback; an end-to-end test confirms a changed price appears after cache expiry.

## Test Requirements
- **Unit Tests:** [Description needed]
- **E2E Tests:** [Description needed]

## Dependencies
- Story 108-001

## Notes

## Changelog
- **2026-12-09T06:42:48.052Z** — Story created via `create-story-file.js`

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
