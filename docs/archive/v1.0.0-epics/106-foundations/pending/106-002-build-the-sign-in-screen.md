---
story_id: 106-002
slug: build-the-sign-in-screen
epic_id: '106'
story_name: 'Build the sign-in screen'
story_status: pending
priority: high
story_points: 3
assignees: []
reporter: 'f97aa5ac-20c1-70f5-7388-b5903c5bbb47'
tags:
  - v1.0.0
dependencies: ['106-001']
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

As a returning user, I want to sign in with my email and password, so that I can reach my SoleSurgeon workspace. Sign-in is the front door of the app and must handle both success and failure clearly. These authentication stories are one feature of the product: they share a single user store and session mechanism, chosen per the product's tech stack (docs/150-tech-stacks). Done means the form validates input, POST /auth/login authenticates the user and issues a session, the app opens on success, and a wrong password shows an inline error without a full reload.

## User Acceptance Criteria

- [ ] FE: The sign-in form validates email format and required fields before submit.
- [ ] BE: POST /auth/login returns a session token (200) for valid credentials and 401 for invalid ones.
- [ ] BE: A successful login persists a session/refresh record the user can be re-authenticated against.
- [ ] FE: A rejected login shows an inline error message and leaves the form editable (no full reload).
- [ ] TEST: A unit test covers form validation; an E2E test covers a successful login and a rejected bad-password attempt.

## Test Requirements
- **Unit Tests:** A unit test covers form validation; an E2E test covers a successful login and a rejected bad-password attempt.
- **E2E Tests:** A unit test covers form validation; an E2E test covers a successful login and a rejected bad-password attempt.

## Dependencies
- Story 106-001

## Notes

## Changelog
- **2026-11-30T10:51:33.370Z** — Story created during guided project setup
