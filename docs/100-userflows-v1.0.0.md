# User Flows v1.0.0

**Project:** SoleSurgeon
**Version:** v1.0.0
**Date:** 2026-11-30

## Persona Definitions

### Mark Rivera — Kiosk Counter Specialist
Front-of-house intake lead at high-foot-traffic satellite retail kiosks. Mark is responsible for customer intake, pre-inspection, photo documentation, service tier upselling, bag tag binding, and deposit collection. Operates on commercial touch tablets and handheld terminals under rapid counter tempo. Intermediate technical proficiency.

**Motivation Layers:**
| Layer | Question | Answer |
|-------|----------|--------|
| **Behavior** | What do they actually do? | Inspects incoming footwear, inputs customer and shoe attributes, snaps condition photos, attaches physical QR bag tags, and settles split deposits. |
| **Values** | What do they care about most? | Speed, queue throughput, clear defect documentation to prevent customer blame, and smooth terminal responsiveness without network lockups. |
| **Beliefs** | What do they believe to be true? | Customers forget pre-existing flaws the moment they walk away; unambiguous digital photographic proof protects both the atelier and the staff. |
| **Identity** | Who do they see themselves as? | "I am the frontline guardian of atelier quality and counter efficiency." |
| **Purpose** | Why does any of this matter to them? | Eliminates contentious customer arguments at pickup, reduces stress during evening rush hours, and ensures zero lost commissions or tips due to delays. |

### Aris Santos — Master Surgeon and Hub Technician
Lead restoration specialist and quality control inspector at the centralized cleaning facility. Aris manages incoming tote transfers from kiosks, executes deep cleans and surgical restorations, inspects material vulnerabilities, and updates stage milestones. Intermediate technical proficiency using floor tablets.

**Motivation Layers:**
| Layer | Question | Answer |
|-------|----------|--------|
| **Behavior** | What do they actually do? | Scans incoming bag tags, reviews logged customer instructions and defect maps, performs treatments, logs progress milestones, and executes final quality checks. |
| **Values** | What do they care about most? | Technical precision, accurate material warnings (e.g., vintage suede, bleed-prone canvas), and clear job specifications without soggy paper tickets. |
| **Beliefs** | What do they believe to be true? | High-end sneakers require customized chemical and mechanical care; generic treatments ruin collector grails and destroy atelier reputation. |
| **Identity** | Who do they see themselves as? | "I am an artisan restorer who brings cherished footwear back to life." |
| **Purpose** | Why does any of this matter to them? | Preserving sneaker heritage and craftsmanship while avoiding rework or accidental material degradation caused by missing intake notes. |

### Paolo Reyes — Streetwear Enthusiast and Busy Professional
Regular atelier customer submitting limited-edition collector sneakers and premium leather footwear. Tech-savvy corporate professional who demands meticulous care, transparent pricing, and instant self-service digital tracking without phone calls. Advanced technical proficiency.

**Motivation Layers:**
| Layer | Question | Answer |
|-------|----------|--------|
| **Behavior** | What do they actually do? | Drops off high-value pairs, reviews and signs digital intake waivers on-screen, checks live web tracking links, and picks up upon notification. |
| **Values** | What do they care about most? | Absolute footwear safety, transparent accountability for existing flaws, and friction-free status tracking. |
| **Beliefs** | What do they believe to be true? | Premium sneakers are tangible assets; standard dry cleaners or untrained shops will ruin delicate soles and vintage uppers. |
| **Identity** | Who do they see themselves as? | "I am a discerning collector who invests in maintaining pristine footwear." |
| **Purpose** | Why does any of this matter to them? | Wearing immaculate footwear represents personal style and attention to detail; damaged sneakers destroy financial and sentimental value. |

### Bianca Lim — Family Household Coordinator
Household coordinator dropping off three to six pairs simultaneously for family members, encompassing running shoes, school sneakers, and formal shoes. Seeks bulk intake efficiency, package transparency, flexible deposit settlements, and automated pickup notices. Intermediate technical proficiency.

**Motivation Layers:**
| Layer | Question | Answer |
|-------|----------|--------|
| **Behavior** | What do they actually do? | Brings multiple pairs to the kiosk, chooses appropriate service tiers per pair, pays an initial deposit, and coordinates pickup around family schedules. |
| **Values** | What do they care about most? | Grouped item clarity, fair bundled pricing, prompt notifications, and flexible pickup payment options. |
| **Beliefs** | What do they believe to be true? | Family footwear maintenance should be convenient, consolidated, and organized rather than managed across multiple disjointed repair shops. |
| **Identity** | Who do they see themselves as? | "I am an organized household manager who keeps our family looking sharp and prepared." |
| **Purpose** | Why does any of this matter to them? | Saves hours of household labor, extends footwear longevity, and keeps family members ready for school, work, and sports. |

## User Journeys

### Journey 1: Rapid-Touch Multi-Pair Intake and Bag-Tag Binding

**Persona:** Mark Rivera (Kiosk Counter Specialist)
**Goal:** Process a walk-in customer intake in under 90 seconds, catalog shoe details, record condition photos, obtain customer sign-off, associate physical bag tags, and collect upfront payment.

**Why This Journey Matters:**
| Layer | Insight |
|-------|---------|
| **Behavior** | Triggered by customer arrival at kiosk counter with footwear for restoration. |
| **Values** | Speed, zero typing friction, and airtight legal protection against liability disputes. |
| **Beliefs** | Visual photo tags paired with physical bag barcodes guarantee zero lost pairs and zero claims. |
| **Identity** | Reinforces role as an agile, professional service specialist. |
| **Purpose** | Prevents queue walkaways during rush periods and protects business margins from damage claims. |

```mermaid
flowchart TD
    Start([Customer Arrives at Counter]) --> LookupCust{Existing Customer?}
    LookupCust -- Yes --> FetchCust[Scan Phone / QR Code]
    LookupCust -- No --> CreateCust[Enter Name, Phone, Channel]
    FetchCust --> PairIntake[Start Pair Intake]
    CreateCust --> PairIntake

    PairIntake --> SelectShoe[Select Brand, Model & Colorway]
    SelectShoe --> SelectTier[Select Base Service Tier]
    SelectTier --> SelectAddons[Select Add-on Treatments]
    SelectAddons --> PhotoCapture[Capture 4-Angle Condition Photos]
    PhotoCapture --> DefectTagging[Tag Flaws: Scuff, Sole Sep, Stain]
    
    DefectTagging --> MorePairs{Add Another Pair?}
    MorePairs -- Yes --> PairIntake
    MorePairs -- No --> DigitalWaiver[Generate Digital Waiver Summary]
    
    DigitalWaiver --> CustReview[Customer Reviews Flaws & Signs on Screen]
    CustReview --> ScanBagTag[Scan Pre-Printed Mesh Bag Tag QR]
    ScanBagTag --> PlaceInBag[Insert Footwear into Serialized Bag]
    PlaceInBag --> PaymentSelect{Payment Plan}
    
    PaymentSelect -- 50% Deposit --> ProcessDeposit[Collect Cash / E-Wallet Deposit]
    PaymentSelect -- Full Payment --> ProcessFull[Collect Full Upfront Payment]
    PaymentSelect -- Pay on Pickup --> DeferPayment[Record Balance Due on Collection]
    
    ProcessDeposit --> IssueReceipt[Generate Digital Receipt & SMS/WhatsApp Link]
    ProcessFull --> IssueReceipt
    DeferPayment --> IssueReceipt
    IssueReceipt --> ReadyForTransit([Pair Staged for Hub Courier Transit])
```

**Steps:**
1. Counter specialist initiates intake by entering customer mobile number or scanning returning customer loyalty QR.
2. Specialist inputs footwear silhouette using quick-touch brand chips (Nike, Jordan, Adidas, New Balance, Luxury/Designer, Other) and enters model/colorway.
3. Specialist selects core cleaning tier (Basic Clean, Deep Clean, Surgeon Restoration) and optional add-on treatments (Unyellowing, Water Repellent, Deodorizing, Sole Shield, Lace Treatment, Reglue).
4. PWA prompts camera capture for mandatory multi-angle documentation (Lateral, Medial, Toe Box, Outsole).
5. Specialist taps screen defect chips to map observed pre-existing damage (oxidation, heel drag, canvas tear, dye bleed).
6. Specialist adds additional pairs if customer has multiple shoes.
7. System compiles intake summary and renders condition waiver on customer-facing display. Customer signs digitally with finger or stylus.
8. Specialist scans pre-printed physical QR tag on water-resistant mesh laundry bag using device camera, binding the shoe record to the physical bag identifier.
9. Specialist deposits footwear into the tagged bag and seals the closure.
10. System routes to settlement screen: full payment, 50% deposit, or pay on pickup via Cash, GCash, Maya, or manual card terminal entry.
11. PWA triggers automated SMS/WhatsApp intake confirmation with self-service tracking URL and stores transaction locally and in Airtable sync queue.

**Success Condition:** Footwear cataloged with verified condition photos, waiver digitally signed, physical bag tag successfully scanned, payment settled/logged, and customer receives digital receipt.
**Failure Conditions:**
- Camera failure: Specialist enters bag tag alphanumeric serial code manually.
- Network dropout: PWA switches to offline mode, caches images and signature in IndexedDB, and queues sync payload for edge relay upon reconnection.
- Customer refuses waiver: Intake is aborted, and shoes are returned to customer with no liability incurred.

### Journey 2: Central Hub Check-in, Work Order Review, and Restoration Milestone Updates

**Persona:** Aris Santos (Master Surgeon and Hub Technician)
**Goal:** Ingest incoming transit totes at the cleaning hub, verify physical custody, execute specialized treatments per digital work order, and publish milestone status updates.

**Why This Journey Matters:**
| Layer | Insight |
|-------|---------|
| **Behavior** | Triggered by courier arrival delivering transit totes from satellite kiosks. |
| **Values** | Operational traceability, clear material hazard alerts, and systematic workflow pacing. |
| **Beliefs** | Digital work orders prevent moisture-ruined paper slips and eliminate guesswork on delicate collector items. |
| **Identity** | Validates status as a master restoration artisan delivering uncompromising standards. |
| **Purpose** | Guarantees that every pair receives exact contracted treatments without cross-contamination or missed add-ons. |

```mermaid
flowchart TD
    CourierArrive([Courier Arrives with Transit Tote]) --> ScanTote[Scan Tote Inward Manifest]
    ScanTote --> ScanBag[Scan Individual Bag Tag QR]
    ScanBag --> VerifyCustody{Bag Matched to Kiosk Batch?}
    
    VerifyCustody -- No / Mismatch --> FlagDiscrepancy[Flag Discrepancy & Quarantine Bag]
    VerifyCustody -- Yes --> OpenWorkOrder[Open Digital Work Order]
    
    OpenWorkOrder --> InspectPair[Review Flaw Map & Material Warnings]
    InspectPair --> UnexpectedFlaw{New Unlogged Damage Found?}
    
    UnexpectedFlaw -- Yes --> LogSurgeonNote[Snap Macro Photo & Flag Customer Alert]
    UnexpectedFlaw -- No --> AssignStation[Assign to Cleaning / Restoration Station]
    LogSurgeonNote --> CustomerApproval{Customer Authorizes Proceeding?}
    CustomerApproval -- No --> RepackageReturn[Quarantine for Return without Treatment]
    CustomerApproval -- Yes --> AssignStation
    
    AssignStation --> ExecuteCleaning[Execute Cleaning & Selected Add-ons]
    ExecuteCleaning --> StageDrying[Move to Temperature-Controlled Drying]
    StageDrying --> QualityControl[Conduct Final Surgeon QC Inspection]
    
    QualityControl --> QCPass{Meets SoleSurgeon Standards?}
    QCPass -- No --> ReworkCleaning[Targeted Touch-up & Rework]
    ReworkCleaning --> StageDrying
    QCPass -- Yes --> BagTagCheck[Scan Bag Tag & Seal in Clean Tote]
    BagTagCheck --> UpdateTransit[Set Status: In Transit to Kiosk]
    UpdateTransit --> DoneHub([Dispatched for Satellite Kiosk Return])
```

**Steps:**
1. Lead technician scans arriving tote manifest and subsequently scans each physical mesh bag tag QR code at the hub intake bench.
2. System transitions status from `In Transit to Hub` to `Cleaning Hub Received`.
3. Technician inspects footwear against counter defect map and checks for delicate materials (vintage midsole crumble risks, untreated pigskin suede, raw denim dye transfer).
4. If unexpected structural damage is uncovered (e.g., sole crumbling underneath dirt), technician captures macro photo, logs surgeon warning, and pauses work order; automated notification requests customer authorization to proceed.
5. Footwear is assigned to active restoration station; status updates to `In Cleaning`.
6. Technician executes primary wash and contracted add-ons (midsole de-oxidation under UV, water repellent curing, sole shield application).
7. Shoes transfer to temperature-controlled dehumidification drying racks.
8. Technician completes final quality control (QC) checklist, snaps post-service completion photo, and marks inspection approved.
9. System transitions order status to `Quality Inspection Passed` and schedules return logistics batch.
10. Technician scans bag tag into outgoing return transit tote; status updates to `In Transit to Kiosk`.

**Success Condition:** Pair receives all contracted treatments without damage, passes QC checklist, and transitions cleanly through digital tracking stages to return transit.
**Failure Conditions:**
- Pre-existing structural failure uncovered during wash: Work halted immediately, macro photo logged, customer alerted via SMS/WhatsApp with choice to proceed or cancel.
- QC failure: Technician re-routes pair back to rework station for targeted spot cleaning.

### Journey 3: Real-Time Self-Service Order Tracking and Digital Pickup Verification

**Persona:** Paolo Reyes (Streetwear Enthusiast)
**Goal:** Monitor restoration milestones from phone without contacting staff, receive ready alert, and complete counter pickup verification.

**Why This Journey Matters:**
| Layer | Insight |
|-------|---------|
| **Behavior** | Triggered by curiosity regarding sneaker safety and automated milestone SMS alerts. |
| **Values** | Autonomy, visual proof of quality, frictionless checkout, and instant confirmation. |
| **Beliefs** | High-end services should provide real-time digital visibility comparable to modern delivery tracking. |
| **Identity** | Acts as an empowered, tech-forward collector who commands transparency. |
| **Purpose** | Alleviates drop-off anxiety and ensures seamless pair retrieval without counter waiting. |

```mermaid
flowchart TD
    ReceiveSMS([Customer Receives SMS / WhatsApp Link]) --> OpenPortal[Open Web Tracking Portal]
    OpenPortal --> AuthCheck{Enter Phone / Tag ID}
    AuthCheck --> ViewStatus[View Real-Time Journey Milestones]
    ViewStatus --> ViewPhotos[Inspect Intake Photos & Defect Map]
    
    ViewStatus --> WaitPickup{Status: Ready for Pickup?}
    WaitPickup -- No --> MonitorUpdates[Customer Awaits Stage Notifications]
    WaitPickup -- Yes --> ArriveKiosk[Customer Visits Kiosk Counter]
    
    ArriveKiosk --> PresentTag[Present Tracking QR / Alphanumeric Code]
    PresentTag --> StaffScan[Specialist Scans Customer QR & Bag Tag]
    StaffScan --> BalanceCheck{Outstanding Balance Due?}
    
    BalanceCheck -- Yes --> SettleBalance[Customer Pays Balance via Cash or E-Wallet]
    BalanceCheck -- No --> RetrieveShoes[Specialist Removes Shoes from Tagged Bag]
    SettleBalance --> RetrieveShoes
    
    RetrieveShoes --> InspectShoes[Customer Inspects Finished Shoes]
    InspectShoes --> CustSatisfied{Customer Satisfied?}
    CustSatisfied -- No --> OnsiteResolution[Specialist Logs Feedback & Schedules Free Re-clean]
    CustSatisfied -- Yes --> SignRelease[Customer Signs Digital Release on Screen]
    SignRelease --> DeallocateTag[System De-allocates Bag Tag ID for Reuse]
    DeallocateTag --> OrderComplete([Order Closed & Receipt Dispatched])
```

**Steps:**
1. Customer receives automated milestone SMS/WhatsApp containing direct tracking link upon intake completion.
2. Customer taps link to launch zero-auth web tracking portal, pre-authenticated via secure cryptographic token tied to bag tag and phone number.
3. Portal displays visual timeline: `Intake Logged` -> `In Transit to Hub` -> `Cleaning Hub Received` -> `In Cleaning` -> `Quality Inspection` -> `In Transit to Kiosk` -> `Ready for Pickup`.
4. Customer reviews initial intake photos, defect tags, and estimated completion date.
5. Once footwear arrives back at kiosk and passes intake scan, customer receives instant `Ready for Pickup` notification with remaining balance reminder.
6. Customer visits kiosk and presents digital tracking barcode on smartphone.
7. Counter specialist scans customer barcode, locates corresponding physical mesh bag in locker/storage rack, and scans the physical bag tag to confirm identity match.
8. PWA checks for outstanding balance (e.g., remaining 50% deposit balance); customer settles via Cash, GCash, Maya, or Card.
9. Specialist unseals mesh bag and hands pristine footwear to customer for visual inspection.
10. Customer approves work and signs digital release waiver on counter tablet.
11. Specialist taps "Complete Release"; system marks order `Picked Up`, dispatches digital final receipt, and de-allocates physical bag tag for sanitization and subsequent customer reuse.

**Success Condition:** Customer tracks pair transparently, settles balance, inspects footwear, signs release waiver, and retrieves shoes in under 60 seconds.
**Failure Conditions:**
- Customer disagrees with result: Specialist logs feedback into PWA, marks status `Rework Requested`, and books complementary re-wash back to hub.
- Bag tag mismatch: System alerts specialist of incorrect pair selection with audio/visual warning; specialist retrieves matching tag.

### Journey 4: Multi-Pair Household Intake, Split Deposit, and Counter Release

**Persona:** Bianca Lim (Family Household Coordinator)
**Goal:** Drop off four mixed pairs of family shoes, select customized tiers per pair, pay a single consolidated 50% deposit, and receive consolidated family pickup notifications.

**Why This Journey Matters:**
| Layer | Insight |
|-------|---------|
| **Behavior** | Triggered by accumulated family footwear needing seasonal or back-to-school restoration. |
| **Values** | Convenience, multi-item clarity, bundled pricing transparency, and organized tracking. |
| **Beliefs** | Quality shoe care should handle varied footwear types simultaneously without administrative hassle. |
| **Identity** | Accomplished family organizer who manages household logistics efficiently. |
| **Purpose** | Saves replacement costs on school and athletic shoes while avoiding separate trips to individual cobblers. |

```mermaid
flowchart TD
    StartHousehold([Customer Brings 4 Pairs to Kiosk]) --> CreateOrder[Start Multi-Pair Order]
    CreateOrder --> PairLoop[Configure Pair N: Brand, Model, Tier]
    PairLoop --> PairPhotos[Capture 4 Photos & Tag Defects]
    PairPhotos --> ScanTagN[Scan Bag Tag QR for Pair N]
    ScanTagN --> CheckMore{More Pairs in Batch?}
    
    CheckMore -- Yes --> PairLoop
    CheckMore -- No --> BundleSummary[Review Multi-Pair Itemized Summary]
    
    BundleSummary --> ApplyBundle[Apply Household Multi-Pair Discount]
    ApplyBundle --> SignAllWaivers[Customer Signs Master Intake Waiver]
    SignAllWaivers --> SplitCalc[Calculate 50% Upfront Deposit]
    SplitCalc --> PayDeposit[Collect Single Consolidated Deposit]
    
    PayDeposit --> GenerateHubBatch[Assign All Pairs to Kiosk Staging Queue]
    GenerateHubBatch --> SendFamilyLink[Send Consolidated Multi-Pair Web Portal Link]
    SendFamilyLink --> HubProcess([Pairs Enter Hub Pipeline Independently])
    
    HubProcess --> AllReady{All Household Pairs Ready?}
    AllReady -- Partial --> PartialNotify[Send Partial Ready Alert: Pickup Optional]
    AllReady -- All Complete --> FullNotify[Send Consolidated Ready Alert]
    
    FullNotify --> CounterPickup[Customer Visits Kiosk for Consolidated Pickup]
    CounterPickup --> ScanAllTags[Scan 4 Bag Tags to Verify Entire Family Batch]
    ScanAllTags --> SettleFinalBalance[Settle Remaining 50% Balance in Single Payment]
    SettleFinalBalance --> BatchRelease([All 4 Pairs Released & Tags Sanitized])
```

**Steps:**
1. Specialist opens new multi-pair order and enters Bianca's mobile number.
2. For Pair 1 (Kid's School Sneaker): Selects Basic Clean, captures photos, tags scuffed toe box, scans Bag Tag SS-101.
3. For Pair 2 (Husband's Running Shoe): Selects Deep Clean + Deodorizing add-on, captures photos, scans Bag Tag SS-102.
4. For Pair 3 (Daughter's Canvas Sneaker): Selects Deep Clean + Unyellowing add-on, captures photos, scans Bag Tag SS-103.
5. For Pair 4 (Formal Leather Shoe): Selects Surgeon Restoration + Water Repellent add-on, captures photos, scans Bag Tag SS-104.
6. PWA groups the four pairs under one master Order ID with itemized line items.
7. Bianca reviews the consolidated order summary, views flaw thumbnails, and signs a single master intake acknowledgment on screen.
8. Specialist selects "50% Split Deposit"; system aggregates total amount and calculates deposit due.
9. Bianca scans merchant QR code and pays deposit via e-wallet (GCash/Maya).
10. System sends single SMS/WhatsApp message containing master tracking dashboard listing all four pairs with independent progress bars.
11. When all four pairs pass QC and return to kiosk, Bianca receives consolidated pickup alert.
12. Bianca presents master QR code; specialist scans all four bag tags, collects remaining 50% balance in one transaction, and releases all four pairs.

**Success Condition:** All four family pairs intake smoothly in under 3 minutes total, track under a unified customer dashboard, and release cleanly with single final settlement.
**Failure Conditions:**
- Staggered completion: If three pairs finish before the fourth due to complex reglue drying, the portal displays individual statuses clearly, allowing partial pickup or held consolidated pickup.

### Journey 5: Offline Intake, IndexedDB Sync Queue, and Edge Reconnection

**Persona:** Mark Rivera (Kiosk Counter Specialist)
**Goal:** Continue intake and checkout uninterrupted during an unstable mall Wi-Fi outage, safely caching data locally and syncing automatically once connectivity restores.

**Why This Journey Matters:**
| Layer | Insight |
|-------|---------|
| **Behavior** | Triggered by internet disconnect during peak customer intake hours. |
| **Values** | Operational continuity, zero transaction loss, and unhindered counter throughput. |
| **Beliefs** | Point-of-sale software must never freeze or block business simply because internet drops. |
| **Identity** | Reliable retail professional capable of handling pressure and unexpected technical glitches. |
| **Purpose** | Prevents turning paying customers away or resorting to messy, illegible paper slips that lead to lost shoes. |

```mermaid
flowchart TD
    OnlineState([PWA Operating Online]) --> NetDrop[Network Connection Fails]
    NetDrop --> TriggerWorker[Service Worker Detects Offline Event]
    TriggerWorker --> DisplayBanner[Display High-Contrast Offline Banner]
    DisplayBanner --> LocalMode[Activate IndexedDB Local Store]
    
    LocalMode --> StartOfflineIntake[Specialist Conducts Shoe Intake]
    StartOfflineIntake --> OfflinePhoto[Compress Photos Locally on Device]
    OfflinePhoto --> OfflineSign[Save Digital Signature Vector Locally]
    OfflineSign --> OfflineScan[Scan Bag Tag QR & Store Locally]
    OfflineScan --> OfflinePayment[Record Cash or Offline E-Wallet Reference]
    
    OfflinePayment --> EnqueueAction[Enqueue Mutation in IndexedDB Queue]
    EnqueueAction --> LocalReceipt[Print / Render On-Device Receipt Slip]
    LocalReceipt --> QueueCounter[Increment Pending Sync Badge: e.g., 3 Pending]
    
    QueueCounter --> NetRestored[Network Connectivity Restored]
    NetRestored --> DetectOnline[Service Worker Detects Online Event]
    DetectOnline --> ReplayQueue[Replay Mutation Queue to Hono.js Edge]
    
    ReplayQueue --> EdgeVerify{Edge Validates Idempotency Key?}
    EdgeVerify -- Duplicate --> SkipDuplicate[Acknowledge & Discard Duplicate]
    EdgeVerify -- Valid New Record --> CommitEdge[Write to Edge Store & Sync Airtable]
    
    SkipDuplicate --> ClearLocalQueue[Remove Items from IndexedDB Queue]
    CommitEdge --> ClearLocalQueue
    ClearLocalQueue --> SendQueuedSMS[Trigger Deferred SMS / WhatsApp Receipts]
    SendQueuedSMS --> DismissBanner[Dismiss Offline Banner & Restore Normal State]
```

**Steps:**
1. Mall Wi-Fi drops while counter specialist is actively operating the PWA terminal.
2. PWA Service Worker intercepts network loss and displays a prominent persistent amber notification banner: `Offline Mode Active — Intakes Stored Locally`.
3. Specialist continues customer intake without interruption: shoe selection, photo capture, flaw tagging, and digital signature capture.
4. Photos are compressed on-device (JPEG quality 0.75, max 1280px dimension) and saved directly into IndexedDB `offline_photos` store.
5. Specialist scans physical bag tag QR code; local validation checks alphanumeric formatting against registered offline tag mask.
6. Specialist collects cash or verifies customer's completed merchant QR screen, entering manual reference code.
7. PWA generates an offline intake record with UUIDv4 idempotency key, enqueues the payload into `sync_mutation_queue`, and displays an on-screen QR receipt for the customer to photograph.
8. Top app bar displays pending sync counter badge (e.g., `3 Pending Sync`).
9. Network connection re-establishes. Service Worker detects `navigator.onLine` event and wakes the background synchronization manager.
10. Sync manager reads `sync_mutation_queue` in FIFO order and posts batches to Hono.js edge API on Cloudflare Workers.
11. Edge backend validates idempotency tokens to prevent duplicate order generation, writes records to Cloudflare storage, and fires asynchronous background sync to Airtable.
12. Cloudflare edge triggers outbound SMS/WhatsApp webhooks for all deferred receipts.
13. IndexedDB queue clears, pending badge resets to zero, and banner switches to `Online — All Records Synchronized`.

**Success Condition:** Kiosk operates seamlessly offline with zero counter downtime; all photos, signatures, and payments sync accurately with zero data loss or duplicate records upon reconnection.
**Failure Conditions:**
- Airtable rate limit encountered during burst sync: Edge backend intercepts 429 response, executes exponential backoff queueing, and commits sync without dropping payloads.
- Device battery depleted before sync: Data persists in non-volatile IndexedDB storage and syncs automatically when tablet reboots and connects.

## Edge Cases & Error Flows

| Scenario | Trigger | Expected Behavior |
|----------|---------|-------------------|
| Camera Hardware Malfunction / Obscured QR Code | Damaged physical bag tag or scratched tablet lens prevents optical QR scan. | PWA displays "Manual Tag Entry" fallback modal. Specialist types 6-character alphanumeric tag ID (e.g., `SS-4092`). System validates checksum and binds tag to order. |
| Customer Refuses Digital Flaw Acknowledgment | Customer claims a pre-existing stain or sole separation was not there before handing shoe to specialist. | Specialist presents zoomed high-resolution intake photo on tablet. If customer disputes, PWA allows specialist to cancel intake; unsealed footwear is returned immediately without liability. |
| Post-Intake Structural Failure Discovered at Hub | Technician discovers crumbling midsole foam or fabric tears hidden under heavy caked dirt during cleaning. | Work paused immediately. Technician taps "Report Hidden Defect", uploads macro photo, and selects defect type. System dispatches SMS/WhatsApp authorization prompt to customer with options: "Proceed with Caution" or "Halt Service & Refund". |
| E-Wallet Payment Gateway Timeout | Customer scans kiosk QR code to pay 50% deposit, but cellular lag prevents instant merchant confirmation. | Specialist taps "Record Pending Verification", enters customer's 6-digit transaction reference number, and issues conditional intake slip. Sync queue validates settlement asynchronously upon edge webhook arrival. |
| Incomplete Multi-Pair Household Return | One pair requires extended sole-glue curing while remaining three family pairs are ready at kiosk. | Web tracking portal displays split status badges per pair. Specialist can release finished pairs individually, holding the unfinished pair in custody and logging partial balance settlement. |
| Bag Tag Detachment During Hub Wash Cycle | Physical tag accidentally slips off mesh bag during machine extraction or drying. | Technician scans shoe's internal manufacturer sizing tag and colorway into hub emergency lookup tool. System matches silhouette and intake photos to active work orders, re-identifies pair, and re-binds to new physical bag tag. |
| Unlisted Collector Footwear Silhouette | Customer brings rare custom, vintage, or sample sneaker not present in quick-select brand catalog. | Specialist selects "Custom / Unlisted Model", types custom brand and silhouette text, and tags upper materials manually (e.g., "Exotic Leather / Satin"). |
| Customer Loses Phone / Inability to Receive SMS | Customer lacks active mobile data or loses access to entered phone number. | Specialist issues printed physical claim card or prompts customer to take a photo of the tablet screen showing Order ID, Bag Tag number, and customer service hotline. |
| Rapid Offline Storage Limit Approaching | Extensive offline operation with dozens of high-resolution intake photos threatens device IndexedDB storage quota. | PWA switches to aggressive client-side photo compression (JPEG quality 0.60, max 1024px) and displays storage warning advising specialist to connect to mobile hotspot. |
| Pickup Custody Dispute / Unauthorized Friend Collection | Friend attempts to pick up footwear on customer's behalf without physical claim slip. | System mandates verification: collector must show the unique 4-digit pickup PIN sent to the primary customer's WhatsApp/SMS or customer must authorize via portal remote approval toggle. |

## Navigation & Sitemap

```mermaid
flowchart LR
    Root[SoleSurgeon PWA Application] --> KioskFlow[Kiosk Counter Intake & POS]
    Root --> HubFlow[Hub Cleaning & Restoration Floor]
    Root --> PublicPortal[Customer Web Tracking Portal]
    Root --> SettingsFlow[Settings & Operational Sync]

    %% Kiosk Navigation
    KioskFlow --> KioskHome[Counter Dashboard]
    KioskHome --> NewIntake[New Pair Intake Wizard]
    NewIntake --> StepBrand[1. Silhouette & Material]
    StepBrand --> StepTier[2. Service Tier & Add-ons]
    StepTier --> StepPhotos[3. Multi-Angle Photo Capture]
    StepPhotos --> StepDefects[4. Defect & Flaw Mapping]
    StepDefects --> StepWaiver[5. Customer Review & Digital Signature]
    StepWaiver --> StepTag[6. QR Bag Tag Camera Association]
    StepTag --> StepPayment[7. Split Deposit & Settlement]
    StepPayment --> IntakeSuccess[Intake Summary & Digital Receipt]

    KioskHome --> PickupQueue[Pickup & Release Queue]
    PickupQueue --> ScanPickupTag[Scan Bag Tag / Customer QR]
    ScanPickupTag --> VerifyBalance[Outstanding Balance Settlement]
    VerifyBalance --> SignReleaseModal[Customer Release Sign-Off]
    SignReleaseModal --> ReleaseComplete[Deallocate Bag Tag & Archive]

    KioskHome --> KioskTransit[Staged Transit Tote Manifest]

    %% Hub Navigation
    HubFlow --> HubDashboard[Hub Floor Overview]
    HubDashboard --> InwardReceive[Inward Tote Manifest Scan]
    InwardReceive --> StationQueue[Restoration Station Queues]
    StationQueue --> WorkOrder[Digital Work Order Details]
    WorkOrder --> DefectCheck[Inspect Condition & Flaw Map]
    DefectCheck --> LogMilestone[Update Milestones: Cleaning / Drying / QC]
    LogMilestone --> PostServicePhotos[Post-Restoration Photo Capture]
    PostServicePhotos --> OutwardTransit[Outward Return Tote Manifest]

    %% Public Tracking Portal
    PublicPortal --> TrackEntry[Tracking Lookup: Phone + Tag ID]
    TrackEntry --> LiveStatus[Live Visual Timeline]
    LiveStatus --> FlawViewer[Intake Photo & Defect Inspector]
    LiveStatus --> ServiceBreakdown[Service Tiers & Add-ons Detail]
    LiveStatus --> DigitalReceiptView[Digital Receipt & Balance Due]

    %% Settings and Sync
    SettingsFlow --> SyncDashboard[IndexedDB Sync Queue Monitor]
    SyncDashboard --> OfflineToggle[Manual Offline Test Mode]
    SettingsFlow --> DeviceHardware[Camera & Scanner Hardware Config]
```

---

*Generated by AIDA — AI Dev Agency*
