# REV-20 — Payment hold and paper alignment

Status: implemented on testing; automated regression and live integration verification are separate. This is a proposed manuscript revision grounded in source code, not a modified or approved manuscript.

## Exact behavior
- A new online reservation accepted under booking terms booking-2026-12-15-v5 temporarily blocks overlapping accommodation/date/time slots. The UTC consent timestamp, written at reservation creation, starts a 30-minute payment hold. Availability remains subject to the existing database conflict checks and locks.
- After the deadline, the server refuses new PayPal orders or captures. In-flight operations started before the deadline and verified completed captures can be reconciled against the same reservation.
- The backend worker scans expired pending unpaid online PayPal reservations at startup and every 60 seconds, in bounded batches. Actual release can be later than the deadline due to scanning, load, outages or unresolved transactions.
- Under the same reservation lock as payment operations, cancellation/release occurs only when no payment transaction exists or all recorded transactions are safely voided without capture/authorization evidence. A verified completed order may be reconciled through the existing capture-recording path without starting a new charge. Other unresolved payment evidence or provider failure keeps the hold blocked for review.
- Released reservations retain their history as cancelled with a system expiration marker. My Bookings displays Hold Expired. A new reservation is required, subject to fresh availability. No automatic money transfer or refund is triggered by unpaid expiration.
- Existing pre-v5 reservations, paid reservations, staff-recorded bookings and checked-in guests are not automatically expired.
- The 30-minute payment deadline and eligible customer cancellation/refund window (24 hours from booking, before scheduled check-in, never checked in) are distinct.
- No new database table or column is introduced. Existing consent version and timestamp fields are prerequisites. Frontend countdown is indicative; database time is authoritative.

## Paper revisions (English)
Source reviewed: CHAPTER_2_TBA_ORIGINAL.pdf. Printed page numbers may change in the editable manuscript. Review the actual latest draft before applying.

### Scope and Limitations — Reservation Management and Synchronization (printed pp. 10–11)
Replace the description of online confirmation and reservation modification with:
"The system accepts online, walk-in, and authorized staff-recorded reservations. Upon successful submission of a new online reservation, the selected accommodation and schedule are temporarily held for 30 minutes to allow the customer to complete the required 50% accommodation downpayment through PayPal. The server prevents overlapping reservations during the hold. Online reservations are confirmed only after successful payment verification. If the payment deadline expires, new payment attempts are blocked. The accommodation is released when the system determines that no payment was completed and no unresolved PayPal transaction remains. An unresolved payment requires reconciliation before release, while a verified completed payment can be recorded against the same reservation. Customers cannot reschedule submitted reservations through the customer interface. Authorized Front Desk staff may process eligible stay extensions and operational cancellations according to resort policies."

### Accommodation Availability Monitoring (printed p. 11)
"The system checks accommodation availability using the selected dates and fixed time slots. Pending payment holds and confirmed overlapping reservations block new conflicting bookings. When an unpaid hold is safely cancelled, the accommodation becomes available for another reservation, subject to fresh availability validation. Guest capacity is enforced using the combined capacity of distinct selected accommodations. Additional guest charges are handled during authorized onsite transactions."

### Payment and Transaction Management (printed p. 11)
"The system integrates PayPal for the required 50% online accommodation downpayment. Successful verified payment confirms the reservation, while the remaining accommodation balance is collected in cash at the Front Desk. Entrance fees are separate. Customers may recover or verify interrupted PayPal payments through My Bookings without creating a duplicate reservation. After the 30-minute payment hold, the system blocks new payment attempts but allows reconciliation of verified completed payments. Unpaid expired holds are cancelled only after payment safety checks. This process does not automatically transfer refunds."

### Resort Policies (printed pp. 11–13)
"Eligible customer cancellations are permitted within 24 hours of booking and before scheduled check-in, provided the guest has not checked in. Verified eligible paid cancellations create a pending refund record; actual refund disbursement is handled manually by the resort and recorded by the Administrator. Unpaid cancellations require no refund. Unresolved payments require reconciliation. The downpayment is non-refundable after the cancellation deadline or in case of guest no-show. The payment hold deadline is separate from the cancellation window."

### Requirements, System Design, DFD Level 1, and ERD
- Add a payment hold requirement and test case to reservation/payment management. In the DFD update the existing reservation/payment/availability flows; no new actor is necessary. Show hold creation, payment validation, safe cancellation and release, and unresolved payment reconciliation. Do not claim release always occurs exactly at minute 30.
- Show booking_terms_version and booking_terms_accepted_at as existing reservation attributes used for the hold. Do not draw a new hold table.
- In methodology/development describe database-clock validation, transaction locks, scheduled expiration worker, verified PayPal reconciliation, and display-only countdown. Describe actual test outcomes only when evidence is available.
- Update payment and My Bookings screenshots in Appendix D after localhost verification. Add hold QA cases to functional testing records; retain seven existing objectives without adding an unsupported objective.
- Use REV_19_POLICY_BASELINE.md as the companion policy checklist; all other approved role capabilities, rates, restrictions, refunds, AI and operational behavior must be checked against the latest system and manuscript. This document is not certification that the entire manuscript has already been reconciled.

## Acceptance tests
1. Within hold, overlapping second booking rejected; valid payment confirms original reservation.
2. Expired reservation without payment orders is safely cancelled and a new booking can reserve the released slot.
3. An expired unresolved or provider-unavailable order remains blocked; new capture/order rejected.
4. A verified completed capture can reconcile the same reservation, no duplicate charge.
5. Voided orders without payment evidence allow release; capture/authorization evidence prevents release.
6. Old-policy, manual, paid and checked-in records are unchanged.
7. Test countdown, check-only state, expired history and new booking flow, plus simultaneous payment and expiration. Verify actual worker execution and sandbox/webhook behavior; offline tests do not prove these integrations.
