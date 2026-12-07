# Isolated System Regression — testing branch

Source commit: 4b28dc1ce45bcef733ed116c639d308eb6436736
Exit code: 1

Discovered ordinary test files: 168
Network isolated (loopback only); real database integration and standalone smoke tools excluded.

---
Summary:
      duration_ms: 0.846847
      type: 'test'
      ...
    1..1636
    # tests 1636
    # suites 0
    # pass 1635
    # fail 1
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 5506.560057

Failed subtests (if any):
    not ok 1624 - Admin and Customer action buttons declare type=button
      ---
      duration_ms: 1.428674
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ui-action-accessibility.test.js:14:1'
      failureType: 'testCodeFailure'
      error: 'adminHTML/admin.html: <button type="submit" id="adminOverviewApply">'
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected:
      actual: '<button type="submit" id="adminOverviewApply">'
      operator: 'match'
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ui-action-accessibility.test.js:27:14)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
        Test.start (node:internal/test_runner/test:944:17)
        startSubtestAfterBootstrap (node:internal/test_runner/harness:296:17)
      ...
    # Subtest: Customer photo viewer buttons have readable screen-reader labels
    ok 1625 - Customer photo viewer buttons have readable screen-reader labels
      ---
      duration_ms: 0.287659

First 1200 lines of TAP output (full output in workflow artifact):
    TAP version 13
    # Subtest: UI-134B canonical static paths resolve case and spelling on Vercel
    ok 1 - UI-134B canonical static paths resolve case and spelling on Vercel
      ---
      duration_ms: 2.389174
      type: 'test'
      ...
    # Subtest: UI-134B local frontend prefix, backend media and blob previews are preserved
    ok 2 - UI-134B local frontend prefix, backend media and blob previews are preserved
      ---
      duration_ms: 0.818416
      type: 'test'
      ...
    # Subtest: UI-134B spinner clears on load, error, timeout and cached image
    ok 3 - UI-134B spinner clears on load, error, timeout and cached image
      ---
      duration_ms: 1.8161
      type: 'test'
      ...
    # Subtest: UI-134B every manifest path exists with exact case
    ok 4 - UI-134B every manifest path exists with exact case
      ---
      duration_ms: 1.807632
      type: 'test'
      ...
    # Subtest: UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
    ok 5 - UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
      ---
      duration_ms: 0.6496
      type: 'test'
      ...
    # Subtest: accepts valid JPEG, PNG, WebP signatures
    ok 6 - accepts valid JPEG, PNG, WebP signatures
      ---
      duration_ms: 0.73579
      type: 'test'
      ...
    # Subtest: rejects scripts, renamed files and arbitrary bytes
    ok 7 - rejects scripts, renamed files and arbitrary bytes
      ---
      duration_ms: 0.148033
      type: 'test'
      ...
    # Subtest: prevents malformed media identifiers
    ok 8 - prevents malformed media identifiers
      ---
      duration_ms: 0.165655
      type: 'test'
      ...
    # Subtest: enforces bounded photo size
    ok 9 - enforces bounded photo size
      ---
      duration_ms: 0.070922
      type: 'test'
      ...
    # Subtest: UI-140B Admin staff and map actions use shared confirmation before write
    ok 10 - UI-140B Admin staff and map actions use shared confirmation before write
      ---
      duration_ms: 1.954779
      type: 'test'
      ...
    # Subtest: UI-140B confirmation executes callback once, locks controls, and does not replay failures
    ok 11 - UI-140B confirmation executes callback once, locks controls, and does not replay failures
      ---
      duration_ms: 5.158776
      type: 'test'
      ...
    # Subtest: UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
    ok 12 - UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
      ---
      duration_ms: 5.555863
      type: 'test'
      ...
    # Subtest: UI-140B3 active financial and housekeeping actions use the shared confirmation
    ok 13 - UI-140B3 active financial and housekeeping actions use the shared confirmation
      ---
      duration_ms: 7.009772
      type: 'test'
      ...
    # Subtest: UI156C3 removed seed UI while accommodation deletion still requires confirmation
    ok 14 - UI156C3 removed seed UI while accommodation deletion still requires confirmation
      ---
      duration_ms: 0.378134
      type: 'test'
      ...
    # Subtest: UI156C3 normal Admin UI exposes no seed button or browser write action
    ok 15 - UI156C3 normal Admin UI exposes no seed button or browser write action
      ---
      duration_ms: 1.235164
      type: 'test'
      ...
    # Subtest: UI156C3 seeding is denied by default and blocked on production even with opt-in
    ok 16 - UI156C3 seeding is denied by default and blocked on production even with opt-in
      ---
      duration_ms: 0.235117
      type: 'test'
      ...
    # Subtest: UI156C3 only explicitly enabled designated test schema can seed
    ok 17 - UI156C3 only explicitly enabled designated test schema can seed
      ---
      duration_ms: 0.141969
      type: 'test'
      ...
    # Subtest: allows approved future reservation to be cancelled by Admin
    ok 18 - allows approved future reservation to be cancelled by Admin
      ---
      duration_ms: 1.221785
      type: 'test'
      ...
    # Subtest: rejects cancellation after scheduled check-in time
    ok 19 - rejects cancellation after scheduled check-in time
      ---
      duration_ms: 0.370001
      type: 'test'
      ...
    # Subtest: rejects cancellation exactly at check-in start
    ok 20 - rejects cancellation exactly at check-in start
      ---
      duration_ms: 0.925269
      type: 'test'
      ...
    # Subtest: rejects cancellation of a previously checked-in stay
    ok 21 - rejects cancellation of a previously checked-in stay
      ---
      duration_ms: 0.197265
      type: 'test'
      ...
    # Subtest: rejects cancellation when any accommodation item has invalid schedule
    ok 22 - rejects cancellation when any accommodation item has invalid schedule
      ---
      duration_ms: 0.255804
      type: 'test'
      ...
    # Subtest: rejects cancellation for completed or No-Show records
    ok 23 - rejects cancellation for completed or No-Show records
      ---
      duration_ms: 0.190857
      type: 'test'
      ...
    # Subtest: Admin UI hides cancellation after first check-in and retains No-Show option
    ok 24 - Admin UI hides cancellation after first check-in and retains No-Show option
      ---
      duration_ms: 0.449619
      type: 'test'
      ...
    # Subtest: Booking availability gives different explanations for booked vs ended
    ok 25 - Booking availability gives different explanations for booked vs ended
      ---
      duration_ms: 0.56805
      type: 'test'
      ...
    # Subtest: UI-143B compact styling is scoped to five active Admin pages and screen only
    ok 26 - UI-143B compact styling is scoped to five active Admin pages and screen only
      ---
      duration_ms: 1.423687
      type: 'test'
      ...
    # Subtest: UI-143B retains form controls and existing access boundaries
    ok 27 - UI-143B retains form controls and existing access boundaries
      ---
      duration_ms: 1.745614
      type: 'test'
      ...
    # Subtest: default Manila month-to-date counts only reservations created in selected period
    ok 28 - default Manila month-to-date counts only reservations created in selected period
      ---
      duration_ms: 36.009769
      type: 'test'
      ...
    # Subtest: custom range and reset preserve live counters and all reservation records
    ok 29 - custom range and reset preserve live counters and all reservation records
      ---
      duration_ms: 3.745469
      type: 'test'
      ...
    # Subtest: period controls and overview donut alignment are scoped without affecting print
    ok 30 - period controls and overview donut alignment are scoped without affecting print
      ---
      duration_ms: 0.235903
      type: 'test'
      ...
    # Subtest: UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
    ok 31 - UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
      ---
      duration_ms: 2.301947
      type: 'test'
      ...
    # Subtest: UI-145 shared donut totals, percentages, exact peso values and reduced motion
    ok 32 - UI-145 shared donut totals, percentages, exact peso values and reduced motion
      ---
      duration_ms: 10.318066
      type: 'test'
      ...
    # Subtest: UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
    ok 33 - UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
      ---
      duration_ms: 1.551788
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: no token denied before DB access
    ok 34 - POST /api/rooms/categories: no token denied before DB access
      ---
      duration_ms: 81.586832
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: fake Admin token denied
    ok 35 - POST /api/rooms/categories: fake Admin token denied
      ---
      duration_ms: 19.949
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Front Desk token denied
    ok 36 - POST /api/rooms/categories: Front Desk token denied
      ---
      duration_ms: 5.133221
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Customer token denied
    ok 37 - POST /api/rooms/categories: Customer token denied
      ---
      duration_ms: 5.604675
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: valid Admin can reach handler
    ok 38 - POST /api/rooms/categories: valid Admin can reach handler
      ---
      duration_ms: 8.110254
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: no token denied before DB access
    ok 39 - POST /api/rooms/seed-defaults: no token denied before DB access
      ---
      duration_ms: 7.401554
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: fake Admin token denied
    ok 40 - POST /api/rooms/seed-defaults: fake Admin token denied
      ---
      duration_ms: 7.368954
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Front Desk token denied
    ok 41 - POST /api/rooms/seed-defaults: Front Desk token denied
      ---
      duration_ms: 10.880923
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Customer token denied
    ok 42 - POST /api/rooms/seed-defaults: Customer token denied
      ---
      duration_ms: 5.272429
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: valid Admin can reach handler
    ok 43 - POST /api/rooms/seed-defaults: valid Admin can reach handler
      ---
      duration_ms: 3.219467
      type: 'test'
      ...
    # Subtest: POST /api/rooms: no token denied before DB access
    ok 44 - POST /api/rooms: no token denied before DB access
      ---
      duration_ms: 4.244327
      type: 'test'
      ...
    # Subtest: POST /api/rooms: fake Admin token denied
    ok 45 - POST /api/rooms: fake Admin token denied
      ---
      duration_ms: 14.261117
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Front Desk token denied
    ok 46 - POST /api/rooms: Front Desk token denied
      ---
      duration_ms: 6.985544
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Customer token denied
    ok 47 - POST /api/rooms: Customer token denied
      ---
      duration_ms: 1.676238
      type: 'test'
      ...
    # Subtest: POST /api/rooms: valid Admin can reach handler
    ok 48 - POST /api/rooms: valid Admin can reach handler
      ---
      duration_ms: 11.268641
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: no token denied before DB access
    ok 49 - PUT /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 3.040168
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: fake Admin token denied
    ok 50 - PUT /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 4.494817
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Front Desk token denied
    ok 51 - PUT /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 3.805962
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Customer token denied
    ok 52 - PUT /api/rooms/7: Customer token denied
      ---
      duration_ms: 2.703727
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: valid Admin can reach handler
    ok 53 - PUT /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 2.731648
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: no token denied before DB access
    ok 54 - DELETE /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 4.928141
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: fake Admin token denied
    ok 55 - DELETE /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 3.718686
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Front Desk token denied
    ok 56 - DELETE /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 4.976044
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Customer token denied
    ok 57 - DELETE /api/rooms/7: Customer token denied
      ---
      duration_ms: 3.547148
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: valid Admin can reach handler
    ok 58 - DELETE /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 2.825279
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: no token denied before DB access
    ok 59 - POST /api/map-markers: no token denied before DB access
      ---
      duration_ms: 2.498686
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: fake Admin token denied
    ok 60 - POST /api/map-markers: fake Admin token denied
      ---
      duration_ms: 2.085498
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Front Desk token denied
    ok 61 - POST /api/map-markers: Front Desk token denied
      ---
      duration_ms: 4.710261
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Customer token denied
    ok 62 - POST /api/map-markers: Customer token denied
      ---
      duration_ms: 6.636392
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: valid Admin can reach handler
    ok 63 - POST /api/map-markers: valid Admin can reach handler
      ---
      duration_ms: 1.691259
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: no token denied before DB access
    ok 64 - PUT /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 2.321452
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: fake Admin token denied
    ok 65 - PUT /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 2.186201
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Front Desk token denied
    ok 66 - PUT /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 2.197566
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Customer token denied
    ok 67 - PUT /api/map-markers/7: Customer token denied
      ---
      duration_ms: 2.147752
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: valid Admin can reach handler
    ok 68 - PUT /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 2.280746
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: no token denied before DB access
    ok 69 - DELETE /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 2.473138
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: fake Admin token denied
    ok 70 - DELETE /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 2.161259
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Front Desk token denied
    ok 71 - DELETE /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 3.100931
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Customer token denied
    ok 72 - DELETE /api/map-markers/7: Customer token denied
      ---
      duration_ms: 4.26355
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: valid Admin can reach handler
    ok 73 - DELETE /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 2.492244
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/categories
    ok 74 - Public browsing stays read-only: GET /api/rooms/categories
      ---
      duration_ms: 3.080238
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms
    ok 75 - Public browsing stays read-only: GET /api/rooms
      ---
      duration_ms: 1.60706
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/available
    ok 76 - Public browsing stays read-only: GET /api/rooms/available
      ---
      duration_ms: 1.334711
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/7
    ok 77 - Public browsing stays read-only: GET /api/rooms/7
      ---
      duration_ms: 1.628357
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/map-markers
    ok 78 - Public browsing stays read-only: GET /api/map-markers
      ---
      duration_ms: 1.943909
      type: 'test'
      ...
    # Subtest: Admin token cannot bypass current Front Desk database role
    ok 79 - Admin token cannot bypass current Front Desk database role
      ---
      duration_ms: 4.063199
      type: 'test'
      ...
    # Subtest: Disabled Admin token cannot modify Map Editor data
    ok 80 - Disabled Admin token cannot modify Map Editor data
      ---
      duration_ms: 2.277672
      type: 'test'
      ...
    # Subtest: Unverified Admin token cannot change accommodation prices
    ok 81 - Unverified Admin token cannot change accommodation prices
      ---
      duration_ms: 4.809017
      type: 'test'
      ...
    # Subtest: Admin Accommodation UI sends bearer token on mutations
    ok 82 - Admin Accommodation UI sends bearer token on mutations
      ---
      duration_ms: 1.31634
      type: 'test'
      ...
    # Subtest: Admin Map Editor UI sends bearer token on mutations
    ok 83 - Admin Map Editor UI sends bearer token on mutations
      ---
      duration_ms: 0.817909
      type: 'test'
      ...
    # Subtest: Seed route permits only signed Admin with explicit test opt-in, never defaultdb
    ok 84 - Seed route permits only signed Admin with explicit test opt-in, never defaultdb
      ---
      duration_ms: 6.19307
      type: 'test'
      ...
    # Subtest: UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
    ok 85 - UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
      ---
      duration_ms: 2.045357
      type: 'test'
      ...
    # Subtest: UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
    ok 86 - UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
      ---
      duration_ms: 1.675158
      type: 'test'
      ...
    # Subtest: UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
    ok 87 - UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
      ---
      duration_ms: 1.19133
      type: 'test'
      ...
    # Subtest: UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
    ok 88 - UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
      ---
      duration_ms: 0.415151
      type: 'test'
      ...
    # Subtest: UI-134E all seven active Admin pages use scoped loading helper and valid scripts
    ok 89 - UI-134E all seven active Admin pages use scoped loading helper and valid scripts
      ---
      duration_ms: 4.867973
      type: 'test'
      ...
    # Subtest: map and marker layer use the same scrollable mobile viewport
    ok 90 - map and marker layer use the same scrollable mobile viewport
      ---
      duration_ms: 0.59402
      type: 'test'
      ...
    # Subtest: mobile screen scrolls enlarged map horizontally instead of shrinking markers
    ok 91 - mobile screen scrolls enlarged map horizontally instead of shrinking markers
      ---
      duration_ms: 0.194631
      type: 'test'
      ...
    # Subtest: existing percentage calculation remains correct when canvas scrolls
    ok 92 - existing percentage calculation remains correct when canvas scrolls
      ---
      duration_ms: 0.860793
      type: 'test'
      ...
    # Subtest: UI-148 Manage Map is collapsed by default, retains controls and visible status
    ok 93 - UI-148 Manage Map is collapsed by default, retains controls and visible status
      ---
      duration_ms: 1.005631
      type: 'test'
      ...
    # Subtest: UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
    ok 94 - UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
      ---
      duration_ms: 0.386029
      type: 'test'
      ...
    # Subtest: UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
    ok 95 - UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
      ---
      duration_ms: 1.337227
      type: 'test'
      ...
    # Subtest: UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
    ok 96 - UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
      ---
      duration_ms: 1.297714
      type: 'test'
      ...
    # Subtest: UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
    ok 97 - UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
      ---
      duration_ms: 0.207845
      type: 'test'
      ...
    # Subtest: UI-148C coordinate inputs and list labels are removed; movement remains available
    ok 98 - UI-148C coordinate inputs and list labels are removed; movement remains available
      ---
      duration_ms: 0.386142
      type: 'test'
      ...
    # Subtest: UI-148C marker movement clamps values, obeys locks and preserves non-position edits
    ok 99 - UI-148C marker movement clamps values, obeys locks and preserves non-position edits
      ---
      duration_ms: 1.033422
      type: 'test'
      ...
    # Subtest: QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
    ok 100 - QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
      ---
      duration_ms: 8.240729
      type: 'test'
      ...
    # Subtest: all Admin navbar pages load mobile navigation and a valid favicon path
    ok 101 - all Admin navbar pages load mobile navigation and a valid favicon path
      ---
      duration_ms: 2.834465
      type: 'test'
      ...
    # Subtest: responsive CSS makes the mobile toggle and open menu visible
    ok 102 - responsive CSS makes the mobile toggle and open menu visible
      ---
      duration_ms: 0.312535
      type: 'test'
      ...
    # Subtest: mobile menu supports open, Escape, link selection and desktop reset
    ok 103 - mobile menu supports open, Escape, link selection and desktop reset
      ---
      duration_ms: 3.224982
      type: 'test'
      ...
    # Subtest: Seven Admin-only pages load the same theme last and opt in via body class
    ok 104 - Seven Admin-only pages load the same theme last and opt in via body class
      ---
      duration_ms: 1.163836
      type: 'test'
      ...
    # Subtest: Shared Front Desk pages and Admin redirects are not visually modified
    ok 105 - Shared Front Desk pages and Admin redirects are not visually modified
      ---
      duration_ms: 0.890576
      type: 'test'
      ...
    # Subtest: Muted Admin palette uses Manager navy/teal colors and neutral cards
    ok 106 - Muted Admin palette uses Manager navy/teal colors and neutral cards
      ---
      duration_ms: 0.21364
      type: 'test'
      ...
    # Subtest: Screen-only, scoped stylesheet never changes printed reports or booking logic
    ok 107 - Screen-only, scoped stylesheet never changes printed reports or booking logic
      ---
      duration_ms: 0.227138
      type: 'test'
      ...
    # Subtest: Theme does not remove Admin operational and financial controls
    ok 108 - Theme does not remove Admin operational and financial controls
      ---
      duration_ms: 0.203132
      type: 'test'
      ...
    # Subtest: /api/bookings: missing token cannot cancel
    ok 109 - /api/bookings: missing token cannot cancel
      ---
      duration_ms: 75.130786
      type: 'test'
      ...
    # Subtest: /api/bookings: fake token cannot cancel
    ok 110 - /api/bookings: fake token cannot cancel
      ---
      duration_ms: 6.318839
      type: 'test'
      ...
    # Subtest: /api/bookings: Front Desk token cannot cancel
    ok 111 - /api/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 9.1447
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current frontdesk role
    ok 112 - /api/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 8.460863
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current staff role
    ok 113 - /api/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 5.618909
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current manager role
    ok 114 - /api/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 5.11115
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current owner role
    ok 115 - /api/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 5.00044
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current housekeeping role
    ok 116 - /api/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 2.530002
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current customer role
    ok 117 - /api/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 11.998346
      type: 'test'
      ...
    # Subtest: /api/bookings: disabled Admin is blocked
    ok 118 - /api/bookings: disabled Admin is blocked
      ---
      duration_ms: 3.363809
      type: 'test'
      ...
    # Subtest: /api/bookings: unverified Admin is blocked
    ok 119 - /api/bookings: unverified Admin is blocked
      ---
      duration_ms: 6.383644
      type: 'test'
      ...
    # Subtest: /api/bookings: direct completion is blocked before reading a reservation
    ok 120 - /api/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 9.652873
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to pending
    ok 121 - /api/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 2.460162
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to approved
    ok 122 - /api/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 6.116605
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to rejected
    ok 123 - /api/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 3.296351
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to cancelled
    ok 124 - /api/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 4.943084
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 103 cannot be reopened
    ok 125 - /api/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 1.819297
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 104 cannot be reopened
    ok 126 - /api/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 1.817805
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 105 cannot be reopened
    ok 127 - /api/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 1.767833
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 128 - /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 19.585006
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 129 - /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 2.792699
      type: 'test'
      ...
    # Subtest: /api/bookings: expired or missing cancellation schedule cannot change reservation
    ok 130 - /api/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 3.987907
      type: 'test'
      ...
    # Subtest: /api/bookings: retrying an unchanged pre-check-in status does not write
    ok 131 - /api/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 1.670954
      type: 'test'
      ...
    # Subtest: /api/bookings: invalid IDs and status are rejected without reservation writes
    ok 132 - /api/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 10.142455
      type: 'test'
      ...
    # Subtest: /api/bookings: missing reservation returns 404
    ok 133 - /api/bookings: missing reservation returns 404
      ---
      duration_ms: 2.207421
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent check-in cannot be overwritten
    ok 134 - /api/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 2.820721
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent completion cannot be overwritten
    ok 135 - /api/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 2.23798
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing token cannot cancel
    ok 136 - /api/admin/bookings: missing token cannot cancel
      ---
      duration_ms: 2.233718
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: fake token cannot cancel
    ok 137 - /api/admin/bookings: fake token cannot cancel
      ---
      duration_ms: 1.671914
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: Front Desk token cannot cancel
    ok 138 - /api/admin/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 1.646258
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current frontdesk role
    ok 139 - /api/admin/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 1.924197
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current staff role
    ok 140 - /api/admin/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 1.666534
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current manager role
    ok 141 - /api/admin/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 1.566384
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current owner role
    ok 142 - /api/admin/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 1.39972
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current housekeeping role
    ok 143 - /api/admin/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 1.531415
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current customer role
    ok 144 - /api/admin/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 2.15146
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: disabled Admin is blocked
    ok 145 - /api/admin/bookings: disabled Admin is blocked
      ---
      duration_ms: 1.570521
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: unverified Admin is blocked
    ok 146 - /api/admin/bookings: unverified Admin is blocked
      ---
      duration_ms: 1.810606
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: direct completion is blocked before reading a reservation
    ok 147 - /api/admin/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 1.648356
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to pending
    ok 148 - /api/admin/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 5.490259
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to approved
    ok 149 - /api/admin/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 1.638974
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to rejected
    ok 150 - /api/admin/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 2.091886
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to cancelled
    ok 151 - /api/admin/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 1.62077
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 103 cannot be reopened
    ok 152 - /api/admin/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 1.596793
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 104 cannot be reopened
    ok 153 - /api/admin/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 1.735587
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 105 cannot be reopened
    ok 154 - /api/admin/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 1.64053
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 155 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 1.929658
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 156 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 1.881281
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
    ok 157 - /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 3.625739
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: retrying an unchanged pre-check-in status does not write
    ok 158 - /api/admin/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 1.655482
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: invalid IDs and status are rejected without reservation writes
    ok 159 - /api/admin/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 7.208123
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing reservation returns 404
    ok 160 - /api/admin/bookings: missing reservation returns 404
      ---
      duration_ms: 2.05299
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent check-in cannot be overwritten
    ok 161 - /api/admin/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 2.448741
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent completion cannot be overwritten
    ok 162 - /api/admin/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 1.858392
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: missing caller cannot write payment state
    ok 163 - legacy payment 101/mark-paid: missing caller cannot write payment state
      ---
      duration_ms: 1.741906
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: fake caller cannot write payment state
    ok 164 - legacy payment 101/mark-paid: fake caller cannot write payment state
      ---
      duration_ms: 1.56219
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Front Desk caller cannot write payment state
    ok 165 - legacy payment 101/mark-paid: Front Desk caller cannot write payment state
      ---
      duration_ms: 4.609792
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Admin caller cannot write payment state
    ok 166 - legacy payment 101/mark-paid: Admin caller cannot write payment state
      ---
      duration_ms: 2.477207
      type: 'test'
      ...
    # Subtest: legacy payment 101: missing caller cannot write payment state
    ok 167 - legacy payment 101: missing caller cannot write payment state
      ---
      duration_ms: 3.398476
      type: 'test'
      ...
    # Subtest: legacy payment 101: fake caller cannot write payment state
    ok 168 - legacy payment 101: fake caller cannot write payment state
      ---
      duration_ms: 1.575672
      type: 'test'
      ...
    # Subtest: legacy payment 101: Front Desk caller cannot write payment state
    ok 169 - legacy payment 101: Front Desk caller cannot write payment state
      ---
      duration_ms: 1.563093
      type: 'test'
      ...
    # Subtest: legacy payment 101: Admin caller cannot write payment state
    ok 170 - legacy payment 101: Admin caller cannot write payment state
      ---
      duration_ms: 1.633318
      type: 'test'
      ...
    # Subtest: UI-77 six overview cards preserve every existing metric ID once
    ok 171 - UI-77 six overview cards preserve every existing metric ID once
      ---
      duration_ms: 1.091857
      type: 'test'
      ...
    # Subtest: UI-77 existing counters and revenue remain intact while daily sources combine
    ok 172 - UI-77 existing counters and revenue remain intact while daily sources combine
      ---
      duration_ms: 2.628896
      type: 'test'
      ...
    # Subtest: UI-77 dashboard responsive grid has three, two, and one columns
    ok 173 - UI-77 dashboard responsive grid has three, two, and one columns
      ---
      duration_ms: 0.282429
      type: 'test'
      ...
    # Subtest: UI-156B2 five status options group unsuccessful reservations without changing records
    ok 174 - UI-156B2 five status options group unsuccessful reservations without changing records
      ---
      duration_ms: 2.910336
      type: 'test'
      ...
    # Subtest: Admin password disclosure begins hidden and preserves signed password API
    ok 175 - Admin password disclosure begins hidden and preserves signed password API
      ---
      duration_ms: 1.077702
      type: 'test'
      ...
    # Subtest: Open, close, reset passwords and prevent collapse during submission
    ok 176 - Open, close, reset passwords and prevent collapse during submission
      ---
      duration_ms: 1.437017
      type: 'test'
      ...
    # Subtest: Admin receipt offers distinct thermal and A4 controls
    ok 177 - Admin receipt offers distinct thermal and A4 controls
      ---
      duration_ms: 0.988871
      type: 'test'
      ...
    # Subtest: A4 print stylesheet names A4 paper and retains thermal CSS
    ok 178 - A4 print stylesheet names A4 paper and retains thermal CSS
      ---
      duration_ms: 0.322762
      type: 'test'
      ...
    # Subtest: printer controls choose a mode and return to normal after preview
    ok 179 - printer controls choose a mode and return to normal after preview
      ---
      duration_ms: 1.394203
      type: 'test'
      ...
    # Subtest: Admin receipt HTML includes the preview container and stylesheet
    ok 180 - Admin receipt HTML includes the preview container and stylesheet
      ---
      duration_ms: 1.089111
      type: 'test'
      ...
    # Subtest: Admin CSS overrides legacy hidden \#thermalReceipt rule
    ok 181 - Admin CSS overrides legacy hidden \#thermalReceipt rule
      ---
      duration_ms: 0.278273
      type: 'test'
      ...
    # Subtest: Admin receipt retains 80mm preview and print layout
    ok 182 - Admin receipt retains 80mm preview and print layout
      ---
      duration_ms: 0.287165
      type: 'test'
      ...
    # Subtest: Admin receipt loader renders content or a visible error
    ok 183 - Admin receipt loader renders content or a visible error
      ---
      duration_ms: 0.226353
      type: 'test'
      ...
    # Subtest: Bar charts hide the misleading single-swatch legend
    ok 184 - Bar charts hide the misleading single-swatch legend
      ---
      duration_ms: 1.743481
      type: 'test'
      ...
    # Subtest: Most-booked accommodation displays whole-number count ticks
    ok 185 - Most-booked accommodation displays whole-number count ticks
      ---
      duration_ms: 1.010738
      type: 'test'
      ...
    # Subtest: UI-81 reports retain both paid-charge figures in one card, not the three removed cards
    ok 186 - UI-81 reports retain both paid-charge figures in one card, not the three removed cards
      ---
      duration_ms: 1.0348
      type: 'test'
      ...
    # Subtest: UI-34 reports retain paid charges, accurate caveat and balanced print layout
    ok 187 - UI-34 reports retain paid charges, accurate caveat and balanced print layout
      ---
      duration_ms: 0.380622
      type: 'test'
      ...
    # Subtest: UI-34 walk-in preview shows full accommodation payment and NO 50% card
    ok 188 - UI-34 walk-in preview shows full accommodation payment and NO 50% card
      ---
      duration_ms: 16.595904
      type: 'test'
      ...
    # Subtest: UI-34 Facebook manual reservation still previews a 50% minimum payment
    ok 189 - UI-34 Facebook manual reservation still previews a 50% minimum payment
      ---
      duration_ms: 1.118621
      type: 'test'
      ...
    # Subtest: UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
    ok 190 - UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
      ---
      duration_ms: 0.35959
      type: 'test'
      ...
    # Subtest: Invalid report dates rejected without any query
    ok 191 - Invalid report dates rejected without any query
      ---
      duration_ms: 1.386393
      type: 'test'
      ...
    # Subtest: Only paid charges are read, using bounded inclusive date range
    ok 192 - Only paid charges are read, using bounded inclusive date range
      ---
      duration_ms: 1.166417
      type: 'test'
      ...
    # Subtest: The report endpoint is signed Admin-only
    ok 193 - The report endpoint is signed Admin-only
      ---
      duration_ms: 0.123842
      type: 'test'
      ...
    # Subtest: October receipt reconciles to ₱5850 after extra-bed overlap
    ok 194 - October receipt reconciles to ₱5850 after extra-bed overlap
      ---
      duration_ms: 0.33903
      type: 'test'
      ...
    # Subtest: Extra-bed not in legacy window is NOT deducted
    ok 195 - Extra-bed not in legacy window is NOT deducted
      ---
      duration_ms: 0.132141
      type: 'test'
      ...
    # Subtest: Paid charges may occur even when booking is outside reservation list
    ok 196 - Paid charges may occur even when booking is outside reservation list
      ---
      duration_ms: 0.096257
      type: 'test'
      ...
    # Subtest: The report makes all financial sources visible as estimates
    ok 197 - The report makes all financial sources visible as estimates
      ---
      duration_ms: 0.296543
      type: 'test'
      ...
    # Subtest: Dated entrance refunds and corrections are returned without guest details
    ok 198 - Dated entrance refunds and corrections are returned without guest details
      ---
      duration_ms: 0.322457
      type: 'test'
      ...
    # Subtest: Separate displayed estimates preserve base and paid-charge overlap; dated refunds reconcile independently
    ok 199 - Separate displayed estimates preserve base and paid-charge overlap; dated refunds reconcile independently
      ---
      duration_ms: 1.546381
      type: 'test'
      ...
    # Subtest: Without verified refund totals the UI must not show net collections
    ok 200 - Without verified refund totals the UI must not show net collections
      ---
      duration_ms: 0.413714
      type: 'test'
