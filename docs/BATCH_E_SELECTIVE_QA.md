# Batch E — Transactional booking email (REV-18)
Base: Batch D verified commit 07f29d1. Add notification worker, template, ledger migration, offline preview, and mocked QA only. No OTP, payment hold, checkout, housekeeping or UI code changed except the independent worker startup in server.js.

## Approved behavior
- Confirmation after a single verified PayPal 50% downpayment, approved online reservation, verified active customer; excludes demo captures, unpaid/pending, cancelled, no-show, checked-in, past, and manual/walk-in records. Confirmation cutover prevents sending old confirmations. Polls every 60 seconds; not part of the booking transaction.
- Check-in reminder on the Philippine calendar day before earliest scheduled check-in; includes schedules, paid amount, remaining cash balance and links. No PDF attachment; actual receipt still requires customer authentication.
- Ledger unique reservation/kind + conditional claim: each kind once, no blind retry after unknown provider result. A stale or ambiguous claim requires human review. "sent" means provider acknowledged submission, not proof email reached inbox.
- Test mode accepts only a named test DB, exact owned/verified recipient email, explicit activation timestamp, and loopback website URL. Both notification kinds in test require a post-cutover capture. TEST label; no live-site receipt links. Production mode requires explicit release approval, fixed website link, no test recipient, and matching non-test database. Disabled by default.

## Local commands (after backup; stop backend)
From backend on final-defense-ui, explicitly keep BOOKING_EMAIL_ENABLED=false while migrating:
`node scripts/migrate-reservation-emails.js arvic_restore_test_20261020`
Existing schema only checked with SELECT; new schema creates only reservation_email_notifications. Unexpected partial metadata stops for review. Script rejects production DB.
`node scripts/preview-booking-emails.js` prints two temporary HTML paths (sample fixture only, no DB or provider). Open locally and inspect contents; sample receipt link is not a real booking.

## Controlled inbox test (only after migration/preview verified)
Keep existing OTP/Brevo credentials. Do not reveal them, create real paid orders, contact real guests, edit booking schedules or alter user emails to trigger the worker.
In backend/.env:
```dotenv
BOOKING_EMAIL_ENABLED=true
BOOKING_EMAIL_MODE=test
BOOKING_EMAIL_TEST_RECIPIENT=YOUR_OWN_VERIFIED_TEST_ACCOUNT_EMAIL
BOOKING_EMAIL_TEST_SITE_URL=http://127.0.0.1:5500/frontend
BOOKING_EMAIL_ACTIVATE_AT_UTC=REPLACE_WITH_CURRENT_UTC_TIMESTAMP
BOOKING_EMAIL_RELEASE_APPROVED=false
```
Adjust loopback base path to actual local frontend URL (exclude /customerHTML). PowerShell UTC timestamp: `(Get-Date).ToUniversalTime().ToString("yyyy-MM-ddTHH:mm:ss'Z'")`. Use existing BREVO_API_KEY and verified EMAIL_FROM/EMAIL_USER; if necessary use BOOKING_EMAIL_FROM to avoid changing OTP settings. Restart backend, make a new verified test account reservation with standard sandbox payment after cutover, not reduced-price demo payment. Wait up to one minute plus provider delivery time. Check owned inbox (and spam). Confirm email content and private receipt link after logging in to local account. Refresh/restart, no duplicate. For real reminder test, use a qualifying test reservation whose actual arrival is tomorrow (PH calendar day). With 2-day advance booking, test next day; do not change booking rules or timestamps. Automated tests simulate this eligibility and provider response but do not verify real delivery. Disable BOOKING_EMAIL_ENABLED when finished.
Use `node --test tests/batch-e-selective.test.js` from backend for mocked failure, duplicate, config, template, migration and reminder checks. Production deployment and real emails need separate approval, backups, schema review and explicit production activation.
