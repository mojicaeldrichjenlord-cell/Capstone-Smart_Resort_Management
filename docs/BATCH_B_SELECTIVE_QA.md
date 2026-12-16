# Batch B — selective PayPal recovery and 30-minute hold
Baseline: Batch A bbbf55a (validated separately by the tester).
This is an implementation/QA handoff, not an approved paper revision.

## Behavior
- Newly submitted online PayPal reservations, accepted under booking-2026-12-16-hold-v1, hold the overlapping accommodation(s), dates and time slots for 30 minutes from the database UTC consent timestamp.
- Existing accommodation and reservation locking continues to reject overlapping bookings. The hold deadline stops new PayPal orders/captures. PayPal approval or a client-side timer is not payment confirmation.
- The recovery modal checks or resumes the same reservation. An APPROVED order may be finalized only within the deadline; a verified COMPLETED capture may be recorded without a second charge even after expiry. PayPal amount, currency, order and capture evidence are checked using server-side values. Existing payment transaction and reservation updates remain atomic.
- A worker runs on startup and every 60 seconds (unless PAYMENT_HOLD_WORKER_ENABLED=false). It safely cancels expired unpaid new-policy reservations with no payment orders or only verified voided orders without capture/authorization evidence. Unresolved, approved, created, provider-unavailable, inconsistent, or possibly charged orders stay blocked for reconciliation. Release is not guaranteed exactly at minute 30. A completed capture may be reconciled by the worker; the worker never initiates a new charge.
- Expired history remains in My Bookings. A fresh reservation requires current availability. No automatic refund is initiated. Existing 24-hour customer cancellation window and manual refund process remain unchanged; a cancellation/no-show that would close unresolved payment evidence is blocked until verified. Staff cannot manually invent an online PayPal payment or approval.
- Earlier-policy reservations are not automatically expired. Manual cash and existing confirmed payments are not changed by the worker.
- The existing booking_terms_version and booking_terms_accepted_at columns are prerequisites; no new migration is introduced. Deploy matching frontend/backend versions together only after QA.
- Optional PayPal webhook endpoint: POST /api/paypal/webhook. It requires the matching environment's PAYPAL_WEBHOOK_ID and PayPal signature verification. Never use production PayPal credentials or configure production callbacks during QA.

## Isolated automated regression
From backend:
node --test tests/batch-b-selective.test.js tests/payment-hold-rev20.test.js tests/initial-paypal-concurrency-qa149d.test.js tests/customer-cancellation-ui139.test.js tests/admin-cancellation-cutoff.test.js tests/terms-consent-ui138.test.js tests/no-show-management.test.js
These are static/VM/mock tests, not a real InnoDB concurrency or PayPal sandbox test.
With the existing installed dependencies, also run node --test tests/customer-initial-paypal-boundaries.test.js, then the full existing regression suite.

## Localhost QA (test database + PayPal sandbox only)
1. Create a new pending online reservation. Verify timer ~30 minutes and pending, unpaid status.
2. Open separate customer sessions; overlapping room/date/slot is rejected for both online and manual reservation. Nonoverlapping room/slot is available.
3. Complete 50% PayPal sandbox downpayment. Verify Approved/Partially Paid, exact paid amount, remaining balance, receipt and no automatic check-in.
4. Close PayPal before approval and return to My Bookings; Continue Payment opens a modal, then same-reservation checkout. No new reservation ID or duplicate transaction.
5. Interrupt the response after successful provider completion; Check Payment Status reconciles it, without a second charge. Verify refreshed receipt, balance and Front Desk records.
6. Approve an existing order and recover within hold. Status-only check does not initiate a new capture; explicit finalization or a configured signed approval callback can do so. Repeat and verify idempotency.
7. Test expiry with no payment transaction: after deadline plus worker scan, status becomes Hold Expired/cancelled; original record stays in history and another customer can reserve the slot.
8. Test expiry with unresolved order: new checkout/capture blocked; existing order remains under review and slot is not released until safe. Test completed and terminally voided sandbox cases separately.
9. Test customer/Front Desk/Admin cancellation and No-Show guards, verified payments, original cutoff and manual refund instructions. Test manual payment-status bypass is rejected for online PayPal.
10. Verify dark/light, mobile/desktop, receipt/cancel modal, Batch A Front Desk layout, console, and all remaining role flows. Do not deploy until approved.
