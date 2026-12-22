# REV-01B — restored full online payment and account-scoped demo checkout
Development branch only. Do not deploy this partial feature batch.

## Implemented
- Customer checkout offers 50% accommodation downpayment (default) and 100% accommodation + initial entrance estimate. Backend accepts only those intents, computes both amounts using authoritative accommodation and entrance pricing, and persists the selected intent and original full-payment allocation. Existing pending 50% signatures and previous hold-enabled terms versions remain valid.
- The 100% checkout uses two frozen allocations (online_accommodation_amount and online_entrance_amount). PayPal order amount is their sum. Capture verifies the provider amount/currency, existing order ownership, webhook signature, and existing locked idempotency path. One capture updates accommodation paid_amount and entrance_fee_collected atomically; no automatic check-in. Later onsite changes and corrections are separate. The My Bookings and recovery screens show the correct intent and amount.
- New terms version records the two available options. Pending checkout type is restored/locked so an interrupted full checkout cannot silently become a 50% booking.
- Preserve original demo mechanism, scoped to a designated online customer account. Server config only: PAYPAL_DEMO_MODE=true, PAYPAL_DEMO_USER_ID=<designated test customer>, PAYPAL_DEMO_AMOUNT=1; actual live-provider mode remains a separately authorized testing action. No setting changed and no live payment was executed. Capture must still verify actual PHP 1 for a demo transaction. Normal customers must pay the full official amount; no client override. The transaction stores actual capture, demo flag and audit note distinguish workflow credits. Original amounts and actual charge are both available to receipt generation.
- Do not use demo bookings as real resort revenue or real paid bookings. Future receipt must display original accommodation, entrance and original booking total, label clearly as DEMO/TEST, separately show actual PayPal capture (PHP 1 for configured test), and avoid claiming the original total was really charged. The current email worker intentionally rejects demo records and also assumes verified 50% transactions; full-payment and controlled demo email support will be implemented with REV-03 thermal PDF. Never send a demo confirmation to an ordinary customer or count simulated credit as actual cash/PayPal revenue.

## Database prerequisite
Only on an isolated restored local/test DB: apply the REV-01A migration first, then database/migrations/2026-12-22_online_full_payment_intent.sql once. Existing bookings default to 50%; no historical amounts changed. Booking readiness checks all new columns. Verify test DB name before executing. No actual MySQL migration was run here.

## Test evidence
Syntax checks passed on three controllers and three changed customer scripts.
97/97 isolated automated tests passed, zero failures. No real PayPal, DB, Brevo, or live API calls.
- REV-01A pricing: 18
- Customer availability: 8
- Payment/booking release guards: 5
- PayPal concurrency/recovery/webhooks including full capture, zero entrance, demo PHP 1, normal-account underpayment rejection, and price mutation protection: 39
- Readiness: 8
- Customer checkout UI (including VM exercise of both calculations and full intent restore): 11
- Payment hold and cancellation safeguards: 8

## Next
REV-01C: optional ID front/back recognition and identity deduplication on full payment only. Save trusted discount snapshot before any PayPal order. Carry locked online claims into Front Desk adjustments, prevent repeat claims and use correct 20% pricing. Align AI, policy text, pricing guide, thermal PDF, email eligibility, actual/demo accounting and reports before final full-system regression and release. The branch is not release-ready.
