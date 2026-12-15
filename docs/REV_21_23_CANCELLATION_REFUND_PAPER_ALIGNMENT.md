# REV-21–23 — Staff cancellation, refund eligibility and financial reporting
Status: implemented on testing; requires explicit testing migration and actual QA. Do not claim verified behavior in the manuscript until regression and local/integration testing pass. No production deployment and no actual manuscript edited.

## Exact business rules approved Dec 15, 2026
- Before check-in, authorized staff record an operational cancellation reason, staff identity, timestamp and refund decision. No-show requires scheduled check-in to have started and non-arrival confirmed. A checked-in or terminal reservation cannot be cancelled through this action.
- Resort Emergency / Closure (including a typhoon that causes resort cancellation) or Reservation Error (Resort / Staff): full verified accommodation payment is eligible for refund, irrespective of customer 24-hour cutoff. For verified online PayPal payments, pending refund created atomically with cancellation, not a transfer. Unresolved payment remains blocked for reconciliation.
- Customer Request: original 24 hours from booking AND before scheduled check-in; the same cutoff applies if staff process on the customer's behalf. Late requests are non-refundable by default; Admin may approve a documented owner-authorized exception. No-show non-refundable. Other requires Admin review.
- Zero actual payment: no refund. Conflicting or incomplete payment evidence must be reconciled; no guessed refund amount. Demo capture amount, not credited nominal booking price, is refundable. Existing single-capture PayPal validator retained.
- Legacy manual GCash/Maya: Admin must verify original recorded amount, staff creator, reference and durable proof. The review can create a manual-verified pending record only when there is no payment ledger row, so no fabricated receipt or duplicate collection is introduced. Other legacy or conflicting payment evidence needs financial reconciliation outside this automated path. Checked-in walk-ins are outside cancellation scope.
- Admin approves/denies review, records note and actor. Admin manually returns the full verified amount outside system and records unique refund reference and method; completed refund history and original payment preserved. No automatic provider refund, no partial refund. Manager monitors reports.
- Original payment appears in gross collections on original payment date; pending refund is a separate outstanding liability, not deducted; completed refund deducts on completion date. Net = gross - completed refunds for selected period. Cross-period net can be negative. Manual legacy collection estimate still follows original report logic.

## Manuscript wording (apply only after final QA and check current paper)
Scope and Limitations / Reservation Management:
"The system allows authorized Front Desk and Administrator personnel to cancel eligible reservations before guest check-in for documented operational reasons. Refund eligibility is determined by the cancellation reason, the original customer cancellation deadline, and verified payment records. Resort-initiated cancellations caused by operational emergencies, closure, or staff reservation errors are eligible for a full verified refund. Customer-requested cancellation remains subject to the 24-hour booking cancellation window and scheduled check-in cutoff; late exceptions require authorized Administrator review. Guest no-shows are non-refundable. Other reasons and manual payment evidence require review. Unresolved payments must be reconciled before safe cancellation."

Payment and Transaction Management / Resort Policies:
"Approved refunds are tracked as pending until the Administrator manually returns the verified amount through an appropriate external payment channel and records the unique reference, refund method and completion details. The system does not initiate refund transfers. Original payments and cancellation records are preserved. Unpaid reservations do not generate a refund. Unsupported or conflicting payment evidence requires reconciliation."

Reports and Analytics:
"Financial reports distinguish gross collections, outstanding pending refunds, completed refunds and net collections. Original collections are retained on their payment dates, while completed refunds are deducted on their actual completion dates. Pending refunds are not deducted before completion."

System design: update existing cancellation/payment/report data flows, ERD attributes for cancellation decision and refund review, functional requirements, test cases and actual screenshots. Do not add unsupported objectives. Update AI policy guidance before production freeze if it currently gives an unconditional non-refundable answer.

## Testing
From backend, run `node scripts/migrate-staff-refunds-rev21.js arvic_restore_test_20261020` after existing cancellation/refund table migrations. Test database only; backup and separate approved production migration required.
Verify emergency/error with verified paid PayPal, eligible/late customer request, zero paid, no-show, Other, owner exception approve/deny, manual evidence review, duplicate prevention, unavailable provider, checked-in rejection, My Bookings status, refund completion, same/cross-period reports, and audit history. Actual transfers and provider calls are not performed by mocked tests.
