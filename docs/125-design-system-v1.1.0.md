# Design System v1.1.0

**Project:** SoleSurgeon
**Version:** v1.1.0
**Previous Version:** v1.0.0
**Date:** 2026-12-09
**Status:** Ready for Review

## App Showcase

![App Showcase](assets/generated/showcase.png)

Case-study presentation of the brand identity, core clinical aesthetics, and major operational screens across kiosk intake, tag binding, and hub restoration workflows. *(v1.0.0 imagery. Superseded for the current release by the Sales Module section below.)*

---

## Sales Module (v1.1.0 scope)

The current release is the Sales Module order form only. The screens, mockups and components below this section (Screens 1 to 7) belong to the deferred POS, hub, tracking and payment scope; they are kept for reference and are not part of the active backlog.

### Reference: the existing order form

The Sales Module PWA reproduces the form Sole Surgeon uses today (a single scrolling mobile page, screenshot supplied by the client in conversation; the image file itself is not yet saved in the project assets and should be added to `docs/assets/` so it can be used as a design reference).

| Region | What the current form shows |
|--------|----------------------------|
| Header band | Solid indigo background with a curved bottom edge. Round Sole Surgeon logo and the name "Sole Surgeon" at the left; a globe icon and "EN" language dropdown at the right. White greeting "Hello there!" in large type, and "Please fill in this form. Thank you so much" in small type beneath it. |
| Brand banner | Black rounded rectangle containing the white SOLE SURGEON wordmark with a shoe and heartbeat cross icon. |
| Search | Full-width pill-shaped field with a magnifier icon and placeholder "ID / Product name". Thin grey border. |
| Product list card | White rounded card with a thin grey border. Title "Product list" in dark text, subtitle "Product info" in grey. |
| Product row | Square photo with rounded corners at the left, product name in dark medium-weight text, green price with a peso sign at the lower left of the text block, and a round outlined "+" button at the right. |
| Further sections (described by the client) | Customer information (full name, phone number, email, notes), then total price, then a submit button. |

### Tokens for the Sales Module (approximate, taken from the screenshot; confirm with the client)

| Token | Value | Use |
|-------|-------|-----|
| `brand-header` | indigo, about `#6366F1` | Header band |
| `brand-ink` | `#000000` | Wordmark banner |
| `text-primary` | near-black, about `#111827` | Titles, product names |
| `text-muted` | grey, about `#9CA3AF` | Subtitles, placeholders |
| `price` | green, about `#4CAF70` | Prices |
| `border` | light grey, about `#D1D5DB` | Cards, search, plus buttons |
| `surface` | `#FFFFFF` | Page and cards |

Typography: a clean geometric sans (the form looks like Google Sans or Product Sans). The project's chosen font is DM Sans, which is a close match and is free to use; keep DM Sans.

Decision to confirm: the v1.0.0 "Clinical Mint" palette conflicts with the indigo, black and green of the existing form. The recommendation is to follow the existing form's look so customers recognise it, and to treat Clinical Mint as retired for this release.

### Sales Module components

| Component | Behaviour |
|-----------|-----------|
| `AppHeader` | Logo, name, language selector, greeting. Curved bottom edge. |
| `BrandBanner` | Black wordmark banner. |
| `CatalogSearch` | Pill search; filters by code and name as the user types; clear button. |
| `ProductRow` | Photo, name, price, add button. Becomes a quantity stepper once added. Shows a type badge (Product or Service). Unavailable state greyed out. |
| `CartBar` | Sticky bottom bar with item count and running total and a button to jump to details. |
| `CustomerForm` | Full name, phone number, email, notes with inline validation. Touch targets at least 48 px. |
| `OrderSummary` | Line items with quantity and line total, then the total price. |
| `SubmitButton` | Full-width, shows sending state, disabled when invalid. |
| `ConfirmationScreen` | Order reference, summary, "Place another order". |
| `ErrorBanner` | Retryable error with message and retry button. |

---

## Branding

SoleSurgeon merges high-precision medical discipline with premium sneaker culture. The aesthetic bridges sterile surgical precision (clear defect mapping, rigorous custody tracking, diagnostic checklists) with luxury footwear atelier craftsmanship (deep midnight tones, vibrant surgical teal accents, and sterile mint highlights).

### Logo
The SoleSurgeon logo mark combines a footwear footprint sole tread tilted diagonally and integrated with a surgical medical cross. The wordmark displays "Sole" in Deep Midnight Navy (`#0F172A`) and "Surgeon" in Surgical Teal (`#0D9488`), communicating clinical authority and technical footwear restoration excellence.

![SoleSurgeon Brand Logo](assets/generated/brand-logo-asset.png)

![SoleSurgeon Brand Identity and Style Tile](assets/generated/20261130-brand-identity-style-tile.png)

### Brand Colors
| Token | Hex | Usage |
|---|---|---|
| `brand.primary` | `#0F172A` | Deep Midnight Navy; primary text, headers, dark hero containers |
| `brand.secondary` | `#0D9488` | Surgical Teal; primary action buttons, active tabs, brand accents |
| `brand.accent` | `#CCFBF1` | Sterile Mint; selection card backgrounds, active status pills |
| `brand.surface` | `#FFFFFF` | Pure White; card surfaces, elevated sheets, input fields |
| `brand.background` | `#F8FAFC` | Clinic White / Canvas background across mobile and tablet viewports |
| `brand.onPrimary` | `#FFFFFF` | Pure White; high-contrast text and glyphs on dark navy and teal fills |
| `brand.muted` | `#64748B` | Cool Slate Gray; metadata, timestamps, secondary labels, inactive tabs |
| `brand.border` | `#CBD5E1` | Neutral Border Gray; card dividers, input outlines, table strokes |

### Brand Typography
| Role | Font Family | Fallback | Weights |
|---|---|---|---|
| Headings | DM Sans | Inter, system-ui, sans-serif | Bold (700), Semi-bold (600) |
| Body & Inputs | DM Sans | Inter, system-ui, sans-serif | Medium (500), Regular (400) |
| Monospace & IDs | JetBrains Mono | SF Mono, Menlo, monospace | Medium (500), Regular (400) |

### Brand Voice and Personality
- **Surgical:** Objective, diagnostic, rigorous, and accountable. Every condition, stain, and defect is systematically categorized.
- **Artisanal:** Respectful of grail sneakers, collector materials, delicate vintage suedes, and premium leathers.
- **High-Tempo:** Engineered for counter velocity, tactile tablet efficiency, rapid tap targets, and sub-60-second pair turnaround.
- **Transparent:** Direct customer sign-offs, photo comparisons, explicit line-item fees, and zero hidden costs.

---

## Navigation Model

SoleSurgeon enforces a unified, persistent navigation model across all kiosk and hub touchscreens. The persistent structure prevents technician disorientation during high-volume counter sessions.

### Mobile & Tablet POS Navigation Specification
- **Primary Placement:** Bottom Tab Bar anchored to the viewport base, combined with an inverted Dark Navy Top Application Bar.
- **Persistent Bottom Bar Items (Ordered 1 to 5):**
  1. `Intake` (Shoe / Footprint outline icon) — Front-of-house intake and customer profile lookup.
  2. `Orders` (Clipboard checklist outline icon) — Active atelier order register and handover settlement.
  3. `Tag Scan` (Viewfinder / Barcode scanner icon) — Physical bag-tag QR pairing and custodial transfers.
  4. `Queue` (List-bullet / Calendar icon) — Master surgeon restoration queue and stage checklists.
  5. `Settings` (Gear outline icon) — Terminal configuration, printer pairing, and offline sync logs.
- **Secondary Navigation (Segmented Pill Filter):** Positioned directly beneath the Top App Bar across operational tabs to filter pair stages:
  1. `Counter Ready`
  2. `In Treatment`
  3. `Ready for Pickup`
- **Active State Rule:** Only the active destination indicator and accent fill shift between screens; the 5-slot bottom bar and 3-stage status filter remain structurally persistent.

---

## Screen Coverage

| Screen | Mock Status | Platform | Operational Purpose |
|---|---|---|---|
| Rapid Intake & Service Selection | Mocked | Mobile / Tablet PWA | Counter lookup, shoe profile creation, preset service selection, fee calculation |
| Digital Defect Mapping & Photo Assessment | Mocked | Mobile / Tablet PWA | Silhouette defect pin placement, multi-angle photo capture, signed liability release |
| Physical Tag Pairing & Barcode Scanner | Mocked | Mobile / Tablet PWA | Viewfinder scanning to bind physical QR bag tag with digital intake record |
| Atelier Hub Treatment Queue | Mocked | Mobile / Tablet PWA | Technician queue management, stage checklists, timers, material warnings |
| Customer Pickup & Payment Settlement | Mocked | Mobile / Tablet PWA | Before/after photo audit, balance settlement, tap/card/cash handover release |
| Customer Self-Service Tracking Portal | Mock-less (Proposed) | Responsive Web | End-customer timeline tracker, condition inspection review, pickup QR pass |
| Atelier Operations & Analytics Dashboard | Mock-less (Proposed) | Desktop Web | Hub capacity oversight, turnaround metrics, kiosk-to-hub transfer logs |

---

## Page and Screen Mockups

### Screen 1: Rapid Intake & Service Selection

![Rapid Intake and Service Selection](assets/generated/20261130-rapid-intake-service-selection.png)

#### 1. Device and Platform
- **Platform:** Mobile Application / Tablet POS PWA (iOS and Android touch tablet form factor).
- **Form Factor:** Centered vertical container with soft elevated canvas backdrop (`#EEF2F6`).

#### 2. Layout Regions (Top-to-Bottom)
- **Top Header Bar (Deep Navy `#0F172A`):**
  - Brand identity row with footwear cross logo, wordmark "SoleSurgeon POS" ("Sole" in teal-green `#2BAA8F`, "Surgeon POS" in white `#FFFFFF`).
  - Offline sync status badge on the right reading "Offline-Ready" with a glowing green status dot (`#4ADE80`).
  - Three-stage segmented pill control: "Counter Ready" (active white pill with dark text), "In Treatment" (inactive), "Ready for Pickup" (inactive).
- **Page Title Header:** Large bold heading "Rapid Intake & Service Selection" on Clinic White canvas (`#F8FAFC`).
- **Two-Column Interactive Intake Body:**
  - **Left Column (Customer Search & Sneaker Profile):**
    - Search input field with magnifier icon: "Search by name or phone…".
    - "Sneaker Profile" elevated card featuring dark sneaker silhouette thumbnail, "Brand" text input ("Nike Air Jordan 1"), and "Size" dropdown selector ("10.5").
  - **Right Column (Select Services Grid):**
    - 2x2 selectable service tile matrix with embedded price chips:
      - Deep Scrub ($35) — Selected (Sterile Mint background `#CCFBEF`, Surgical Teal border `#0F9488`, checkmark glyph).
      - Surgical Unyellowing ($45) — Unselected (White surface `#FFFFFF`, gray border `#CBD2DA`).
      - Suede Resuscitation ($50) — Selected (Sterile Mint background `#CCFBEF`, Surgical Teal border `#0F9488`, checkmark glyph).
      - Waterproof Shield ($15) — Unselected (White surface `#FFFFFF`, gray border `#CBD2DA`).
- **Summary and CTA Action Panel:**
  - White elevated rounded card with summary text "2 Services Selected • Est. $85.00".
  - Full-width contained button in Surgical Teal (`#0F9488`) with white text: "Proceed to Condition Assessment →".
- **Bottom Navigation Bar:**
  - 5-slot persistent navigation bar with "Intake" active (teal sneaker glyph and label), and inactive destinations "Orders", "Tag Scan", "Queue", "Settings".
  - Navigation Consistency Note: Perfectly adheres to persistent navigation model with Intake active.

#### 3. Exact Color Palette
- Header Background & Dark Navy: `#0F172A`
- Primary CTA Teal: `#0F9488`
- Brand Teal Accent: `#2BAA8F`
- Offline Status Dot: `#4ADE80`
- Offline Status Container: `#1E3A32`
- Selected Tile Background (Mint): `#CCFBEF`
- Canvas Background: `#F8FAFC`
- Card Surfaces: `#FFFFFF`
- Form Outlines & Dividers: `#CBD2DA`
- Form Input Backgrounds: `#EFF2F6`
- Muted Typography: `#8A929C`

#### 4. Typography Character
- Font Family: DM Sans (Geometric Neo-Grotesque Sans-Serif).
- Page Title: Bold, 32px to 36px.
- Section Headings: Medium / Semi-bold, 20px to 24px.
- Service Titles & Body Text: Regular / Medium, 16px.
- Price Chips: Semi-bold, 14px.
- Primary CTA Label: Medium, 20px to 22px.
- Navigation Tab Labels: Medium, 14px to 16px.

#### 5. Components Present
- Inverted Brand App Bar with Offline-Ready status pill.
- Horizontal Segmented Filter Control (3-stage).
- Form Search Input with trailing icon.
- Profile Card with image avatar and dropdown selects.
- Selectable 2x2 Service Tiles with status badges and price indicators.
- Contained Action Button with directional arrow.
- Persistent 5-Slot Bottom Navigation Bar.

---

### Screen 2: Digital Defect Mapping & Photo Assessment

![Digital Defect Mapping and Photo Assessment](assets/generated/20261130-digital-defect-mapping-photo-assessment.png)

#### 1. Device and Platform
- **Platform:** Mobile Application (iOS/Android portrait touch terminal).
- **Form Factor:** Dual-screen intake progression (Step 2 of 4 inspection workflow).

#### 2. Layout Regions (Top-to-Bottom)
- **Top Header Bar (Deep Navy `#0F1B2E`):**
  - Brand logo lockup with footwear-cross mark and white "SoleSurgeon" wordmark.
  - Title row: "Intake Inspection - Pair #0482" in bold white, with "Step 2 of 4" stepper metadata in teal text.
  - Three-stage segmented pill control: "Counter Ready" (active teal pill with white text), "In Treatment", and "Ready for Pickup" on dark track (`#1F2D44`).
- **Defect Mapping Canvas Region:**
  - Section title: "Digital Defect Mapping & Photo Assessment" in dark navy.
  - Interactive Sneaker Map Card with Sterile Mint fill (`#DDF7F2`) and Surgical Teal stroke (`#8FDDD2`):
    - Detailed black line-art sneaker silhouettes displaying Front, Sole, and Lateral views.
    - Interactive defect pins with white callout pills: "Oxidation", "Stitching Tear", and "Scuff Mark".
- **Captured Photos Intake Grid:**
  - Subsection heading: "Captured Images".
  - Horizontal scrollable photo row displaying high-resolution counter photos (Heel, Side, Sole, Toe), plus a dashed-border "+ Add Photo" action tile.
- **Acknowledgment & Digital Signature Panel:**
  - Dark Slate-Navy card container (`#2C3B57`).
  - Mandatory customer liability acknowledgment checkbox: "I acknowledge these pre-existing conditions."
  - Digital signature capture surface with customer signature render and an "Edit" text action button.
- **Bottom Navigation Bar:**
  - Persistent 5-slot navigation bar with "Intake" highlighted in Surgical Teal (`#14968B`), and inactive tabs "Orders", "Tag Scan", "Queue", "Settings".
  - Navigation Consistency Note: Uses dark navy background variant for counter low-glare mode; slots and ordering match model exactly.

#### 3. Exact Color Palette
- Header & Dark Container: `#0F1B2E`
- Segmented Track: `#1F2D44`
- Active Accent Teal: `#14968B`
- Defect Map Surface (Mint): `#DDF7F2`
- Defect Map Border: `#8FDDD2`
- Canvas Background: `#F1F5F9`
- Acknowledgment Card: `#2C3B57`
- Signature Input Surface: `#FFFFFF`
- Line-Art Silhouettes: `#0F1B2E`
- Inactive Nav Typography: `#9AA9BD`

#### 4. Typography Character
- Font Family: DM Sans.
- Screen Title: Bold, 20px.
- Step Metadata: Medium, 14px.
- Section Headings: Medium, 18px.
- Sneaker View Labels: Bold, Uppercase, 12px.
- Defect Callouts: Semi-bold, 13px.
- Legal Consent Copy: Regular, 14px.
- Customer Signature: Script calligraphy cursive.

#### 5. Components Present
- Step Progression Header Bar with order tag identifier.
- Multi-state Segmented Track Filter.
- Interactive Vector Footwear Defect Mapping Surface with Pin Markers.
- Photo Thumbnail Scroller with Dashed Add-Media Trigger.
- Consent Checkbox Control.
- Digital Canvas Signature Capture Surface.
- Persistent 5-Slot Bottom Navigation Bar.

---

### Screen 3: Physical Tag Pairing & Barcode Scanner

![Physical Tag Pairing and Barcode Scanner](assets/generated/20261130-physical-tag-pairing-barcode-scanner.png)

#### 1. Device and Platform
- **Platform:** Mobile Application (iOS/Android viewfinder camera interface).
- **Form Factor:** Full-height camera capture overlay with floating sheets.

#### 2. Layout Regions (Top-to-Bottom)
- **Status Bar & App Bar:**
  - Standard system status bar.
  - Dark Navy App Bar (`#0B192C`) with brand footprint-cross badge, title "Bag Tag Association", flashlight/torch toggle button, manual entry icon button, and offline queue status pill ("Sync 0").
- **Camera Viewfinder Region:**
  - Active video feed displaying high-density physical QR bag tag with lanyard strap.
  - Cyan-Teal corner brackets reticle (`#00C2B2`) with animated horizontal scanning laser line (`#29F3D0`).
  - Centered helper instructions text: "Align QR Code or Barcode within Frame".
- **Floating Confirmation Card (Modal Bottom Sheet):**
  - White elevated rounded card (`#FFFFFF`) with drop shadow.
  - Verified green badge avatar (`#0D9488` glyph on `#CCFBF1` background).
  - Primary title: "Bag Tag #SS-8819 Verified".
  - Subtitle: "Paired with Order #SS-0482 (Air Jordan 1)".
  - Metadata pill: "Awaiting Hub Tote Dispatch".
- **Bottom Navigation Bar:**
  - Persistent 5-slot navigation bar with "Tag Scan" highlighted in vibrant cyan-teal (`#00C2B2`), and inactive destinations "Intake", "Orders", "Queue", "Settings".
  - Navigation Consistency Note: Perfectly adheres to persistent navigation model with Tag Scan active.

#### 3. Exact Color Palette
- Header & Nav Fill: `#0B192C`
- Segmented Track Fill: `#223142`
- Active Segment Background: `#0F1E2E`
- Reticle & Laser Cyan: `#00C2B2` (Laser Glow: `#29F3D0`)
- Offline Status Fill: `#E2F8F9` (Text: `#0B192C`)
- Modal Sheet Surface: `#FFFFFF`
- Primary Dark Typography: `#0F172A`
- Secondary Slate Typography: `#64748B`
- Success Badge Background: `#CCFBF1`
- Success Badge Glyph & Text: `#0D9488`

#### 4. Typography Character
- Font Family: DM Sans (Neo-Grotesque Sans-Serif).
- Navigation Title: Semi-bold, 20px.
- Helper Scan Text: Regular with soft contrast shadow, 14px.
- Modal Confirmation Title: Bold, 18px.
- Paired Order Subhead: Medium, 14px.
- Status Metadata: Semi-bold, 13px.
- Tab Labels: Medium, 12px.

#### 5. Components Present
- Camera Viewfinder Stream with Corner-Bracket Reticle & Laser Overlay.
- Action Icon Buttons (Flashlight, Manual Keypad).
- Connectivity / Queue Status Badge.
- Elevated Sheet Card with Success Avatar.
- Key-Value Custody Metadata Pills.
- Persistent 5-Slot Bottom Navigation Bar.

---

### Screen 4: Atelier Hub Treatment Queue

![Atelier Hub Treatment Queue](assets/generated/20261130-atelier-hub-treatment-queue.png)

#### 1. Device and Platform
- **Platform:** Mobile Application (iOS/Android tablet and smartphone floor view).
- **Form Factor:** Vertical scrollable restoration work order cards.

#### 2. Layout Regions (Top-to-Bottom)
- **Header Bar:**
  - Left: Sneaker footprint-cross icon with brand wordmark "SoleSurgeon" ("Sole" in dark slate, "Surgeon" in teal).
  - Right: Pill badge with teal status dot and label "Kiosk Transfer Synced".
- **Dark Banner Hero (`#0E1A2B`):**
  - Rounded bottom corners container with centered bold title: "Master Surgeon Hub".
- **Segmented Filter Tabs:**
  - Floating 3-stage pill control nested beneath the dark hero:
    1. "Counter Ready" (inactive)
    2. "In Treatment" (active: highlighted with teal outline and background tint)
    3. "Ready for Pickup" (inactive)
- **Section Heading:**
  - Left-aligned bold heading: "Active Surgical Restorations".
- **Treatment Queue Cards (Scrollable List):**
  - **Card 1 (Order #SS-8819):**
    - Top Row: Order ID `#SS-8819` on the left; round technician avatar with name label `M. Evans` on the right.
    - Sneaker Title: "Jordan 1 Retro 'Chicago'".
    - Material Warning Badge: Soft orange pill (`#FCE4B8` fill, `#975A16` text) with label "Delicate Vintage Suede".
    - Treatment Checklist (4-stage): `[x] Wash` (checked), `[x] De-oxidize` (checked), `[ ] Scent` (unchecked), `[ ] Waterproof` (unchecked).
    - Timer Pill: Dark navy pill badge with clock glyph: "2h 45m elapsed".
  - **Card 2 (Order #SS-8822):**
    - Top Row: Order ID `#SS-8822` on the left; technician avatar with label `J. Ramirez` on the right.
    - Sneaker Title: "Balenciaga Triple S".
    - Material Tag: Light blue-gray pill (`#DCE7F0` fill, `#1C3B57` text) with label "Mesh & Leather".
    - Treatment Checklist: `[x] Wash` (checked), `[x] De-oxidize` (checked), `[x] Scent` (checked), `[ ] Waterproof` (unchecked).
    - Timer Pill: Dark navy pill badge with clock glyph: "1h 10m elapsed".
  - **Card 3 (Order #SS-8794):**
    - Top Row: Order ID `#SS-8794` on the left; technician avatar with label `S. Patel` on the right.
    - Sneaker Title: "Adidas Yeezy Boost 350".
    - Material Tag: Light blue-gray pill (`#DCE7F0` fill, `#1C3B57` text) with label "Knit & Boost Sole".
    - Treatment Checklist: `[x] Wash` (checked), `[ ] De-oxidize` (unchecked), `[ ] Scent` (unchecked), `[ ] Waterproof` (unchecked).
    - Timer Pill: Dark navy pill badge with clock glyph: "4h 15m elapsed".
- **Bottom Navigation Bar:**
  - Fixed white floating bar with 5 destinations: "Intake", "Orders", "Tag Scan", "Queue" (Active state: filled teal list-bullet icon and teal label `#149B88`), and "Settings".
  - Navigation Consistency Note: Perfectly adheres to persistent navigation model with Queue active.

#### 3. Exact Color Palette
- Canvas Background: `#F4F8FA`
- Card & Bottom Bar Background: `#FFFFFF`
- Dark Hero Banner: `#0E1A2B`
- Primary Teal (Active tab, checked boxes, brand mark): `#149B88`
- Light Teal Tint (Sync badge, active filter fill): `#D7F5F0`
- Primary Typography & Headings: `#0E1A2B`
- Secondary Typography: `#4D5C6D`
- Suede Warning Badge Fill: `#FCE4B8`
- Suede Warning Badge Text: `#975A16`
- Mesh/Knit Badge Fill: `#DCE7F0`
- Mesh/Knit Badge Text: `#1C3B57`
- Inactive Checkbox Stroke: `#1C2B38`
- Segmented Border: `#E1E8ED`

#### 4. Typography Character
- Font Family: DM Sans (Clean Geometric Sans-Serif).
- Hero Title: Bold, 24px.
- Section Title: Bold, 18px.
- Sneaker Titles: Bold, 16px.
- Technician & Metadata: Regular, 14px.
- Checklist Items & Badges: Medium, 14px.
- Elapsed Timer: Medium, 12px.

#### 5. Components Present
- Sync Indicator Pill Badge.
- Inverted Dark Hero Header with Nested Controls.
- Horizontal Segmented Filter Bar.
- Surgical Work Order Cards with technician avatar and material badge.
- Multi-step Treatment Checkbox Controls.
- Elapsed Time Pill Badges.
- Persistent 5-Slot Bottom Navigation Bar.

---

### Screen 5: Customer Pickup & Payment Settlement

![Customer Pickup and Payment Settlement](assets/generated/20261130-customer-pickup-payment-settlement.png)

#### 1. Device and Platform
- **Platform:** Mobile Application (iOS/Android counter POS terminal).
- **Form Factor:** Portrait handover and payment settlement sheet.

#### 2. Layout Regions (Top-to-Bottom)
- **Header App Bar (Deep Slate Navy `#0A1C2A`):**
  - Left: Stylized sole footprint and medical cross brand icon in mint-cyan and white.
  - Right: Title "Pickup Settlement - Tag #SS-8794" in white semi-bold, with subtitle "Customer: Marcus Vance" in light grayish-cyan.
- **Process / Status Segmented Control:**
  - Three-stage pill-style status switcher:
    - "Counter Ready" (ghost unselected).
    - "In Treatment" (ghost unselected).
    - "Ready for Pickup" (active state: solid dark navy fill `#0A1C2A`, white text).
- **Image Comparison Card:**
  - White elevated card with light shadow.
  - Section label: "IMAGE COMPARISON" (uppercase, bold, letter-spaced).
  - Side-by-side product verification photos:
    - Left: Soiled/stained vintage sneaker before cleaning.
    - Right: Fully restored and cleaned identical white sneaker.
  - Centered footer caption: "Intake vs. Restored".
- **Payment Summary Breakdown ("PAYMENT DUE"):**
  - Section header: "PAYMENT DUE" (uppercase, bold).
  - Line items:
    - Total Service Fee: `$145.00`
    - Deposit Paid: `-$50.00`
    - Balance Due (emphasized bold typography): `$95.00`
- **Payment Method Selector Grid ("PAYMENT METHOD"):**
  - Section header: "PAYMENT METHOD" (uppercase, bold).
  - 3 equal-width interactive tiles:
    1. Tap to Pay (Active/Selected): Light mint-tinted fill (`#D5F3EE`), medium teal stroke (`#008C78`), contactless hand glyph.
    2. Card Terminal (Inactive): White surface, light gray stroke, chip card glyph.
    3. Cash/Split (Inactive): White surface, light gray stroke, banknote glyph.
- **Primary Contained Action Button:**
  - Full-width rounded button in Vibrant Teal (`#009F87`) with glow shadow: "Confirm Handover & Release Bag".
- **Bottom Navigation Bar:**
  - White bar with top stroke.
  - 5 slots: "Intake", "Orders" (Active teal state `#009F87`), "Tag Scan", "Queue", "Settings".
  - Navigation Consistency Note: Perfectly adheres to persistent navigation model with Orders active.

#### 3. Exact Color Palette
- Primary Dark Navy Header: `#0A1C2A`
- Primary CTA Teal: `#009F87`
- Selected Payment Tile Fill: `#D5F3EE`
- Selected Payment Tile Stroke: `#008C78`
- Canvas Background: `#F4F7F9`
- Card Surface: `#FFFFFF`
- Primary Typography: `#0A1C2A`
- Secondary Typography: `#62737F` / `#7B8B95`
- Header Subtitle Typography: `#B0C2CE`
- Card Dividers & Borders: `#D7DFE5`

#### 4. Typography Character
- Font Family: DM Sans.
- Display Balance Due: Bold, 22px.
- Screen Title: Semi-bold, 16px.
- Section Headers: Bold, Uppercase, Letter-spaced, 11px to 12px.
- Line Items & Captions: Regular / Medium, 14px.
- Tab Navigation Labels: Regular, 11px.

#### 5. Components Present
- Inverted App Bar with Customer Context.
- 3-Stage Segmented Process Control.
- Before / After Image Comparison Split Card.
- Two-Column Financial Ledger / Line-Item Breakdown.
- Single-Select Interactive Payment Tile Group.
- Contained Full-Width Action Button.
- Persistent 5-Slot Bottom Navigation Bar.

---

### Screen 6: Customer Self-Service Tracking Portal

*(Proposed — No Mock Yet)*

#### Layout Regions (Proposed — No Mock Yet)
- **Top Header Bar:** Minimal brand logo with tracking lookup input field and customer sign-in shortcut.
- **Hero Milestone Tracker:** Visual horizontal step progression indicator: Received at Kiosk -> In Transit to Hub -> Surgical Treatment & De-oxidation -> Final QC Inspection -> Ready for Counter Pickup.
- **Interactive Pair Dossier Card:**
  - High-resolution zoomable intake defect photo vs current stage photo.
  - Logged material alerts (e.g., Delicate Vintage Suede).
  - Selected treatment packages and verified technician signature.
- **Estimated Ready Counter:** Real-time countdown timer to pickup availability.
- **Pickup Authorization QR Pass:** Dynamic security QR code presented for counter scan and instant bag release.

#### ASCII Layout Representation
*(pre-mockup scaffolding — replace when a mock exists)*

```
[Page: Customer Tracking Portal]                    [bg: brand.background]
+-------------------------------------------------------------------------+
| [Header]                                                [bg: brand.surface] |
|  [Logo: SoleSurgeon]                      [TagLookup: #SS-8794] [Support] |
+-------------------------------------------------------------------------+
| [Hero Progress Tracker]                                 [bg: brand.primary] |
|  [Step 1: Intake] > [Step 2: Transit] > [Step 3: Treatment] > [Step 4]  |
|  (Completed: 0D9488)   (Completed)     (ACTIVE: CCFBF1)       (Pending)  |
+-------------------------------------------------------------------------+
| [Content Layout: 2-Column Responsive]                                   |
| +-------------------------------------+ +-------------------------------+ |
| | [Card: Pair Visual Inspection]      | | [Card: Order & Pickup Pass]   | |
| |  [Image: Intake vs Treatment]       | |  [Heading: Air Jordan 1]      | |
| |  [Badge: Vintage Suede Treated]     | |  [Status: De-oxidation Clean] | |
| |  [Defect Map Notes: Healed Scuffs]  | |  [Balance Due: $0.00 (Paid)]  | |
| |                                     | |  [QR Pass: Scannable Pickup]  | |
| +-------------------------------------+ +-------------------------------+ |
+-------------------------------------------------------------------------+
| [Footer] Contact Kiosk | SMS Notifications Enabled | Privacy Policy     |
+-------------------------------------------------------------------------+
```

#### Image Generation Prompt
```
Generate a UI mockup of a clean, responsive customer self-service tracking portal for SoleSurgeon footwear restoration atelier with:
- Background: #F8FAFC (brand.background)
- Primary accent: #0D9488 (brand.secondary) and deep header: #0F172A (brand.primary)
- Typography: DM Sans for all headings, labels, and metadata
- Layout: Modern customer portal with top progress stepper showing 5 milestone circles (Intake, In Transit, Surgical Treatment, QC, Ready for Pickup), left column showing side-by-side inspection photo card with defect callouts, right column showing scannable digital pickup QR pass card with order details for 'Air Jordan 1 Chicago'
- Components: Stepper bar, pill status badge ('In Treatment - Stage 3/5'), sneaker image card, pickup QR voucher tile, automated SMS notification toggle
- Style: Ultra-clean clinical healthcare meets high-end luxury sneaker care; match ONLY the logo, palette, and typography of the SoleSurgeon brand tile; do not copy tile composition; square 1:1, real UI text, no placeholder lorem ipsum, no trademarks
- Dimensions: 1024x1024px, 2x resolution
```

---

### Screen 7: Atelier Operations & Analytics Dashboard

*(Proposed — No Mock Yet)*

#### Layout Regions (Proposed — No Mock Yet)
- **Top Navigation Bar:** Global atelier branch selector ("Downtown Kiosk vs Central Hub"), system sync latency ticker ("Airtable Queue: 0 Pending"), user avatar.
- **Summary Metric Cards (4-column row):**
  - Intake Throughput Today (Pairs logged).
  - Hub WIP Queue (Active in cleaning).
  - Average Turnaround Time (Intake to Ready).
  - Daily Settlement Revenue (Deposits vs Final Handover).
- **Central Restorations Master Table:**
  - Columns: Order ID, Physical Tag ID, Shoe Model, Material Classification, Assigned Technician, Current Stage, Elapsed Time, Sync Status.
- **Hub Transit Manifest Panel:** Real-time log of tote bags dispatched between satellite kiosks and the central hub.

#### ASCII Layout Representation
*(pre-mockup scaffolding — replace when a mock exists)*

```
[Page: Operations & Analytics Dashboard]            [bg: brand.background]
+-------------------------------------------------------------------------+
| [TopNav] SoleSurgeon Ops | [Branch: Central Hub] | [Airtable Sync: OK]  |
+-------------------------------------------------------------------------+
| [Metrics Row: 4 Columns]                                [bg: brand.surface] |
|  [Card: Intake 48 Pairs] [Card: WIP 32 Pairs] [Avg TAT: 42h] [Rev: $3.2k]|
+-------------------------------------------------------------------------+
| [Main Workspace: Split View 70/30]                                      |
| +-----------------------------------------+ +---------------------------+ |
| | [Card: Restorations Master Queue]       | | [Card: Hub Transit Totes] | |
| |  [Filter: All | Delicate Suede | Aging] | |  [Tote #04 - En Route]    | |
| |  | Tag | Model | Stage | Tech | TAT |   | |  [Tote #05 - Received]    | |
| |  | SS-8819 | AJ1 | Wash | Evans | 2h45m| |  [Tote #06 - Packing]     | |
| |  | SS-8822 | TriS| Scent| Ramirez|1h10m| |                           | |
| |  ***                                    | |  [Dispatch New Tote CTA]  | |
| +-----------------------------------------+ +---------------------------+ |
+-------------------------------------------------------------------------+
```

#### Image Generation Prompt
```
Generate a UI mockup of an enterprise desktop operations and analytics dashboard for SoleSurgeon sneaker cleaning ateliers with:
- Background: #F8FAFC (brand.background)
- Primary accent: #0D9488 (brand.secondary) with dark navy sidebar/header: #0F172A (brand.primary)
- Typography: DM Sans for headings and table data, JetBrains Mono for order tags and timestamps
- Layout: 12-column responsive operations console with top navigation bar showing Airtable sync health badge, 4 metric KPI cards across the top, left 8-column data grid listing restoration work orders with material warning pills ('Delicate Suede', 'Oxidation Risk'), right 4-column logistics tote transfer panel
- Components: Data grid with sticky headers, KPI metric cards with trend indicators, technician workload avatars, stage badges ('Washing', 'De-oxidizing', 'QC Passed')
- Style: High-density clinical logistics dashboard; match ONLY the logo, palette, and typography of the SoleSurgeon brand tile; do not copy tile composition; square 1:1, real UI text, no placeholder lorem ipsum, no trademarks
- Dimensions: 1024x1024px, 2x resolution
```

---

## Component Hierarchy

```mermaid
graph TD
    classDef shared fill:#F59E0B,stroke:#D97706,stroke-width:2px,color:#FFFFFF;
    classDef container fill:#0F172A,stroke:#0D9488,stroke-width:2px,color:#FFFFFF;
    classDef screen fill:#0D9488,stroke:#0F172A,stroke-width:2px,color:#FFFFFF;

    AppShell[App Shell & Runtime]:::container --> TopAppBar[Top App Bar]:::shared
    AppShell --> BottomTabBar[Persistent Bottom Tab Bar]:::shared
    AppShell --> OfflineQueueBanner[Offline Sync Status Pill]:::shared

    AppShell --> ScreenIntake[Screen: Rapid Intake]:::screen
    AppShell --> ScreenDefect[Screen: Defect Mapping]:::screen
    AppShell --> ScreenTag[Screen: Tag Pairing]:::screen
    AppShell --> ScreenQueue[Screen: Treatment Queue]:::screen
    AppShell --> ScreenPickup[Screen: Pickup Settlement]:::screen

    TopAppBar --> SegmentedFilter[Segmented Status Filter]:::shared
    BottomTabBar --> TabIntake[Tab: Intake]
    BottomTabBar --> TabOrders[Tab: Orders]
    BottomTabBar --> TabScan[Tab: Tag Scan]
    BottomTabBar --> TabQueue[Tab: Queue]
    BottomTabBar --> TabSettings[Tab: Settings]

    ScreenIntake --> CustomerLookup[Customer Search Field]:::shared
    ScreenIntake --> SneakerProfile[Sneaker Profile Card]
    ScreenIntake --> ServiceGrid[Service Selection Matrix]
    ScreenIntake --> IntakeCTA[Proceed Action Button]:::shared

    ScreenDefect --> SneakerCanvas[Interactive Silhouette Canvas]
    ScreenDefect --> DefectPins[Defect Map Annotation Pins]:::shared
    ScreenDefect --> PhotoScroller[Photo Grid & Camera Trigger]:::shared
    ScreenDefect --> SignaturePad[Customer Signature Canvas]

    ScreenTag --> Viewfinder[Camera Scanner Stream]
    ScreenTag --> ReticleOverlay[Corner-Bracket Reticle]
    ScreenTag --> TagConfirmation[Custody Verification Card]:::shared

    ScreenQueue --> QueueHero[Dark Master Hub Hero]
    ScreenQueue --> WorkOrderCard[Restoration Work Order Card]
    WorkOrderCard --> MaterialBadge[Material Constraint Badge]:::shared
    WorkOrderCard --> StageChecklist[Treatment Checkbox Group]
    WorkOrderCard --> ElapsedTimer[Elapsed Time Pill]:::shared

    ScreenPickup --> BeforeAfterCard[Before / After Comparison Card]
    ScreenPickup --> LedgerBreakdown[Financial Balance Ledger]
    ScreenPickup --> PaymentMethods[Payment Tile Radio Group]
    ScreenPickup --> ReleaseCTA[Release & Handover Button]:::shared
```

---

## Look & Feel

### Aesthetic Direction
SoleSurgeon embodies **Clinical Precision Footwear Restoration**. It translates hospital-grade hygiene, diagnostic charting, and strict custodial chains into the high-energy world of premium footwear and collector streetwear. The interface is crisp, modern, high-contrast, and purposeful. It rejects frivolous animations in favor of instantaneous touch response, clear tactile feedback, and absolute legibility under bright counter spotlights or dim hub drying rooms.

### Surface Elevation and Shadows
- **Base Canvas:** Flat `#F8FAFC` clinic white.
- **Level 1 (Cards, Work Orders):** `0px 1px 3px rgba(15, 23, 42, 0.08)`, `0px 1px 2px rgba(15, 23, 42, 0.04)`.
- **Level 2 (Dropdowns, Floating Filters, Reticles):** `0px 4px 6px -1px rgba(15, 23, 42, 0.1)`, `0px 2px 4px -1px rgba(15, 23, 42, 0.06)`.
- **Level 3 (Modal Confirmation Sheets, Popovers):** `0px 10px 15px -3px rgba(15, 23, 42, 0.12)`, `0px 4px 6px -2px rgba(15, 23, 42, 0.05)`.
- **Laser / Reticle Glow:** `0px 0px 12px rgba(41, 243, 208, 0.6)`.

---

## Typography

| Element | Font Family | Size | Weight | Line Height | Letter Spacing |
|---|---|---|---|---|---|
| Display / Balance | DM Sans | 24px (1.5rem) | Bold (700) | 32px | -0.02em |
| Heading 1 (H1) | DM Sans | 20px (1.25rem) | Bold (700) | 28px | -0.01em |
| Heading 2 (H2) | DM Sans | 18px (1.125rem) | Semi-bold (600) | 24px | 0 |
| Heading 3 (H3) | DM Sans | 16px (1.0rem) | Semi-bold (600) | 22px | 0 |
| Section Labels | DM Sans | 11px (0.6875rem) | Bold (700) | 16px | +0.06em (Uppercase) |
| Body Default | DM Sans | 14px (0.875rem) | Regular (400) | 20px | 0 |
| Body Medium | DM Sans | 14px (0.875rem) | Medium (500) | 20px | 0 |
| Caption / Metadata | DM Sans | 12px (0.75rem) | Medium (500) | 16px | 0 |
| Monospace / Tags | JetBrains Mono | 13px (0.8125rem) | Medium (500) | 18px | 0 |

---

## Color Palette

| Token | Hex Value | Usage & Context |
|---|---|---|
| `--color-primary` | `#0F172A` | Deep Midnight Navy; primary text, headers, hero banners |
| `--color-primary-hover` | `#1E293B` | Hover and active tap state for dark navy elements |
| `--color-secondary` | `#0D9488` | Surgical Teal; primary CTA buttons, active tabs, selected strokes |
| `--color-secondary-hover` | `#0F766E` | Hover state for primary teal CTA buttons |
| `--color-accent-mint` | `#CCFBF1` | Sterile Mint; selected tile background, verified badge fills |
| `--color-accent-laser` | `#29F3D0` | Reticle glowing laser and scan line overlay |
| `--color-neutral-50` | `#F8FAFC` | Clinic White; global application canvas background |
| `--color-neutral-100` | `#F1F5F9` | Elevated card container fill, disabled inputs |
| `--color-neutral-200` | `#E2E8F0` | Form borders, segmented track borders, divider lines |
| `--color-neutral-400` | `#94A3B8` | Placeholder text, disabled glyphs, ghost segment text |
| `--color-neutral-600` | `#64748B` | Secondary metadata text, inactive bottom navigation labels |
| `--color-neutral-900` | `#0F172A` | Primary typography across high-contrast light surfaces |
| `--color-success-bg` | `#CCFBF1` | Success container fill |
| `--color-success-text` | `#0D9488` | Success icon glyphs and confirmation copy |
| `--color-warning-bg` | `#FCE4B8` | Delicate vintage suede tag fill |
| `--color-warning-text` | `#975A16` | Delicate vintage suede tag typography |
| `--color-error-bg` | `#FFE4E6` | Critical defect and liability dispute fill |
| `--color-error-text` | `#E11D48` | Severe stain, sole tear, or sync error typography |

---

## Spacing System

| Token | Value | Applied Design Usage |
|---|---|---|
| `--space-1` | 4px | Micro-spacing: badge inner paddings, icon-text gaps |
| `--space-2` | 8px | Tight spacing: checklist item gaps, chip horizontal paddings |
| `--space-3` | 12px | Compact spacing: segmented button paddings, card subhead spacing |
| `--space-4` | 16px | Base unit: standard card padding, input field padding, icon gutters |
| `--space-6` | 24px | Layout spacing: distance between sections, card stack gaps |
| `--space-8` | 32px | Container spacing: header margins, hero container padding |
| `--space-12` | 48px | Macro spacing: bottom navigation clearance, modal sheet padding |
| `--space-16` | 64px | Page margins across wide tablet and desktop viewport layouts |

---

## Component Inventory

| Component | Status | Purpose & Variant Matrix | Token Mappings |
|---|---|---|---|
| Primary Action Button | Ready | Full-width contained touch button with directional icon | Background: `--color-secondary`, Text: `#FFFFFF`, Radius: `--radius-full` |
| Secondary Button | Ready | Inverted navy button or outline ghost variant | Background: `--color-primary`, Border: `--color-neutral-200` |
| Segmented Filter Bar | Ready | 3-tab pill switcher for operational stages | Track: `#223142` or `#E2E8F0`, Active: `--color-secondary` or `#0F172A` |
| Search Input | Ready | Large counter touch input with leading magnifier | Background: `#EFF2F6`, Border: `--color-neutral-200`, Text: `--color-neutral-900` |
| Service Tile Matrix | Ready | 2x2 selectable cards with price chips | Inactive: `#FFFFFF`, Active: `--color-accent-mint` + `--color-secondary` border |
| Defect Vector Canvas | Ready | Multi-angle sneaker line-art with tap-to-pin defects | Canvas: `#DDF7F2`, Pin: `--color-secondary`, Stroke: `#0F172A` |
| Defect Callout Badge | Ready | White floating pill with defect category label | Surface: `#FFFFFF`, Text: `--color-primary`, Shadow: Level 1 |
| Photo Intake Scroller | Ready | Horizontal thumbnail cards with dashed add-trigger | Surface: `#FFFFFF`, Border: `--color-neutral-200`, Active Stroke: `--color-secondary` |
| Signature Capture Pad | Ready | Touch-drawn canvas with clear/edit control | Surface: `#FFFFFF` or `#2C3B57`, Stroke: `#0F172A` or `#FFFFFF` |
| Camera Reticle Scanner | Ready | Viewfinder with 4 corner brackets and laser line | Stroke: `--color-secondary`, Laser: `--color-accent-laser` |
| Treatment Queue Card | Ready | Work order card with tech avatar, checklist, timer | Surface: `#FFFFFF`, Border: `--color-neutral-200`, Shadow: Level 1 |
| Material Alert Badge | Ready | High-visibility warning pill for delicate fabrics | Vintage Suede: `--color-warning-bg`, Knit: `#DCE7F0` |
| Before / After Split | Ready | Side-by-side comparative inspection card | Surface: `#FFFFFF`, Divider: `--color-neutral-200` |
| Payment Method Tile | Ready | Single-select radio tile (Tap, Card, Cash) | Selected: `--color-accent-mint` + `--color-secondary` border |
| Persistent Tab Bar | Ready | 5-slot bottom navigation bar with active glyphs | Surface: `#FFFFFF`, Inactive: `--color-neutral-600`, Active: `--color-secondary` |
| Offline Status Badge | Ready | Pill badge with pulsing sync dot and queue count | Surface: `#E2F8F9`, Dot: `#4ADE80`, Text: `--color-primary` |

---

## Layout Patterns

### Breakpoints & Adaptive Grids
| Breakpoint | Viewport Width | Columns | Gutter | Target Devices |
|---|---|---|---|---|
| Mobile Terminal | 360px - 480px | 4 | 16px | Handheld scanner terminals, customer smartphones |
| Tablet POS | 768px - 1024px | 8 | 24px | Kiosk counter iPads, hub cleaning floor tablets |
| Desktop Console | > 1024px | 12 | 32px | Central hub management workstations, admin consoles |

### Offline & Synchronization Architecture Patterns
1. **Prominent Connectivity Header Badge:** Every screen renders the sync queue health in the top app bar (`Offline-Ready` or `Sync: 0 Pending`).
2. **Optimistic Local Mutations:** Kiosk intake, photo logging, and stage transitions persist immediately to IndexedDB and queue background sync workers.
3. **Dirty State Indicators:** Unsynced pairs display an amber badge until Cloudflare edge sync confirms Airtable persistence.

---

## Sitemap

```
/
├── /intake (Rapid Intake & Service Selection)
│   ├── /intake/defect-map (Condition Assessment & Digital Sign-off)
│   └── /intake/tag-pair (QR Bag Tag Association)
├── /orders (Order Register & Handover Settlement)
│   ├── /orders/:id/settlement (Payment Settlement & Release)
│   └── /orders/:id/receipt (Digital Receipt Generation)
├── /scan (Physical Bag Tag Camera Viewfinder)
├── /queue (Master Surgeon Hub Treatment Queue)
│   └── /queue/:id/checklist (Step-by-Step Restoration Checklist)
├── /settings (Terminal Configuration & Hardware Pairing)
│   ├── /settings/hardware (Bluetooth Label Printer & Card Reader)
│   └── /settings/sync (IndexedDB Mutation Queue & Airtable Logs)
└── /track/:trackingId (External Customer Self-Service Tracking Portal)
```

---

## Frontend Folder Structure

```
src/
├── assets/
│   ├── brand/               # Official logos, footprint-cross icons, brand style tiles
│   ├── silhouettes/         # Vector sneaker SVGs (Lateral, Front, Sole, Medial)
│   └── icons/               # Feather/Lucide custom icon set
├── components/
│   ├── ui/                  # Design system primitives
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Badge.tsx
│   │   ├── SegmentedControl.tsx
│   │   └── Modal.tsx
│   ├── layout/              # Persistent scaffolding
│   │   ├── TopAppBar.tsx
│   │   ├── BottomTabBar.tsx
│   │   ├── OfflineBadge.tsx
│   │   └── KioskShell.tsx
│   └── features/            # Operational domain modules
│       ├── intake/          # Service matrix, shoe profiling, customer lookup
│       ├── assessment/      # Defect canvas, pin annotations, signature capture
│       ├── scanner/         # HTML5 camera viewfinder, QR parsing, reticle
│       ├── treatment/       # Hub queue cards, treatment checklists, elapsed timers
│       └── settlement/      # Line-item ledger, before/after compare, payment tiles
├── hooks/
│   ├── useOfflineQueue.ts   # IndexedDB sync queue hook
│   ├── useCameraStream.ts   # Video viewfinder hook
│   └── useSignPad.ts        # Touch canvas drawing hook
├── lib/
│   ├── db.ts                # IndexedDB Dexie/IDB wrapper
│   ├── airtableSync.ts      # Cloudflare worker sync client
│   └── tokens.ts            # Generated TypeScript design token constants
└── styles/
    ├── tokens.css           # CSS custom variables (--color-*, --space-*)
    └── globals.css          # DM Sans typography and reset styles
```

---

## Design Notes & Principles

1. **Sub-60-Second Counter Intake:** Touch targets measure at least 48x48px with large preset buttons. Intake avoids deep nested menus; technicians complete customer lookup, shoe profile, service bundle, and tag scan in under one minute.
2. **Defensive Legal Accountability:** Customer liability acknowledgment and digital signature capture are mandatory before tag generation. Clear photographic defect mapping prevents costly post-cleaning disputes.
3. **Physical-Digital Parity:** Physical pre-printed QR bag tags mirror digital database keys. No pair moves without an attached, scanned bag tag.
4. **Clinical Precision Tone:** All customer and technician copy uses professional restoration terminology (De-oxidation, Resuscitation, Suede Restoration, Surgical Wash) rather than generic laundry terms.
5. **Continuous Offline Reliability:** Operations must never stall during mall kiosk network drops. Touch interfaces provide instant optimistic feedback while maintaining reliable background synchronization.

---
*Generated by AIDA — AI Dev Agency*
