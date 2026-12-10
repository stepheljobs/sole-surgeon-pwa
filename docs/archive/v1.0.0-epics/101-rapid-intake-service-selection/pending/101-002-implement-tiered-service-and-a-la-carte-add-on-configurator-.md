---
story_id: 101-002
slug: implement-tiered-service-and-a-la-carte-add-on-configurator-
epic_id: '101'
story_name: 'Implement tiered service and a la carte add-on configurator matrix'
story_status: pending
priority: high
story_points: 5
assignees: []
reporter: 'f97aa5ac-20c1-70f5-7388-b5903c5bbb47'
tags:
  - v1.0.0
dependencies: ['101-001']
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
design_links: ['docs/assets/generated/20261130-rapid-intake-service-selection.png']
architecture_refs: ['docs/125-design-system-v1.0.0.md']
prd_feature: 'Tiered Service and A La Carte Configurator'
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

As Mark Rivera, I want to tap preset base service tiers and toggle a la carte restoration add-ons on the Service Tile Matrix, so that pricing and turnaround expectations calculate automatically without manual math during high-traffic kiosk queue rushes. Walk-in customers like Paolo Reyes require immediate upfront clarity on total cost and estimated ready date based on shoe needs like deep suede cleaning, unyellowing, or sole reglue. Done means the intake screen renders interactive ServiceTileMatrix cards for base tiers (Basic Clean, Deep Clean, Surgeon Restoration), an AddonTray with selective toggle chips (Unyellowing, Water Repellent, Deodorizing, Sole Shield, Lace Treatment, Reglue), dynamically computes total price and estimated turnaround in days, persists selections to the client-side IndexedDB order draft, and syncs service payloads to the Hono edge backend.

**PRD feature:** Tiered Service and A La Carte Configurator

## User Acceptance Criteria

- [ ] FE: The Service Tile Matrix renders selectable cards for base tiers (Basic Clean, Deep Clean, Surgeon Restoration) with active mint border styling upon selection.
- [ ] FE: The a la carte treatment tray displays toggleable add-on chips (Unyellowing, Water Repellent, Deodorizing, Sole Shield, Lace Treatment, Reglue) updating the subtotal dynamically.
- [ ] BE: PUT /api/v1/orders/:id/pairs/:pairId/services updates selected tier and add-ons, recalculating line items and returning HTTP 200 with updated price totals.
- [ ] DB: Updates the pair_services join table storing service ID, applied price, and estimated labor minutes for each selected option.
- [ ] FE: Attempting to proceed without selecting a base tier displays a validation toast requiring a primary tier selection before continuing.
- [ ] TEST: A unit test verifies the pricing calculation engine for bundled tiers and add-ons; an E2E test selects 'Surgeon Restoration' and toggles 'Unyellowing', verifying the calculated total matches expected pricing.

## Test Requirements
- **Unit Tests:** A unit test verifies the pricing calculation engine for bundled tiers and add-ons; an E2E test selects 'Surgeon Restoration' and toggles 'Unyellowing', verifying the calculated total matches expected pricing.
- **E2E Tests:** A unit test verifies the pricing calculation engine for bundled tiers and add-ons; an E2E test selects 'Surgeon Restoration' and toggles 'Unyellowing', verifying the calculated total matches expected pricing.

## Dependencies
- Story 101-001

## Notes

## Changelog
- **2026-11-30T10:51:33.370Z** — Story created during guided project setup
