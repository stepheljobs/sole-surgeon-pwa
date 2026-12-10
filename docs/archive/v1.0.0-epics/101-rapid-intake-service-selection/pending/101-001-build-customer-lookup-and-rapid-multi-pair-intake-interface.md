---
story_id: 101-001
slug: build-customer-lookup-and-rapid-multi-pair-intake-interface
epic_id: '101'
story_name: 'Build customer lookup and rapid multi-pair intake interface'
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
design_links: ['docs/assets/generated/20261130-rapid-intake-service-selection.png']
architecture_refs: ['docs/125-design-system-v1.0.0.md']
prd_feature: 'Rapid Touch Intake POS'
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

As Mark Rivera, I want to quickly search or create a customer profile and log footwear model details, so that I can initiate counter intake in seconds without typing bottlenecks. Counter queues move fast and customer details must be captured accurately. Done means the intake screen renders the customer search input, quick-add drawer, shoe brand/model inputs, and creates a draft order record via the edge API.

**PRD feature:** Rapid Touch Intake POS

## User Acceptance Criteria

- [ ] FE: The Rapid Intake screen displays a large counter Search Input supporting phone number or customer name lookup with instant auto-complete suggestions.
- [ ] FE: The quick-add customer drawer provides fields for Full Name, Phone Number, and preferred communication channel (SMS/WhatsApp) with inline validation.
- [ ] BE: POST /api/v1/orders/draft creates a new draft order record linked to the customer ID and returns HTTP 201 with the draft order ID.
- [ ] DB: Persists draft order and associated footwear pair records (brand, model, colorway, size) in the local database with status 'draft'.
- [ ] FE: Submitting the customer form with an invalid mobile number format displays an inline error message and blocks submission.
- [ ] TEST: A Jest/Vitest unit test validates phone number format parsing; a Playwright E2E test executes customer creation, adds two footwear pairs, and verifies draft creation.

## Test Requirements
- **Unit Tests:** A Jest/Vitest unit test validates phone number format parsing; a Playwright E2E test executes customer creation, adds two footwear pairs, and verifies draft creation.
- **E2E Tests:** A Jest/Vitest unit test validates phone number format parsing; a Playwright E2E test executes customer creation, adds two footwear pairs, and verifies draft creation.

## Dependencies
- Story 100-003

## Notes

## Changelog
- **2026-11-30T10:51:33.370Z** — Story created during guided project setup
