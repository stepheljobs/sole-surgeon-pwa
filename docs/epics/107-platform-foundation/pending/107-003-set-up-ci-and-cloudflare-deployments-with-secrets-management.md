---
story_id: 107-003
slug: set-up-ci-and-cloudflare-deployments-with-secrets-management
epic_id: '107'
story_name: Set up CI and Cloudflare deployments with secrets management
story_status: pending
priority: medium
story_points: 3
assignees:
  - sub: f97aa5ac-20c1-70f5-7388-b5903c5bbb47
    displayName: alontechnologiesph@gmail.com
reporter: unknown
tags:
  - v1.1.0
  - devops
dependencies:
  - 107-001
  - 107-002
created_at: '2026-12-09T06:42:47.078Z'
updated_at: '2026-12-10T01:42:14+00:00'
completed_at: null
uac_total: 6
uac_completed: 0
uac_pending: 6
uac_completion_pct: 0
uac_by_type:
  fe: 0
  be: 1
  db: 0
  devops: 4
  cli: 0
  test: 1
design_links: []
architecture_refs:
  - docs/150-tech-stacks-v1.1.0.md
  - docs/175-c4-diagrams-v1.1.0.md
prd_feature: Airtable Proxy Backend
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
  - timestamp: '2026-12-09T06:42:47.078Z'
    action: created
    details: Story created via create-story-file.js
  - timestamp: '2026-12-10T01:15:31.655Z'
    action: updated
    details: >-
      assignee added: alontechnologiesph@gmail.com (started work); status:
      pending → in-progress
test_coverage: null
test_unit_status: pending
test_e2e_status: pending
test_integration_status: pending
started_at: '2026-12-10T01:15:31.655Z'
comments:
  - id: cmt-20261210T014210Z-008b
    author: alontechnologiesph@gmail.com
    body: >-
      Built: .github/workflows/ci.yml (lint, typecheck, tests, build, secret
      scan, e2e, PR Pages preview) and deploy.yml (main -> staging Worker+Pages
      -> smoke test -> production), scripts/scan-secrets.mjs and
      scripts/smoke-health.mjs with node:test coverage (11 tests pass), README
      deployment setup. Not verified: the workflows have not run on GitHub and
      are not parser-checked here; Cloudflare account, GitHub secrets/variables
      and Wrangler secrets are owner tasks (steps in README). The staging health
      smoke test needs a real deployment. No UACs ticked.
    created_at: '2026-12-10T01:42:10.214Z'
    via: agent
---

## Description

As a developer, I want automated checks and deployments to Cloudflare, so that every change is tested and the Airtable secrets are stored safely. Secrets must exist only as Worker secrets and CI secrets, never in the repository or the PWA bundle. Done means a pull request runs lint, typecheck and tests, a merge deploys the PWA to Cloudflare Pages and the Worker to Cloudflare Workers, and production secrets are set outside source control.

## User Acceptance Criteria

- [ ] DEVOPS: A GitHub Actions workflow runs lint, typecheck, unit tests and the build for the PWA and the Worker on every pull request.
- [ ] DEVOPS: Merging to the main branch deploys the PWA to Cloudflare Pages and the Worker to Cloudflare Workers, and pull requests get a preview deployment of the PWA.
- [ ] DEVOPS: AIRTABLE_TOKEN, AIRTABLE_BASE_ID and TURNSTILE_SECRET are set as Wrangler secrets for staging and production, and the setup steps are documented in the README.
- [ ] DEVOPS: A CI check fails the build if the string "pat" followed by an Airtable token pattern or the AIRTABLE_TOKEN value appears in the PWA build output.
- [ ] BE: The deployed Worker answers GET /api/v1/health on the staging URL and the PWA calls it through a configurable VITE_API_BASE_URL.
- [ ] TEST: A unit test covers the secret-scanning script; an end-to-end smoke test in CI requests the staging health endpoint after deployment.

## Test Requirements
- **Unit Tests:** [Description needed]
- **E2E Tests:** [Description needed]

## Dependencies
- Story 107-001
- Story 107-002

## Notes

## Changelog
- **2026-12-10T01:15:31.655Z** — assignee added: alontechnologiesph@gmail.com (started work); status: pending → in-progress
- **2026-12-09T06:42:47.078Z** — Story created via `create-story-file.js`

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
