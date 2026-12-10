---
story_id: 104-003
slug: implement-public-customer-self-service-web-tracking-portal
epic_id: '104'
story_name: 'Implement public customer self-service web tracking portal'
story_status: pending
priority: high
story_points: 3
assignees: []
reporter: 'f97aa5ac-20c1-70f5-7388-b5903c5bbb47'
tags:
  - v1.0.0
dependencies: ['104-002']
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
prd_feature: 'Customer Self-Service Web Tracking Portal'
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

As Paolo Reyes, I want to check my order's status and view intake photos on a public web page without logging in, so that I can see restoration progress anytime. Customers should not have to phone the store or kiosk to inquire about status. Done means the public route /track/:trackingId renders the order timeline, pair status badges, condition photos, and balance due without requiring credentials.

**PRD feature:** Customer Self-Service Web Tracking Portal

## User Acceptance Criteria

- [ ] FE: The public tracking page (/track/:trackingId) renders a clean customer-facing progress stepper displaying current lifecycle stage and estimated completion date.
- [ ] FE: The portal displays intake photos and logged condition tags so customers can view documented pre-existing flaws.
- [ ] BE: GET /api/v1/public/track/:trackingId returns sanitized public order information (pair statuses, photos, outstanding balance, no sensitive PII) with HTTP 200.
- [ ] DB: Queries orders and pairs by tracking_token indexed field.
- [ ] FE: Navigating to an invalid or expired tracking ID displays a friendly not-found message with a support contact button.
- [ ] TEST: A unit test verifies PII data masking on public tracking endpoints; an E2E test loads a valid tracking URL and asserts the stage timeline matches backend state.

## Test Requirements
- **Unit Tests:** A unit test verifies PII data masking on public tracking endpoints; an E2E test loads a valid tracking URL and asserts the stage timeline matches backend state.
- **E2E Tests:** A unit test verifies PII data masking on public tracking endpoints; an E2E test loads a valid tracking URL and asserts the stage timeline matches backend state.

## Dependencies
- Story 104-002

## Notes

## Changelog
- **2026-11-30T10:51:33.370Z** — Story created during guided project setup
