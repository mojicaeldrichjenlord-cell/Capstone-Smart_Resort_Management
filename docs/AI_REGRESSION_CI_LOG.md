# Isolated System Regression — testing branch

Source commit: b31b761ce9b0ca90fb6aa5646983c496e11316e0
Exit code: 0

Discovered ordinary test files: 190
Network isolated (loopback only); real database integration and standalone smoke tools excluded.

---
Summary:
      duration_ms: 0.739514
      type: 'test'
      ...
    1..1834
    # tests 1834
    # suites 0
    # pass 1834
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 9284.963351

Failed subtests (if any):

First 1200 lines of TAP output (full output in workflow artifact):
    TAP version 13
    # Subtest: UI-134B canonical static paths resolve case and spelling on Vercel
    ok 1 - UI-134B canonical static paths resolve case and spelling on Vercel
      ---
      duration_ms: 3.768013
      type: 'test'
      ...
    # Subtest: UI-134B local frontend prefix, backend media and blob previews are preserved
    ok 2 - UI-134B local frontend prefix, backend media and blob previews are preserved
      ---
      duration_ms: 1.20439
      type: 'test'
      ...
    # Subtest: UI-134B spinner clears on load, error, timeout and cached image
    ok 3 - UI-134B spinner clears on load, error, timeout and cached image
      ---
      duration_ms: 2.729565
      type: 'test'
      ...
    # Subtest: UI-134B every manifest path exists with exact case
    ok 4 - UI-134B every manifest path exists with exact case
      ---
      duration_ms: 3.350816
      type: 'test'
      ...
    # Subtest: UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
    ok 5 - UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
      ---
      duration_ms: 0.990637
      type: 'test'
      ...
    # Subtest: accepts valid JPEG, PNG, WebP signatures
    ok 6 - accepts valid JPEG, PNG, WebP signatures
      ---
      duration_ms: 1.552897
      type: 'test'
      ...
    # Subtest: rejects scripts, renamed files and arbitrary bytes
    ok 7 - rejects scripts, renamed files and arbitrary bytes
      ---
      duration_ms: 0.231767
      type: 'test'
      ...
    # Subtest: prevents malformed media identifiers
    ok 8 - prevents malformed media identifiers
      ---
      duration_ms: 0.356612
      type: 'test'
      ...
    # Subtest: enforces bounded photo size
    ok 9 - enforces bounded photo size
      ---
      duration_ms: 0.204736
      type: 'test'
      ...
    # Subtest: UI-140B Admin staff and map actions use shared confirmation before write
    ok 10 - UI-140B Admin staff and map actions use shared confirmation before write
      ---
      duration_ms: 2.125557
      type: 'test'
      ...
    # Subtest: UI-140B confirmation executes callback once, locks controls, and does not replay failures
    ok 11 - UI-140B confirmation executes callback once, locks controls, and does not replay failures
      ---
      duration_ms: 2.836727
      type: 'test'
      ...
    # Subtest: UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
    ok 12 - UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
      ---
      duration_ms: 7.768453
      type: 'test'
      ...
    # Subtest: UI-140B3 active financial and housekeeping actions use the shared confirmation
    ok 13 - UI-140B3 active financial and housekeeping actions use the shared confirmation
      ---
      duration_ms: 9.846544
      type: 'test'
      ...
    # Subtest: UI156C3 removed seed UI while accommodation deletion still requires confirmation
    ok 14 - UI156C3 removed seed UI while accommodation deletion still requires confirmation
      ---
      duration_ms: 0.749212
      type: 'test'
      ...
    # Subtest: UI156C3 normal Admin UI exposes no seed button or browser write action
    ok 15 - UI156C3 normal Admin UI exposes no seed button or browser write action
      ---
      duration_ms: 2.03759
      type: 'test'
      ...
    # Subtest: UI156C3 seeding is denied by default and blocked on production even with opt-in
    ok 16 - UI156C3 seeding is denied by default and blocked on production even with opt-in
      ---
      duration_ms: 0.32916
      type: 'test'
      ...
    # Subtest: UI156C3 only explicitly enabled designated test schema can seed
    ok 17 - UI156C3 only explicitly enabled designated test schema can seed
      ---
      duration_ms: 0.203132
      type: 'test'
      ...
    # Subtest: allows approved future reservation to be cancelled by Admin
    ok 18 - allows approved future reservation to be cancelled by Admin
      ---
      duration_ms: 2.248017
      type: 'test'
      ...
    # Subtest: rejects cancellation after scheduled check-in time
    ok 19 - rejects cancellation after scheduled check-in time
      ---
      duration_ms: 0.570435
      type: 'test'
      ...
    # Subtest: rejects cancellation exactly at check-in start
    ok 20 - rejects cancellation exactly at check-in start
      ---
      duration_ms: 1.695946
      type: 'test'
      ...
    # Subtest: rejects cancellation of a previously checked-in stay
    ok 21 - rejects cancellation of a previously checked-in stay
      ---
      duration_ms: 0.306548
      type: 'test'
      ...
    # Subtest: rejects cancellation when any accommodation item has invalid schedule
    ok 22 - rejects cancellation when any accommodation item has invalid schedule
      ---
      duration_ms: 0.425963
      type: 'test'
      ...
    # Subtest: rejects cancellation for completed or No-Show records
    ok 23 - rejects cancellation for completed or No-Show records
      ---
      duration_ms: 0.411225
      type: 'test'
      ...
    # Subtest: Admin UI hides cancellation after first check-in and retains No-Show option
    ok 24 - Admin UI hides cancellation after first check-in and retains No-Show option
      ---
      duration_ms: 0.685122
      type: 'test'
      ...
    # Subtest: Booking availability gives different explanations for booked vs ended
    ok 25 - Booking availability gives different explanations for booked vs ended
      ---
      duration_ms: 0.865331
      type: 'test'
      ...
    # Subtest: UI-143B compact styling is scoped to five active Admin pages and screen only
    ok 26 - UI-143B compact styling is scoped to five active Admin pages and screen only
      ---
      duration_ms: 2.402438
      type: 'test'
      ...
    # Subtest: UI-143B retains form controls and existing access boundaries
    ok 27 - UI-143B retains form controls and existing access boundaries
      ---
      duration_ms: 2.494612
      type: 'test'
      ...
    # Subtest: Admin dashboard navigation uses the approved Dashboard label without changing routes or access attributes
    ok 28 - Admin dashboard navigation uses the approved Dashboard label without changing routes or access attributes
      ---
      duration_ms: 2.781964
      type: 'test'
      ...
    # Subtest: default Manila month-to-date counts only reservations created in selected period
    ok 29 - default Manila month-to-date counts only reservations created in selected period
      ---
      duration_ms: 201.165169
      type: 'test'
      ...
    # Subtest: custom range and reset preserve live counters and all reservation records
    ok 30 - custom range and reset preserve live counters and all reservation records
      ---
      duration_ms: 7.302214
      type: 'test'
      ...
    # Subtest: period controls and overview donut alignment are scoped without affecting print
    ok 31 - period controls and overview donut alignment are scoped without affecting print
      ---
      duration_ms: 0.393952
      type: 'test'
      ...
    # Subtest: dashboard date range starts collapsed, opens on demand and closes after valid apply/reset
    ok 32 - dashboard date range starts collapsed, opens on demand and closes after valid apply/reset
      ---
      duration_ms: 6.0743
      type: 'test'
      ...
    # Subtest: UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
    ok 33 - UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
      ---
      duration_ms: 4.269598
      type: 'test'
      ...
    # Subtest: UI-145 shared donut totals, percentages, exact peso values and reduced motion
    ok 34 - UI-145 shared donut totals, percentages, exact peso values and reduced motion
      ---
      duration_ms: 183.771861
      type: 'test'
      ...
    # Subtest: UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
    ok 35 - UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
      ---
      duration_ms: 2.593559
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: no token denied before DB access
    ok 36 - POST /api/rooms/categories: no token denied before DB access
      ---
      duration_ms: 133.866937
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: fake Admin token denied
    ok 37 - POST /api/rooms/categories: fake Admin token denied
      ---
      duration_ms: 14.108804
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Front Desk token denied
    ok 38 - POST /api/rooms/categories: Front Desk token denied
      ---
      duration_ms: 6.54128
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Customer token denied
    ok 39 - POST /api/rooms/categories: Customer token denied
      ---
      duration_ms: 9.107257
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: valid Admin can reach handler
    ok 40 - POST /api/rooms/categories: valid Admin can reach handler
      ---
      duration_ms: 12.793915
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: no token denied before DB access
    ok 41 - POST /api/rooms/seed-defaults: no token denied before DB access
      ---
      duration_ms: 11.222524
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: fake Admin token denied
    ok 42 - POST /api/rooms/seed-defaults: fake Admin token denied
      ---
      duration_ms: 10.61567
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Front Desk token denied
    ok 43 - POST /api/rooms/seed-defaults: Front Desk token denied
      ---
      duration_ms: 15.914768
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Customer token denied
    ok 44 - POST /api/rooms/seed-defaults: Customer token denied
      ---
      duration_ms: 13.530905
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: valid Admin can reach handler
    ok 45 - POST /api/rooms/seed-defaults: valid Admin can reach handler
      ---
      duration_ms: 11.20463
      type: 'test'
      ...
    # Subtest: POST /api/rooms: no token denied before DB access
    ok 46 - POST /api/rooms: no token denied before DB access
      ---
      duration_ms: 6.850924
      type: 'test'
      ...
    # Subtest: POST /api/rooms: fake Admin token denied
    ok 47 - POST /api/rooms: fake Admin token denied
      ---
      duration_ms: 22.197621
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Front Desk token denied
    ok 48 - POST /api/rooms: Front Desk token denied
      ---
      duration_ms: 7.345887
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Customer token denied
    ok 49 - POST /api/rooms: Customer token denied
      ---
      duration_ms: 3.474309
      type: 'test'
      ...
    # Subtest: POST /api/rooms: valid Admin can reach handler
    ok 50 - POST /api/rooms: valid Admin can reach handler
      ---
      duration_ms: 7.324486
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: no token denied before DB access
    ok 51 - PUT /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 4.028153
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: fake Admin token denied
    ok 52 - PUT /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 4.895016
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Front Desk token denied
    ok 53 - PUT /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 4.628244
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Customer token denied
    ok 54 - PUT /api/rooms/7: Customer token denied
      ---
      duration_ms: 3.933795
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: valid Admin can reach handler
    ok 55 - PUT /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 4.152517
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: no token denied before DB access
    ok 56 - DELETE /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 11.55467
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: fake Admin token denied
    ok 57 - DELETE /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 5.315656
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Front Desk token denied
    ok 58 - DELETE /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 4.269308
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Customer token denied
    ok 59 - DELETE /api/rooms/7: Customer token denied
      ---
      duration_ms: 3.829699
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: valid Admin can reach handler
    ok 60 - DELETE /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 3.815021
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: no token denied before DB access
    ok 61 - POST /api/map-markers: no token denied before DB access
      ---
      duration_ms: 4.373366
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: fake Admin token denied
    ok 62 - POST /api/map-markers: fake Admin token denied
      ---
      duration_ms: 3.251319
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Front Desk token denied
    ok 63 - POST /api/map-markers: Front Desk token denied
      ---
      duration_ms: 7.417542
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Customer token denied
    ok 64 - POST /api/map-markers: Customer token denied
      ---
      duration_ms: 5.465582
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: valid Admin can reach handler
    ok 65 - POST /api/map-markers: valid Admin can reach handler
      ---
      duration_ms: 6.022703
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: no token denied before DB access
    ok 66 - PUT /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 2.465688
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: fake Admin token denied
    ok 67 - PUT /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 2.308572
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Front Desk token denied
    ok 68 - PUT /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 2.31847
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Customer token denied
    ok 69 - PUT /api/map-markers/7: Customer token denied
      ---
      duration_ms: 2.266863
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: valid Admin can reach handler
    ok 70 - PUT /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 2.452633
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: no token denied before DB access
    ok 71 - DELETE /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 2.632412
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: fake Admin token denied
    ok 72 - DELETE /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 2.58357
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Front Desk token denied
    ok 73 - DELETE /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 2.926687
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Customer token denied
    ok 74 - DELETE /api/map-markers/7: Customer token denied
      ---
      duration_ms: 4.089338
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: valid Admin can reach handler
    ok 75 - DELETE /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 3.996964
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/categories
    ok 76 - Public browsing stays read-only: GET /api/rooms/categories
      ---
      duration_ms: 3.161639
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms
    ok 77 - Public browsing stays read-only: GET /api/rooms
      ---
      duration_ms: 2.102673
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/available
    ok 78 - Public browsing stays read-only: GET /api/rooms/available
      ---
      duration_ms: 1.828557
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/7
    ok 79 - Public browsing stays read-only: GET /api/rooms/7
      ---
      duration_ms: 2.202261
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/map-markers
    ok 80 - Public browsing stays read-only: GET /api/map-markers
      ---
      duration_ms: 2.913492
      type: 'test'
      ...
    # Subtest: Admin token cannot bypass current Front Desk database role
    ok 81 - Admin token cannot bypass current Front Desk database role
      ---
      duration_ms: 2.427445
      type: 'test'
      ...
    # Subtest: Disabled Admin token cannot modify Map Editor data
    ok 82 - Disabled Admin token cannot modify Map Editor data
      ---
      duration_ms: 2.74957
      type: 'test'
      ...
    # Subtest: Unverified Admin token cannot change accommodation prices
    ok 83 - Unverified Admin token cannot change accommodation prices
      ---
      duration_ms: 2.216127
      type: 'test'
      ...
    # Subtest: Admin Accommodation UI sends bearer token on mutations
    ok 84 - Admin Accommodation UI sends bearer token on mutations
      ---
      duration_ms: 1.324667
      type: 'test'
      ...
    # Subtest: Admin Map Editor UI sends bearer token on mutations
    ok 85 - Admin Map Editor UI sends bearer token on mutations
      ---
      duration_ms: 0.811219
      type: 'test'
      ...
    # Subtest: Seed route permits only signed Admin with explicit test opt-in, never defaultdb
    ok 86 - Seed route permits only signed Admin with explicit test opt-in, never defaultdb
      ---
      duration_ms: 7.499616
      type: 'test'
      ...
    # Subtest: UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
    ok 87 - UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
      ---
      duration_ms: 3.299941
      type: 'test'
      ...
    # Subtest: UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
    ok 88 - UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
      ---
      duration_ms: 2.729695
      type: 'test'
      ...
    # Subtest: UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
    ok 89 - UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
      ---
      duration_ms: 2.09573
      type: 'test'
      ...
    # Subtest: UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
    ok 90 - UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
      ---
      duration_ms: 0.676385
      type: 'test'
      ...
    # Subtest: UI-134E all seven active Admin pages use scoped loading helper and valid scripts
    ok 91 - UI-134E all seven active Admin pages use scoped loading helper and valid scripts
      ---
      duration_ms: 9.768119
      type: 'test'
      ...
    # Subtest: map and marker layer use the same scrollable mobile viewport
    ok 92 - map and marker layer use the same scrollable mobile viewport
      ---
      duration_ms: 1.568045
      type: 'test'
      ...
    # Subtest: mobile screen scrolls enlarged map horizontally instead of shrinking markers
    ok 93 - mobile screen scrolls enlarged map horizontally instead of shrinking markers
      ---
      duration_ms: 0.613006
      type: 'test'
      ...
    # Subtest: existing percentage calculation remains correct when canvas scrolls
    ok 94 - existing percentage calculation remains correct when canvas scrolls
      ---
      duration_ms: 1.737134
      type: 'test'
      ...
    # Subtest: UI-148 Manage Map is collapsed by default, retains controls and visible status
    ok 95 - UI-148 Manage Map is collapsed by default, retains controls and visible status
      ---
      duration_ms: 1.593434
      type: 'test'
      ...
    # Subtest: UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
    ok 96 - UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
      ---
      duration_ms: 0.537363
      type: 'test'
      ...
    # Subtest: UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
    ok 97 - UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
      ---
      duration_ms: 1.963822
      type: 'test'
      ...
    # Subtest: UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
    ok 98 - UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
      ---
      duration_ms: 2.020218
      type: 'test'
      ...
    # Subtest: UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
    ok 99 - UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
      ---
      duration_ms: 0.292011
      type: 'test'
      ...
    # Subtest: UI-148C coordinate inputs and list labels are removed; movement remains available
    ok 100 - UI-148C coordinate inputs and list labels are removed; movement remains available
      ---
      duration_ms: 0.526973
      type: 'test'
      ...
    # Subtest: UI-148C marker movement clamps values, obeys locks and preserves non-position edits
    ok 101 - UI-148C marker movement clamps values, obeys locks and preserves non-position edits
      ---
      duration_ms: 1.622148
      type: 'test'
      ...
    # Subtest: QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
    ok 102 - QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
      ---
      duration_ms: 14.8652
      type: 'test'
      ...
    # Subtest: all Admin navbar pages load mobile navigation and a valid favicon path
    ok 103 - all Admin navbar pages load mobile navigation and a valid favicon path
      ---
      duration_ms: 3.66038
      type: 'test'
      ...
    # Subtest: responsive CSS makes the mobile toggle and open menu visible
    ok 104 - responsive CSS makes the mobile toggle and open menu visible
      ---
      duration_ms: 0.378855
      type: 'test'
      ...
    # Subtest: mobile menu supports open, Escape, link selection and desktop reset
    ok 105 - mobile menu supports open, Escape, link selection and desktop reset
      ---
      duration_ms: 2.245763
      type: 'test'
      ...
    # Subtest: Seven Admin-only pages load the same theme last and opt in via body class
    ok 106 - Seven Admin-only pages load the same theme last and opt in via body class
      ---
      duration_ms: 3.025193
      type: 'test'
      ...
    # Subtest: Shared Front Desk pages and Admin redirects are not visually modified
    ok 107 - Shared Front Desk pages and Admin redirects are not visually modified
      ---
      duration_ms: 1.647775
      type: 'test'
      ...
    # Subtest: Muted Admin palette uses Manager navy/teal colors and neutral cards
    ok 108 - Muted Admin palette uses Manager navy/teal colors and neutral cards
      ---
      duration_ms: 0.45598
      type: 'test'
      ...
    # Subtest: Screen-only, scoped stylesheet never changes printed reports or booking logic
    ok 109 - Screen-only, scoped stylesheet never changes printed reports or booking logic
      ---
      duration_ms: 0.618957
      type: 'test'
      ...
    # Subtest: Theme does not remove Admin operational and financial controls
    ok 110 - Theme does not remove Admin operational and financial controls
      ---
      duration_ms: 0.617515
      type: 'test'
      ...
    # Subtest: /api/bookings: missing token cannot cancel
    ok 111 - /api/bookings: missing token cannot cancel
      ---
      duration_ms: 79.091152
      type: 'test'
      ...
    # Subtest: /api/bookings: fake token cannot cancel
    ok 112 - /api/bookings: fake token cannot cancel
      ---
      duration_ms: 13.727776
      type: 'test'
      ...
    # Subtest: /api/bookings: Front Desk token cannot cancel
    ok 113 - /api/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 5.858993
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current frontdesk role
    ok 114 - /api/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 6.025297
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current staff role
    ok 115 - /api/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 5.465312
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current manager role
    ok 116 - /api/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 5.054998
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current owner role
    ok 117 - /api/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 7.181417
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current housekeeping role
    ok 118 - /api/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 3.903177
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current customer role
    ok 119 - /api/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 10.484593
      type: 'test'
      ...
    # Subtest: /api/bookings: disabled Admin is blocked
    ok 120 - /api/bookings: disabled Admin is blocked
      ---
      duration_ms: 5.372707
      type: 'test'
      ...
    # Subtest: /api/bookings: unverified Admin is blocked
    ok 121 - /api/bookings: unverified Admin is blocked
      ---
      duration_ms: 9.722727
      type: 'test'
      ...
    # Subtest: /api/bookings: direct completion is blocked before reading a reservation
    ok 122 - /api/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 4.166142
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to pending
    ok 123 - /api/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 3.288229
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to approved
    ok 124 - /api/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 3.483496
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to rejected
    ok 125 - /api/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 6.534277
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to cancelled
    ok 126 - /api/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 8.970504
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 103 cannot be reopened
    ok 127 - /api/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 2.82743
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 104 cannot be reopened
    ok 128 - /api/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 2.88627
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 105 cannot be reopened
    ok 129 - /api/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 4.158889
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 130 - /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 38.063311
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 131 - /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 12.356001
      type: 'test'
      ...
    # Subtest: /api/bookings: expired or missing cancellation schedule cannot change reservation
    ok 132 - /api/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 7.190987
      type: 'test'
      ...
    # Subtest: /api/bookings: retrying an unchanged pre-check-in status does not write
    ok 133 - /api/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 3.441727
      type: 'test'
      ...
    # Subtest: /api/bookings: invalid IDs and status are rejected without reservation writes
    ok 134 - /api/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 13.673814
      type: 'test'
      ...
    # Subtest: /api/bookings: missing reservation returns 404
    ok 135 - /api/bookings: missing reservation returns 404
      ---
      duration_ms: 5.832664
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent check-in cannot be overwritten
    ok 136 - /api/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 4.1589
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent completion cannot be overwritten
    ok 137 - /api/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 2.944761
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing token cannot cancel
    ok 138 - /api/admin/bookings: missing token cannot cancel
      ---
      duration_ms: 2.836697
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: fake token cannot cancel
    ok 139 - /api/admin/bookings: fake token cannot cancel
      ---
      duration_ms: 4.028223
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: Front Desk token cannot cancel
    ok 140 - /api/admin/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 6.986454
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current frontdesk role
    ok 141 - /api/admin/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 2.460609
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current staff role
    ok 142 - /api/admin/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 2.304173
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current manager role
    ok 143 - /api/admin/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 1.944936
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current owner role
    ok 144 - /api/admin/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 2.0635
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current housekeeping role
    ok 145 - /api/admin/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 2.507947
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current customer role
    ok 146 - /api/admin/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 1.956477
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: disabled Admin is blocked
    ok 147 - /api/admin/bookings: disabled Admin is blocked
      ---
      duration_ms: 1.897437
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: unverified Admin is blocked
    ok 148 - /api/admin/bookings: unverified Admin is blocked
      ---
      duration_ms: 1.90448
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: direct completion is blocked before reading a reservation
    ok 149 - /api/admin/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 1.934627
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to pending
    ok 150 - /api/admin/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 1.933514
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to approved
    ok 151 - /api/admin/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 4.675804
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to rejected
    ok 152 - /api/admin/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 3.294791
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to cancelled
    ok 153 - /api/admin/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 1.778352
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 103 cannot be reopened
    ok 154 - /api/admin/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 1.783422
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 104 cannot be reopened
    ok 155 - /api/admin/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 1.803379
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 105 cannot be reopened
    ok 156 - /api/admin/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 1.763695
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 157 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 5.020434
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 158 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 2.103595
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
    ok 159 - /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 3.693652
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: retrying an unchanged pre-check-in status does not write
    ok 160 - /api/admin/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 2.005631
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: invalid IDs and status are rejected without reservation writes
    ok 161 - /api/admin/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 8.428337
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing reservation returns 404
    ok 162 - /api/admin/bookings: missing reservation returns 404
      ---
      duration_ms: 2.329952
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent check-in cannot be overwritten
    ok 163 - /api/admin/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 2.563682
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent completion cannot be overwritten
    ok 164 - /api/admin/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 2.510733
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: missing caller cannot write payment state
    ok 165 - legacy payment 101/mark-paid: missing caller cannot write payment state
      ---
      duration_ms: 2.559144
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: fake caller cannot write payment state
    ok 166 - legacy payment 101/mark-paid: fake caller cannot write payment state
      ---
      duration_ms: 3.985829
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Front Desk caller cannot write payment state
    ok 167 - legacy payment 101/mark-paid: Front Desk caller cannot write payment state
      ---
      duration_ms: 2.868067
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Admin caller cannot write payment state
    ok 168 - legacy payment 101/mark-paid: Admin caller cannot write payment state
      ---
      duration_ms: 2.510032
      type: 'test'
      ...
    # Subtest: legacy payment 101: missing caller cannot write payment state
    ok 169 - legacy payment 101: missing caller cannot write payment state
      ---
      duration_ms: 2.162797
      type: 'test'
      ...
    # Subtest: legacy payment 101: fake caller cannot write payment state
    ok 170 - legacy payment 101: fake caller cannot write payment state
      ---
      duration_ms: 2.108965
      type: 'test'
      ...
    # Subtest: legacy payment 101: Front Desk caller cannot write payment state
    ok 171 - legacy payment 101: Front Desk caller cannot write payment state
      ---
      duration_ms: 2.322197
      type: 'test'
      ...
    # Subtest: legacy payment 101: Admin caller cannot write payment state
    ok 172 - legacy payment 101: Admin caller cannot write payment state
      ---
      duration_ms: 2.134383
      type: 'test'
      ...
    # Subtest: UI-77 six overview cards preserve every existing metric ID once
    ok 173 - UI-77 six overview cards preserve every existing metric ID once
      ---
      duration_ms: 1.195414
      type: 'test'
      ...
    # Subtest: UI-77 existing counters and revenue remain intact while daily sources combine
    ok 174 - UI-77 existing counters and revenue remain intact while daily sources combine
      ---
      duration_ms: 2.931656
      type: 'test'
      ...
    # Subtest: UI-77 dashboard responsive grid has three, two, and one columns
    ok 175 - UI-77 dashboard responsive grid has three, two, and one columns
      ---
      duration_ms: 0.252506
      type: 'test'
      ...
    # Subtest: UI-156B2 five status options group unsuccessful reservations without changing records
    ok 176 - UI-156B2 five status options group unsuccessful reservations without changing records
      ---
      duration_ms: 3.279101
      type: 'test'
      ...
    # Subtest: Admin password disclosure begins hidden and preserves signed password API
    ok 177 - Admin password disclosure begins hidden and preserves signed password API
      ---
      duration_ms: 1.781077
      type: 'test'
      ...
    # Subtest: Open, close, reset passwords and prevent collapse during submission
    ok 178 - Open, close, reset passwords and prevent collapse during submission
      ---
      duration_ms: 2.13312
      type: 'test'
      ...
    # Subtest: Admin receipt offers distinct thermal and A4 controls
    ok 179 - Admin receipt offers distinct thermal and A4 controls
      ---
      duration_ms: 1.386684
      type: 'test'
      ...
    # Subtest: A4 print stylesheet names A4 paper and retains thermal CSS
    ok 180 - A4 print stylesheet names A4 paper and retains thermal CSS
      ---
      duration_ms: 0.496443
      type: 'test'
      ...
    # Subtest: printer controls choose a mode and return to normal after preview
    ok 181 - printer controls choose a mode and return to normal after preview
      ---
      duration_ms: 1.834998
      type: 'test'
      ...
    # Subtest: Admin receipt HTML includes the preview container and stylesheet
    ok 182 - Admin receipt HTML includes the preview container and stylesheet
      ---
      duration_ms: 1.503925
      type: 'test'
      ...
    # Subtest: Admin CSS overrides legacy hidden \#thermalReceipt rule
    ok 183 - Admin CSS overrides legacy hidden \#thermalReceipt rule
      ---
      duration_ms: 0.338969
      type: 'test'
      ...
    # Subtest: Admin receipt retains 80mm preview and print layout
    ok 184 - Admin receipt retains 80mm preview and print layout
      ---
      duration_ms: 0.399143
      type: 'test'
      ...
    # Subtest: Admin receipt loader renders content or a visible error
    ok 185 - Admin receipt loader renders content or a visible error
      ---
      duration_ms: 0.252787
      type: 'test'
      ...
    # Subtest: Bar charts hide the misleading single-swatch legend
    ok 186 - Bar charts hide the misleading single-swatch legend
      ---
      duration_ms: 2.693647
      type: 'test'
      ...
    # Subtest: Most-booked accommodation displays whole-number count ticks
    ok 187 - Most-booked accommodation displays whole-number count ticks
      ---
      duration_ms: 1.502753
      type: 'test'
      ...
    # Subtest: UI-81 reports retain both paid-charge figures in one card, not the three removed cards
    ok 188 - UI-81 reports retain both paid-charge figures in one card, not the three removed cards
      ---
      duration_ms: 2.329791
      type: 'test'
      ...
    # Subtest: UI-34 reports retain paid charges, accurate caveat and balanced print layout
    ok 189 - UI-34 reports retain paid charges, accurate caveat and balanced print layout
      ---
      duration_ms: 0.768769
      type: 'test'
      ...
    # Subtest: UI-34 walk-in preview shows full accommodation payment and NO 50% card
    ok 190 - UI-34 walk-in preview shows full accommodation payment and NO 50% card
      ---
      duration_ms: 37.65137
      type: 'test'
      ...
    # Subtest: UI-34 Facebook manual reservation still previews a 50% minimum payment
    ok 191 - UI-34 Facebook manual reservation still previews a 50% minimum payment
      ---
      duration_ms: 1.944455
      type: 'test'
      ...
    # Subtest: UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
    ok 192 - UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
      ---
      duration_ms: 0.544707
      type: 'test'
      ...
    # Subtest: Invalid report dates rejected without any query
    ok 193 - Invalid report dates rejected without any query
      ---
      duration_ms: 2.209965
      type: 'test'
      ...
    # Subtest: Only paid charges are read, using bounded inclusive date range
    ok 194 - Only paid charges are read, using bounded inclusive date range
      ---
      duration_ms: 1.550733
      type: 'test'
      ...
    # Subtest: The report endpoint is signed Admin-only
    ok 195 - The report endpoint is signed Admin-only
      ---
      duration_ms: 0.232227
      type: 'test'
      ...
    # Subtest: October receipt reconciles to ₱5850 after extra-bed overlap
    ok 196 - October receipt reconciles to ₱5850 after extra-bed overlap
      ---
      duration_ms: 0.557831
      type: 'test'
      ...
    # Subtest: Extra-bed not in legacy window is NOT deducted
    ok 197 - Extra-bed not in legacy window is NOT deducted
      ---
      duration_ms: 0.248268
      type: 'test'
      ...
    # Subtest: Paid charges may occur even when booking is outside reservation list
    ok 198 - Paid charges may occur even when booking is outside reservation list
      ---
      duration_ms: 0.206619
      type: 'test'
      ...
    # Subtest: The report makes all financial sources visible as estimates
    ok 199 - The report makes all financial sources visible as estimates
      ---
      duration_ms: 0.455729
      type: 'test'
      ...
    # Subtest: Dated entrance refunds and corrections are returned without guest details
    ok 200 - Dated entrance refunds and corrections are returned without guest details
      ---
      duration_ms: 0.559535
      type: 'test'
