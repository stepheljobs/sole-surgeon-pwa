---
story_id: 109-001
slug: build-the-app-header-brand-banner-and-language-selector
epic_id: '109'
story_name: 'Build the app header, brand banner and language selector'
story_status: pending
priority: high
story_points: 3
assignees: []
reporter: unknown
tags:
  - v1.1.0
  - frontend
dependencies:
  - 107-002
created_at: '2026-12-09T06:42:49.226Z'
updated_at: '2026-12-09T06:42:49.975Z'
completed_at: null
uac_total: 7
uac_completed: 0
uac_pending: 7
uac_completion_pct: 0
uac_by_type:
  fe: 6
  be: 0
  db: 0
  devops: 0
  cli: 0
  test: 1
design_links: []
architecture_refs:
  - docs/125-design-system-v1.1.0.md
  - docs/100-userflows-v1.1.0.md
  - docs/150-tech-stacks-v1.1.0.md
prd_feature: Branding and Header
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
  - timestamp: '2026-12-09T06:42:49.226Z'
    action: created
    details: Story created via create-story-file.js
  - timestamp: '2026-12-09T06:42:49.634Z'
    action: updated
    details: 'note added: Mockup gap: skipped by --no-mocks'
test_coverage: null
test_unit_status: pending
test_e2e_status: pending
test_integration_status: pending
---

## Description

As a customer, I want a friendly branded header at the top of the order form, so that I know I am ordering from Sole Surgeon. The header follows the current form: an indigo band with a curved bottom edge, the round logo and name, a language dropdown, a greeting, and the black wordmark banner beneath it. Done means the top of the order page matches the existing form's look on a 390 px wide phone and the language selector changes the page text.

## User Acceptance Criteria

- [ ] FE: The AppHeader shows the round Sole Surgeon logo and name at the left, a globe icon with the language dropdown (EN) at the right, a curved bottom edge, and the white greeting 'Hello there!' with 'Please fill in this form. Thank you so much'.
- [ ] FE: The BrandBanner renders the black rounded wordmark banner below the header and scales with the screen width.
- [ ] FE: The language dropdown lists the available languages (English at launch), persists the choice on the device, and updates all form text without losing the cart.
- [ ] FE: The layout is fully usable from 320 px to 768 px wide and respects the device safe area at the top.
- [ ] FE: If the logo image fails to load, the name text still shows and the layout does not shift.
- [ ] TEST: A React Testing Library unit test covers the header text and language switch; a Playwright end-to-end test checks the header at 390 px width.
- [ ] FE: Generate and attach the concept mockup

## Test Requirements
- **Unit Tests:** [Description needed]
- **E2E Tests:** [Description needed]

## Dependencies
- Story 107-002

## Notes

- Mockup gap: skipped by --no-mocks
## Changelog
- **2026-12-09T06:42:49.975Z** — UAC added: FE: Generate and attach the concept mockup
- **2026-12-09T06:42:49.634Z** — note added: Mockup gap: skipped by --no-mocks
- **2026-12-09T06:42:49.226Z** — Story created via `create-story-file.js`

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
