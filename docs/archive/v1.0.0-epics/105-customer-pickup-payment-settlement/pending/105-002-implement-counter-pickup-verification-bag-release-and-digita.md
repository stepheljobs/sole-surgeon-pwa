---
story_id: 105-002
slug: implement-counter-pickup-verification-bag-release-and-digita
epic_id: '105'
story_name: 'Implement counter pickup verification, bag release, and digital receipt generation'
story_status: pending
priority: high
story_points: 5
assignees: []
reporter: 'f97aa5ac-20c1-70f5-7388-b5903c5bbb47'
tags:
  - v1.0.0
dependencies: ['105-001']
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
design_links: ['docs/assets/generated/20261130-customer-pickup-payment-settlement.png']
architecture_refs: ['docs/125-design-system-v1.0.0.md']
prd_feature: 'Counter Pickup and Bag Release Verification'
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

As Mark Rivera, I want to scan a customer's physical bag tag or order barcode at the kiosk counter to verify completion, deallocate the physical mesh bag tag for immediate reuse, and render a finalized digital receipt, so that footwear pairs are safely handed over to Paolo Reyes without handover disputes and kiosk mesh bags re-enter active circulation. During evening rush periods, front-of-house counter staff must reconcile final payment balances (via Cash, GCash, Maya, or manual Card entry) before releasing footwear while keeping bag tag stock replenished. Done means scanning a valid bag tag code in PickupVerificationView validates that all service tiers and add-ons are settled, transitions order status to 'picked_up', resets the physical bag tag record to 'available', logs the handover event to IndexedDB and the Airtable sync queue, and displays the finalized DigitalReceiptModal with shareable receipt capabilities.

**PRD feature:** Counter Pickup and Bag Release Verification

## User Acceptance Criteria

- [ ] FE: The handover interface prompts the specialist to scan the pair's mesh bag tag to verify match with the customer pickup ticket before custody release.
- [ ] FE: Upon successful verification, the screen transitions to the Digital Receipt view with download, print, and SMS/WhatsApp resend actions.
- [ ] BE: POST /api/v1/orders/:id/release unbinds bag tags, sets pair and order status to 'picked_up', and returns HTTP 200 with release summary.
- [ ] DB: Updates order status to 'completed', pair status to 'picked_up', and sets bag_inventory status back to 'available' with unassigned pair_id.
- [ ] FE: Attempting to release an order with an unpaid balance triggers a blocking alert dialog requiring payment settlement before tag release.
- [ ] TEST: A unit test verifies bag tag deallocation logic; a Playwright E2E test performs bag scan verification, executes release, and verifies the receipt displays zero balance due.

## Test Requirements
- **Unit Tests:** A unit test verifies bag tag deallocation logic; a Playwright E2E test performs bag scan verification, executes release, and verifies the receipt displays zero balance due.
- **E2E Tests:** A unit test verifies bag tag deallocation logic; a Playwright E2E test performs bag scan verification, executes release, and verifies the receipt displays zero balance due.

## Dependencies
- Story 105-001

## Notes

## Changelog
- **2026-11-30T10:51:33.370Z** — Story created during guided project setup
