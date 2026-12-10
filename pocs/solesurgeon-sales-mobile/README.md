# Sole Surgeon Sales Module - clickable POC

Open `index.html` in a browser (works from `file://`, no build step, no external scripts or styles).

## What it shows

One journey, two screens, framed as a mobile PWA:

1. **Order form** (single scrolling page): indigo header with greeting, black wordmark banner, "ID / Product name" search, product list (products and services together, peso prices, plus button that becomes a quantity stepper), customer information (full name, phone, email, notes), order summary with the total before sending, and a Submit button.
2. **Confirmation**: order reference, items, total, "Place another order".

The left panel plays the journey with a simulated cursor and toggles the edge cases from the user flows: failed submit with retry (cart kept, same idempotency key), price changed on the server (409 style confirm), and an item deactivated in Airtable while it sits in the cart (blocks submit until removed). The right panel is a simulated Airtable Orders table that receives each submitted order. The cart and typed details are kept on the device and restored on reload.

## Files

| Path | Purpose |
|------|---------|
| `css/tokens.css` | The one place brand colours, fonts, radii and spacing live |
| `css/app.css` | Layout and components, tokens only, no hard-coded brand colours |
| `js/store.js` | Mock catalog and orders (stands in for the Worker proxy and Airtable) |
| `js/app.js` | Order builder, validation, submit and recovery logic |
| `js/demo.js` | Journey auto-play driver |
| `assets/` | Logo (from the brand kit) and generated product photos |

## Fidelity notes

- **No mock of the real form exists.** The client's screenshot was never saved to the project, so this POC is coded from the Sales Module section of the design system (v1.1.0) and the user flows. Add the screenshot to `docs/assets/` and compare.
- **Palette drift:** the older brand tile and POS mocks are navy and teal (Clinical Mint, v1.0.0). This POC follows the existing form's indigo, black and green, as the design system v1.1.0 recommends. The brand logo asset is reused unchanged. Confirm the indigo hex (about `#6366F1`) and green with the client.
- The prices and product names are sample data taken from the PRD. The real catalog comes from Airtable.
- The language selector switches headings and field labels between English and Filipino as a demonstration. Translations need review by a native speaker.
- Product photos are generated stand-ins.
