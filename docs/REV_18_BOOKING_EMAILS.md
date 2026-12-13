# REV-18 — Booking confirmation and reminder emails

## Behavior
- Existing Brevo transactional sender (same credentials as OTP), not a new provider.
- Confirmation is discovered from committed, verified online PayPal downpayment records. No browser callback is needed. Receipt is embedded in HTML/plain-text email with official website and private receipt link. It is not a separate PDF attachment or final onsite receipt.
- Reminder is sent for the calendar day before the earliest scheduled check-in, Asia/Manila, not exactly 24 hours before a particular time. Multi-accommodation reservations list all schedules; one reminder per reservation.
- Cancelled, no-show, completed, unpaid, unverified, inconsistent and demo-payment records are excluded. Email goes to the verified account email, never an address submitted in a booking body.
- Notification table unique reservation/kind key and atomic claims prevent repeated automatic sends. Provider acknowledgement is recorded; acceptance is not proof of inbox delivery. Failed or ambiguous delivery remains in review, not blindly retried. No email failure rolls back a confirmed payment.
- Print / Save as PDF on authenticated receipt page uses the browser print dialog and light print layout. Receipt URL requires signed owner authentication.

## Testing database only
1. Backup the testing DB, then run from backend: `node scripts/migrate-reservation-emails.js arvic_restore_test_20261020`.
2. Keep BOOKING_EMAIL_ENABLED unset/false for normal local testing. Run isolated automated tests and print browser preview.
3. If explicitly approved for real email testing, configure a verified test account only, with BOOKING_EMAIL_TEST_RECIPIENT exactly equal to that account's email, test DB credentials, and approved Brevo sender. Never use customer records for test sending.

## Production activation (separate approval)
Apply the SQL migration after verified backup and schema checks. Set:
- BOOKING_EMAIL_ENABLED=true
- BOOKING_EMAIL_ACTIVATE_AT_UTC=<approved rollout UTC ISO timestamp, e.g. YYYY-MM-DDTHH:mm:ssZ>
- BREVO_API_KEY, EMAIL_FROM (or EMAIL_USER), EMAIL_FROM_NAME (existing sender config).

Activation cutoff prevents sending historical confirmation emails; upcoming eligible reservations may receive a reminder on their preceding calendar day. Choose cutoff at actual approved rollout; do not use a backdated timestamp without review. The in-process worker checks every 60 seconds while the Render backend is running. For a separate scheduler, run `node scripts/run-booking-emails.js` from backend with the same approved environment and database. Use a reliable scheduler (e.g., a Render Cron Job) if the web service can sleep. An always-on backend or reliable scheduled invocation is required; sleeping/offline instances cannot guarantee reminder timing. Check the notification ledger and Brevo logs for failed/review jobs before manually retrying. No automatic historical resend, no production deployment, no real email sending during development.

## QA
Test approved and verified downpayment, payment recovery, cancellation suppression, multi-room dates, tomorrow boundary in Manila, duplicate worker claims, failed delivery independent of payment, private receipt login, wrong-owner rejection, light/dark/mobile print, and separate controlled Brevo inbox delivery.
