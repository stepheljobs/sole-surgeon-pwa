---
story_id: 107-004
slug: confirm-the-airtable-base-structure-and-prepare-a-developmen
epic_id: '107'
story_name: Confirm the Airtable base structure and prepare a development base
story_status: pending
priority: high
story_points: 2
assignees:
  - sub: f97aa5ac-20c1-70f5-7388-b5903c5bbb47
    displayName: alontechnologiesph@gmail.com
reporter: unknown
tags:
  - v1.1.0
  - airtable
dependencies: []
created_at: '2026-12-09T06:42:47.474Z'
updated_at: '2026-12-10T01:42:14+00:00'
completed_at: null
uac_total: 7
uac_completed: 0
uac_pending: 7
uac_completion_pct: 0
uac_by_type:
  fe: 0
  be: 1
  db: 3
  devops: 0
  cli: 2
  test: 1
design_links: []
architecture_refs:
  - docs/375-database-schema-v1.1.0.md
  - docs/350-api-contract-v1.1.0.md
prd_feature: Airtable Proxy Backend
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
  - timestamp: '2026-12-09T06:42:47.474Z'
    action: created
    details: Story created via create-story-file.js
  - timestamp: '2026-12-10T01:15:31.762Z'
    action: updated
    details: >-
      assignee added: alontechnologiesph@gmail.com (started work); status:
      pending → in-progress
test_coverage: null
test_unit_status: pending
test_e2e_status: pending
test_integration_status: pending
started_at: '2026-12-10T01:15:31.762Z'
comments:
  - id: cmt-20261210T014210Z-6a0e
    author: alontechnologiesph@gmail.com
    body: >-
      Built: apps/api/src/airtable/field-mapping.ts (single file naming every
      table/field, PROPOSED names from the schema doc, Order Items as a separate
      table), verify-mapping.ts (startup-style check using Airtable
      UNKNOWN_FIELD_NAME on a fields[] read, no schema scope needed),
      map-catalog.ts, tests against a recorded sample (all pass). Docs patched
      to API contract v1.1.1 and database schema v1.1.1. Needs the owner (cannot
      be done from here): confirm names against the real base, create the dev
      base with 5-10 items, add Source/Idempotency Key/Order Items, create the
      records-only token, and run npm run dev to see the mapping check pass
      against the real dev base. The 'end-to-end read of the dev base' test part
      is therefore open.
    created_at: '2026-12-10T01:42:10.343Z'
    via: agent
---

## Description

As a product owner, I want the real Airtable base structure confirmed and a safe development copy prepared, so that the backend maps to the actual tables and no development work touches live orders. The database schema document lists proposed table and field names that came from the order form, so they must be checked against the base. Done means the schema document is updated with the real names, any missing fields are added by hand in Airtable, and a development base with sample data exists.

## User Acceptance Criteria

- [ ] DB: The real table names, field names and field types for Catalog, Customers, Orders and Order Items are recorded in the database schema document, replacing every proposed name that differs.
- [ ] DB: The fields the module writes (Source, Idempotency Key, and the Order Items table if it does not exist) are added to the base by hand, and the line-item structure (separate table versus a field in the order) is decided and documented.
- [ ] DB: A development base is created as a duplicate with 5 to 10 catalog items including a product, a service, and an item without a photo.
- [ ] CLI: A scoped Airtable personal access token for the development base (read and write records only, one base) is created and stored as a Wrangler secret for the dev environment.
- [ ] BE: If the field-mapping file names a field that is missing from the base or has the wrong type, the Worker fails at startup with a clear error that names the field, instead of returning bad data (invalid input case).
- [ ] CLI: A field-mapping file in the Worker repository maps each real Airtable field name to the API contract, so a renamed field is a one-file change.
- [ ] TEST: A unit test validates the field-mapping file against a recorded sample Airtable response, and an end-to-end read of the development base returns at least one catalog record.

## Test Requirements
- **Unit Tests:** [Description needed]
- **E2E Tests:** [Description needed]

## Dependencies
- None

## Notes

## Changelog
- **2026-12-10T01:15:31.762Z** — assignee added: alontechnologiesph@gmail.com (started work); status: pending → in-progress
- **2026-12-09T06:42:47.474Z** — Story created via `create-story-file.js`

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
