# FDA-FIX-01 — Cash-only onsite accommodation balance
Approved: 2026-12-15. Scope is all remaining accommodation balances after check-in, including new unpaid amounts from add accommodation / extend stay. Initial online PayPal, initial manual wallet proof and walk-in payment flows are unchanged.
- Front Desk confirms receipt of actual cash; server calculates balance and records cash receipt with authenticated staff ID.
- No new onsite GCash/Maya/PayPal balance payment; old PayPal endpoints return 410. Historical records unchanged.
- Legacy pending PayPal balance attempts block cash until reviewed. Before production rollout reconcile all legacy pending orders against PayPal, including any captured but not applied. Never mark failed merely to bypass the guard.
- Run testing migration BEFORE opening the revised modal: from backend, node scripts/migrate-cash-balance-audit.js arvic_restore_test_20261020 . Production requires separate reviewed migration (nullable collected_by_staff_id BIGINT UNSIGNED), backup and approval.
- Regression tests plus localhost manual flows required; no live payments performed.
