# User Flows v1.1.0

**Project:** SoleSurgeon
**Version:** v1.1.0
**Previous Version:** v1.0.0
**Date:** 2026-12-09

> v1.1.0 covers the Sales Module only. The v1.0.0 journeys for hub check-in, tracking portal, pickup and offline intake are deferred and remain in the v1.0.0 file.

## Persona Definitions

### Paolo Reyes, Busy Professional (customer)
Orders on his phone from a link or QR code. Wants to see prices and the total before sending, and a clear confirmation.

### Bianca Lim, Household Coordinator (customer)
Orders several services for several pairs in one go. Wants to change quantities easily and see one total.

### Mark Rivera, Counter Staff
Fills in the same form on a phone or tablet for walk-in customers. Wants it fast and wants orders to arrive in Airtable with no re-typing.

### Owner or Operations Manager
Never uses the PWA to work orders. Maintains the catalog in Airtable and watches orders arrive.

## User Journeys

### Journey 1: Place an order (primary journey)

**Persona:** Paolo or Bianca. **Goal:** order cleaning services and see the total before sending.

```mermaid
flowchart TD
  A([Open link or installed app]) --> B[See header, greeting and Sole Surgeon banner]
  B --> C{Catalog loaded?}
  C -- No --> C1[Show skeleton, then retry or cached list] --> C
  C -- Yes --> D[Browse product list or search by ID or name]
  D --> E[Tap plus to add an item]
  E --> F{More items?}
  F -- Yes --> D
  F -- No --> G[Adjust quantities or remove items]
  G --> H[Fill in customer information: full name, phone, email, notes]
  H --> I[Review order summary and total price]
  I --> J[Tap Submit]
  J --> K{Valid?}
  K -- No --> K1[Highlight fields with errors] --> H
  K -- Yes --> L[Send to backend]
  L --> M{Result}
  M -- Created --> N([Confirmation with order reference])
  M -- Price changed --> O[Show updated total and ask to confirm] --> I
  M -- Network or Airtable error --> P[Show retry, keep cart and details] --> J
```

Steps and screen content:

1. **Header:** Sole Surgeon logo and name, language selector, greeting "Hello there! Please fill in this form. Thank you so much", and the wordmark banner.
2. **Search:** field labelled "ID / Product name". Filters the list as the user types. Empty state: "No items match".
3. **Product list:** title "Product list" with subtitle "Product info". Each row: photo, name, green price in pesos, a round plus button. Products and services appear in the same list, labelled by type.
4. **Order builder:** after adding, the plus becomes a quantity stepper (minus, count, plus). A sticky bar shows item count and running total, and scrolls the user to the next section.
5. **Customer information:** full name, phone number, email, notes. Full name and phone are required.
6. **Order summary:** every line with quantity and line total, then the total price, shown before sending.
7. **Submit:** disabled until the cart is non-empty and required fields are valid; shows progress while sending.
8. **Confirmation:** order reference, items, total, and a "Place another order" button. The cart and details are cleared.

### Journey 2: Staff takes an order for a walk-in

**Persona:** Mark. Same flow as Journey 1 on a staff device. The customer's name and phone are typed by staff. The order is created with the same Source value; staff identify it in Airtable by the notes or by customer. (A dedicated walk-in mode is an open question in the PRD.)

### Journey 3: Owner updates the catalog

1. The owner edits an item's name, price, photo or Active checkbox in Airtable.
2. Within about a minute the PWA shows the change. No deployment.
3. A deactivated item disappears from the list. If a customer had it in their cart, it is flagged "No longer available" and blocks submit until removed.

### Journey 4: Recover from a failure

1. The customer taps Submit on a weak connection and it fails.
2. The PWA shows "We could not send your order. Your items are saved. Try again." Nothing is cleared.
3. The user retries. The same idempotency key is used, so even if the first request reached Airtable, only one order exists.
4. If the customer closes the app and returns, the cart and details are restored from the device.

## Edge Cases & Error Flows

| Situation | Behaviour |
|-----------|-----------|
| Empty cart | Submit is disabled; helper text "Add at least one item". |
| Invalid phone | Inline error on the phone field; accepts 09xx and +639xx formats. |
| Invalid email | Inline error; email stays optional. |
| Price changed since the page loaded | Backend returns 409; PWA shows the new total and asks the customer to confirm. |
| Item deactivated in Airtable | Item is flagged and must be removed before submit. |
| Photo missing or expired URL | Placeholder image; catalog refetch repairs the URL. |
| Airtable rate limit or outage | Retry with backoff in the Worker; if still failing, 502 and a retry message. Cart is preserved. |
| Bot check fails | Message "Please try again"; Turnstile re-runs. |
| Double tap on Submit | Button locks while sending; idempotency key prevents duplicates. |
| Catalog cannot load | Show last cached catalog if one exists, otherwise an error state with retry. |
| Language changed mid-order | Labels change; cart and typed values are kept. |

## Navigation & Sitemap

The module is intentionally a single page with two states.

```mermaid
graph TD
  Order["/ (Order form)<br/>header, search, product list, customer information, summary, submit"]
  Done["/order/confirmed<br/>confirmation with order reference"]
  Order --> Done
  Done --> Order
```

---

*Generated by AIDA — AI Dev Agency*
