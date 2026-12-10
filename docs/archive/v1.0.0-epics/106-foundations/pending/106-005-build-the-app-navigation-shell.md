---
story_id: 106-005
slug: build-the-app-navigation-shell
epic_id: '106'
story_name: 'Build the app navigation shell'
story_status: pending
priority: high
story_points: 3
assignees: []
reporter: 'f97aa5ac-20c1-70f5-7388-b5903c5bbb47'
tags:
  - v1.0.0
dependencies: ['106-004']
created_at: '2026-11-30T10:51:33.370Z'
updated_at: '2026-11-30T10:51:33.370Z'
completed_at: null
uac_total: 5
uac_completed: 0
uac_pending: 5
uac_completion_pct: 0
uac_by_type:
  fe: 3
  be: 1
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

As a user, I want a consistent way to move between SoleSurgeon's screens, so that I always know where I am and how to get elsewhere. The shell hosts every screen story, so it ships before them. Done means a persistent navigation lists each top-level screen, the current screen is highlighted, the layout collapses to a menu on small screens, and an unknown route shows a not-found view with a way home.

## User Acceptance Criteria

- [ ] FE: A persistent navigation lists every top-level screen and highlights the current one.
- [ ] FE: On small viewports the navigation collapses into a menu that is keyboard- and screen-reader-operable.
- [ ] FE: An unknown route renders a not-found view with a link home rather than a blank screen.
- [ ] BE: GET /me returns the signed-in user so the shell can show who is signed in; 401 sends the user to sign-in.
- [ ] TEST: A unit test covers active-route highlighting; an E2E test navigates between two screens and hits an unknown route.

## Test Requirements
- **Unit Tests:** A unit test covers active-route highlighting; an E2E test navigates between two screens and hits an unknown route.
- **E2E Tests:** A unit test covers active-route highlighting; an E2E test navigates between two screens and hits an unknown route.

## Dependencies
- Story 106-004

## Notes

## Changelog
- **2026-11-30T10:51:33.370Z** — Story created during guided project setup
