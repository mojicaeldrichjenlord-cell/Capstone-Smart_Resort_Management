# Batch D — Front Desk operational rules
Base: approved local release commit c139ad5. Scope: REV-16, FDA-01/02 and related checkout balance safeguards, merged selectively. No production deploy, database migration, data cleanup, or email activation. Keep Batch A compact viewport, Batch B initial PayPal payment hold/cancellation protections, and Batch C actual checkout timestamp/housekeeping workflow.

## Implementation
- Extra Bed: ₱200 per bed; each distinct physical reservation accommodation contributes once. Single Pool/Cottage 2, Double 4, Family A 6, Family B 8; unsupported names/nonroom zero. Server enforces limits; existing paid history retained.
- Actual guests: positive safe integer; server combines distinct currently active slots by physical accommodation; invalid capacity/overflow blocks changes. UI shows maximum, Add Accommodation shortcut, and capacity in selector. Original booked guests, prior payments, and existing entrance review rules retained.
- Accommodation balance: cash only, explicitly confirmed by signed Front Desk staff, reservation row locked; authoritative amount calculated from existing totals. Legacy unresolved PayPal balance attempts, inconsistent stored balance, overpayments, or inconsistent payment status require review; duplicate retries record no new transaction. Retired onsite PayPal order/capture routes return policy errors; initial customer PayPal unchanged. Existing transaction columns and history retained; new staff attribution DB field was not imported.
- Checkout: blocks invalid verified actual guest count and accommodation balance mismatch; accounts for uncovered unpaid legacy extra-bed amount once, honors paid legacy summaries. Existing actual checkout UTC and fail-closed missing-column handling remain.

## Local manual QA
Use final-defense-ui and the already migrated isolated test DB arvic_restore_test_20261020. Stop/restart backend and hard refresh. Do not use real customer bookings or live payment.
1. Existing compact Guests Inside, card filters, reset, and operation modals still work.
2. Extra Bed: test all five room types; unsupported cottage/pavilion can't add beds; multiple rooms sum distinct limits; repeated same room does not increase max; exact maximum accepted and above maximum rejected; rate ₱200; paid history, additional unpaid difference and legacy records retained.
3. Actual guests: zero/negative/decimal rejected, exact active combined capacity accepted, above capacity blocked and no payment/guest changes; Add Accommodation opens existing module, availability/pricing preserved and extra accommodation updates max; future/expired slots not counted; guest adjustment/entrance review and prior paid rows preserved.
4. Balance: cash shown only; collect exact server amount only after actual cash confirmation; cancellation of confirmation makes no mutation; duplicate retry creates no second payment; accommodation balance separate from entrance/charges; legacy unresolved attempt or mismatch must require review without recording more cash. Old onsite PayPal endpoint rejected; initial customer PayPal unaffected.
5. Checkout: invalid actual guest count and balance mismatch blocked; unpaid legacy extra-bed amount shown once; paid legacy extra-bed summary accepted where consistent; completed checkout creates actual timestamp and Manager priority record.
6. Check light/dark mode, mobile, desktop viewport and browser console.
Actual DB and browser validation remain manual; automated tests use mocked DB and static code checking, no external services.
