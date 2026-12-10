---
story_id: 100-002
slug: initialize-react-pwa-scaffold-central-router-and-base-applic
epic_id: '100'
story_name: 'Initialize React PWA scaffold, central router, and base application shell'
story_status: pending
priority: high
story_points: 5
assignees: []
reporter: 'f97aa5ac-20c1-70f5-7388-b5903c5bbb47'
tags:
  - v1.0.0
dependencies: ['100-001']
created_at: '2026-11-30T10:51:33.370Z'
updated_at: '2026-11-30T10:51:33.370Z'
completed_at: null
uac_total: 5
uac_completed: 0
uac_pending: 5
uac_completion_pct: 0
uac_by_type:
  fe: 4
  be: 0
  db: 0
  devops: 0
  cli: 0
  test: 1
design_links: []
architecture_refs: ['docs/125-design-system-v1.0.0.md', 'docs/150-tech-stacks-v1.0.0.md']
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

As Mark Rivera, I want an installable touch-optimized React PWA shell with a central router, so that I can navigate seamlessly between kiosk intake, queue monitoring, and settlement screens during busy mall rush hours. The base application shell serves as the primary touch layout across counter operations, encapsulating top-level state, network presence awareness, and persistent viewport navigation. Done means React Router v6 is mounted at the root with structured application routes (/intake, /queue, /settlement, and a wildcard fallback), AppShell, TopAppBar, and BottomTabBar components are rendered with minimum 48px touch targets, a Service Worker is registered for standalone offline caching, and IndexedDB local storage initialization is verified on app startup.

## User Acceptance Criteria

- [ ] FE: The client-side router is mounted at the root with a central route map exposing routes for /intake, /queue, /orders, /scan, and /settings.
- [ ] FE: The base layout renders the native-style top app bar with connection status and the bottom tab bar with navigational links configured in the central route map.
- [ ] FE: Accessing an unregistered route renders a NotFoundView component with a direct return button linking back to the default /intake route.
- [ ] FE: Service Worker registers on initial load, pre-caching static assets and design system tokens to allow shell rendering while fully offline.
- [ ] TEST: A Vitest component test verifies the central route map renders correct views; a Playwright E2E test navigates between /intake and /queue via the bottom tab bar and verifies URL and active tab state updates.

## Test Requirements
- **Unit Tests:** A Vitest component test verifies the central route map renders correct views; a Playwright E2E test navigates between /intake and /queue via the bottom tab bar and verifies URL and active tab state updates.
- **E2E Tests:** A Vitest component test verifies the central route map renders correct views; a Playwright E2E test navigates between /intake and /queue via the bottom tab bar and verifies URL and active tab state updates.

## Dependencies
- Story 100-001

## Notes

## Changelog
- **2026-11-30T10:51:33.370Z** — Story created during guided project setup
