---
story_id: 111-002
slug: run-acceptance-on-a-copy-of-the-real-airtable-base-and-prepa
epic_id: '111'
story_name: Run acceptance on a copy of the real Airtable base and prepare go-live
story_status: pending
priority: high
story_points: 3
assignees: []
reporter: unknown
tags:
  - v1.1.0
  - devops
dependencies:
  - 111-001
  - 108-004
created_at: '2026-12-09T06:42:59.474Z'
updated_at: '2026-12-09T06:42:59.474Z'
completed_at: null
uac_total: 7
uac_completed: 0
uac_pending: 7
uac_completion_pct: 0
uac_by_type:
  fe: 0
  be: 1
  db: 2
  devops: 2
  cli: 1
  test: 1
design_links: []
architecture_refs:
  - docs/375-database-schema-v1.1.0.md
  - docs/150-tech-stacks-v1.1.0.md
  - docs/175-c4-diagrams-v1.1.0.md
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
  - timestamp: '2026-12-09T06:42:59.474Z'
    action: created
    details: Story created via create-story-file.js
test_coverage: null
test_unit_status: pending
test_e2e_status: pending
test_integration_status: pending
---

## Description

As a product owner, I want to test the order form against a copy of the real Airtable base with the real team and then switch it on, so that the first live order is not the first real test. The checklist covers production secrets, the catalog, the order structure, and how staff will see new orders. Done means staff confirm that test orders look right in Airtable and the production Worker and PWA are live on the agreed domain.

## User Acceptance Criteria

- [ ] DEVOPS: Production secrets (Airtable token with one-base scope, base ID, Turnstile keys) are set and the previous test token is revoked.
- [ ] DEVOPS: The PWA and Worker are served from the agreed domains with HTTPS, and the CORS allowed origin matches the PWA domain exactly.
- [ ] BE: The production Worker returns 200 from /api/v1/health with Airtable reachable, and rejects a request from an unknown origin (403 error path).
- [ ] DB: Five test orders (single item, multiple quantities, product plus service, returning customer, long notes) are placed against a copy of the real base and verified field by field in Airtable by a Sole Surgeon staff member.
- [ ] DB: Staff views and automations in Airtable that previously used the old form's records still work with Source Sales PWA orders, or the changes needed are listed and made.
- [ ] CLI: A go-live checklist and a rollback plan (switch the link back to the old form) are written and agreed.
- [ ] TEST: The unit test suite and the E2E suite both pass on the release candidate, and one final E2E run places a real order on production that is then marked as a test in Airtable.

## Test Requirements
- **Unit Tests:** [Description needed]
- **E2E Tests:** [Description needed]

## Dependencies
- Story 111-001
- Story 108-004

## Notes

## Changelog
- **2026-12-09T06:42:59.474Z** — Story created via `create-story-file.js`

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
