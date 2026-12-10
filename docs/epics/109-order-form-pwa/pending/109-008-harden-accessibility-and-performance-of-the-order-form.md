---
story_id: 109-008
slug: harden-accessibility-and-performance-of-the-order-form
epic_id: '109'
story_name: Harden accessibility and performance of the order form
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
created_at: '2026-12-09T06:42:58.525Z'
updated_at: '2026-12-09T06:42:59.309Z'
completed_at: null
uac_total: 6
uac_completed: 0
uac_pending: 6
uac_completion_pct: 0
uac_by_type:
  fe: 4
  be: 0
  db: 0
  devops: 1
  cli: 0
  test: 1
design_links: []
architecture_refs:
  - docs/125-design-system-v1.1.0.md
  - docs/150-tech-stacks-v1.1.0.md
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
  - timestamp: '2026-12-09T06:42:58.525Z'
    action: created
    details: Story created via create-story-file.js
  - timestamp: '2026-12-09T06:42:58.956Z'
    action: updated
    details: 'note added: Mockup gap: skipped by --no-mocks'
test_coverage: null
test_unit_status: pending
test_e2e_status: pending
test_integration_status: pending
---

## Description

As a customer using an older phone, I want the form to be fast and usable with assistive technology, so that ordering works for everyone. The product list contains photos from Airtable, which can be large. Done means the order form scores at least 90 for accessibility and performance on a mid-range phone profile and passes keyboard and screen reader checks for the main journey.

## User Acceptance Criteria

- [ ] FE: Every control on the order form has an accessible name, visible focus, and sufficient contrast (checked for the green price, grey placeholder and white-on-indigo header text).
- [ ] FE: Product photos are lazy-loaded with fixed dimensions, using resized thumbnails where Airtable provides them, so the layout does not shift.
- [ ] FE: Invalid input: form errors are announced to screen readers and focus moves to the first invalid field on submit.
- [ ] DEVOPS: A Lighthouse CI budget requires at least 90 for performance, accessibility and best practices on the order form under mobile throttling.
- [ ] TEST: Unit tests cover focus management and announcements; an automated axe E2E accessibility check runs in Playwright for the form and the confirmation screen, and a manual keyboard-only run of the full order is recorded in the story notes.
- [ ] FE: Generate and attach the concept mockup

## Test Requirements
- **Unit Tests:** [Description needed]
- **E2E Tests:** [Description needed]

## Dependencies
- Story 109-006

## Notes

- Mockup gap: skipped by --no-mocks
## Changelog
- **2026-12-09T06:42:59.309Z** — UAC added: FE: Generate and attach the concept mockup
- **2026-12-09T06:42:58.956Z** — note added: Mockup gap: skipped by --no-mocks
- **2026-12-09T06:42:58.525Z** — Story created via `create-story-file.js`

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
