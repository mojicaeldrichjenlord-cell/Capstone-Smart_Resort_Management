# REV-19 — Policy baseline for final QA and paper

The paper must describe the actual approved implementation. This is a source-level baseline, not a claim of completed live testing or new resort approval.

## Enforced booking and payment rules
- Online booking: at least two calendar days ahead (Asia/Manila), available fixed slots, combined capacity across distinct reserved accommodations, 50% accommodation downpayment via PayPal only. Verified successful capture confirms booking; remaining accommodation balance in cash at Front Desk. Entrance charges are separate and settled onsite.
- Same-day walk-in: subject to availability, full accommodation payment via Cash, GCash or Maya. Wallet payments require reference and proof. Staff-recorded Facebook/Messenger reservations support GCash/Maya, half or full accommodation payment with reference and proof.
- Rooms: day 07:00–17:00, night 19:00–05:00, extended 22 hours. Cottages: day 06:00–17:00, night 18:00–05:00, extended 23 hours. Function areas: day 08:00–18:00, night 20:00–06:00, extended 23 hours. Extended slots support 1–5 days. Check-out on the following day when appropriate.
- Submitted reservations cannot be rescheduled through the customer API; signed legacy endpoint denies mutation. Front Desk onsite authorized extensions remain separate.
- Eligible pending/approved online bookings can be cancelled before both 24 hours from booking and scheduled check-in, if never checked in. Verified paid cancellation creates pending refund record, unpaid cancellation has no refund due, unresolved payment requires reconciliation. Actual refund transfer is manual; Admin records completion. Downpayment non-refundable after cutoff or guest no-show. Admin/Front Desk record operational cancellation reasons and audit; No-Show only after scheduled check-in begins and non-arrival is confirmed. Staff cancellation does not create an automatic refund.
- Interrupted checkout: same reservation recovery and verified webhook; no duplicate charge. Live webhook configuration and integration testing required.
- Extra bed: PHP 200 per bed, Single Room Pool/Cottage 2, Double Room 4, Family Room A 6, Family Room B 8. Distinct booked rooms contribute once to combined maximum; separate per-room allocations are not stored. Front Desk can adjust extra guest rate (default PHP 250).

## Entrance charges
Existing Front Desk calculation is authoritative for system documentation: Pool & Beach day adult 250/special 200; overnight adult 300/special 250; Beach Only day adult 150/special 100; overnight adult 200/special 150 (PHP). These are fixed special rates, not a universal 20% discount. Free-entrance inclusions and actual guests are reconciled onsite. Senior, PWD and qualified child eligibility is checked by staff. Reported child below 3 ft and birthday celebrant waivers are staff-confirmed resort policies, not automatic system discounts; exact manual handling requires verification. Subsequent-day pool/beach use may incur PHP 100 per guest per day subject to onsite assessment, not automated.
No pricing or discount calculation was modified by REV-19.

## Operational and informational rules
Flexible housekeeping: Manager selects accommodation and date independently of checkout, assigned staff upload photo proof, Manager verifies, task history preserved; occupied accommodation requires guest coordination. One active task per accommodation. Testing migration required.
AI knowledge is informational, not authorization to book, pay or refund. Confirmed resort facts include mandatory accommodation, no corkage, free parking, pets prohibited, rooms-only Wi-Fi, pool always open, sea swimming 06:00–19:00, store 24/7, restobar 18:00–06:00, free cottage grilling, rooms-only toiletries/hot showers, free additional towels on request, water by room capacity, no complimentary meals. Early arrival subject to readiness; no late checkout. Staff confirm specific exceptions, facility safety and availability.
Emails: verified online booking confirmation includes inline receipt and official website link; one reminder on preceding Philippine calendar day of earliest check-in. Requires enabled Brevo worker and reliable scheduler. Printable private receipt via browser. No PDF attachment.
Booking terms version: booking-2026-12-13-v4. Existing booking consent records remain intact.

## Required verification
Run CI and actual localhost role flows after consolidated pull and remaining migrations. Verify fixed entrance-rate examples, customer modification denial, cash-only online balance, consent v4, AI answers, refund record vs transfer, extra bed limits, household proof and email/PayPal configuration separately. Do not label live delivery or payment behavior PASS until verified. Paper should distinguish implemented functionality, reported policy, manual assessment and actual test evidence.
