---
story_id: 104-002
slug: build-pair-restoration-detail-modal-and-step-by-step-checkli
epic_id: '104'
story_name: 'Build pair restoration detail modal and step-by-step checklist'
story_status: pending
priority: high
story_points: 5
assignees: []
reporter: 'f97aa5ac-20c1-70f5-7388-b5903c5bbb47'
tags:
  - v1.0.0
dependencies: ['104-001']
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

As Aris Santos, I want to inspect a pair's logged defects, photo angles, and service checklists in a modal, so that delicate materials receive the exact requested treatment. Technicians must see pre-existing scuffs and special client instructions while working on the shoes. Done means tapping a queue card opens a comprehensive pair detail modal with the Defect Vector Canvas view, photo gallery, and an interactive restoration checklist.

**PRD feature:** Hub-and-Spoke Stage Tracking

## User Acceptance Criteria

- [ ] FE: Tapping any pair card on the board opens a full-screen drawer displaying intake photos, logged defect pins, customer notes, and requested add-ons.
- [ ] FE: The step-by-step restoration checklist allows technicians to check off individual treatment steps (e.g., Sole Scrub, Deep Foam, Unyellowing UV Box, Waterproof Coat).
- [ ] BE: POST /api/v1/pairs/:pairId/checklist updates completed task items and returns HTTP 200 with the remaining checklist count.
- [ ] DB: Stores completed checklist steps in pair_checklist_items with task_key, completed_at, and technician_id.
- [ ] FE: If quality inspection fails, an 'Add Obstacle Flag' button allows the technician to enter unexpected flaw notes and pause stage progression.
- [ ] TEST: A unit test validates checklist item completion status toggling; an E2E test opens the detail modal, marks all checklist tasks as complete, and verifies ready status.

## Test Requirements
- **Unit Tests:** A unit test validates checklist item completion status toggling; an E2E test opens the detail modal, marks all checklist tasks as complete, and verifies ready status.
- **E2E Tests:** A unit test validates checklist item completion status toggling; an E2E test opens the detail modal, marks all checklist tasks as complete, and verifies ready status.

## Dependencies
- Story 104-001

## Notes

## Changelog
- **2026-11-30T10:51:33.370Z** — Story created during guided project setup
