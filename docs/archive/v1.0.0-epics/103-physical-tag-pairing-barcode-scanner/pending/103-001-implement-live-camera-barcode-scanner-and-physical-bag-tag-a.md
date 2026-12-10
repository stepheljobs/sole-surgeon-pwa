---
story_id: 103-001
slug: implement-live-camera-barcode-scanner-and-physical-bag-tag-a
epic_id: '103'
story_name: 'Implement live camera barcode scanner and physical bag tag association'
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
  fe: 2
  be: 2
  db: 1
  devops: 0
  cli: 0
  test: 1
design_links: ['docs/assets/generated/20261130-physical-tag-pairing-barcode-scanner.png']
architecture_refs: ['docs/125-design-system-v1.0.0.md', 'docs/150-tech-stacks-v1.0.0.md']
prd_feature: 'Physical Bag Tag Association'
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

As Mark Rivera, I want to scan a pre-printed QR code or alphanumeric barcode on a mesh cleaning bag using the device camera, so that footwear pairs are physically bound to tracking identifiers. Loose shoes in restoration hubs cause lost inventory and fulfillment delays. Done means the camera viewfinder overlay scans barcodes, supports manual barcode text fallback, associates the bag tag ID with the pair, and transitions the pair status to ready for transit.

**PRD feature:** Physical Bag Tag Association

## User Acceptance Criteria

- [ ] FE: The barcode scanner screen renders a portrait camera viewfinder overlay with visual bounding guides and a manual alphanumeric input fallback.
- [ ] FE: Detecting a valid QR/barcode automatically triggers an audio haptic confirmation and displays the decoded bag tag identifier.
- [ ] BE: POST /api/v1/pairs/:pairId/bind-tag binds bag_tag_id to the pair record and returns HTTP 200 with the bound pair confirmation.
- [ ] DB: Updates pairs table with bag_tag_id, sets status to 'staged_for_transit', and marks the physical tag as active in bag_inventory.
- [ ] BE: Scanning a bag tag already assigned to an uncompleted active order returns HTTP 409 Conflict with details of the conflicting pair.
- [ ] TEST: A unit test verifies barcode format validation (QR and Code128); an E2E test simulates a barcode scan, confirms tag binding, and checks UI progression to completion.

## Test Requirements
- **Unit Tests:** A unit test verifies barcode format validation (QR and Code128); an E2E test simulates a barcode scan, confirms tag binding, and checks UI progression to completion.
- **E2E Tests:** A unit test verifies barcode format validation (QR and Code128); an E2E test simulates a barcode scan, confirms tag binding, and checks UI progression to completion.

## Dependencies
- Story 100-003

## Notes

## Changelog
- **2026-11-30T10:51:33.370Z** — Story created during guided project setup
