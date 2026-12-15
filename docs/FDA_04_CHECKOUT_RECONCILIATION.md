# FDA-04 — Checkout and Payment Reconciliation
Source audit: final checkout recalculates accommodation, entrance, additional charges, and extra beds inside a reservation-locked transaction. Checked-in and approved status, actual guest verification, payment status, overpayment and unsettled charges are already enforced. Completion only updates reservation status, check-in flag and actual UTC checkout timestamp. No automatic collection or correction.

Fixes:
- Stored accommodation remaining balance must agree with calculated remaining balance; otherwise checkout blocks and instructs staff to review Accommodation Balance. The existing balance workflow can reconcile an already-paid balance without creating another payment.
- Actual guest count must be a positive safe integer, not merely non-null.
- Outstanding total includes uncovered legacy extra-bed amount without counting existing unpaid extra-bed charge rows twice.
- Existing legacy paid-bed handling, entrance rates, discount policy, refund rules and authorization unchanged.

Scope: no DB migration or payment data changes. Entrance inclusions are currently summed per reservation item in both entrance adjustment and checkout; changing this would change pricing policy and is not included. Physical payment evidence and legacy discrepancies still need authorized reconciliation; checkout is not a financial audit of external providers. Actual browser/database QA is separate from mocked CI. Test cases: stored balance mismatch, invalid actual guest count, partial/unrepresented legacy extra bed, valid settled checkout and duplicate-safe completion. Paper: document final checkout validation and no automatic money collection after local verification.
