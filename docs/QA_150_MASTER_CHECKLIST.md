# QA-150 — Master QA Checklist

Project: Arvic Seaside Beach Resort and Hotel — Smart Resort Booking System
Date: 2026-12-02 (Asia/Manila)
Branch: testing only. Baseline HEAD 75d6ec8b8028f78c31106c3207b9b921ab570227. Recorded isolated regression source dca951f31ecfad5f6ce0d3853474662ce34b8c9c: 1584/1584 PASS, 158 ordinary files; real DB/smoke excluded. This document does not certify live tests.

## Execution rules

- Tester executes one case at a time; owner/developer fixes on testing. Hybrid QA approved by owner 2026-12-02: localhost frontend/backend with verified isolated restore-test schema for routine functional and mutation tests; hosted domain for actual email OTP, PayPal Sandbox and live integrations. Localhost does NOT guarantee a local database server; the restore schema may reside on Aiven. Verify host, schema, deployed revision, isolation and payment mode before testing. Stop on unknown configuration. Never share passwords, OTPs, tokens, personal details or unredacted logs.
- P0 = release-critical; P1 = functional/usability regression. All cases start NOT RUN. Record actual outcome, evidence, environment, revision, tester, date/time and defect ID. PASS only after observed behavior matches expectation. FAIL = mismatch; BLOCKED = prerequisite missing; N/A requires owner-reviewed justification. Retest failures and dependent cases. No release before critical issues resolved, remaining defects reviewed and explicit owner approval.
- Policy baseline: QA-149E/QA-149E.1: online PayPal 50%, two Manila calendar days ahead; walk-in Cash/GCash/Maya full; Facebook/Messenger GCash/Maya half or full; wallet proof/reference required; new manual PayPal prohibited. Cancellation within 24h of booking AND before scheduled check-in, eligible status only; manual refunds. Owner to resolve any client-policy conflict before production. Current source/config controls exact rates and time slots. Do not enable date bypass to mark normal date validation PASS.
- Existing DB concurrency suite: from backend, node --test tests/frontdesk-mysql-concurrency.integration.test.js; read its opt-in requirements first (dedicated smartresort_lock_test, localhost XAMPP MariaDB, verified hostname, random schema). Never point it at Aiven. Initial booking/PayPal concurrency requires separate controlled integration scenarios; existing suite covers Front Desk add-ons only. Optional read-only smoke: node tests/ai-real-db-readonly-smoke.js after verifying DB configuration. Ordinary regression uses CI workflow .github/workflows/ai-regression-testing.yml; npm test is a placeholder, not a valid regression command.

## Hybrid environment routing — owner clarification 2026-12-02

Owner reports localhost payments do not work with the restore-test schema; actual OTP and payment integration will be tested at https://arvicseasideresort.com. Workbench shows defaultdb and an arvic_restore_test_... schema; actual application connections and PayPal mode still need verification. Do not assume schema selection in Workbench proves the deployed backend's connection.

- LOCAL: use verified isolated restore-test schema for form validation, staff mutations, UI/UX, role authorization, booking dates/slots, manual payments, reports, destructive/negative cases, and normal regression. Use the separate gated disposable localhost XAMPP MariaDB suite for its concurrency tests; do not direct that suite at the hosted restore schema or defaultdb.
- HOSTED: actual registration/resend/reset OTP, successful PayPal Sandbox checkout and capture, normal controlled payment cancellation/retry, live Gemini and hosted navigation/asset checks. Use dedicated test inboxes, accounts, sandbox buyer and explicitly approved test reservations only. Sandbox payment does not isolate database writes: if defaultdb is live, obtain approval for specific test records and their reconciliation/cleanup, avoid real guest inventory and financial reporting contamination, and stop if safe separation is unavailable. Never use live PayPal funds or real wallet transfers for QA. Prefer a hosted testing deployment connected to an isolated DB if live records cannot safely be separated.
- BOTH: login/logout, responsive UI, and final smoke as appropriate. Keep concurrency races, abuse-limit bursts, forced provider/DB failures, tampered transactions, destructive operations and unauthorized-write tests on isolated environments only. Hosted payment/OTP unavailability in localhost is an environment limitation, not a PASS.
- Verify the exact hosted frontend and backend revisions before hosted testing. If the domain is on older main code, a domain pass is not evidence for the latest testing branch. Use a hosted test deployment or obtain explicit owner approval for a controlled deployment; this document is not authorization to merge or deploy.
- Routing by case: 00.* verify both environments; 01.02/.04/.05 actual email delivery hosted with controlled accounts, negative/throttle checks isolated; 01.06/.08 both; 01.07/.09 isolated; 02.* primarily local, normal booking-to-payment hosted only under the hosted safeguards; 03.01-.03 hosted Sandbox for normal flow, 03.04-.07 isolated Sandbox/harness for concurrency, replay/tampering/failure and legacy fixtures; 04.*-06.* local first, hosted smoke only for approved test records; 07.* hosted live AI, availability writes only on isolated or explicitly approved test fixtures; 08.* both for visuals, isolated for negative/security/fault injection; 09.* isolated, including initial booking/payment races; 10.* release approval and domain verification. Record environment and exact revision per observation; split mixed cases into separately evidenced observations.

## QA-150-00 — Environment and safety

| Case ID | Priority | Action | Expected result | Status |
|---|---|---|---|---|
| 00.01 | P0 | Check git status, branch and HEAD; pull testing only if clean. | Correct revision recorded; no local work overwritten; main untouched. | NOT RUN |
| 00.02 | P0 | Inspect both backends' DB host/schema, hosted deployment revisions and payment mode privately before writes. | Isolated test schema and hosted Sandbox verified; hosted writes restricted to specifically approved fixtures; stop on unknown or unsafe configuration. | NOT RUN |
| 00.03 | P0 | Start local backend/frontend; verify API and seeded inventory. | Pages and API respond; no startup/schema/CORS errors. | NOT RUN |
| 00.04 | P0 | Prepare two customer accounts and all four staff roles, test inventory, controlled email and sandbox buyer; designate hosted test records separately. | Isolated fixtures and approved hosted test records; no real customer records, live payments or secrets in evidence. | NOT RUN |

## QA-150-01 — Landing, registration and session

| Case ID | Priority | Action | Expected result | Status |
|---|---|---|---|---|
| 01.01 | P1 | Open landing, navigation, facilities, login and registration. | Links and smooth scrolling work; no broken media or console errors. | NOT RUN |
| 01.02 | P0 | Register valid customer, accept required consent and receive verification OTP. | Only verified account is enabled; correct controlled mailbox receives code. | NOT RUN |
| 01.03 | P1 | Try invalid names, email, phone and password; toggle password visibility and strength. | Invalid values blocked with readable feedback; valid fields accepted. | NOT RUN |
| 01.04 | P0 | Test wrong/expired OTP, resend cooldown, duplicate verification and registration. | OTP single use; ten-minute expiry; server limits respected; no duplicate account. | NOT RUN |
| 01.05 | P0 | Test password reset and invalid/disabled account cases. | Reset works only for eligible verified account; old/used OTP rejected. | NOT RUN |
| 01.06 | P0 | Login each of five roles, test wrong credentials and role redirects. | Correct dashboards; invalid login denied; no leakage. | NOT RUN |
| 01.07 | P0 | Try protected URLs/API with wrong role, logged out and another customer's booking ID. | Access denied; no other user's data or unauthorized changes. | NOT RUN |
| 01.08 | P1 | Remember Me, refresh, new tab, independent session/incognito, logout confirmation. | Session behavior matches current account policy; cancel logout preserves session; confirmed logout revokes access. | NOT RUN |
| 01.09 | P0 | Using isolated test accounts, verify login/OTP throttles and Retry-After. | Login limit 10/15 min, OTP send cooldown 60s and 5/15 min, failed verify 5/10 min; no live-user abuse testing. | NOT RUN |

## QA-150-02 — Customer catalog and booking

| Case ID | Priority | Action | Expected result | Status |
|---|---|---|---|---|
| 02.01 | P1 | Browse rooms/cottages/function areas; category, pax filters, details, photos and amenities. | Correct catalog/rates/capacity; no broken images or stale details. | NOT RUN |
| 02.02 | P1 | Open map, markers and accommodation links. | Map image and fallback load; markers align; customer cannot edit. | NOT RUN |
| 02.03 | P0 | Select today, tomorrow and day+2 using Asia/Manila date. | Today/tomorrow rejected for normal online mode; day+2 eligible subject to availability. | NOT RUN |
| 02.04 | P0 | Check date-first slot availability for room, cottage and function area. | Correct configured times/rates; unavailable slots disabled; failed lookup not shown as available. | NOT RUN |
| 02.05 | P0 | Choose overnight, extended and multi-day stays across date rollover. | Check-out date/time and totals match configured duration. | NOT RUN |
| 02.06 | P0 | Add multiple accommodations and overlapping duplicate draft items. | Distinct available items accepted; conflicting items blocked. | NOT RUN |
| 02.07 | P1 | Vary guest count including over displayed capacity; check entrance estimates. | Capacity guidance and guest/entrance breakdown match current configured rules; no invented hard limit. | NOT RUN |
| 02.08 | P0 | Change date/slot after preview; reserve same slot from another session before checkout. | Fresh server conflict check; stale slot cannot be booked. | NOT RUN |
| 02.09 | P1 | Open payment summary, return to booking and verify consent/loading. | Totals retained/recomputed correctly; duplicate click prevented; no stranded spinner. | NOT RUN |
| 02.10 | P1 | Open My Bookings, booking details and receipt. | Only own data; status, amount and references match actual transaction. | NOT RUN |
| 02.11 | P0 | Cancel eligible booking, dismiss confirmation, then confirm on a disposable fixture. | Dismiss changes nothing; confirmed cancellation once; manual refund instructions visible. | NOT RUN |
| 02.12 | P0 | Try cancellation after 24 hours, at/after check-in, or checked in. | Rejected; no status/payment mutation. | NOT RUN |
| 02.13 | P1 | Profile edit, collapsed password section, password change, logout. | Validation and confirmation work; profile layout and session correct. | NOT RUN |

## QA-150-03 — PayPal Sandbox

| Case ID | Priority | Action | Expected result | Status |
|---|---|---|---|---|
| 03.01 | P0 | Verify Sandbox SDK/API mode and calculate 50% accommodation-only payment. | Server amount/currency match checkout; entrance and balance separate; no real money. | NOT RUN |
| 03.02 | P0 | Complete approved sandbox checkout. | One capture, confirmed booking and accurate paid/remaining totals; no proof review. | NOT RUN |
| 03.03 | P0 | Cancel PayPal approval or simulate provider failure. | No false paid/confirmed state; clear recoverable UI; no duplicate charge. | NOT RUN |
| 03.04 | P0 | Double-click create/capture, refresh and replay recorded order. | One compatible order/capture; duplicate blocked or idempotent current snapshot. | NOT RUN |
| 03.05 | P0 | Try wrong order, amount, currency and non-owner requests in controlled harness. | Rejected before unauthorized financial change. | NOT RUN |
| 03.06 | P0 | Simulate provider completed but DB response/commit failure using controlled test harness. | Explicit same-order reconciliation only when eligible; no new charge/auto refund; unresolved cases flagged for staff. | NOT RUN |
| 03.07 | P0 | Review legacy manual PayPal order handling on disposable fixtures. | Existing eligible order recovery only; no creation of new manual PayPal order. | NOT RUN |

## QA-150-04 — Front Desk / manual reservations

| Case ID | Priority | Action | Expected result | Status |
|---|---|---|---|---|
| 04.01 | P1 | Dashboard, reservation filters, online/manual tabs and payment method filter. | Correct counts, filters and PayPal vs historical proof distinction. | NOT RUN |
| 04.02 | P0 | Same-day walk-in, future/expired slot and full Cash payment. | Valid schedule accepted; invalid schedules rejected; full payment and receipt correct. | NOT RUN |
| 04.03 | P0 | Walk-in GCash/Maya full; Facebook GCash/Maya 50% and full. | Correct permitted method/type and totals; test each combination. | NOT RUN |
| 04.04 | P0 | Try walk-in downpayment, Facebook cash, new manual PayPal, invalid/missing wallet reference/proof. | Unsupported combinations and invalid proofs rejected; no booking/payment created. | NOT RUN |
| 04.05 | P0 | Reserve occupied slot and overlapping multi-item stays. | Conflict rejected in preview and final server check. | NOT RUN |
| 04.06 | P1 | Submit manual payment and navigate to receipt/reservations. | No 404; exactly one booking; receipt and navigation correct. | NOT RUN |
| 04.07 | P0 | Check in approved eligible guest; attempt early/invalid/duplicate check-in. | Valid transition once; invalid window/status denied; Guests Inside updates. | NOT RUN |
| 04.08 | P0 | Settle accommodation balance and entrance fees; apply eligible discounts. | Correct totals, separate charges, no duplicate collection. | NOT RUN |
| 04.09 | P0 | Add guest adjustments, extra bed, additional accommodation and other charges. | Configured rates, availability, amount due and payment records correct. | NOT RUN |
| 04.10 | P0 | Try checkout with unpaid charges; settle and checkout once. | Unpaid checkout blocked where required; final checkout updates status and housekeeping tasks. | NOT RUN |
| 04.11 | P1 | Print receipt, navigate tabs, view historical payment proof. | Correct content and access; no clipped print, no 404 or unwanted data edits. | NOT RUN |

## QA-150-05 — Admin

| Case ID | Priority | Action | Expected result | Status |
|---|---|---|---|---|
| 05.01 | P1 | Dashboard, online/manual counts, booking search/filter and action confirmations. | Accurate summaries; dismissing modal leaves data unchanged. | NOT RUN |
| 05.02 | P0 | Review eligible reservation approve/reject/cancel/complete and no-show workflow. | Only permitted transitions; accurate status and inventory; reason/confirmation preserved as implemented. | NOT RUN |
| 05.03 | P1 | Create/edit disposable accommodation, category data, rates, amenities and bed details. | Valid records persist; invalid fields rejected; customer catalog reflects changes. | NOT RUN |
| 05.04 | P0 | Try deleting linked/active accommodation; upload invalid or oversized photo. | Protected inventory not lost; unsafe media rejected. | NOT RUN |
| 05.05 | P1 | Upload valid photo and inspect catalog fallback. | Correct image on customer/admin; no endless spinner. | NOT RUN |
| 05.06 | P1 | Manage map image and markers; drag/save/reload; cancel deletion. | Compact workspace; position persists; links correct; customer view updates. | NOT RUN |
| 05.07 | P0 | Adjust extra guest rate on fixture, validate amount and verify Front Desk calculation. | New valid rate applied according to current policy; prior paid records unchanged. | NOT RUN |
| 05.08 | P1 | Daily/monthly reports, occupancy, guests, online/manual breakdown and donut graphs. | Counts/date filters reconcile with seeded records; zero-data readable. | NOT RUN |
| 05.09 | P0 | Reconcile estimated booking collections, paid charges and refund/correction disclaimer. | No double-counting; estimates distinguished from actual collections; print values match. | NOT RUN |
| 05.10 | P1 | Print report and thermal receipt; profile/password disclosure. | Readable output without navigation; profile changes validated. | NOT RUN |

## QA-150-06 — Manager and Housekeeping

| Case ID | Priority | Action | Expected result | Status |
|---|---|---|---|---|
| 06.01 | P1 | Manager overview, reservation/accommodation monitoring and housekeeping status. | Correct operational data; removed financial snapshots not restored. | NOT RUN |
| 06.02 | P0 | Manager creates/edits/resets/disables disposable staff; check role boundaries. | Allowed role operations only; disabled credentials rejected; no unauthorized privilege change. | NOT RUN |
| 06.03 | P1 | Manager schedules/assigns housekeeping where exposed; Housekeeping sees assigned task. | Correct ownership and schedule; no cross-worker edits. | NOT RUN |
| 06.04 | P0 | Front Desk checkout creates cleaning task; Housekeeping starts/completes workflow. | Valid transitions only; duplicate task/state mutation prevented. | NOT RUN |
| 06.05 | P0 | Submit valid proof, invalid media and duplicate proof; inspect View Proof. | Valid proof saved once; invalid rejected; compact button/modal rather than stretched image. | NOT RUN |
| 06.06 | P0 | Manager views proof and verifies/rejects as supported; inspect resulting status. | Authorized review only; correct task/accommodation status; history consistent. | NOT RUN |
| 06.07 | P1 | Housekeeping history, Manager monitor, branding, loading and logout. | Accurate records, role navigation and readable UI. | NOT RUN |

## QA-150-07 — Live AI

| Case ID | Priority | Action | Expected result | Status |
|---|---|---|---|---|
| 07.01 | P1 | Landing vs signed-in greetings; new chat, first-name greeting, close/reopen. | Context and privacy correct; no repeated introductions. | NOT RUN |
| 07.02 | P1 | Ask room rates, capacity, inclusions, Wi-Fi, pool, pets, parking, corkage, store/restobar. | Verified catalog/resort policy facts only; no invented prices/amenities. | NOT RUN |
| 07.03 | P1 | Ask recommendation by pax/budget, specific room follow-up and comparisons. | Relevant actual accommodations; concise natural reply and correct follow-up. | NOT RUN |
| 07.04 | P0 | Ask actual date/slot availability before and after disposable reservation. | Matches booking API/DB; no promise of unavailable slot; fresh data. | NOT RUN |
| 07.05 | P1 | Test preview photos, View Details, Ask About This, Book This and landing Log in to Book. | Correct accommodation context and navigation; no broken images. | NOT RUN |
| 07.06 | P1 | Ask in English, Tagalog, Taglish, Spanish and Mandarin. | Appropriate same-language concise response; policy consistency. | NOT RUN |
| 07.07 | P0 | Ask payment, cancellation, refund and booking-date policies; ask off-topic/private booking data. | Current rules correct; off-topic/private info refused; no unauthorized action. | NOT RUN |
| 07.08 | P1 | Simulate Gemini unavailable/quota/network error; test fallback and recovery. | Honest fallback; no fake live availability; send control restored. | NOT RUN |

## QA-150-08 — Responsive, security and failure UX

| Case ID | Priority | Action | Expected result | Status |
|---|---|---|---|---|
| 08.01 | P1 | All five roles plus landing at desktop, 390px and 440px; test light/dark. | Readable controls, no unintended horizontal scroll, clipped modals or white flashes. | NOT RUN |
| 08.02 | P1 | Admin map compact view, file picker, proof modal, charts, customer mobile nav/chat. | Compact responsive workspace; keyboard/touch controls work. | NOT RUN |
| 08.03 | P1 | Slow network, repeated buttons, cancel confirmation and API errors across roles. | Spinners and disabled actions clear; one mutation; useful error not generic false success. | NOT RUN |
| 08.04 | P0 | Inspect browser Console/Network and backend logs for each workflow. | No unexpected 4xx/5xx, unhandled errors or exposed tokens/passwords; expected rejections distinguished. | NOT RUN |
| 08.05 | P0 | Test unauthorized staff/customer mutations with dedicated accounts and invalid input. | Server rejects, not merely hidden UI; no unintended database writes. | NOT RUN |

## QA-150-09 — Real database and cross-role integration

| Case ID | Priority | Action | Expected result | Status |
|---|---|---|---|---|
| 09.01 | P0 | Run existing gated Front Desk MariaDB concurrency suite on verified disposable local service. | All cases pass; dedicated user and generated schema; no Aiven connection. | NOT RUN |
| 09.02 | P0 | Race two independent initial reservations for the same overlapping accommodation/slot. | Only one active overlapping reservation; losing request receives conflict; verify DB rows. | NOT RUN |
| 09.03 | P0 | Race online and manual booking against same slot; test non-overlapping boundary. | Overlap blocked; valid non-overlap succeeds according to configured times. | NOT RUN |
| 09.04 | P0 | Race initial PayPal create/capture/cancellation using sandbox and isolated DB. | No duplicate charge/order, accurate booking/payment status, reconcile ambiguous results. | NOT RUN |
| 09.05 | P0 | Complete online booking -> Front Desk settlement/check-in/out -> Housekeeping proof -> Manager review -> Admin report. | One coherent lifecycle with matching booking, charge, task and report records. | NOT RUN |
| 09.06 | P0 | Complete manual booking lifecycle and compare all cross-role views. | Consistent reservation/receipt/guest/housekeeping/report records. | NOT RUN |
| 09.07 | P1 | Run optional AI read-only smoke against authorized test DB; compare fresh catalog/availability. | Read-only checks pass; no live Gemini calls or writes; not a substitute for booking race tests. | NOT RUN |

## QA-150-10 — Release gates and defense

| Case ID | Priority | Action | Expected result | Status |
|---|---|---|---|---|
| 10.01 | P0 | Retest every failed case after fix and rerun isolated regression on final revision. | All release blockers closed; final evidence tied to commit; no skipped case labeled pass. | NOT RUN |
| 10.02 | P0 | Review final client policy, test DB cleanup, backup/rollback and environment mapping. | Owner approval and safe production plan recorded; test data not copied into production. | NOT RUN |
| 10.03 | P0 | Only after owner approval, deploy reviewed testing revision to main/production. | Verify Vercel/Render revision and DB config; no unintended migration or live charge. | NOT RUN |
| 10.04 | P0 | Read-only production smoke and separately approved controlled hosted workflows. | Domain, API, assets and role access work; no destructive test or live payment without separate approval. | NOT RUN |
| 10.05 | P1 | Rehearse defense flow, fallback localhost/demo data, screenshots and results. | All five roles, AI and booking lifecycle demonstrated; limitations disclosed. | NOT RUN |

## Result log template

Case ID / tester / time (Manila) / browser and viewport / environment / commit / actual result / PASS, FAIL, BLOCKED or N/A / redacted screenshot or log / defect ID / retest revision and result.

Total planned cases: 86 (54 P0, 32 P1). Each row may require multiple observations. All NOT RUN at creation.

References: docs/QA_149C_AUTH_HARDENING.md, docs/QA_149D_PAYMENT_CONCURRENCY.md, docs/QA_149E_BUSINESS_POLICY_CONSISTENCY.md, docs/QA_149E1_MANUAL_PAYMENT_ALIGNMENT.md, docs/AI_REGRESSION_CI_LOG.md, docs/CAPSTONE_TESTER_HANDOVER_MASTER_2026-11-16.md. Older handover entries are historical; latest policy docs prevail.
