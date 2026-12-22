# REV-01A — versioned entrance pricing foundation
Baseline: approved blueprint, commit 82f9cee. Development branch only; no deployment.

## Implemented
- Introduced backend/utils/entrancePricing.js as the shared regular-rate and 20% entrance-discount calculator. Complimentary admission is applied first, and quote rejects more eligible than chargeable guests.
- New online/manual reservations explicitly persist percent_20_v1. The additive migration marks pre-revision rows legacy_fixed_50 by default, preserving prior monetary records. The original 50% online accommodation plan is unchanged.
- Front Desk reads the reservation policy for its rate preview, discount saving and reconciliation. Legacy reservations continue at their original special rates. The new policy applies 20% for senior/PWD/qualified children; actual guest count and existing included-free admissions still limit claims.
- Read-only booking readiness verifies the migration column. No migration ran in this environment.

## Local migration prerequisite
Use only an isolated local/restored MySQL test DB. Back it up, verify SELECT DATABASE() matches the test DB, then apply database/migrations/2026-12-22_version_entrance_discount_policy.sql once. Verify the column and existing rows before using the new backend. Do not run against production or import a stale schema over existing data. The old application cannot implement the new pricing policy; do not release this partial batch by itself.

## Regression evidence
Node v24, isolated source copies, no real DB, provider, email or payment calls. Demo readiness suite used a DB-blocked test stub. Syntax checks passed on changed controllers and Front Desk script.
- rev01a-entrance-pricing.test.js: 18/18
- customer-booking-availability.test.js: 8/8
- qa-payment-booking-release.test.js: 5/5
- initial-paypal-concurrency-qa149d.test.js: 30/30
- demo-booking-readiness.test.js: 8/8
- Total: 69/69, failed 0.

## Outstanding (REV-01 is not complete)
- Apply migration and end-to-end verify actual local MySQL/Fresh database and existing reservations.
- Restore 100% online payment intent, order snapshot, atomic entrance/accommodation allocation, recognition uploads and identity deduplication, onsite lockout for online discount claims.
- Align AI, public pricing/booking guidance, and all receipt/report paths to the final 20% / 100% behavior; update pricing guide image if it publishes old values. Current public AI still has old fixed-rate guidance until alignment is implemented.
- Full local multi-role regression and production release sign-off at the end of all revisions.
