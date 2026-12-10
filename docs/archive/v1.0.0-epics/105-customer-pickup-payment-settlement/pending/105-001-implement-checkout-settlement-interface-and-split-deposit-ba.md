---
story_id: 105-001
slug: implement-checkout-settlement-interface-and-split-deposit-ba
epic_id: '105'
story_name: 'Implement checkout settlement interface and split deposit balance collection'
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
design_links: ['docs/assets/generated/20261130-customer-pickup-payment-settlement.png']
architecture_refs: ['docs/125-design-system-v1.0.0.md']
prd_feature: 'Split Deposit and Flexible Settlement'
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

As Bianca Lim, I want to review my multi-pair order balance and pay via Cash, GCash, Maya, or Card at pickup, so that I can flexibly settle remaining charges. Customers dropping off multiple pairs need transparent balance breakdowns and flexible payment methods. Done means the checkout screen displays itemized pair fees, upfront deposits already paid, remaining balance due, and processes settlement transactions across payment channels.

**PRD feature:** Split Deposit and Flexible Settlement

## User Acceptance Criteria

- [ ] FE: The Customer Pickup screen displays an itemized fee breakdown showing subtotal, upfront deposit applied, discounts, and outstanding balance.
- [ ] FE: A payment method selector provides options for Cash, GCash, Maya, and Manual Card Entry with reference number input.
- [ ] BE: POST /api/v1/orders/:id/payments records a payment transaction (full, deposit, or balance settlement) and returns HTTP 201 with payment record.
- [ ] DB: Inserts record in order_payments with order_id, amount, payment_method, reference_no, payment_type ('deposit'|'balance_settlement'), and timestamp.
- [ ] FE: Attempting to process a balance settlement without entering an e-wallet reference number when GCash/Maya is selected displays an inline input error.
- [ ] TEST: A unit test verifies payment balance math accounting for partial deposits; an E2E test loads an order with 50% balance due, selects GCash, inputs reference, and settles the order.

## Test Requirements
- **Unit Tests:** A unit test verifies payment balance math accounting for partial deposits; an E2E test loads an order with 50% balance due, selects GCash, inputs reference, and settles the order.
- **E2E Tests:** A unit test verifies payment balance math accounting for partial deposits; an E2E test loads an order with 50% balance due, selects GCash, inputs reference, and settles the order.

## Dependencies
- Story 100-003

## Notes

## Changelog
- **2026-11-30T10:51:33.370Z** — Story created during guided project setup
