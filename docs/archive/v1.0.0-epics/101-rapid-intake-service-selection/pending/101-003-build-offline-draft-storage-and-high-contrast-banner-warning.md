---
story_id: 101-003
slug: build-offline-draft-storage-and-high-contrast-banner-warning
epic_id: '101'
story_name: 'Build offline draft storage and high-contrast banner warnings'
story_status: pending
priority: high
story_points: 3
assignees: []
reporter: 'f97aa5ac-20c1-70f5-7388-b5903c5bbb47'
tags:
  - v1.0.0
dependencies: ['101-002']
created_at: '2026-11-30T10:51:33.370Z'
updated_at: '2026-11-30T10:51:33.370Z'
completed_at: null
uac_total: 5
uac_completed: 0
uac_pending: 5
uac_completion_pct: 0
uac_by_type:
  fe: 3
  be: 0
  db: 1
  devops: 0
  cli: 0
  test: 1
design_links: ['docs/assets/generated/20261130-rapid-intake-service-selection.png']
architecture_refs: ['docs/125-design-system-v1.0.0.md', 'docs/150-tech-stacks-v1.0.0.md']
prd_feature: 'Offline-First Resilience & Banner Warnings'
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

As Mark Rivera, I want the intake POS to store drafts locally in IndexedDB and display clear offline status banners, so that counter operations continue uninterrupted during internet drops. High-volume mall kiosks experience frequent connectivity drops. Done means window offline/online events toggle a high-contrast warning banner, transactions persist to IndexedDB, and the app auto-syncs when reconnected.

**PRD feature:** Offline-First Resilience & Banner Warnings

## User Acceptance Criteria

- [ ] FE: The app displays a persistent high-contrast banner warning reading 'Offline Mode - Changes Saved Locally' across the top app bar when window.navigator.onLine is false.
- [ ] FE: All pair entries and service selections written while offline append to an IndexedDB store named 'offline_drafts' without throwing UI blocking errors.
- [ ] DB: IndexedDB maintains an optimistic sync queue storing draft mutations with local timestamps and pending upload status.
- [ ] FE: When the online event fires, the offline banner switches to a sync progress spinner and dismisses upon successful queue flush.
- [ ] TEST: A unit test verifies IndexedDB serialization and error recovery; an E2E test toggles browser offline mode, enters a pair intake, re-enables online mode, and verifies background sync triggers.

## Test Requirements
- **Unit Tests:** A unit test verifies IndexedDB serialization and error recovery; an E2E test toggles browser offline mode, enters a pair intake, re-enables online mode, and verifies background sync triggers.
- **E2E Tests:** A unit test verifies IndexedDB serialization and error recovery; an E2E test toggles browser offline mode, enters a pair intake, re-enables online mode, and verifies background sync triggers.

## Dependencies
- Story 101-002

## Notes

## Changelog
- **2026-11-30T10:51:33.370Z** — Story created during guided project setup
