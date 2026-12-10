---
story_id: 108-003
slug: add-catalog-search-type-filter-and-single-item-lookup
epic_id: '108'
story_name: 'Add catalog search, type filter and single-item lookup'
story_status: pending
priority: medium
story_points: 3
assignees: []
reporter: unknown
tags:
  - v1.1.0
  - backend
dependencies:
  - 108-002
created_at: '2026-12-09T06:42:48.433Z'
updated_at: '2026-12-09T06:42:48.433Z'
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
  - docs/175-c4-diagrams-v1.1.0.md
prd_feature: Catalog Search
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
  - timestamp: '2026-12-09T06:42:48.433Z'
    action: created
    details: Story created via create-story-file.js
test_coverage: null
test_unit_status: pending
test_e2e_status: pending
test_integration_status: pending
---

## Description

As a customer, I want to search the catalog by ID or product name and filter by product or service, so that I can find an item quickly. The search box in the current form is labelled ID / Product name. Done means the catalog endpoint supports q and type query parameters, a single item can be fetched by ID, and the behaviour matches the API contract.

## User Acceptance Criteria

- [ ] BE: GET /api/v1/catalog?q=deep returns only items whose code or name contains the text, ignoring case and accents.
- [ ] BE: GET /api/v1/catalog?type=service returns only services, and an invalid type returns 400 VALIDATION_FAILED.
- [ ] BE: GET /api/v1/catalog/:id returns one item, and returns 404 ITEM_NOT_FOUND for an unknown or inactive item.
- [ ] BE: Searching and filtering run against the cached catalog and cause no extra Airtable requests.
- [ ] TEST: Vitest unit tests cover match, no match, mixed case, empty query and invalid type; an end-to-end API test calls the endpoint with q and type.

## Test Requirements
- **Unit Tests:** [Description needed]
- **E2E Tests:** [Description needed]

## Dependencies
- Story 108-002

## Notes

## Changelog
- **2026-12-09T06:42:48.433Z** — Story created via `create-story-file.js`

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
