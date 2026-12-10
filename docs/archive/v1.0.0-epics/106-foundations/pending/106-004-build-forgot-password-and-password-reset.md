---
story_id: 106-004
slug: build-forgot-password-and-password-reset
epic_id: '106'
story_name: 'Build forgot-password and password reset'
story_status: pending
priority: high
story_points: 5
assignees: []
reporter: 'f97aa5ac-20c1-70f5-7388-b5903c5bbb47'
tags:
  - v1.0.0
dependencies: ['106-003']
created_at: '2026-11-30T10:51:33.370Z'
updated_at: '2026-11-30T10:51:33.370Z'
completed_at: null
uac_total: 5
uac_completed: 0
uac_pending: 5
uac_completion_pct: 0
uac_by_type:
  fe: 2
  be: 2
  db: 0
  devops: 0
  cli: 0
  test: 1
design_links: []
architecture_refs: ['docs/150-tech-stacks-v1.0.0.md', 'docs/125-design-system-v1.0.0.md']
prd_feature: null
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

As a user who forgot their password, I want to reset it by email, so that I can get back into SoleSurgeon without contacting anyone. Recovery must not reveal whether an email has an account. These authentication stories are one feature of the product: they share a single user store and session mechanism, chosen per the product's tech stack (docs/150-tech-stacks). Done means POST /auth/forgot-password always answers 202, a single-use expiring link is emailed to known addresses, POST /auth/reset-password sets the new password, and an expired or reused link shows a clear message with a way to request another.

## User Acceptance Criteria

- [ ] FE: A forgot-password screen accepts an email and confirms "if that account exists, a link was sent" regardless of the address.
- [ ] BE: POST /auth/forgot-password returns 202 for known and unknown emails alike and emails a single-use link to known ones.
- [ ] BE: POST /auth/reset-password sets the new password (200), invalidates the token and every existing session; an expired or reused token returns 410.
- [ ] FE: The reset screen enforces the password rules inline and shows a recoverable message for an expired link.
- [ ] TEST: A unit test covers token expiry and single use; an E2E test requests a reset, follows the link and signs in with the new password.

## Test Requirements
- **Unit Tests:** A unit test covers token expiry and single use; an E2E test requests a reset, follows the link and signs in with the new password.
- **E2E Tests:** A unit test covers token expiry and single use; an E2E test requests a reset, follows the link and signs in with the new password.

## Dependencies
- Story 106-003

## Notes

## Changelog
- **2026-11-30T10:51:33.370Z** — Story created during guided project setup
