---
story_id: 106-001
slug: build-the-sign-up-screen-and-account-creation
epic_id: '106'
story_name: 'Build the sign-up screen and account creation'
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
uac_total: 7
uac_completed: 0
uac_pending: 7
uac_completion_pct: 0
uac_by_type:
  fe: 2
  be: 4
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

As a new user, I want to create an account, so that I can start using SoleSurgeon. Registration is the first step of the authentication feature and must stop duplicate and weak accounts cleanly. These authentication stories are one feature of the product: they share a single user store and session mechanism, chosen per the product's tech stack (docs/150-tech-stacks). Done means the form validates input inline, POST /auth/register persists the account and sends a verification email, a duplicate email is refused with a clear message, and an unverified account cannot sign in.

## User Acceptance Criteria

- [ ] FE: The sign-up form validates email format, password rules and required fields inline, and links to sign-in.
- [ ] BE: POST /auth/register returns 201 and persists the new account with a hashed password.
- [ ] BE: A duplicate email returns 409 and a weak or invalid password returns 422 with field-level errors.
- [ ] BE: A verification email with a single-use expiring link is sent; an unverified account cannot sign in, and an expired or reused link returns 410.
- [ ] FE: After sign-up a "check your email" confirmation is shown; a duplicate-email error offers a link to sign in.
- [ ] BE: Accounts created here are the same records sign-in authenticates and recovery resets (one user store, one session mechanism).
- [ ] TEST: A unit test covers the 409 and 422 paths and token expiry; an E2E test registers, verifies by email link and signs in.

## Test Requirements
- **Unit Tests:** A unit test covers the 409 and 422 paths and token expiry; an E2E test registers, verifies by email link and signs in.
- **E2E Tests:** A unit test covers the 409 and 422 paths and token expiry; an E2E test registers, verifies by email link and signs in.

## Dependencies
- Story 100-003

## Notes

## Changelog
- **2026-11-30T10:51:33.370Z** — Story created during guided project setup
