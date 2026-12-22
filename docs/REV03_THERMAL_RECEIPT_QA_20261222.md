# REV-03 — Reservation email thermal receipt

## Scope
- Booking confirmation and check-in reminder use a genuine downloadable PDF attachment with 80 mm thermal paper width, dynamic length and pagination for long or multi-accommodation reservations. No DOCX generation on the worker path; old generator import is a compatibility alias to the PDF function. Existing customer receipt web page and Print / Save as PDF stay available.
- Both email and PDF use one server-side payment model: booked accommodation prices, schedules, amenities/inclusions and catalog descriptions; verified PayPal capture reference; 50% accommodation downpayment OR 100% accommodation and initial entrance. Full payment shows gross entrance, 20% eligible-person discount amount, net entrance, and remaining accommodation balance. Downpayment shows the separate estimated entrance payable onsite. Extra/adjusted charges remain Front Desk responsibility.
- New reservation items snapshot the catalog name, amenities and description from the same database record used to validate the booking. Old items have NULL snapshot columns and are explicitly labeled as current catalog details at issue time. Empty catalog fields are not invented. Long listings beyond 4,000 characters per field are marked as shortened; original unsupported-script text remains in the UTF-8 email, while the standard-font thermal PDF marks unsupported glyphs. Ordinary Latin/Filipino name characters such as ñ are supported.
- A normal payment must match the saved server plan and a single verified completed PHP PayPal capture. Existing worker claim/ledger, confirmed recipient, activation cutoff, release gate, no-duplicate-send and ambiguity-review safeguards remain. Cancellation emails still contain status and manual refund information only, not payment/refund attachments.
- PHP 1 demo captures are distinct from original booking prices. No change to the PayPal order/capture/webhook controller or the transaction amount column. For a demo, original plan amounts and simulated booking credit are labeled; the actual captured PHP 1.00 is shown separately, not represented as full payment. The authenticated customer receipt page also warns when the booking is a demo and reads the single verified actual capture separately. The demo workflow is not a tax invoice or proof of full collection.

## Migration and local environment
Apply after REV01 and REV02 migrations, to a backed-up **isolated** MySQL schema:
`database/migrations/2026-12-22_reservation_receipt_catalog_snapshot.sql`

Three nullable columns are additive. No historical snapshot backfill, no provider credentials stored or modified, and no production deploy. The existing booking-email notification ledger must already be installed and indexed; use the existing environment validation and activation cutoff rather than resetting or resending sent jobs.

For local designated-account demo QA only, the existing PayPal demo configuration remains required:
- `PAYPAL_DEMO_MODE=true`
- `PAYPAL_DEMO_AMOUNT=1`
- `PAYPAL_DEMO_USER_ID=<designated test customer ID>`
- `BOOKING_EMAIL_INCLUDE_DEMO=true` (new explicit email opt-in; defaults off)
- Existing `BOOKING_EMAIL_MODE=test`, test database, restricted test recipient, loopback site URL, worker activation timestamp and existing verified sender configuration.

With opt-in enabled, only the flagged designated account with the audited marker and a verified single PHP 1.00 capture can receive the explicitly labeled demo confirmation/reminder. Do not enable or test against production PayPal without an approved dedicated-account live smoke test; production email still requires its existing release approval. If using sandbox, provider capture is sandbox money. Normal customers never receive the demo amount.

## Isolated QA executed
- Node syntax checks on changed JS files.
- 199/199 tests passing (180 preceding regression cases plus 19 REV03 tests). Unit/VM synthetic worker tests cover payment modes, discount allocation, demo gate, mismatch rejection, receipt/HTML escaping, PDF/xref/80 mm dimensional validation, multi-page wrapping, verified recipient, capture gating, worker ledger, no attachments for cancellation, and source guards. No real DB, Brevo delivery or payment capture was performed.
- Generated four synthetic PDFs (50% downpayment, full payment, full demo, multi-accommodation); Poppler opened all, rendered them and text extraction confirmed the amounts. Visual checks confirmed legibility and no clipping for sample receipts.
- Pending end-to-end: apply migrations to local restored DB, book both modes with multiple accommodations, exercise ID discount and duplicate prevention, validate booking-snapshot values after a catalog edit, complete a designated test capture, confirm exact transaction/receipt amounts, verify confirmation/reminder attachments in a controlled test inbox, verify cancellation email and no duplicate send, exercise customer/Front Desk/Admin receipt authorization and printing on intended thermal printer. Test all previous functions before deployment.

Reports revision must separately distinguish actual captured amounts from demo workflow credits; existing production reports are not changed by this receipt revision.
