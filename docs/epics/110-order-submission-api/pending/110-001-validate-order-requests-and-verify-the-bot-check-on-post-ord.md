---
story_id: 110-001
slug: validate-order-requests-and-verify-the-bot-check-on-post-ord
epic_id: '110'
story_name: Validate order requests and verify the bot check on POST /orders
story_status: pending
priority: high
story_points: 3
assignees: []
reporter: unknown
tags:
  - v1.1.0
  - backend
dependencies:
  - 107-001
created_at: '2026-12-09T06:42:53.792Z'
updated_at: '2026-12-09T06:42:53.792Z'
completed_at: null
uac_total: 5
uac_completed: 0
uac_pending: 5
uac_completion_pct: 0
uac_by_type:
  fe: 0
  be: 4
  db: 0
  devops: 0
  cli: 0
  test: 1
design_links: []
architecture_refs:
  - docs/350-api-contract-v1.1.0.md
  - docs/175-c4-diagrams-v1.1.0.md
  - docs/150-tech-stacks-v1.1.0.md
prd_feature: Spam and Abuse Protection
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
  - timestamp: '2026-12-09T06:42:53.792Z'
    action: created
    details: Story created via create-story-file.js
test_coverage: null
test_unit_status: pending
test_e2e_status: pending
test_integration_status: pending
---

## Description

As a business owner, I want the public order endpoint to accept only valid requests from real people, so that the Airtable base is not filled with junk. The endpoint validates the body with the shared schema and verifies a Cloudflare Turnstile token. Done means POST /api/v1/orders rejects bad bodies with field-level messages and rejects missing or invalid bot tokens before any Airtable call.

## User Acceptance Criteria

- [ ] BE: POST /api/v1/orders validates the body against the shared Zod schema (customer, items, clientTotal, turnstileToken, idempotencyKey, language) and returns 400 VALIDATION_FAILED with a fields map on failure.
- [ ] BE: Phone numbers are normalized to E.164 and quantities must be integers from 1 to 99 with 1 to 50 line items.
- [ ] BE: The Turnstile token is verified against the Cloudflare siteverify service, and a missing or failed token returns 403 BOT_CHECK_FAILED before any Airtable call.
- [ ] BE: If Turnstile verification itself is unavailable, the endpoint fails closed with 503 and a retry message rather than accepting the order.
- [ ] TEST: Unit tests cover valid and invalid bodies and token outcomes with a mocked siteverify; an end-to-end API test posts bad and good bodies to the Wrangler dev server.

## Test Requirements
- **Unit Tests:** [Description needed]
- **E2E Tests:** [Description needed]

## Dependencies
- Story 107-001

## Notes

## Changelog
- **2026-12-09T06:42:53.792Z** — Story created via `create-story-file.js`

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
