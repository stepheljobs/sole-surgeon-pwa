---
story_id: 104-001
slug: implement-atelier-hub-treatment-queue-kanban-board-and-stage
epic_id: '104'
story_name: 'Implement Atelier Hub Treatment Queue kanban board and stage transitions'
story_status: pending
priority: high
story_points: 5
assignees: []
reporter: 'f97aa5ac-20c1-70f5-7388-b5903c5bbb47'
tags:
  - v1.0.0
dependencies: ['100-003']
created_at: '2026-11-30T10:51:33.370Z'
updated_at: '2026-11-30T10:51:33.370Z'
completed_at: null
uac_total: 6
uac_completed: 0
uac_pending: 6
uac_completion_pct: 0
uac_by_type:
  fe: 3
  be: 1
  db: 1
  devops: 0
  cli: 0
  test: 1
design_links: ['docs/assets/generated/20261130-atelier-hub-treatment-queue.png']
architecture_refs: ['docs/125-design-system-v1.0.0.md']
prd_feature: 'Hub-and-Spoke Stage Tracking'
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

As Aris Santos, I want to view pairs arranged in operational stages and advance them across the workflow, so that our central cleaning floor operates efficiently without lost pairs. Restoration teams need instant visibility into backlogs across cleaning, drying, and inspection. Done means the treatment queue renders a kanban-style board with Segmented Filter Bar controls, allows moving pairs between lifecycle stages, and syncs updates to the edge backend.

**PRD feature:** Hub-and-Spoke Stage Tracking

## User Acceptance Criteria

- [ ] FE: The Atelier Hub Treatment Queue renders stage columns (Hub Received, In Cleaning, Quality Inspection, In Transit to Kiosk, Ready for Pickup) with pair cards.
- [ ] FE: The Segmented Filter Bar allows switching between active atelier departments or filtering by urgency and base tier.
- [ ] BE: PATCH /api/v1/pairs/:pairId/stage updates the lifecycle status, validates transition rules, and returns HTTP 200 with updated stage info.
- [ ] DB: Appends an audit entry in pair_stage_history capturing previous_stage, new_stage, technician_id, and timestamp.
- [ ] FE: Attempting an invalid stage skip (e.g., from 'Hub Received' directly to 'Ready for Pickup') displays an explanatory error modal.
- [ ] TEST: A unit test verifies the state machine transition validator; a Playwright E2E test advances a pair from 'Hub Received' to 'In Cleaning' and verifies the card re-renders in the correct column.

## Test Requirements
- **Unit Tests:** A unit test verifies the state machine transition validator; a Playwright E2E test advances a pair from 'Hub Received' to 'In Cleaning' and verifies the card re-renders in the correct column.
- **E2E Tests:** A unit test verifies the state machine transition validator; a Playwright E2E test advances a pair from 'Hub Received' to 'In Cleaning' and verifies the card re-renders in the correct column.

## Dependencies
- Story 100-003

## Notes

## Changelog
- **2026-11-30T10:51:33.370Z** — Story created during guided project setup
