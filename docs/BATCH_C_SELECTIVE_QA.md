# Batch C — Manager & Housekeeping selective release
Baseline: Batch B 531c403 (tester passed). Not a paper revision.

## Scope
- Managers assign eligible rooms/cottages (including hut/shade categories) independently of checkout, for today in Philippine time only, to verified active housekeeping accounts. Routine cleaning is separate from booking availability. Occupied accommodations show a guest-coordination warning. One unfinished task per accommodation is enforced by a generated unique key. Verified tasks remain in history and do not block another assignment.
- Today's Tasks includes active assignments from previous dates and tasks verified today. Cleaning History filters by original task date and allows private proof viewing, not modification through the history screen. Five status/priority cards filter or navigate the daily list.
- Priority Cleaning lists accommodations from actual completed checkout today (latest checkout first), excluding those with an active task or a verified cleaning completed after the checkout. Actual checkout is saved in UTC on the existing successful final checkout transaction, not inferred from scheduled times. For multi-accommodation reservations, the actual final reservation checkout timestamp is associated with its accommodation items; historical pre-migration timestamps are not fabricated.
- Existing task transitions, reassignment before starting, version checks, assigned-user authorization, private photo proof, explicit Manager review, and legacy turnover occupancy rule are retained. Routine tasks do not require a booking and may be verified as clean while a guest is checked in; coordinate entry with guests. Booking availability/listing/payment status remains unchanged.
- No rejection/resubmit workflow for an already uploaded proof, no transfer of in-progress tasks, no automatic assignment at checkout, and no changes to Manager reservation approval, booking/payment calculations or Front Desk balance logic.

## Localhost migration (required before testing)
Stop the local backend. Confirm the application points to the LOCAL/TEST database and take a test-schema backup. Use exact DB_NAME in your backend .env (example below). Do not use production credentials or production schema. Both scripts are designed to refuse non-test schema names, confirm the connected schema and be idempotent. They stop for unexpected/partial schema or duplicate active tasks; do not delete or edit history to work around a blocker.

From backend:
node scripts/migrate-checkout-timestamp.js arvic_restore_test_20261020
node scripts/migrate-flexible-housekeeping.js arvic_restore_test_20261020

If different local DB_NAME, substitute that exact test name. The existing housekeeping, proof and related tables must already exist. The timestamp is additive; the flexible task migration makes reservation_item_id nullable and adds a unique stored generated active_accommodation_id. Existing task IDs, reservation links and proof records are preserved. No automatic migration on server startup. The live migration (separate approval, backup, coordinated release) is not performed by these test-only scripts.

## Automated checks
From backend:
node --test tests/batch-c-selective.test.js tests/housekeeping-proof-ui46.test.js tests/housekeeping-proof-preview-ui146.test.js tests/operations-compact-ui143d.test.js tests/manager-ui-polish.test.js
With npm dependencies installed, also run node --test tests/housekeeping-task-boundaries.test.js and the full regression. VM/static tests simulate queries and do not prove real MySQL concurrency or browser rendering.

## Localhost QA
1. Migrations complete on test schema, or report already ready; verify prior tasks and proofs remain.
2. Create routine cleaning for a room/cottage without a checkout. No reservation/payment/listing status change. Validate category filters and active verified staff selection.
3. Invalid/disabled staff, past/future assignment, duplicate active task and another Manager's simultaneous assignment are rejected. Verify real DB unique index.
4. Check out a test reservation using the normal Front Desk flow. Verify actual UTC timestamp recorded once and translated to PH time in Manager Priority Cleaning, including all booked accommodation items. A blocked checkout or repeat attempt must not rewrite timestamp.
5. Assign a priority checkout using Assign; priority entry disappears and active task appears. Verify cleaned after checkout removes priority; a later checkout is eligible again.
6. Housekeeping sees only own assignments, including older outstanding work. Start, upload proof, mark Cleaned. Another staff account or stale version is rejected.
7. Manager reviews explicit photo proof and verifies; confirmation is retained, photo remains available in history. Missing proof or stale version blocks verification. Legacy checkout-linked task with guest inside cannot verify; routine cleaning remains independent with coordination warning.
8. Create another task for same accommodation after verification. Check earlier history/proofs retained.
9. Verify status cards, priority list, history date, responsive light/dark layouts, compact proof dialogs, refresh error handling, console, and all Batch A/B behavior. No production deployment until approved.
