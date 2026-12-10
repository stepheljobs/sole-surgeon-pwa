---
story_id: 100-003
slug: implement-continuous-two-way-airtable-synchronization-engine
epic_id: '100'
story_name: 'Implement continuous two-way Airtable synchronization engine'
story_status: pending
priority: high
story_points: 5
assignees: []
reporter: 'f97aa5ac-20c1-70f5-7388-b5903c5bbb47'
tags:
  - v1.0.0
dependencies: ['100-002']
created_at: '2026-11-30T10:51:33.370Z'
updated_at: '2026-11-30T10:51:33.370Z'
completed_at: null
uac_total: 5
uac_completed: 0
uac_pending: 5
uac_completion_pct: 0
uac_by_type:
  fe: 0
  be: 3
  db: 1
  devops: 0
  cli: 0
  test: 1
design_links: []
architecture_refs: ['docs/150-tech-stacks-v1.0.0.md', 'docs/175-c4-diagrams-v1.0.0.md']
prd_feature: 'Continuous Two-Way Airtable Synchronization'
changelog:
  - timestamp: '2026-11-30T10:51:33.370Z'
    action: created
    details: Story created during guided project setup
test_coverage: null
test_unit_status: pending
test_e2e_status: pending
test_integration_status: pending
---

## Description

As Aris Santos, I want intake and status updates automatically synced to Airtable with offline replay support, so that central atelier records remain consistent with counter operations. Kiosk operations cannot stall when network quality degrades. Done means an edge sync worker queues mutations in an idempotent queue, pushes records to the Airtable REST API, handles bi-directional poll updates, and stores sync conflict markers in the local database.

**PRD feature:** Continuous Two-Way Airtable Synchronization

## User Acceptance Criteria

- [ ] BE: POST /api/v1/sync/push accepts an array of queued mutations, reconciles against Airtable tables via official REST endpoints, and returns HTTP 200 with synced IDs.
- [ ] BE: GET /api/v1/sync/pull fetches modified records from Airtable since the last sync cursor and returns HTTP 200 with an array of patch operations.
- [ ] DB: Local sync_log records every push/pull transaction with status 'pending', 'synced', or 'failed' and an incremental replay attempt count.
- [ ] BE: Airtable rate limit responses (HTTP 429) trigger exponential backoff with jitter and preserve queued mutations in SQLite/D1 without data loss.
- [ ] TEST: A unit test verifies the Airtable conflict resolution serializer; an E2E test simulates a network drop during push and verifies automatic replay upon reconnection.

## Test Requirements
- **Unit Tests:** A unit test verifies the Airtable conflict resolution serializer; an E2E test simulates a network drop during push and verifies automatic replay upon reconnection.
- **E2E Tests:** A unit test verifies the Airtable conflict resolution serializer; an E2E test simulates a network drop during push and verifies automatic replay upon reconnection.

## Dependencies
- Story 100-002

## Notes

## Changelog
- **2026-11-30T10:51:33.370Z** — Story created during guided project setup
