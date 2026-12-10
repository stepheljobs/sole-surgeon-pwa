---
story_id: 106-003
slug: add-sign-out
epic_id: '106'
story_name: 'Add sign-out'
story_status: pending
priority: high
story_points: 2
assignees: []
reporter: 'f97aa5ac-20c1-70f5-7388-b5903c5bbb47'
tags:
  - v1.0.0
dependencies: ['106-002']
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

As a signed-in user, I want to sign out, so that nobody else can use my SoleSurgeon session on a shared device. Sign-out must end the session on the server, not only hide it in the browser. These authentication stories are one feature of the product: they share a single user store and session mechanism, chosen per the product's tech stack (docs/150-tech-stacks). Done means the sign-out control is reachable from every authenticated screen, POST /auth/logout revokes the session, the user lands on the sign-in screen, and the back button cannot reopen a protected page.

## User Acceptance Criteria

- [ ] FE: A sign-out control is reachable from the main navigation on every authenticated screen.
- [ ] BE: POST /auth/logout revokes the session and returns 204; a revoked token is rejected with 401 afterwards.
- [ ] FE: After sign-out the user lands on the sign-in screen and cached protected pages are not shown.
- [ ] BE: Signing out when the session has already expired still returns success rather than an error.
- [ ] TEST: A unit test covers token revocation; an E2E test signs in, signs out and asserts a protected route redirects.

## Test Requirements
- **Unit Tests:** A unit test covers token revocation; an E2E test signs in, signs out and asserts a protected route redirects.
- **E2E Tests:** A unit test covers token revocation; an E2E test signs in, signs out and asserts a protected route redirects.

## Dependencies
- Story 106-002

## Notes

## Changelog
- **2026-11-30T10:51:33.370Z** — Story created during guided project setup
