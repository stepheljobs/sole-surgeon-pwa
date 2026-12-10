---
story_id: 107-002
slug: scaffold-the-react-and-vite-pwa-with-tailwind-i18n-and-a-sha
epic_id: '107'
story_name: 'Scaffold the React and Vite PWA with Tailwind, i18n and a shared types package'
story_status: pending
priority: high
story_points: 5
assignees:
  - sub: f97aa5ac-20c1-70f5-7388-b5903c5bbb47
    displayName: alontechnologiesph@gmail.com
reporter: unknown
tags:
  - v1.1.0
  - frontend
dependencies:
  - 107-001
created_at: '2026-12-09T06:42:46.687Z'
updated_at: '2026-12-10T01:42:14+00:00'
completed_at: null
uac_total: 7
uac_completed: 0
uac_pending: 7
uac_completion_pct: 0
uac_by_type:
  fe: 0
  be: 1
  db: 0
  devops: 0
  cli: 5
  test: 1
design_links: []
architecture_refs:
  - docs/150-tech-stacks-v1.1.0.md
  - docs/125-design-system-v1.1.0.md
  - docs/175-c4-diagrams-v1.1.0.md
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
  - timestamp: '2026-12-09T06:42:46.687Z'
    action: created
    details: Story created via create-story-file.js
  - timestamp: '2026-12-10T01:15:31.953Z'
    action: updated
    details: >-
      assignee added: alontechnologiesph@gmail.com (started work); status:
      pending → in-progress
test_coverage: null
test_unit_status: pending
test_e2e_status: pending
test_integration_status: pending
started_at: '2026-12-10T01:15:31.953Z'
comments:
  - id: cmt-20261210T014209Z-1a56
    author: alontechnologiesph@gmail.com
    body: >-
      Built: apps/web Vite + React 18 + Tailwind PWA scaffold with DM Sans,
      design tokens in tailwind.config.ts, i18next string table (en) with
      useLanguage hook, TanStack Query + React Hook Form/Zod + Zustand wired
      through AppProvider, placeholder order page (indigo header with curved
      edge, black banner, search, product row with green price),
      VITE_API_BASE_URL health call, shared package imported. Verified (exit 0):
      npm --prefix apps/web run typecheck / test (6 Vitest tests) / run build.
      NOT verified: the Playwright 390 px smoke test is written
      (apps/web/e2e/smoke.spec.ts) but Chromium cannot launch in this sandbox
      (missing OS libraries, no root), so the last UAC stays open; CI installs
      browser dependencies and runs it. Also not done: visual side-by-side
      comparison with the mockups, for the same reason.
    created_at: '2026-12-10T01:42:09.855Z'
    via: agent
---

## Description

As a developer, I want the React and Vite PWA project created with Tailwind, internationalization and a package of types shared with the Worker, so that every screen is built on the same tokens and the same contract. The project follows the Sole Surgeon look from the existing order form: indigo header, black wordmark banner, green prices, and DM Sans. Done means the app builds, renders a placeholder order page styled with the design tokens, switches language strings, and imports a shared Zod schema also used by the Worker.

## User Acceptance Criteria

- [ ] CLI: The root route renders a placeholder order page using the design tokens from the design system (indigo header, black banner, green price, grey borders) in DM Sans.
- [ ] CLI: i18next is configured with an English string table and a language selector hook, and no user-facing text is hard-coded in components.
- [ ] BE: The Worker imports the shared package and uses its order schema to validate a sample request body in a unit test, proving both sides share one contract.
- [ ] CLI: TanStack Query, React Hook Form, Zod and Zustand are installed and wired through a single app provider.
- [ ] CLI: A shared package exports the Zod schemas and types for catalog item, order request, order response and error response, and both the PWA and Worker import it.
- [ ] CLI: npm scripts exist for dev, build, typecheck, lint and test at the repository root and run for both the PWA and the Worker.
- [ ] TEST: A Vitest unit test renders the placeholder page and checks the shared schema validates a sample order; a Playwright end-to-end smoke test loads the page at a 390 px wide viewport.

## Test Requirements
- **Unit Tests:** [Description needed]
- **E2E Tests:** [Description needed]

## Dependencies
- Story 107-001

## Notes

## Changelog
- **2026-12-10T01:15:31.953Z** — assignee added: alontechnologiesph@gmail.com (started work); status: pending → in-progress
- **2026-12-09T06:42:46.687Z** — Story created via `create-story-file.js`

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
