# Isolated System Regression — testing branch

Source commit: 4006528609730e864cc26a66da1910c84c9312e5
Exit code: 0

Discovered ordinary test files: 168
Network isolated (loopback only); real database integration and standalone smoke tools excluded.

---
Summary:
      duration_ms: 0.706262
      type: 'test'
      ...
    1..1637
    # tests 1637
    # suites 0
    # pass 1637
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 7410.273239

Failed subtests (if any):

First 1200 lines of TAP output (full output in workflow artifact):
    TAP version 13
    # Subtest: UI-134B canonical static paths resolve case and spelling on Vercel
    ok 1 - UI-134B canonical static paths resolve case and spelling on Vercel
      ---
      duration_ms: 3.449487
      type: 'test'
      ...
    # Subtest: UI-134B local frontend prefix, backend media and blob previews are preserved
    ok 2 - UI-134B local frontend prefix, backend media and blob previews are preserved
      ---
      duration_ms: 1.170496
      type: 'test'
      ...
    # Subtest: UI-134B spinner clears on load, error, timeout and cached image
    ok 3 - UI-134B spinner clears on load, error, timeout and cached image
      ---
      duration_ms: 3.080291
      type: 'test'
      ...
    # Subtest: UI-134B every manifest path exists with exact case
    ok 4 - UI-134B every manifest path exists with exact case
      ---
      duration_ms: 2.499377
      type: 'test'
      ...
    # Subtest: UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
    ok 5 - UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
      ---
      duration_ms: 0.971526
      type: 'test'
      ...
    # Subtest: accepts valid JPEG, PNG, WebP signatures
    ok 6 - accepts valid JPEG, PNG, WebP signatures
      ---
      duration_ms: 0.97497
      type: 'test'
      ...
    # Subtest: rejects scripts, renamed files and arbitrary bytes
    ok 7 - rejects scripts, renamed files and arbitrary bytes
      ---
      duration_ms: 0.17261
      type: 'test'
      ...
    # Subtest: prevents malformed media identifiers
    ok 8 - prevents malformed media identifiers
      ---
      duration_ms: 0.20897
      type: 'test'
      ...
    # Subtest: enforces bounded photo size
    ok 9 - enforces bounded photo size
      ---
      duration_ms: 0.109265
      type: 'test'
      ...
    # Subtest: UI-140B Admin staff and map actions use shared confirmation before write
    ok 10 - UI-140B Admin staff and map actions use shared confirmation before write
      ---
      duration_ms: 2.901471
      type: 'test'
      ...
    # Subtest: UI-140B confirmation executes callback once, locks controls, and does not replay failures
    ok 11 - UI-140B confirmation executes callback once, locks controls, and does not replay failures
      ---
      duration_ms: 3.754684
      type: 'test'
      ...
    # Subtest: UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
    ok 12 - UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
      ---
      duration_ms: 6.009982
      type: 'test'
      ...
    # Subtest: UI-140B3 active financial and housekeeping actions use the shared confirmation
    ok 13 - UI-140B3 active financial and housekeeping actions use the shared confirmation
      ---
      duration_ms: 7.262178
      type: 'test'
      ...
    # Subtest: UI156C3 removed seed UI while accommodation deletion still requires confirmation
    ok 14 - UI156C3 removed seed UI while accommodation deletion still requires confirmation
      ---
      duration_ms: 0.573028
      type: 'test'
      ...
    # Subtest: UI156C3 normal Admin UI exposes no seed button or browser write action
    ok 15 - UI156C3 normal Admin UI exposes no seed button or browser write action
      ---
      duration_ms: 1.330367
      type: 'test'
      ...
    # Subtest: UI156C3 seeding is denied by default and blocked on production even with opt-in
    ok 16 - UI156C3 seeding is denied by default and blocked on production even with opt-in
      ---
      duration_ms: 0.197026
      type: 'test'
      ...
    # Subtest: UI156C3 only explicitly enabled designated test schema can seed
    ok 17 - UI156C3 only explicitly enabled designated test schema can seed
      ---
      duration_ms: 0.100614
      type: 'test'
      ...
    # Subtest: allows approved future reservation to be cancelled by Admin
    ok 18 - allows approved future reservation to be cancelled by Admin
      ---
      duration_ms: 1.644313
      type: 'test'
      ...
    # Subtest: rejects cancellation after scheduled check-in time
    ok 19 - rejects cancellation after scheduled check-in time
      ---
      duration_ms: 0.481798
      type: 'test'
      ...
    # Subtest: rejects cancellation exactly at check-in start
    ok 20 - rejects cancellation exactly at check-in start
      ---
      duration_ms: 1.170544
      type: 'test'
      ...
    # Subtest: rejects cancellation of a previously checked-in stay
    ok 21 - rejects cancellation of a previously checked-in stay
      ---
      duration_ms: 0.264715
      type: 'test'
      ...
    # Subtest: rejects cancellation when any accommodation item has invalid schedule
    ok 22 - rejects cancellation when any accommodation item has invalid schedule
      ---
      duration_ms: 0.33437
      type: 'test'
      ...
    # Subtest: rejects cancellation for completed or No-Show records
    ok 23 - rejects cancellation for completed or No-Show records
      ---
      duration_ms: 0.265064
      type: 'test'
      ...
    # Subtest: Admin UI hides cancellation after first check-in and retains No-Show option
    ok 24 - Admin UI hides cancellation after first check-in and retains No-Show option
      ---
      duration_ms: 0.619359
      type: 'test'
      ...
    # Subtest: Booking availability gives different explanations for booked vs ended
    ok 25 - Booking availability gives different explanations for booked vs ended
      ---
      duration_ms: 0.822555
      type: 'test'
      ...
    # Subtest: UI-143B compact styling is scoped to five active Admin pages and screen only
    ok 26 - UI-143B compact styling is scoped to five active Admin pages and screen only
      ---
      duration_ms: 2.004682
      type: 'test'
      ...
    # Subtest: UI-143B retains form controls and existing access boundaries
    ok 27 - UI-143B retains form controls and existing access boundaries
      ---
      duration_ms: 2.010398
      type: 'test'
      ...
    # Subtest: default Manila month-to-date counts only reservations created in selected period
    ok 28 - default Manila month-to-date counts only reservations created in selected period
      ---
      duration_ms: 46.366792
      type: 'test'
      ...
    # Subtest: custom range and reset preserve live counters and all reservation records
    ok 29 - custom range and reset preserve live counters and all reservation records
      ---
      duration_ms: 5.52404
      type: 'test'
      ...
    # Subtest: period controls and overview donut alignment are scoped without affecting print
    ok 30 - period controls and overview donut alignment are scoped without affecting print
      ---
      duration_ms: 0.374081
      type: 'test'
      ...
    # Subtest: dashboard date range starts collapsed, opens on demand and closes after valid apply/reset
    ok 31 - dashboard date range starts collapsed, opens on demand and closes after valid apply/reset
      ---
      duration_ms: 5.318397
      type: 'test'
      ...
    # Subtest: UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
    ok 32 - UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
      ---
      duration_ms: 4.231798
      type: 'test'
      ...
    # Subtest: UI-145 shared donut totals, percentages, exact peso values and reduced motion
    ok 33 - UI-145 shared donut totals, percentages, exact peso values and reduced motion
      ---
      duration_ms: 21.16333
      type: 'test'
      ...
    # Subtest: UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
    ok 34 - UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
      ---
      duration_ms: 3.060593
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: no token denied before DB access
    ok 35 - POST /api/rooms/categories: no token denied before DB access
      ---
      duration_ms: 119.89004
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: fake Admin token denied
    ok 36 - POST /api/rooms/categories: fake Admin token denied
      ---
      duration_ms: 7.535563
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Front Desk token denied
    ok 37 - POST /api/rooms/categories: Front Desk token denied
      ---
      duration_ms: 17.173766
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Customer token denied
    ok 38 - POST /api/rooms/categories: Customer token denied
      ---
      duration_ms: 28.50732
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: valid Admin can reach handler
    ok 39 - POST /api/rooms/categories: valid Admin can reach handler
      ---
      duration_ms: 11.545789
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: no token denied before DB access
    ok 40 - POST /api/rooms/seed-defaults: no token denied before DB access
      ---
      duration_ms: 8.873858
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: fake Admin token denied
    ok 41 - POST /api/rooms/seed-defaults: fake Admin token denied
      ---
      duration_ms: 7.394376
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Front Desk token denied
    ok 42 - POST /api/rooms/seed-defaults: Front Desk token denied
      ---
      duration_ms: 9.171243
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Customer token denied
    ok 43 - POST /api/rooms/seed-defaults: Customer token denied
      ---
      duration_ms: 18.805789
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: valid Admin can reach handler
    ok 44 - POST /api/rooms/seed-defaults: valid Admin can reach handler
      ---
      duration_ms: 5.024622
      type: 'test'
      ...
    # Subtest: POST /api/rooms: no token denied before DB access
    ok 45 - POST /api/rooms: no token denied before DB access
      ---
      duration_ms: 3.333089
      type: 'test'
      ...
    # Subtest: POST /api/rooms: fake Admin token denied
    ok 46 - POST /api/rooms: fake Admin token denied
      ---
      duration_ms: 12.575793
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Front Desk token denied
    ok 47 - POST /api/rooms: Front Desk token denied
      ---
      duration_ms: 5.610055
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Customer token denied
    ok 48 - POST /api/rooms: Customer token denied
      ---
      duration_ms: 7.142678
      type: 'test'
      ...
    # Subtest: POST /api/rooms: valid Admin can reach handler
    ok 49 - POST /api/rooms: valid Admin can reach handler
      ---
      duration_ms: 3.399499
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: no token denied before DB access
    ok 50 - PUT /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 2.744164
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: fake Admin token denied
    ok 51 - PUT /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 2.333797
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Front Desk token denied
    ok 52 - PUT /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 6.101523
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Customer token denied
    ok 53 - PUT /api/rooms/7: Customer token denied
      ---
      duration_ms: 2.841433
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: valid Admin can reach handler
    ok 54 - PUT /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 3.090915
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: no token denied before DB access
    ok 55 - DELETE /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 10.970701
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: fake Admin token denied
    ok 56 - DELETE /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 5.201428
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Front Desk token denied
    ok 57 - DELETE /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 4.711638
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Customer token denied
    ok 58 - DELETE /api/rooms/7: Customer token denied
      ---
      duration_ms: 3.959515
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: valid Admin can reach handler
    ok 59 - DELETE /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 3.778341
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: no token denied before DB access
    ok 60 - POST /api/map-markers: no token denied before DB access
      ---
      duration_ms: 5.238047
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: fake Admin token denied
    ok 61 - POST /api/map-markers: fake Admin token denied
      ---
      duration_ms: 3.362353
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Front Desk token denied
    ok 62 - POST /api/map-markers: Front Desk token denied
      ---
      duration_ms: 2.242588
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Customer token denied
    ok 63 - POST /api/map-markers: Customer token denied
      ---
      duration_ms: 6.961825
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: valid Admin can reach handler
    ok 64 - POST /api/map-markers: valid Admin can reach handler
      ---
      duration_ms: 3.427596
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: no token denied before DB access
    ok 65 - PUT /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 3.20633
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: fake Admin token denied
    ok 66 - PUT /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 2.790155
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Front Desk token denied
    ok 67 - PUT /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 2.691129
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Customer token denied
    ok 68 - PUT /api/map-markers/7: Customer token denied
      ---
      duration_ms: 2.740108
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: valid Admin can reach handler
    ok 69 - PUT /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 2.802726
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: no token denied before DB access
    ok 70 - DELETE /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 2.643059
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: fake Admin token denied
    ok 71 - DELETE /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 3.001591
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Front Desk token denied
    ok 72 - DELETE /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 5.881157
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Customer token denied
    ok 73 - DELETE /api/map-markers/7: Customer token denied
      ---
      duration_ms: 4.189348
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: valid Admin can reach handler
    ok 74 - DELETE /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 4.017655
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/categories
    ok 75 - Public browsing stays read-only: GET /api/rooms/categories
      ---
      duration_ms: 4.592234
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms
    ok 76 - Public browsing stays read-only: GET /api/rooms
      ---
      duration_ms: 2.564764
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/available
    ok 77 - Public browsing stays read-only: GET /api/rooms/available
      ---
      duration_ms: 1.718717
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/7
    ok 78 - Public browsing stays read-only: GET /api/rooms/7
      ---
      duration_ms: 2.836979
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/map-markers
    ok 79 - Public browsing stays read-only: GET /api/map-markers
      ---
      duration_ms: 2.092967
      type: 'test'
      ...
    # Subtest: Admin token cannot bypass current Front Desk database role
    ok 80 - Admin token cannot bypass current Front Desk database role
      ---
      duration_ms: 2.207443
      type: 'test'
      ...
    # Subtest: Disabled Admin token cannot modify Map Editor data
    ok 81 - Disabled Admin token cannot modify Map Editor data
      ---
      duration_ms: 3.113028
      type: 'test'
      ...
    # Subtest: Unverified Admin token cannot change accommodation prices
    ok 82 - Unverified Admin token cannot change accommodation prices
      ---
      duration_ms: 2.25929
      type: 'test'
      ...
    # Subtest: Admin Accommodation UI sends bearer token on mutations
    ok 83 - Admin Accommodation UI sends bearer token on mutations
      ---
      duration_ms: 1.564406
      type: 'test'
      ...
    # Subtest: Admin Map Editor UI sends bearer token on mutations
    ok 84 - Admin Map Editor UI sends bearer token on mutations
      ---
      duration_ms: 1.001725
      type: 'test'
      ...
    # Subtest: Seed route permits only signed Admin with explicit test opt-in, never defaultdb
    ok 85 - Seed route permits only signed Admin with explicit test opt-in, never defaultdb
      ---
      duration_ms: 10.592974
      type: 'test'
      ...
    # Subtest: UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
    ok 86 - UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
      ---
      duration_ms: 2.870845
      type: 'test'
      ...
    # Subtest: UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
    ok 87 - UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
      ---
      duration_ms: 2.286104
      type: 'test'
      ...
    # Subtest: UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
    ok 88 - UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
      ---
      duration_ms: 1.896617
      type: 'test'
      ...
    # Subtest: UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
    ok 89 - UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
      ---
      duration_ms: 0.59369
      type: 'test'
      ...
    # Subtest: UI-134E all seven active Admin pages use scoped loading helper and valid scripts
    ok 90 - UI-134E all seven active Admin pages use scoped loading helper and valid scripts
      ---
      duration_ms: 8.283515
      type: 'test'
      ...
    # Subtest: map and marker layer use the same scrollable mobile viewport
    ok 91 - map and marker layer use the same scrollable mobile viewport
      ---
      duration_ms: 1.195378
      type: 'test'
      ...
    # Subtest: mobile screen scrolls enlarged map horizontally instead of shrinking markers
    ok 92 - mobile screen scrolls enlarged map horizontally instead of shrinking markers
      ---
      duration_ms: 0.415771
      type: 'test'
      ...
    # Subtest: existing percentage calculation remains correct when canvas scrolls
    ok 93 - existing percentage calculation remains correct when canvas scrolls
      ---
      duration_ms: 1.613083
      type: 'test'
      ...
    # Subtest: UI-148 Manage Map is collapsed by default, retains controls and visible status
    ok 94 - UI-148 Manage Map is collapsed by default, retains controls and visible status
      ---
      duration_ms: 1.443079
      type: 'test'
      ...
    # Subtest: UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
    ok 95 - UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
      ---
      duration_ms: 0.564692
      type: 'test'
      ...
    # Subtest: UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
    ok 96 - UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
      ---
      duration_ms: 1.833174
      type: 'test'
      ...
    # Subtest: UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
    ok 97 - UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
      ---
      duration_ms: 1.721996
      type: 'test'
      ...
    # Subtest: UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
    ok 98 - UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
      ---
      duration_ms: 0.252499
      type: 'test'
      ...
    # Subtest: UI-148C coordinate inputs and list labels are removed; movement remains available
    ok 99 - UI-148C coordinate inputs and list labels are removed; movement remains available
      ---
      duration_ms: 0.56301
      type: 'test'
      ...
    # Subtest: UI-148C marker movement clamps values, obeys locks and preserves non-position edits
    ok 100 - UI-148C marker movement clamps values, obeys locks and preserves non-position edits
      ---
      duration_ms: 1.428166
      type: 'test'
      ...
    # Subtest: QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
    ok 101 - QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
      ---
      duration_ms: 13.356923
      type: 'test'
      ...
    # Subtest: all Admin navbar pages load mobile navigation and a valid favicon path
    ok 102 - all Admin navbar pages load mobile navigation and a valid favicon path
      ---
      duration_ms: 3.367914
      type: 'test'
      ...
    # Subtest: responsive CSS makes the mobile toggle and open menu visible
    ok 103 - responsive CSS makes the mobile toggle and open menu visible
      ---
      duration_ms: 0.425289
      type: 'test'
      ...
    # Subtest: mobile menu supports open, Escape, link selection and desktop reset
    ok 104 - mobile menu supports open, Escape, link selection and desktop reset
      ---
      duration_ms: 2.117553
      type: 'test'
      ...
    # Subtest: Seven Admin-only pages load the same theme last and opt in via body class
    ok 105 - Seven Admin-only pages load the same theme last and opt in via body class
      ---
      duration_ms: 2.086131
      type: 'test'
      ...
    # Subtest: Shared Front Desk pages and Admin redirects are not visually modified
    ok 106 - Shared Front Desk pages and Admin redirects are not visually modified
      ---
      duration_ms: 1.855393
      type: 'test'
      ...
    # Subtest: Muted Admin palette uses Manager navy/teal colors and neutral cards
    ok 107 - Muted Admin palette uses Manager navy/teal colors and neutral cards
      ---
      duration_ms: 0.389333
      type: 'test'
      ...
    # Subtest: Screen-only, scoped stylesheet never changes printed reports or booking logic
    ok 108 - Screen-only, scoped stylesheet never changes printed reports or booking logic
      ---
      duration_ms: 0.461112
      type: 'test'
      ...
    # Subtest: Theme does not remove Admin operational and financial controls
    ok 109 - Theme does not remove Admin operational and financial controls
      ---
      duration_ms: 0.482612
      type: 'test'
      ...
    # Subtest: /api/bookings: missing token cannot cancel
    ok 110 - /api/bookings: missing token cannot cancel
      ---
      duration_ms: 97.45569
      type: 'test'
      ...
    # Subtest: /api/bookings: fake token cannot cancel
    ok 111 - /api/bookings: fake token cannot cancel
      ---
      duration_ms: 8.047048
      type: 'test'
      ...
    # Subtest: /api/bookings: Front Desk token cannot cancel
    ok 112 - /api/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 9.166162
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current frontdesk role
    ok 113 - /api/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 11.980766
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current staff role
    ok 114 - /api/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 7.853231
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current manager role
    ok 115 - /api/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 4.001566
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current owner role
    ok 116 - /api/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 8.775643
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current housekeeping role
    ok 117 - /api/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 8.30231
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current customer role
    ok 118 - /api/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 5.988369
      type: 'test'
      ...
    # Subtest: /api/bookings: disabled Admin is blocked
    ok 119 - /api/bookings: disabled Admin is blocked
      ---
      duration_ms: 4.339829
      type: 'test'
      ...
    # Subtest: /api/bookings: unverified Admin is blocked
    ok 120 - /api/bookings: unverified Admin is blocked
      ---
      duration_ms: 3.133064
      type: 'test'
      ...
    # Subtest: /api/bookings: direct completion is blocked before reading a reservation
    ok 121 - /api/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 3.951204
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to pending
    ok 122 - /api/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 3.714089
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to approved
    ok 123 - /api/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 19.843383
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to rejected
    ok 124 - /api/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 4.44456
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to cancelled
    ok 125 - /api/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 5.164268
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 103 cannot be reopened
    ok 126 - /api/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 9.957814
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 104 cannot be reopened
    ok 127 - /api/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 3.831747
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 105 cannot be reopened
    ok 128 - /api/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 3.617866
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 129 - /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 26.78827
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 130 - /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 4.04717
      type: 'test'
      ...
    # Subtest: /api/bookings: expired or missing cancellation schedule cannot change reservation
    ok 131 - /api/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 5.25476
      type: 'test'
      ...
    # Subtest: /api/bookings: retrying an unchanged pre-check-in status does not write
    ok 132 - /api/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 2.582518
      type: 'test'
      ...
    # Subtest: /api/bookings: invalid IDs and status are rejected without reservation writes
    ok 133 - /api/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 10.984628
      type: 'test'
      ...
    # Subtest: /api/bookings: missing reservation returns 404
    ok 134 - /api/bookings: missing reservation returns 404
      ---
      duration_ms: 5.413714
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent check-in cannot be overwritten
    ok 135 - /api/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 2.444138
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent completion cannot be overwritten
    ok 136 - /api/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 2.073295
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing token cannot cancel
    ok 137 - /api/admin/bookings: missing token cannot cancel
      ---
      duration_ms: 1.88229
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: fake token cannot cancel
    ok 138 - /api/admin/bookings: fake token cannot cancel
      ---
      duration_ms: 1.932893
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: Front Desk token cannot cancel
    ok 139 - /api/admin/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 1.833868
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current frontdesk role
    ok 140 - /api/admin/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 1.961208
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current staff role
    ok 141 - /api/admin/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 1.790588
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current manager role
    ok 142 - /api/admin/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 1.808619
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current owner role
    ok 143 - /api/admin/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 2.524924
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current housekeeping role
    ok 144 - /api/admin/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 2.10985
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current customer role
    ok 145 - /api/admin/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 1.764389
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: disabled Admin is blocked
    ok 146 - /api/admin/bookings: disabled Admin is blocked
      ---
      duration_ms: 1.731321
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: unverified Admin is blocked
    ok 147 - /api/admin/bookings: unverified Admin is blocked
      ---
      duration_ms: 1.746919
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: direct completion is blocked before reading a reservation
    ok 148 - /api/admin/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 1.788211
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to pending
    ok 149 - /api/admin/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 6.53506
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to approved
    ok 150 - /api/admin/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 2.245088
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to rejected
    ok 151 - /api/admin/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 3.467634
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to cancelled
    ok 152 - /api/admin/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 2.121429
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 103 cannot be reopened
    ok 153 - /api/admin/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 2.167993
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 104 cannot be reopened
    ok 154 - /api/admin/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 2.356418
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 105 cannot be reopened
    ok 155 - /api/admin/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 2.769459
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 156 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 2.282286
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 157 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 2.405191
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
    ok 158 - /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 3.968526
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: retrying an unchanged pre-check-in status does not write
    ok 159 - /api/admin/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 1.751384
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: invalid IDs and status are rejected without reservation writes
    ok 160 - /api/admin/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 8.949719
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing reservation returns 404
    ok 161 - /api/admin/bookings: missing reservation returns 404
      ---
      duration_ms: 1.965723
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent check-in cannot be overwritten
    ok 162 - /api/admin/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 2.499718
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent completion cannot be overwritten
    ok 163 - /api/admin/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 2.073614
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: missing caller cannot write payment state
    ok 164 - legacy payment 101/mark-paid: missing caller cannot write payment state
      ---
      duration_ms: 2.145878
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: fake caller cannot write payment state
    ok 165 - legacy payment 101/mark-paid: fake caller cannot write payment state
      ---
      duration_ms: 1.775409
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Front Desk caller cannot write payment state
    ok 166 - legacy payment 101/mark-paid: Front Desk caller cannot write payment state
      ---
      duration_ms: 1.982487
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Admin caller cannot write payment state
    ok 167 - legacy payment 101/mark-paid: Admin caller cannot write payment state
      ---
      duration_ms: 3.681109
      type: 'test'
      ...
    # Subtest: legacy payment 101: missing caller cannot write payment state
    ok 168 - legacy payment 101: missing caller cannot write payment state
      ---
      duration_ms: 4.631664
      type: 'test'
      ...
    # Subtest: legacy payment 101: fake caller cannot write payment state
    ok 169 - legacy payment 101: fake caller cannot write payment state
      ---
      duration_ms: 2.061366
      type: 'test'
      ...
    # Subtest: legacy payment 101: Front Desk caller cannot write payment state
    ok 170 - legacy payment 101: Front Desk caller cannot write payment state
      ---
      duration_ms: 1.696425
      type: 'test'
      ...
    # Subtest: legacy payment 101: Admin caller cannot write payment state
    ok 171 - legacy payment 101: Admin caller cannot write payment state
      ---
      duration_ms: 1.714469
      type: 'test'
      ...
    # Subtest: UI-77 six overview cards preserve every existing metric ID once
    ok 172 - UI-77 six overview cards preserve every existing metric ID once
      ---
      duration_ms: 1.614227
      type: 'test'
      ...
    # Subtest: UI-77 existing counters and revenue remain intact while daily sources combine
    ok 173 - UI-77 existing counters and revenue remain intact while daily sources combine
      ---
      duration_ms: 3.763643
      type: 'test'
      ...
    # Subtest: UI-77 dashboard responsive grid has three, two, and one columns
    ok 174 - UI-77 dashboard responsive grid has three, two, and one columns
      ---
      duration_ms: 0.356597
      type: 'test'
      ...
    # Subtest: UI-156B2 five status options group unsuccessful reservations without changing records
    ok 175 - UI-156B2 five status options group unsuccessful reservations without changing records
      ---
      duration_ms: 4.134201
      type: 'test'
      ...
    # Subtest: Admin password disclosure begins hidden and preserves signed password API
    ok 176 - Admin password disclosure begins hidden and preserves signed password API
      ---
      duration_ms: 1.419938
      type: 'test'
      ...
    # Subtest: Open, close, reset passwords and prevent collapse during submission
    ok 177 - Open, close, reset passwords and prevent collapse during submission
      ---
      duration_ms: 1.946385
      type: 'test'
      ...
    # Subtest: Admin receipt offers distinct thermal and A4 controls
    ok 178 - Admin receipt offers distinct thermal and A4 controls
      ---
      duration_ms: 0.965767
      type: 'test'
      ...
    # Subtest: A4 print stylesheet names A4 paper and retains thermal CSS
    ok 179 - A4 print stylesheet names A4 paper and retains thermal CSS
      ---
      duration_ms: 0.318171
      type: 'test'
      ...
    # Subtest: printer controls choose a mode and return to normal after preview
    ok 180 - printer controls choose a mode and return to normal after preview
      ---
      duration_ms: 1.340079
      type: 'test'
      ...
    # Subtest: Admin receipt HTML includes the preview container and stylesheet
    ok 181 - Admin receipt HTML includes the preview container and stylesheet
      ---
      duration_ms: 1.533841
      type: 'test'
      ...
    # Subtest: Admin CSS overrides legacy hidden \#thermalReceipt rule
    ok 182 - Admin CSS overrides legacy hidden \#thermalReceipt rule
      ---
      duration_ms: 0.360109
      type: 'test'
      ...
    # Subtest: Admin receipt retains 80mm preview and print layout
    ok 183 - Admin receipt retains 80mm preview and print layout
      ---
      duration_ms: 0.378214
      type: 'test'
      ...
    # Subtest: Admin receipt loader renders content or a visible error
    ok 184 - Admin receipt loader renders content or a visible error
      ---
      duration_ms: 0.974303
      type: 'test'
      ...
    # Subtest: Bar charts hide the misleading single-swatch legend
    ok 185 - Bar charts hide the misleading single-swatch legend
      ---
      duration_ms: 5.569293
      type: 'test'
      ...
    # Subtest: Most-booked accommodation displays whole-number count ticks
    ok 186 - Most-booked accommodation displays whole-number count ticks
      ---
      duration_ms: 1.356565
      type: 'test'
      ...
    # Subtest: UI-81 reports retain both paid-charge figures in one card, not the three removed cards
    ok 187 - UI-81 reports retain both paid-charge figures in one card, not the three removed cards
      ---
      duration_ms: 1.53904
      type: 'test'
      ...
    # Subtest: UI-34 reports retain paid charges, accurate caveat and balanced print layout
    ok 188 - UI-34 reports retain paid charges, accurate caveat and balanced print layout
      ---
      duration_ms: 0.563871
      type: 'test'
      ...
    # Subtest: UI-34 walk-in preview shows full accommodation payment and NO 50% card
    ok 189 - UI-34 walk-in preview shows full accommodation payment and NO 50% card
      ---
      duration_ms: 21.590011
      type: 'test'
      ...
    # Subtest: UI-34 Facebook manual reservation still previews a 50% minimum payment
    ok 190 - UI-34 Facebook manual reservation still previews a 50% minimum payment
      ---
      duration_ms: 1.348612
      type: 'test'
      ...
    # Subtest: UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
    ok 191 - UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
      ---
      duration_ms: 0.412754
      type: 'test'
      ...
    # Subtest: Invalid report dates rejected without any query
    ok 192 - Invalid report dates rejected without any query
      ---
      duration_ms: 1.423897
      type: 'test'
      ...
    # Subtest: Only paid charges are read, using bounded inclusive date range
    ok 193 - Only paid charges are read, using bounded inclusive date range
      ---
      duration_ms: 1.454254
      type: 'test'
      ...
    # Subtest: The report endpoint is signed Admin-only
    ok 194 - The report endpoint is signed Admin-only
      ---
      duration_ms: 0.188754
      type: 'test'
      ...
    # Subtest: October receipt reconciles to ₱5850 after extra-bed overlap
    ok 195 - October receipt reconciles to ₱5850 after extra-bed overlap
      ---
      duration_ms: 0.433075
      type: 'test'
      ...
    # Subtest: Extra-bed not in legacy window is NOT deducted
    ok 196 - Extra-bed not in legacy window is NOT deducted
      ---
      duration_ms: 0.14319
      type: 'test'
      ...
    # Subtest: Paid charges may occur even when booking is outside reservation list
    ok 197 - Paid charges may occur even when booking is outside reservation list
      ---
      duration_ms: 0.179728
      type: 'test'
      ...
    # Subtest: The report makes all financial sources visible as estimates
    ok 198 - The report makes all financial sources visible as estimates
      ---
      duration_ms: 0.299883
      type: 'test'
      ...
    # Subtest: Dated entrance refunds and corrections are returned without guest details
    ok 199 - Dated entrance refunds and corrections are returned without guest details
      ---
      duration_ms: 0.332391
      type: 'test'
      ...
    # Subtest: Separate displayed estimates preserve base and paid-charge overlap; dated refunds reconcile independently
    ok 200 - Separate displayed estimates preserve base and paid-charge overlap; dated refunds reconcile independently
      ---
      duration_ms: 2.000917
      type: 'test'
