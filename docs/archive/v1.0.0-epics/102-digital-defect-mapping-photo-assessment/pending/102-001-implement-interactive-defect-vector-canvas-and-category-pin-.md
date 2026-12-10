---
story_id: 102-001
slug: implement-interactive-defect-vector-canvas-and-category-pin-
epic_id: '102'
story_name: 'Implement interactive Defect Vector Canvas and category pin tagging'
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
design_links: ['docs/assets/generated/20261130-digital-defect-mapping-photo-assessment.png']
architecture_refs: ['docs/125-design-system-v1.0.0.md']
prd_feature: 'Digital Condition Assessment and Sign-Off'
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

As Mark Rivera, I want to tap sneaker silhouette line art to pin pre-existing flaw locations and assign category tags, so that counter disputes regarding prior tears, scuffs, and sole discoloration are eliminated during pickup. Ambiguous verbal or paper intake notes create friction between the kiosk counter and Aris Santos at the restoration hub, making clear visual coordinate mapping essential during the 90-second intake window. Done means the DefectVectorCanvas component renders 4 multi-angle sneaker views (lateral, medial, toe box, outsole), records normalized (x, y) coordinates upon tap/click, attaches categorized flaw badges (scuff, tear, sole separation, stain), persists the defect collection to IndexedDB and the edge backend, and provides full offline capability with validation error handling.

**PRD feature:** Digital Condition Assessment and Sign-Off

## User Acceptance Criteria

- [ ] FE: The Defect Vector Canvas renders lateral, medial, toe box, and sole vector silhouettes, capturing (x, y) coordinates on tap or click.
- [ ] FE: Tapping the canvas opens a defect category picker (scuff, tear, sole separation, stain, discoloration) and renders a Defect Callout Badge at the tapped coordinate.
- [ ] BE: POST /api/v1/pairs/:pairId/defects accepts coordinate payloads, category strings, and severity ratings, returning HTTP 201 with the created defect record.
- [ ] DB: Stores defect records in pair_defects with pair_id, view_angle, coordinate_x, coordinate_y, category, and severity fields.
- [ ] FE: Tapping an existing Defect Callout Badge provides an edit/remove modal to delete incorrectly placed defect pins.
- [ ] TEST: A unit test verifies coordinate normalization across responsive canvas scaling; an E2E test taps the lateral silhouette, selects 'Scuff', and verifies the badge renders at the point of touch.

## Test Requirements
- **Unit Tests:** A unit test verifies coordinate normalization across responsive canvas scaling; an E2E test taps the lateral silhouette, selects 'Scuff', and verifies the badge renders at the point of touch.
- **E2E Tests:** A unit test verifies coordinate normalization across responsive canvas scaling; an E2E test taps the lateral silhouette, selects 'Scuff', and verifies the badge renders at the point of touch.

## Dependencies
- Story 100-003

## Notes

## Changelog
- **2026-11-30T10:51:33.370Z** — Story created during guided project setup
