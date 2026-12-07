# Isolated System Regression — testing branch

Source commit: 7ba0857551a7e9478e22a0c4f01dccb6da7c5a31
Exit code: 0

Discovered ordinary test files: 170
Network isolated (loopback only); real database integration and standalone smoke tools excluded.

---
Summary:
      duration_ms: 0.801506
      type: 'test'
      ...
    1..1649
    # tests 1649
    # suites 0
    # pass 1649
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 5917.867631

Failed subtests (if any):

First 1200 lines of TAP output (full output in workflow artifact):
    TAP version 13
    # Subtest: UI-134B canonical static paths resolve case and spelling on Vercel
    ok 1 - UI-134B canonical static paths resolve case and spelling on Vercel
      ---
      duration_ms: 2.535959
      type: 'test'
      ...
    # Subtest: UI-134B local frontend prefix, backend media and blob previews are preserved
    ok 2 - UI-134B local frontend prefix, backend media and blob previews are preserved
      ---
      duration_ms: 0.939827
      type: 'test'
      ...
    # Subtest: UI-134B spinner clears on load, error, timeout and cached image
    ok 3 - UI-134B spinner clears on load, error, timeout and cached image
      ---
      duration_ms: 1.943877
      type: 'test'
      ...
    # Subtest: UI-134B every manifest path exists with exact case
    ok 4 - UI-134B every manifest path exists with exact case
      ---
      duration_ms: 3.713522
      type: 'test'
      ...
    # Subtest: UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
    ok 5 - UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
      ---
      duration_ms: 0.670354
      type: 'test'
      ...
    # Subtest: accepts valid JPEG, PNG, WebP signatures
    ok 6 - accepts valid JPEG, PNG, WebP signatures
      ---
      duration_ms: 0.784575
      type: 'test'
      ...
    # Subtest: rejects scripts, renamed files and arbitrary bytes
    ok 7 - rejects scripts, renamed files and arbitrary bytes
      ---
      duration_ms: 0.131919
      type: 'test'
      ...
    # Subtest: prevents malformed media identifiers
    ok 8 - prevents malformed media identifiers
      ---
      duration_ms: 0.167772
      type: 'test'
      ...
    # Subtest: enforces bounded photo size
    ok 9 - enforces bounded photo size
      ---
      duration_ms: 0.071187
      type: 'test'
      ...
    # Subtest: UI-140B Admin staff and map actions use shared confirmation before write
    ok 10 - UI-140B Admin staff and map actions use shared confirmation before write
      ---
      duration_ms: 2.055298
      type: 'test'
      ...
    # Subtest: UI-140B confirmation executes callback once, locks controls, and does not replay failures
    ok 11 - UI-140B confirmation executes callback once, locks controls, and does not replay failures
      ---
      duration_ms: 2.996422
      type: 'test'
      ...
    # Subtest: UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
    ok 12 - UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
      ---
      duration_ms: 5.384941
      type: 'test'
      ...
    # Subtest: UI-140B3 active financial and housekeeping actions use the shared confirmation
    ok 13 - UI-140B3 active financial and housekeeping actions use the shared confirmation
      ---
      duration_ms: 5.497989
      type: 'test'
      ...
    # Subtest: UI156C3 removed seed UI while accommodation deletion still requires confirmation
    ok 14 - UI156C3 removed seed UI while accommodation deletion still requires confirmation
      ---
      duration_ms: 0.433009
      type: 'test'
      ...
    # Subtest: UI156C3 normal Admin UI exposes no seed button or browser write action
    ok 15 - UI156C3 normal Admin UI exposes no seed button or browser write action
      ---
      duration_ms: 1.082417
      type: 'test'
      ...
    # Subtest: UI156C3 seeding is denied by default and blocked on production even with opt-in
    ok 16 - UI156C3 seeding is denied by default and blocked on production even with opt-in
      ---
      duration_ms: 0.165281
      type: 'test'
      ...
    # Subtest: UI156C3 only explicitly enabled designated test schema can seed
    ok 17 - UI156C3 only explicitly enabled designated test schema can seed
      ---
      duration_ms: 0.07787
      type: 'test'
      ...
    # Subtest: allows approved future reservation to be cancelled by Admin
    ok 18 - allows approved future reservation to be cancelled by Admin
      ---
      duration_ms: 1.282536
      type: 'test'
      ...
    # Subtest: rejects cancellation after scheduled check-in time
    ok 19 - rejects cancellation after scheduled check-in time
      ---
      duration_ms: 0.403739
      type: 'test'
      ...
    # Subtest: rejects cancellation exactly at check-in start
    ok 20 - rejects cancellation exactly at check-in start
      ---
      duration_ms: 0.952611
      type: 'test'
      ...
    # Subtest: rejects cancellation of a previously checked-in stay
    ok 21 - rejects cancellation of a previously checked-in stay
      ---
      duration_ms: 0.208935
      type: 'test'
      ...
    # Subtest: rejects cancellation when any accommodation item has invalid schedule
    ok 22 - rejects cancellation when any accommodation item has invalid schedule
      ---
      duration_ms: 0.257516
      type: 'test'
      ...
    # Subtest: rejects cancellation for completed or No-Show records
    ok 23 - rejects cancellation for completed or No-Show records
      ---
      duration_ms: 0.227065
      type: 'test'
      ...
    # Subtest: Admin UI hides cancellation after first check-in and retains No-Show option
    ok 24 - Admin UI hides cancellation after first check-in and retains No-Show option
      ---
      duration_ms: 0.449766
      type: 'test'
      ...
    # Subtest: Booking availability gives different explanations for booked vs ended
    ok 25 - Booking availability gives different explanations for booked vs ended
      ---
      duration_ms: 0.605726
      type: 'test'
      ...
    # Subtest: UI-143B compact styling is scoped to five active Admin pages and screen only
    ok 26 - UI-143B compact styling is scoped to five active Admin pages and screen only
      ---
      duration_ms: 1.483207
      type: 'test'
      ...
    # Subtest: UI-143B retains form controls and existing access boundaries
    ok 27 - UI-143B retains form controls and existing access boundaries
      ---
      duration_ms: 1.803532
      type: 'test'
      ...
    # Subtest: Admin dashboard navigation uses the approved Dashboard label without changing routes or access attributes
    ok 28 - Admin dashboard navigation uses the approved Dashboard label without changing routes or access attributes
      ---
      duration_ms: 1.860284
      type: 'test'
      ...
    # Subtest: default Manila month-to-date counts only reservations created in selected period
    ok 29 - default Manila month-to-date counts only reservations created in selected period
      ---
      duration_ms: 150.055615
      type: 'test'
      ...
    # Subtest: custom range and reset preserve live counters and all reservation records
    ok 30 - custom range and reset preserve live counters and all reservation records
      ---
      duration_ms: 4.419526
      type: 'test'
      ...
    # Subtest: period controls and overview donut alignment are scoped without affecting print
    ok 31 - period controls and overview donut alignment are scoped without affecting print
      ---
      duration_ms: 0.303069
      type: 'test'
      ...
    # Subtest: dashboard date range starts collapsed, opens on demand and closes after valid apply/reset
    ok 32 - dashboard date range starts collapsed, opens on demand and closes after valid apply/reset
      ---
      duration_ms: 3.917861
      type: 'test'
      ...
    # Subtest: UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
    ok 33 - UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
      ---
      duration_ms: 3.702327
      type: 'test'
      ...
    # Subtest: UI-145 shared donut totals, percentages, exact peso values and reduced motion
    ok 34 - UI-145 shared donut totals, percentages, exact peso values and reduced motion
      ---
      duration_ms: 122.561115
      type: 'test'
      ...
    # Subtest: UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
    ok 35 - UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
      ---
      duration_ms: 2.378418
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: no token denied before DB access
    ok 36 - POST /api/rooms/categories: no token denied before DB access
      ---
      duration_ms: 55.239823
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: fake Admin token denied
    ok 37 - POST /api/rooms/categories: fake Admin token denied
      ---
      duration_ms: 6.972295
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Front Desk token denied
    ok 38 - POST /api/rooms/categories: Front Desk token denied
      ---
      duration_ms: 4.199696
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Customer token denied
    ok 39 - POST /api/rooms/categories: Customer token denied
      ---
      duration_ms: 3.528365
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: valid Admin can reach handler
    ok 40 - POST /api/rooms/categories: valid Admin can reach handler
      ---
      duration_ms: 5.148856
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: no token denied before DB access
    ok 41 - POST /api/rooms/seed-defaults: no token denied before DB access
      ---
      duration_ms: 10.243766
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: fake Admin token denied
    ok 42 - POST /api/rooms/seed-defaults: fake Admin token denied
      ---
      duration_ms: 2.750342
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Front Desk token denied
    ok 43 - POST /api/rooms/seed-defaults: Front Desk token denied
      ---
      duration_ms: 4.064553
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Customer token denied
    ok 44 - POST /api/rooms/seed-defaults: Customer token denied
      ---
      duration_ms: 9.830692
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: valid Admin can reach handler
    ok 45 - POST /api/rooms/seed-defaults: valid Admin can reach handler
      ---
      duration_ms: 6.702824
      type: 'test'
      ...
    # Subtest: POST /api/rooms: no token denied before DB access
    ok 46 - POST /api/rooms: no token denied before DB access
      ---
      duration_ms: 1.943587
      type: 'test'
      ...
    # Subtest: POST /api/rooms: fake Admin token denied
    ok 47 - POST /api/rooms: fake Admin token denied
      ---
      duration_ms: 6.379641
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Front Desk token denied
    ok 48 - POST /api/rooms: Front Desk token denied
      ---
      duration_ms: 3.109476
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Customer token denied
    ok 49 - POST /api/rooms: Customer token denied
      ---
      duration_ms: 1.958325
      type: 'test'
      ...
    # Subtest: POST /api/rooms: valid Admin can reach handler
    ok 50 - POST /api/rooms: valid Admin can reach handler
      ---
      duration_ms: 2.015522
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: no token denied before DB access
    ok 51 - PUT /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 2.377662
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: fake Admin token denied
    ok 52 - PUT /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 2.143082
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Front Desk token denied
    ok 53 - PUT /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 2.900612
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Customer token denied
    ok 54 - PUT /api/rooms/7: Customer token denied
      ---
      duration_ms: 1.23557
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: valid Admin can reach handler
    ok 55 - PUT /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 3.926287
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: no token denied before DB access
    ok 56 - DELETE /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 5.870856
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: fake Admin token denied
    ok 57 - DELETE /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 3.403369
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Front Desk token denied
    ok 58 - DELETE /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 3.108844
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Customer token denied
    ok 59 - DELETE /api/rooms/7: Customer token denied
      ---
      duration_ms: 3.249204
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: valid Admin can reach handler
    ok 60 - DELETE /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 3.297781
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: no token denied before DB access
    ok 61 - POST /api/map-markers: no token denied before DB access
      ---
      duration_ms: 4.808696
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: fake Admin token denied
    ok 62 - POST /api/map-markers: fake Admin token denied
      ---
      duration_ms: 2.389156
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Front Desk token denied
    ok 63 - POST /api/map-markers: Front Desk token denied
      ---
      duration_ms: 2.203837
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Customer token denied
    ok 64 - POST /api/map-markers: Customer token denied
      ---
      duration_ms: 4.683797
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: valid Admin can reach handler
    ok 65 - POST /api/map-markers: valid Admin can reach handler
      ---
      duration_ms: 2.457427
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: no token denied before DB access
    ok 66 - PUT /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 3.940858
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: fake Admin token denied
    ok 67 - PUT /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 2.113607
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Front Desk token denied
    ok 68 - PUT /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 4.477564
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Customer token denied
    ok 69 - PUT /api/map-markers/7: Customer token denied
      ---
      duration_ms: 4.382212
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: valid Admin can reach handler
    ok 70 - PUT /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 1.88954
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: no token denied before DB access
    ok 71 - DELETE /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 1.76951
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: fake Admin token denied
    ok 72 - DELETE /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 1.884086
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Front Desk token denied
    ok 73 - DELETE /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 1.910848
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Customer token denied
    ok 74 - DELETE /api/map-markers/7: Customer token denied
      ---
      duration_ms: 2.275158
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: valid Admin can reach handler
    ok 75 - DELETE /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 2.713958
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/categories
    ok 76 - Public browsing stays read-only: GET /api/rooms/categories
      ---
      duration_ms: 1.804083
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms
    ok 77 - Public browsing stays read-only: GET /api/rooms
      ---
      duration_ms: 1.31592
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/available
    ok 78 - Public browsing stays read-only: GET /api/rooms/available
      ---
      duration_ms: 1.1817
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/7
    ok 79 - Public browsing stays read-only: GET /api/rooms/7
      ---
      duration_ms: 1.168406
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/map-markers
    ok 80 - Public browsing stays read-only: GET /api/map-markers
      ---
      duration_ms: 1.109768
      type: 'test'
      ...
    # Subtest: Admin token cannot bypass current Front Desk database role
    ok 81 - Admin token cannot bypass current Front Desk database role
      ---
      duration_ms: 1.540769
      type: 'test'
      ...
    # Subtest: Disabled Admin token cannot modify Map Editor data
    ok 82 - Disabled Admin token cannot modify Map Editor data
      ---
      duration_ms: 1.794993
      type: 'test'
      ...
    # Subtest: Unverified Admin token cannot change accommodation prices
    ok 83 - Unverified Admin token cannot change accommodation prices
      ---
      duration_ms: 1.67031
      type: 'test'
      ...
    # Subtest: Admin Accommodation UI sends bearer token on mutations
    ok 84 - Admin Accommodation UI sends bearer token on mutations
      ---
      duration_ms: 0.950289
      type: 'test'
      ...
    # Subtest: Admin Map Editor UI sends bearer token on mutations
    ok 85 - Admin Map Editor UI sends bearer token on mutations
      ---
      duration_ms: 0.645338
      type: 'test'
      ...
    # Subtest: Seed route permits only signed Admin with explicit test opt-in, never defaultdb
    ok 86 - Seed route permits only signed Admin with explicit test opt-in, never defaultdb
      ---
      duration_ms: 8.443548
      type: 'test'
      ...
    # Subtest: UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
    ok 87 - UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
      ---
      duration_ms: 3.73864
      type: 'test'
      ...
    # Subtest: UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
    ok 88 - UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
      ---
      duration_ms: 3.192908
      type: 'test'
      ...
    # Subtest: UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
    ok 89 - UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
      ---
      duration_ms: 2.020255
      type: 'test'
      ...
    # Subtest: UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
    ok 90 - UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
      ---
      duration_ms: 0.591713
      type: 'test'
      ...
    # Subtest: UI-134E all seven active Admin pages use scoped loading helper and valid scripts
    ok 91 - UI-134E all seven active Admin pages use scoped loading helper and valid scripts
      ---
      duration_ms: 14.208886
      type: 'test'
      ...
    # Subtest: map and marker layer use the same scrollable mobile viewport
    ok 92 - map and marker layer use the same scrollable mobile viewport
      ---
      duration_ms: 0.947576
      type: 'test'
      ...
    # Subtest: mobile screen scrolls enlarged map horizontally instead of shrinking markers
    ok 93 - mobile screen scrolls enlarged map horizontally instead of shrinking markers
      ---
      duration_ms: 0.279385
      type: 'test'
      ...
    # Subtest: existing percentage calculation remains correct when canvas scrolls
    ok 94 - existing percentage calculation remains correct when canvas scrolls
      ---
      duration_ms: 1.260634
      type: 'test'
      ...
    # Subtest: UI-148 Manage Map is collapsed by default, retains controls and visible status
    ok 95 - UI-148 Manage Map is collapsed by default, retains controls and visible status
      ---
      duration_ms: 1.063972
      type: 'test'
      ...
    # Subtest: UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
    ok 96 - UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
      ---
      duration_ms: 0.444788
      type: 'test'
      ...
    # Subtest: UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
    ok 97 - UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
      ---
      duration_ms: 1.444125
      type: 'test'
      ...
    # Subtest: UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
    ok 98 - UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
      ---
      duration_ms: 1.447627
      type: 'test'
      ...
    # Subtest: UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
    ok 99 - UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
      ---
      duration_ms: 0.190919
      type: 'test'
      ...
    # Subtest: UI-148C coordinate inputs and list labels are removed; movement remains available
    ok 100 - UI-148C coordinate inputs and list labels are removed; movement remains available
      ---
      duration_ms: 0.430228
      type: 'test'
      ...
    # Subtest: UI-148C marker movement clamps values, obeys locks and preserves non-position edits
    ok 101 - UI-148C marker movement clamps values, obeys locks and preserves non-position edits
      ---
      duration_ms: 1.1104
      type: 'test'
      ...
    # Subtest: QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
    ok 102 - QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
      ---
      duration_ms: 8.875237
      type: 'test'
      ...
    # Subtest: all Admin navbar pages load mobile navigation and a valid favicon path
    ok 103 - all Admin navbar pages load mobile navigation and a valid favicon path
      ---
      duration_ms: 2.354237
      type: 'test'
      ...
    # Subtest: responsive CSS makes the mobile toggle and open menu visible
    ok 104 - responsive CSS makes the mobile toggle and open menu visible
      ---
      duration_ms: 0.249821
      type: 'test'
      ...
    # Subtest: mobile menu supports open, Escape, link selection and desktop reset
    ok 105 - mobile menu supports open, Escape, link selection and desktop reset
      ---
      duration_ms: 1.425551
      type: 'test'
      ...
    # Subtest: Seven Admin-only pages load the same theme last and opt in via body class
    ok 106 - Seven Admin-only pages load the same theme last and opt in via body class
      ---
      duration_ms: 1.722562
      type: 'test'
      ...
    # Subtest: Shared Front Desk pages and Admin redirects are not visually modified
    ok 107 - Shared Front Desk pages and Admin redirects are not visually modified
      ---
      duration_ms: 1.08412
      type: 'test'
      ...
    # Subtest: Muted Admin palette uses Manager navy/teal colors and neutral cards
    ok 108 - Muted Admin palette uses Manager navy/teal colors and neutral cards
      ---
      duration_ms: 0.199569
      type: 'test'
      ...
    # Subtest: Screen-only, scoped stylesheet never changes printed reports or booking logic
    ok 109 - Screen-only, scoped stylesheet never changes printed reports or booking logic
      ---
      duration_ms: 0.258945
      type: 'test'
      ...
    # Subtest: Theme does not remove Admin operational and financial controls
    ok 110 - Theme does not remove Admin operational and financial controls
      ---
      duration_ms: 0.217745
      type: 'test'
      ...
    # Subtest: /api/bookings: missing token cannot cancel
    ok 111 - /api/bookings: missing token cannot cancel
      ---
      duration_ms: 50.21087
      type: 'test'
      ...
    # Subtest: /api/bookings: fake token cannot cancel
    ok 112 - /api/bookings: fake token cannot cancel
      ---
      duration_ms: 7.994451
      type: 'test'
      ...
    # Subtest: /api/bookings: Front Desk token cannot cancel
    ok 113 - /api/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 7.184007
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current frontdesk role
    ok 114 - /api/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 3.286709
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current staff role
    ok 115 - /api/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 8.558257
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current manager role
    ok 116 - /api/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 4.794639
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current owner role
    ok 117 - /api/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 8.372258
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current housekeeping role
    ok 118 - /api/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 7.679175
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current customer role
    ok 119 - /api/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 9.858144
      type: 'test'
      ...
    # Subtest: /api/bookings: disabled Admin is blocked
    ok 120 - /api/bookings: disabled Admin is blocked
      ---
      duration_ms: 3.573047
      type: 'test'
      ...
    # Subtest: /api/bookings: unverified Admin is blocked
    ok 121 - /api/bookings: unverified Admin is blocked
      ---
      duration_ms: 14.289946
      type: 'test'
      ...
    # Subtest: /api/bookings: direct completion is blocked before reading a reservation
    ok 122 - /api/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 4.319138
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to pending
    ok 123 - /api/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 3.788894
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to approved
    ok 124 - /api/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 2.782666
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to rejected
    ok 125 - /api/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 12.144043
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to cancelled
    ok 126 - /api/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 5.55466
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 103 cannot be reopened
    ok 127 - /api/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 3.345636
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 104 cannot be reopened
    ok 128 - /api/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 2.454242
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 105 cannot be reopened
    ok 129 - /api/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 2.221288
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 130 - /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 18.936204
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 131 - /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 2.393252
      type: 'test'
      ...
    # Subtest: /api/bookings: expired or missing cancellation schedule cannot change reservation
    ok 132 - /api/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 3.570506
      type: 'test'
      ...
    # Subtest: /api/bookings: retrying an unchanged pre-check-in status does not write
    ok 133 - /api/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 1.934387
      type: 'test'
      ...
    # Subtest: /api/bookings: invalid IDs and status are rejected without reservation writes
    ok 134 - /api/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 10.057205
      type: 'test'
      ...
    # Subtest: /api/bookings: missing reservation returns 404
    ok 135 - /api/bookings: missing reservation returns 404
      ---
      duration_ms: 2.216217
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent check-in cannot be overwritten
    ok 136 - /api/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 2.303283
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent completion cannot be overwritten
    ok 137 - /api/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 1.997597
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing token cannot cancel
    ok 138 - /api/admin/bookings: missing token cannot cancel
      ---
      duration_ms: 1.842104
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: fake token cannot cancel
    ok 139 - /api/admin/bookings: fake token cannot cancel
      ---
      duration_ms: 2.265359
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: Front Desk token cannot cancel
    ok 140 - /api/admin/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 1.845077
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current frontdesk role
    ok 141 - /api/admin/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 1.765812
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current staff role
    ok 142 - /api/admin/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 2.030062
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current manager role
    ok 143 - /api/admin/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 1.826964
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current owner role
    ok 144 - /api/admin/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 2.434616
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current housekeeping role
    ok 145 - /api/admin/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 2.064814
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current customer role
    ok 146 - /api/admin/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 1.783093
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: disabled Admin is blocked
    ok 147 - /api/admin/bookings: disabled Admin is blocked
      ---
      duration_ms: 1.788969
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: unverified Admin is blocked
    ok 148 - /api/admin/bookings: unverified Admin is blocked
      ---
      duration_ms: 1.787691
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: direct completion is blocked before reading a reservation
    ok 149 - /api/admin/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 1.796128
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to pending
    ok 150 - /api/admin/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 1.806945
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to approved
    ok 151 - /api/admin/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 5.015531
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to rejected
    ok 152 - /api/admin/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 2.380945
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to cancelled
    ok 153 - /api/admin/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 1.431504
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 103 cannot be reopened
    ok 154 - /api/admin/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 1.429524
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 104 cannot be reopened
    ok 155 - /api/admin/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 1.597397
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 105 cannot be reopened
    ok 156 - /api/admin/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 1.587484
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 157 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 1.988167
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 158 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 1.870608
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
    ok 159 - /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 3.02456
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: retrying an unchanged pre-check-in status does not write
    ok 160 - /api/admin/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 1.595663
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: invalid IDs and status are rejected without reservation writes
    ok 161 - /api/admin/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 7.289158
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing reservation returns 404
    ok 162 - /api/admin/bookings: missing reservation returns 404
      ---
      duration_ms: 2.666759
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent check-in cannot be overwritten
    ok 163 - /api/admin/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 3.321535
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent completion cannot be overwritten
    ok 164 - /api/admin/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 2.651509
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: missing caller cannot write payment state
    ok 165 - legacy payment 101/mark-paid: missing caller cannot write payment state
      ---
      duration_ms: 1.953502
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: fake caller cannot write payment state
    ok 166 - legacy payment 101/mark-paid: fake caller cannot write payment state
      ---
      duration_ms: 1.975844
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Front Desk caller cannot write payment state
    ok 167 - legacy payment 101/mark-paid: Front Desk caller cannot write payment state
      ---
      duration_ms: 4.598129
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Admin caller cannot write payment state
    ok 168 - legacy payment 101/mark-paid: Admin caller cannot write payment state
      ---
      duration_ms: 2.838749
      type: 'test'
      ...
    # Subtest: legacy payment 101: missing caller cannot write payment state
    ok 169 - legacy payment 101: missing caller cannot write payment state
      ---
      duration_ms: 2.063907
      type: 'test'
      ...
    # Subtest: legacy payment 101: fake caller cannot write payment state
    ok 170 - legacy payment 101: fake caller cannot write payment state
      ---
      duration_ms: 1.503291
      type: 'test'
      ...
    # Subtest: legacy payment 101: Front Desk caller cannot write payment state
    ok 171 - legacy payment 101: Front Desk caller cannot write payment state
      ---
      duration_ms: 1.369442
      type: 'test'
      ...
    # Subtest: legacy payment 101: Admin caller cannot write payment state
    ok 172 - legacy payment 101: Admin caller cannot write payment state
      ---
      duration_ms: 1.596845
      type: 'test'
      ...
    # Subtest: UI-77 six overview cards preserve every existing metric ID once
    ok 173 - UI-77 six overview cards preserve every existing metric ID once
      ---
      duration_ms: 0.895382
      type: 'test'
      ...
    # Subtest: UI-77 existing counters and revenue remain intact while daily sources combine
    ok 174 - UI-77 existing counters and revenue remain intact while daily sources combine
      ---
      duration_ms: 2.670796
      type: 'test'
      ...
    # Subtest: UI-77 dashboard responsive grid has three, two, and one columns
    ok 175 - UI-77 dashboard responsive grid has three, two, and one columns
      ---
      duration_ms: 0.238189
      type: 'test'
      ...
    # Subtest: UI-156B2 five status options group unsuccessful reservations without changing records
    ok 176 - UI-156B2 five status options group unsuccessful reservations without changing records
      ---
      duration_ms: 2.889277
      type: 'test'
      ...
    # Subtest: Admin password disclosure begins hidden and preserves signed password API
    ok 177 - Admin password disclosure begins hidden and preserves signed password API
      ---
      duration_ms: 1.093845
      type: 'test'
      ...
    # Subtest: Open, close, reset passwords and prevent collapse during submission
    ok 178 - Open, close, reset passwords and prevent collapse during submission
      ---
      duration_ms: 1.340072
      type: 'test'
      ...
    # Subtest: Admin receipt offers distinct thermal and A4 controls
    ok 179 - Admin receipt offers distinct thermal and A4 controls
      ---
      duration_ms: 0.643302
      type: 'test'
      ...
    # Subtest: A4 print stylesheet names A4 paper and retains thermal CSS
    ok 180 - A4 print stylesheet names A4 paper and retains thermal CSS
      ---
      duration_ms: 0.246029
      type: 'test'
      ...
    # Subtest: printer controls choose a mode and return to normal after preview
    ok 181 - printer controls choose a mode and return to normal after preview
      ---
      duration_ms: 1.004734
      type: 'test'
      ...
    # Subtest: Admin receipt HTML includes the preview container and stylesheet
    ok 182 - Admin receipt HTML includes the preview container and stylesheet
      ---
      duration_ms: 0.731775
      type: 'test'
      ...
    # Subtest: Admin CSS overrides legacy hidden \#thermalReceipt rule
    ok 183 - Admin CSS overrides legacy hidden \#thermalReceipt rule
      ---
      duration_ms: 0.198418
      type: 'test'
      ...
    # Subtest: Admin receipt retains 80mm preview and print layout
    ok 184 - Admin receipt retains 80mm preview and print layout
      ---
      duration_ms: 0.160498
      type: 'test'
      ...
    # Subtest: Admin receipt loader renders content or a visible error
    ok 185 - Admin receipt loader renders content or a visible error
      ---
      duration_ms: 0.193143
      type: 'test'
      ...
    # Subtest: Bar charts hide the misleading single-swatch legend
    ok 186 - Bar charts hide the misleading single-swatch legend
      ---
      duration_ms: 1.822956
      type: 'test'
      ...
    # Subtest: Most-booked accommodation displays whole-number count ticks
    ok 187 - Most-booked accommodation displays whole-number count ticks
      ---
      duration_ms: 1.061572
      type: 'test'
      ...
    # Subtest: UI-81 reports retain both paid-charge figures in one card, not the three removed cards
    ok 188 - UI-81 reports retain both paid-charge figures in one card, not the three removed cards
      ---
      duration_ms: 0.912057
      type: 'test'
      ...
    # Subtest: UI-34 reports retain paid charges, accurate caveat and balanced print layout
    ok 189 - UI-34 reports retain paid charges, accurate caveat and balanced print layout
      ---
      duration_ms: 0.406467
      type: 'test'
      ...
    # Subtest: UI-34 walk-in preview shows full accommodation payment and NO 50% card
    ok 190 - UI-34 walk-in preview shows full accommodation payment and NO 50% card
      ---
      duration_ms: 15.627447
      type: 'test'
      ...
    # Subtest: UI-34 Facebook manual reservation still previews a 50% minimum payment
    ok 191 - UI-34 Facebook manual reservation still previews a 50% minimum payment
      ---
      duration_ms: 1.15123
      type: 'test'
      ...
    # Subtest: UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
    ok 192 - UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
      ---
      duration_ms: 0.386367
      type: 'test'
      ...
    # Subtest: Invalid report dates rejected without any query
    ok 193 - Invalid report dates rejected without any query
      ---
      duration_ms: 1.454206
      type: 'test'
      ...
    # Subtest: Only paid charges are read, using bounded inclusive date range
    ok 194 - Only paid charges are read, using bounded inclusive date range
      ---
      duration_ms: 1.228924
      type: 'test'
      ...
    # Subtest: The report endpoint is signed Admin-only
    ok 195 - The report endpoint is signed Admin-only
      ---
      duration_ms: 0.137144
      type: 'test'
      ...
    # Subtest: October receipt reconciles to ₱5850 after extra-bed overlap
    ok 196 - October receipt reconciles to ₱5850 after extra-bed overlap
      ---
      duration_ms: 0.351404
      type: 'test'
      ...
    # Subtest: Extra-bed not in legacy window is NOT deducted
    ok 197 - Extra-bed not in legacy window is NOT deducted
      ---
      duration_ms: 0.17075
      type: 'test'
      ...
    # Subtest: Paid charges may occur even when booking is outside reservation list
    ok 198 - Paid charges may occur even when booking is outside reservation list
      ---
      duration_ms: 0.109309
      type: 'test'
      ...
    # Subtest: The report makes all financial sources visible as estimates
    ok 199 - The report makes all financial sources visible as estimates
      ---
      duration_ms: 0.279049
      type: 'test'
      ...
    # Subtest: Dated entrance refunds and corrections are returned without guest details
    ok 200 - Dated entrance refunds and corrections are returned without guest details
      ---
      duration_ms: 0.352863
      type: 'test'
