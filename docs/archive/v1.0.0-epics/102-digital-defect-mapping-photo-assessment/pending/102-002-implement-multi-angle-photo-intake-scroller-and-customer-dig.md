---
story_id: 102-002
slug: implement-multi-angle-photo-intake-scroller-and-customer-dig
epic_id: '102'
story_name: 'Implement multi-angle photo intake scroller and customer digital signature pad'
story_status: pending
priority: high
story_points: 5
assignees: []
reporter: 'f97aa5ac-20c1-70f5-7388-b5903c5bbb47'
tags:
  - v1.0.0
dependencies: ['102-001']
created_at: '2026-11-30T10:51:33.370Z'
updated_at: '2026-11-30T10:51:33.370Z'
completed_at: null
uac_total: 7
uac_completed: 0
uac_pending: 7
uac_completion_pct: 0
uac_by_type:
  fe: 3
  be: 2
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

As Mark Rivera, I want to capture 4-angle condition photos and record the customer's on-screen digital signature, so that SoleSurgeon is protected against pre-existing damage claims. Clear photos and signed waivers prevent counter disputes at pickup. Done means the Photo Intake Scroller supports multi-file camera uploads, the Signature Capture Pad captures touch signatures, generates an intake waiver summary, and saves the verified sign-off to the order.

**PRD feature:** Digital Condition Assessment and Sign-Off

## User Acceptance Criteria

- [ ] FE: The Photo Intake Scroller displays 4 mandatory angle slots (Front, Back, Lateral, Outsole) with camera capture triggers and thumbnail previews.
- [ ] FE: The Signature Capture Pad provides a responsive touch drawing surface with 'Clear' and 'Confirm' controls and generates a base64/blob vector export.
- [ ] BE: POST /api/v1/pairs/:pairId/photos uploads multipart photo assets, compresses images, and returns HTTP 201 with asset URLs.
- [ ] BE: POST /api/v1/orders/:id/waiver records signature image data, customer timestamp, and terms version, returning HTTP 200 with waiver confirmation.
- [ ] DB: Persists photo URLs in pair_photos and waiver details (signature_url, signed_at, ip_address, terms_version) in order_waivers.
- [ ] FE: Attempting to confirm the waiver without drawing a signature highlights the Signature Capture Pad with an error border.
- [ ] TEST: A unit test validates empty signature canvas detection; an E2E test captures sample images, signs the canvas, submits, and asserts the waiver record is confirmed.

## Test Requirements
- **Unit Tests:** A unit test validates empty signature canvas detection; an E2E test captures sample images, signs the canvas, submits, and asserts the waiver record is confirmed.
- **E2E Tests:** A unit test validates empty signature canvas detection; an E2E test captures sample images, signs the canvas, submits, and asserts the waiver record is confirmed.

## Dependencies
- Story 102-001

## Notes

## Changelog
- **2026-11-30T10:51:33.370Z** — Story created during guided project setup
