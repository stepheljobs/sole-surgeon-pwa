---
story_id: 103-002
slug: implement-automated-sms-and-whatsapp-intake-completion-dispa
epic_id: '103'
story_name: 'Implement automated SMS and WhatsApp intake completion dispatch'
story_status: pending
priority: medium
story_points: 3
assignees: []
reporter: 'f97aa5ac-20c1-70f5-7388-b5903c5bbb47'
tags:
  - v1.0.0
dependencies: ['103-001']
created_at: '2026-11-30T10:51:33.370Z'
updated_at: '2026-11-30T10:51:33.370Z'
completed_at: null
uac_total: 5
uac_completed: 0
uac_pending: 5
uac_completion_pct: 0
uac_by_type:
  fe: 0
  be: 3
  db: 1
  devops: 0
  cli: 0
  test: 1
design_links: ['docs/assets/generated/20261130-physical-tag-pairing-barcode-scanner.png']
architecture_refs: ['docs/150-tech-stacks-v1.0.0.md']
prd_feature: 'Direct SMS & WhatsApp Notification Alerts'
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

As Paolo Reyes, I want to receive an instant SMS or WhatsApp confirmation upon counter drop-off with a tracking link, so that I can track my sneakers' cleaning progress. Customers need immediate reassurance that their valuable shoes are securely in the system. Done means completing intake triggers an edge worker event sending templated notifications via external messaging webhooks and recording message delivery statuses.

**PRD feature:** Direct SMS & WhatsApp Notification Alerts

## User Acceptance Criteria

- [ ] BE: POST /api/v1/notifications/dispatch accepts order ID and channel ('sms' or 'whatsapp') and initiates outbound API dispatch to the messaging gateway.
- [ ] BE: Dispatched message includes customer name, itemized pair count, estimated ready date, and a direct URL to /track/:trackingId.
- [ ] DB: Inserts delivery record in notification_logs with fields order_id, channel, recipient_phone, message_body, status ('sent'/'failed'), and timestamp.
- [ ] BE: Failure from the messaging gateway returns HTTP 502 with error logging while ensuring the order intake itself remains completed.
- [ ] TEST: A unit test checks message template interpolation with customer and pair data; an integration test mocks the messaging provider and verifies webhook payload dispatch.

## Test Requirements
- **Unit Tests:** A unit test checks message template interpolation with customer and pair data; an integration test mocks the messaging provider and verifies webhook payload dispatch.
- **E2E Tests:** A unit test checks message template interpolation with customer and pair data; an integration test mocks the messaging provider and verifies webhook payload dispatch.

## Dependencies
- Story 103-001

## Notes

## Changelog
- **2026-11-30T10:51:33.370Z** — Story created during guided project setup
