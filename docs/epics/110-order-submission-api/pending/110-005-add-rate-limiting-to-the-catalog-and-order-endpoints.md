---
story_id: 110-005
slug: add-rate-limiting-to-the-catalog-and-order-endpoints
epic_id: '110'
story_name: Add rate limiting to the catalog and order endpoints
story_status: pending
priority: medium
story_points: 2
assignees: []
reporter: unknown
tags:
  - v1.1.0
  - backend
dependencies:
  - 110-001
created_at: '2026-12-09T06:42:56.556Z'
updated_at: '2026-12-09T06:42:56.556Z'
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
prd_feature: Spam and Abuse Protection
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
  - timestamp: '2026-12-09T06:42:56.556Z'
    action: created
    details: Story created via create-story-file.js
test_coverage: null
test_unit_status: pending
test_e2e_status: pending
test_integration_status: pending
---

## Description

As a business owner, I want limits on how often the endpoints can be called, so that bots and mistakes cannot exhaust Airtable's request allowance. The catalog and order endpoints get their own limits and the Worker also keeps its own outbound calls to Airtable under 5 per second. Done means excessive requests receive 429 with a Retry-After header and normal use is never blocked.

## User Acceptance Criteria

- [ ] BE: GET /api/v1/catalog is limited to 60 requests per minute per IP and POST /api/v1/orders to 5 per minute per IP, returning 429 RATE_LIMITED with a Retry-After header.
- [ ] BE: POST /api/v1/orders is additionally limited to 10 per hour per normalized phone number.
- [ ] BE: Outbound Airtable calls are throttled in the Worker to stay under 5 requests per second per base during bursts.
- [ ] BE: Limits are configurable through environment variables without a code change.
- [ ] TEST: Unit tests cover limit counting and reset; an end-to-end test sends a burst of requests and confirms the 429 response and that a later request succeeds.

## Test Requirements
- **Unit Tests:** [Description needed]
- **E2E Tests:** [Description needed]

## Dependencies
- Story 110-001

## Notes

## Changelog
- **2026-12-09T06:42:56.556Z** — Story created via `create-story-file.js`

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
