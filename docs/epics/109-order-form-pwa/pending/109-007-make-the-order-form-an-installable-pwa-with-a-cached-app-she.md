---
story_id: 109-007
slug: make-the-order-form-an-installable-pwa-with-a-cached-app-she
epic_id: '109'
story_name: Make the order form an installable PWA with a cached app shell
story_status: pending
priority: medium
story_points: 3
assignees: []
reporter: unknown
tags:
  - v1.1.0
  - frontend
dependencies:
  - 109-006
created_at: '2026-12-09T06:42:56.992Z'
updated_at: '2026-12-09T06:42:57.914Z'
completed_at: null
uac_total: 6
uac_completed: 0
uac_pending: 6
uac_completion_pct: 0
uac_by_type:
  fe: 5
  be: 0
  db: 0
  devops: 0
  cli: 0
  test: 1
design_links: []
architecture_refs:
  - docs/150-tech-stacks-v1.1.0.md
  - docs/175-c4-diagrams-v1.1.0.md
  - docs/100-userflows-v1.1.0.md
prd_feature: Installable PWA and Resilient Submission
related_docs:
  prd: docs/002-prd-v1.1.0.md
  userflows: docs/100-userflows-v1.1.0.md
  design_system: docs/125-design-system-v1.1.0.md
  frontend: docs/300-frontend-v1.0.0.md
  backend: docs/325-backend-v1.0.0.md
  api_contract: docs/350-api-contract-v1.1.0.md
  database: docs/375-database-schema-v1.1.0.md
  testing: docs/400-testing-strategy-v1.0.0.md
  devops: docs/425-devops-v1.0.0.md
changelog:
  - timestamp: '2026-12-09T06:42:56.992Z'
    action: created
    details: Story created via create-story-file.js
  - timestamp: '2026-12-09T06:42:57.574Z'
    action: updated
    details: 'note added: Mockup gap: skipped by --no-mocks'
test_coverage: null
test_unit_status: pending
test_e2e_status: pending
test_integration_status: pending
---

## Description

As a customer or staff member, I want to install the order form on my home screen and have it open quickly, so that repeat orders are one tap away. The app needs a manifest, icons and a service worker that caches the app shell and product photos. Done means the PWA passes installability checks and opens its shell and last catalog without a network connection, while submitting still needs a connection.

## User Acceptance Criteria

- [ ] FE: A web app manifest defines the name Sole Surgeon, theme colour matching the indigo header, standalone display, and 192 and 512 px icons including a maskable icon.
- [ ] FE: The service worker precaches the app shell and caches product photos and the last catalog response, and a new version updates in the background with a 'Refresh to update' prompt.
- [ ] FE: With no connection the form still opens and shows the last cached catalog, and a banner states that orders can only be sent when back online.
- [ ] FE: Failed request while offline: tapping Submit shows 'You are offline. Your order is saved and can be sent when you are back online.' and does not clear the cart.
- [ ] TEST: A Lighthouse CI check requires an installable PWA; unit tests cover the cache rules and an E2E Playwright test simulates offline mode, reloads the page and checks the shell, cached catalog and offline submit message.
- [ ] FE: Generate and attach the concept mockup

## Test Requirements
- **Unit Tests:** [Description needed]
- **E2E Tests:** [Description needed]

## Dependencies
- Story 109-006

## Notes

- Mockup gap: skipped by --no-mocks
## Changelog
- **2026-12-09T06:42:57.914Z** — UAC added: FE: Generate and attach the concept mockup
- **2026-12-09T06:42:57.574Z** — note added: Mockup gap: skipped by --no-mocks
- **2026-12-09T06:42:56.992Z** — Story created via `create-story-file.js`

## Related Documentation
- Prd: [v1.1.0.](../../002-prd-v1.1.0.md)
- Userflows: [v1.1.0.](../../100-userflows-v1.1.0.md)
- Design System: [v1.1.0.](../../125-design-system-v1.1.0.md)
- Frontend: [v1.0.0.](../../300-frontend-v1.0.0.md)
- Backend: [v1.0.0.](../../325-backend-v1.0.0.md)
- Api Contract: [v1.1.0.](../../350-api-contract-v1.1.0.md)
- Database: [v1.1.0.](../../375-database-schema-v1.1.0.md)
- Testing: [v1.0.0.](../../400-testing-strategy-v1.0.0.md)
- Devops: [v1.0.0.](../../425-devops-v1.0.0.md)
