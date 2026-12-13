# Isolated System Regression — testing branch

Source commit: 4dc01bd509dcbe696c7334eedd7cee38cc388da5
Exit code: 1

Discovered ordinary test files: 198
Network isolated (loopback only); real database integration and standalone smoke tools excluded.

---
Summary:
      duration_ms: 0.765439
      type: 'test'
      ...
    1..1886
    # tests 1886
    # suites 0
    # pass 1884
    # fail 2
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 8882.654217

Failed subtests (if any):
    not ok 1336 - UI-143C all five operational pages retain original IDs and script dependencies
      ---
      duration_ms: 3.609615
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/frontdesk-compact-ui143c.test.js:294:1'
      failureType: 'testCodeFailure'
      error: |-
        frontdeskHTML/frontdeskReservations.html
        + actual - expected
        
          [
            '../sharedJS/frontdesk-theme-toggle.js?v=20261205-ui153',
            '../sharedJS/toast.js',
            '../sharedJS/api-config.js?v=20261126-auth101',
            '../sharedJS/customer-booking-note-ui90.js?v=20261125-ui90',
        +   '../sharedJS/frontdesk-cancellation-rev01.js?v=20261213-rev12',
        -   '../sharedJS/frontdesk-cancellation-rev01.js?v=20261210-rev01',
            '../sharedJS/frontdesk-action-loading-ui134f.js?v=20261130-ui134f',
            '../frontdeskJS/frontdeskReservations.js?v=20261130-ui134f',
            '../frontdeskJS/frontdeskReservationReceiptActions.js',
            '../sharedJS/logout-confirm.js?v=20261126-auth98'
          ]
        
    --
    not ok 1756 - UI-143D six role pages retain every original ID, script and stylesheet in order
      ---
      duration_ms: 4.018997
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/operations-compact-ui143d.test.js:237:1'
      failureType: 'testCodeFailure'
      error: |-
        managerHTML/managerReservations.html
        + actual - expected
        
          [
            '../sharedJS/api-config.js?v=20261126-auth101',
            '../sharedJS/customer-booking-note-ui90.js?v=20261125-ui90',
        +   '../sharedJS/frontdesk-cancellation-rev01.js?v=20261213-rev12',
        -   '../sharedJS/frontdesk-cancellation-rev01.js?v=20261210-rev01',
            '../sharedJS/action-confirm.js?v=20261130-ui140b3',
            '../sharedJS/manager-loading-ui134g.js?v=20261130-ui134g',
            '../managerJS/managerReservations.js?v=20261130-ui134g',
            '../sharedJS/logout-confirm.js?v=20261126-auth98'
          ]
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'

First 1200 lines of TAP output (full output in workflow artifact):
    TAP version 13
    # Subtest: UI-134B canonical static paths resolve case and spelling on Vercel
    ok 1 - UI-134B canonical static paths resolve case and spelling on Vercel
      ---
      duration_ms: 3.393277
      type: 'test'
      ...
    # Subtest: UI-134B local frontend prefix, backend media and blob previews are preserved
    ok 2 - UI-134B local frontend prefix, backend media and blob previews are preserved
      ---
      duration_ms: 1.154974
      type: 'test'
      ...
    # Subtest: UI-134B spinner clears on load, error, timeout and cached image
    ok 3 - UI-134B spinner clears on load, error, timeout and cached image
      ---
      duration_ms: 2.618406
      type: 'test'
      ...
    # Subtest: UI-134B every manifest path exists with exact case
    ok 4 - UI-134B every manifest path exists with exact case
      ---
      duration_ms: 2.733736
      type: 'test'
      ...
    # Subtest: UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
    ok 5 - UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
      ---
      duration_ms: 0.960761
      type: 'test'
      ...
    # Subtest: accepts valid JPEG, PNG, WebP signatures
    ok 6 - accepts valid JPEG, PNG, WebP signatures
      ---
      duration_ms: 1.084185
      type: 'test'
      ...
    # Subtest: rejects scripts, renamed files and arbitrary bytes
    ok 7 - rejects scripts, renamed files and arbitrary bytes
      ---
      duration_ms: 0.173861
      type: 'test'
      ...
    # Subtest: prevents malformed media identifiers
    ok 8 - prevents malformed media identifiers
      ---
      duration_ms: 0.216179
      type: 'test'
      ...
    # Subtest: enforces bounded photo size
    ok 9 - enforces bounded photo size
      ---
      duration_ms: 0.096055
      type: 'test'
      ...
    # Subtest: UI-140B Admin staff and map actions use shared confirmation before write
    ok 10 - UI-140B Admin staff and map actions use shared confirmation before write
      ---
      duration_ms: 2.950646
      type: 'test'
      ...
    # Subtest: UI-140B confirmation executes callback once, locks controls, and does not replay failures
    ok 11 - UI-140B confirmation executes callback once, locks controls, and does not replay failures
      ---
      duration_ms: 4.183586
      type: 'test'
      ...
    # Subtest: UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
    ok 12 - UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
      ---
      duration_ms: 7.754947
      type: 'test'
      ...
    # Subtest: UI-140B3 active financial and housekeeping actions use the shared confirmation
    ok 13 - UI-140B3 active financial and housekeeping actions use the shared confirmation
      ---
      duration_ms: 20.913692
      type: 'test'
      ...
    # Subtest: UI156C3 removed seed UI while accommodation deletion still requires confirmation
    ok 14 - UI156C3 removed seed UI while accommodation deletion still requires confirmation
      ---
      duration_ms: 0.853026
      type: 'test'
      ...
    # Subtest: UI156C3 normal Admin UI exposes no seed button or browser write action
    ok 15 - UI156C3 normal Admin UI exposes no seed button or browser write action
      ---
      duration_ms: 1.893647
      type: 'test'
      ...
    # Subtest: UI156C3 seeding is denied by default and blocked on production even with opt-in
    ok 16 - UI156C3 seeding is denied by default and blocked on production even with opt-in
      ---
      duration_ms: 3.059832
      type: 'test'
      ...
    # Subtest: UI156C3 only explicitly enabled designated test schema can seed
    ok 17 - UI156C3 only explicitly enabled designated test schema can seed
      ---
      duration_ms: 0.21917
      type: 'test'
      ...
    # Subtest: allows approved future reservation to be cancelled by Admin
    ok 18 - allows approved future reservation to be cancelled by Admin
      ---
      duration_ms: 1.855237
      type: 'test'
      ...
    # Subtest: rejects cancellation after scheduled check-in time
    ok 19 - rejects cancellation after scheduled check-in time
      ---
      duration_ms: 0.621007
      type: 'test'
      ...
    # Subtest: rejects cancellation exactly at check-in start
    ok 20 - rejects cancellation exactly at check-in start
      ---
      duration_ms: 1.734178
      type: 'test'
      ...
    # Subtest: rejects cancellation of a previously checked-in stay
    ok 21 - rejects cancellation of a previously checked-in stay
      ---
      duration_ms: 0.265645
      type: 'test'
      ...
    # Subtest: rejects cancellation when any accommodation item has invalid schedule
    ok 22 - rejects cancellation when any accommodation item has invalid schedule
      ---
      duration_ms: 0.39779
      type: 'test'
      ...
    # Subtest: rejects cancellation for completed or No-Show records
    ok 23 - rejects cancellation for completed or No-Show records
      ---
      duration_ms: 0.276435
      type: 'test'
      ...
    # Subtest: Admin UI hides cancellation after first check-in and retains No-Show option
    ok 24 - Admin UI hides cancellation after first check-in and retains No-Show option
      ---
      duration_ms: 0.674576
      type: 'test'
      ...
    # Subtest: Booking availability gives different explanations for booked vs ended
    ok 25 - Booking availability gives different explanations for booked vs ended
      ---
      duration_ms: 0.917044
      type: 'test'
      ...
    # Subtest: UI-143B compact styling is scoped to five active Admin pages and screen only
    ok 26 - UI-143B compact styling is scoped to five active Admin pages and screen only
      ---
      duration_ms: 4.296759
      type: 'test'
      ...
    # Subtest: UI-143B retains form controls and existing access boundaries
    ok 27 - UI-143B retains form controls and existing access boundaries
      ---
      duration_ms: 4.045969
      type: 'test'
      ...
    # Subtest: Admin dashboard navigation uses the approved Dashboard label without changing routes or access attributes
    ok 28 - Admin dashboard navigation uses the approved Dashboard label without changing routes or access attributes
      ---
      duration_ms: 2.47561
      type: 'test'
      ...
    # Subtest: default Manila month-to-date counts only reservations created in selected period
    ok 29 - default Manila month-to-date counts only reservations created in selected period
      ---
      duration_ms: 48.678933
      type: 'test'
      ...
    # Subtest: custom range and reset preserve live counters and all reservation records
    ok 30 - custom range and reset preserve live counters and all reservation records
      ---
      duration_ms: 6.597046
      type: 'test'
      ...
    # Subtest: period controls and overview donut alignment are scoped without affecting print
    ok 31 - period controls and overview donut alignment are scoped without affecting print
      ---
      duration_ms: 0.427561
      type: 'test'
      ...
    # Subtest: dashboard date range starts collapsed, opens on demand and closes after valid apply/reset
    ok 32 - dashboard date range starts collapsed, opens on demand and closes after valid apply/reset
      ---
      duration_ms: 5.877666
      type: 'test'
      ...
    # Subtest: UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
    ok 33 - UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
      ---
      duration_ms: 4.807678
      type: 'test'
      ...
    # Subtest: UI-145 shared donut totals, percentages, exact peso values and reduced motion
    ok 34 - UI-145 shared donut totals, percentages, exact peso values and reduced motion
      ---
      duration_ms: 31.937302
      type: 'test'
      ...
    # Subtest: UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
    ok 35 - UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
      ---
      duration_ms: 3.190268
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: no token denied before DB access
    ok 36 - POST /api/rooms/categories: no token denied before DB access
      ---
      duration_ms: 111.668925
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: fake Admin token denied
    ok 37 - POST /api/rooms/categories: fake Admin token denied
      ---
      duration_ms: 9.187934
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Front Desk token denied
    ok 38 - POST /api/rooms/categories: Front Desk token denied
      ---
      duration_ms: 20.776621
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Customer token denied
    ok 39 - POST /api/rooms/categories: Customer token denied
      ---
      duration_ms: 16.267228
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: valid Admin can reach handler
    ok 40 - POST /api/rooms/categories: valid Admin can reach handler
      ---
      duration_ms: 15.701726
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: no token denied before DB access
    ok 41 - POST /api/rooms/seed-defaults: no token denied before DB access
      ---
      duration_ms: 5.143155
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: fake Admin token denied
    ok 42 - POST /api/rooms/seed-defaults: fake Admin token denied
      ---
      duration_ms: 4.295163
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Front Desk token denied
    ok 43 - POST /api/rooms/seed-defaults: Front Desk token denied
      ---
      duration_ms: 7.864207
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Customer token denied
    ok 44 - POST /api/rooms/seed-defaults: Customer token denied
      ---
      duration_ms: 6.53568
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: valid Admin can reach handler
    ok 45 - POST /api/rooms/seed-defaults: valid Admin can reach handler
      ---
      duration_ms: 4.755058
      type: 'test'
      ...
    # Subtest: POST /api/rooms: no token denied before DB access
    ok 46 - POST /api/rooms: no token denied before DB access
      ---
      duration_ms: 3.217501
      type: 'test'
      ...
    # Subtest: POST /api/rooms: fake Admin token denied
    ok 47 - POST /api/rooms: fake Admin token denied
      ---
      duration_ms: 8.412423
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Front Desk token denied
    ok 48 - POST /api/rooms: Front Desk token denied
      ---
      duration_ms: 6.514892
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Customer token denied
    ok 49 - POST /api/rooms: Customer token denied
      ---
      duration_ms: 6.249195
      type: 'test'
      ...
    # Subtest: POST /api/rooms: valid Admin can reach handler
    ok 50 - POST /api/rooms: valid Admin can reach handler
      ---
      duration_ms: 6.175759
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: no token denied before DB access
    ok 51 - PUT /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 5.208379
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: fake Admin token denied
    ok 52 - PUT /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 7.537497
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Front Desk token denied
    ok 53 - PUT /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 4.110252
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Customer token denied
    ok 54 - PUT /api/rooms/7: Customer token denied
      ---
      duration_ms: 11.931657
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: valid Admin can reach handler
    ok 55 - PUT /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 4.67669
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: no token denied before DB access
    ok 56 - DELETE /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 9.516527
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: fake Admin token denied
    ok 57 - DELETE /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 7.169142
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Front Desk token denied
    ok 58 - DELETE /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 7.66839
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Customer token denied
    ok 59 - DELETE /api/rooms/7: Customer token denied
      ---
      duration_ms: 4.995153
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: valid Admin can reach handler
    ok 60 - DELETE /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 8.041179
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: no token denied before DB access
    ok 61 - POST /api/map-markers: no token denied before DB access
      ---
      duration_ms: 6.581535
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: fake Admin token denied
    ok 62 - POST /api/map-markers: fake Admin token denied
      ---
      duration_ms: 3.883922
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Front Desk token denied
    ok 63 - POST /api/map-markers: Front Desk token denied
      ---
      duration_ms: 2.821654
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Customer token denied
    ok 64 - POST /api/map-markers: Customer token denied
      ---
      duration_ms: 5.298935
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: valid Admin can reach handler
    ok 65 - POST /api/map-markers: valid Admin can reach handler
      ---
      duration_ms: 2.141575
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: no token denied before DB access
    ok 66 - PUT /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 1.873596
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: fake Admin token denied
    ok 67 - PUT /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 2.132975
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Front Desk token denied
    ok 68 - PUT /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 2.182207
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Customer token denied
    ok 69 - PUT /api/map-markers/7: Customer token denied
      ---
      duration_ms: 1.862707
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: valid Admin can reach handler
    ok 70 - PUT /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 1.92476
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: no token denied before DB access
    ok 71 - DELETE /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 2.085817
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: fake Admin token denied
    ok 72 - DELETE /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 2.179285
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Front Desk token denied
    ok 73 - DELETE /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 2.721932
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Customer token denied
    ok 74 - DELETE /api/map-markers/7: Customer token denied
      ---
      duration_ms: 2.873801
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: valid Admin can reach handler
    ok 75 - DELETE /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 3.292634
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/categories
    ok 76 - Public browsing stays read-only: GET /api/rooms/categories
      ---
      duration_ms: 2.406922
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms
    ok 77 - Public browsing stays read-only: GET /api/rooms
      ---
      duration_ms: 2.035533
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/available
    ok 78 - Public browsing stays read-only: GET /api/rooms/available
      ---
      duration_ms: 1.45787
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/7
    ok 79 - Public browsing stays read-only: GET /api/rooms/7
      ---
      duration_ms: 1.505074
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/map-markers
    ok 80 - Public browsing stays read-only: GET /api/map-markers
      ---
      duration_ms: 1.474923
      type: 'test'
      ...
    # Subtest: Admin token cannot bypass current Front Desk database role
    ok 81 - Admin token cannot bypass current Front Desk database role
      ---
      duration_ms: 4.615708
      type: 'test'
      ...
    # Subtest: Disabled Admin token cannot modify Map Editor data
    ok 82 - Disabled Admin token cannot modify Map Editor data
      ---
      duration_ms: 3.75922
      type: 'test'
      ...
    # Subtest: Unverified Admin token cannot change accommodation prices
    ok 83 - Unverified Admin token cannot change accommodation prices
      ---
      duration_ms: 3.019405
      type: 'test'
      ...
    # Subtest: Admin Accommodation UI sends bearer token on mutations
    ok 84 - Admin Accommodation UI sends bearer token on mutations
      ---
      duration_ms: 2.481183
      type: 'test'
      ...
    # Subtest: Admin Map Editor UI sends bearer token on mutations
    ok 85 - Admin Map Editor UI sends bearer token on mutations
      ---
      duration_ms: 1.097988
      type: 'test'
      ...
    # Subtest: Seed route permits only signed Admin with explicit test opt-in, never defaultdb
    ok 86 - Seed route permits only signed Admin with explicit test opt-in, never defaultdb
      ---
      duration_ms: 13.038448
      type: 'test'
      ...
    # Subtest: UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
    ok 87 - UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
      ---
      duration_ms: 3.047904
      type: 'test'
      ...
    # Subtest: UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
    ok 88 - UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
      ---
      duration_ms: 2.434845
      type: 'test'
      ...
    # Subtest: UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
    ok 89 - UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
      ---
      duration_ms: 3.995932
      type: 'test'
      ...
    # Subtest: UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
    ok 90 - UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
      ---
      duration_ms: 0.634778
      type: 'test'
      ...
    # Subtest: UI-134E all seven active Admin pages use scoped loading helper and valid scripts
    ok 91 - UI-134E all seven active Admin pages use scoped loading helper and valid scripts
      ---
      duration_ms: 11.458204
      type: 'test'
      ...
    # Subtest: map and marker layer use the same scrollable mobile viewport
    ok 92 - map and marker layer use the same scrollable mobile viewport
      ---
      duration_ms: 1.332281
      type: 'test'
      ...
    # Subtest: mobile screen scrolls enlarged map horizontally instead of shrinking markers
    ok 93 - mobile screen scrolls enlarged map horizontally instead of shrinking markers
      ---
      duration_ms: 0.490042
      type: 'test'
      ...
    # Subtest: existing percentage calculation remains correct when canvas scrolls
    ok 94 - existing percentage calculation remains correct when canvas scrolls
      ---
      duration_ms: 1.771069
      type: 'test'
      ...
    # Subtest: UI-148 Manage Map is collapsed by default, retains controls and visible status
    ok 95 - UI-148 Manage Map is collapsed by default, retains controls and visible status
      ---
      duration_ms: 1.519865
      type: 'test'
      ...
    # Subtest: UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
    ok 96 - UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
      ---
      duration_ms: 0.619505
      type: 'test'
      ...
    # Subtest: UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
    ok 97 - UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
      ---
      duration_ms: 1.987383
      type: 'test'
      ...
    # Subtest: UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
    ok 98 - UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
      ---
      duration_ms: 1.931016
      type: 'test'
      ...
    # Subtest: UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
    ok 99 - UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
      ---
      duration_ms: 0.28263
      type: 'test'
      ...
    # Subtest: UI-148C coordinate inputs and list labels are removed; movement remains available
    ok 100 - UI-148C coordinate inputs and list labels are removed; movement remains available
      ---
      duration_ms: 0.609888
      type: 'test'
      ...
    # Subtest: UI-148C marker movement clamps values, obeys locks and preserves non-position edits
    ok 101 - UI-148C marker movement clamps values, obeys locks and preserves non-position edits
      ---
      duration_ms: 1.721003
      type: 'test'
      ...
    # Subtest: QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
    ok 102 - QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
      ---
      duration_ms: 12.792345
      type: 'test'
      ...
    # Subtest: all Admin navbar pages load mobile navigation and a valid favicon path
    ok 103 - all Admin navbar pages load mobile navigation and a valid favicon path
      ---
      duration_ms: 3.465189
      type: 'test'
      ...
    # Subtest: responsive CSS makes the mobile toggle and open menu visible
    ok 104 - responsive CSS makes the mobile toggle and open menu visible
      ---
      duration_ms: 0.402308
      type: 'test'
      ...
    # Subtest: mobile menu supports open, Escape, link selection and desktop reset
    ok 105 - mobile menu supports open, Escape, link selection and desktop reset
      ---
      duration_ms: 2.071736
      type: 'test'
      ...
    # Subtest: Seven Admin-only pages load the same theme last and opt in via body class
    ok 106 - Seven Admin-only pages load the same theme last and opt in via body class
      ---
      duration_ms: 2.617123
      type: 'test'
      ...
    # Subtest: Shared Front Desk pages and Admin redirects are not visually modified
    ok 107 - Shared Front Desk pages and Admin redirects are not visually modified
      ---
      duration_ms: 1.836351
      type: 'test'
      ...
    # Subtest: Muted Admin palette uses Manager navy/teal colors and neutral cards
    ok 108 - Muted Admin palette uses Manager navy/teal colors and neutral cards
      ---
      duration_ms: 0.382259
      type: 'test'
      ...
    # Subtest: Screen-only, scoped stylesheet never changes printed reports or booking logic
    ok 109 - Screen-only, scoped stylesheet never changes printed reports or booking logic
      ---
      duration_ms: 0.425782
      type: 'test'
      ...
    # Subtest: Theme does not remove Admin operational and financial controls
    ok 110 - Theme does not remove Admin operational and financial controls
      ---
      duration_ms: 0.449349
      type: 'test'
      ...
    # Subtest: /api/bookings: missing token cannot cancel
    ok 111 - /api/bookings: missing token cannot cancel
      ---
      duration_ms: 95.802882
      type: 'test'
      ...
    # Subtest: /api/bookings: fake token cannot cancel
    ok 112 - /api/bookings: fake token cannot cancel
      ---
      duration_ms: 22.166216
      type: 'test'
      ...
    # Subtest: /api/bookings: Front Desk token cannot cancel
    ok 113 - /api/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 11.827341
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current frontdesk role
    ok 114 - /api/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 11.830118
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current staff role
    ok 115 - /api/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 12.527702
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current manager role
    ok 116 - /api/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 12.95042
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current owner role
    ok 117 - /api/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 14.180674
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current housekeeping role
    ok 118 - /api/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 6.250049
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current customer role
    ok 119 - /api/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 8.529541
      type: 'test'
      ...
    # Subtest: /api/bookings: disabled Admin is blocked
    ok 120 - /api/bookings: disabled Admin is blocked
      ---
      duration_ms: 5.982768
      type: 'test'
      ...
    # Subtest: /api/bookings: unverified Admin is blocked
    ok 121 - /api/bookings: unverified Admin is blocked
      ---
      duration_ms: 17.052232
      type: 'test'
      ...
    # Subtest: /api/bookings: direct completion is blocked before reading a reservation
    ok 122 - /api/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 5.492878
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to pending
    ok 123 - /api/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 3.92938
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to approved
    ok 124 - /api/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 3.183541
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to rejected
    ok 125 - /api/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 6.728338
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to cancelled
    ok 126 - /api/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 4.45202
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 103 cannot be reopened
    ok 127 - /api/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 2.166415
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 104 cannot be reopened
    ok 128 - /api/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 2.488927
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 105 cannot be reopened
    ok 129 - /api/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 2.60664
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 130 - /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 25.434881
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 131 - /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 3.991634
      type: 'test'
      ...
    # Subtest: /api/bookings: expired or missing cancellation schedule cannot change reservation
    ok 132 - /api/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 4.752878
      type: 'test'
      ...
    # Subtest: /api/bookings: retrying an unchanged pre-check-in status does not write
    ok 133 - /api/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 2.665618
      type: 'test'
      ...
    # Subtest: /api/bookings: invalid IDs and status are rejected without reservation writes
    ok 134 - /api/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 11.560256
      type: 'test'
      ...
    # Subtest: /api/bookings: missing reservation returns 404
    ok 135 - /api/bookings: missing reservation returns 404
      ---
      duration_ms: 3.002006
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent check-in cannot be overwritten
    ok 136 - /api/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 3.401274
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent completion cannot be overwritten
    ok 137 - /api/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 2.876058
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing token cannot cancel
    ok 138 - /api/admin/bookings: missing token cannot cancel
      ---
      duration_ms: 1.92482
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: fake token cannot cancel
    ok 139 - /api/admin/bookings: fake token cannot cancel
      ---
      duration_ms: 2.122202
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: Front Desk token cannot cancel
    ok 140 - /api/admin/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 2.184097
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current frontdesk role
    ok 141 - /api/admin/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 2.141084
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current staff role
    ok 142 - /api/admin/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 2.50407
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current manager role
    ok 143 - /api/admin/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 1.983597
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current owner role
    ok 144 - /api/admin/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 2.450867
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current housekeeping role
    ok 145 - /api/admin/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 2.559036
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current customer role
    ok 146 - /api/admin/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 2.110477
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: disabled Admin is blocked
    ok 147 - /api/admin/bookings: disabled Admin is blocked
      ---
      duration_ms: 2.097651
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: unverified Admin is blocked
    ok 148 - /api/admin/bookings: unverified Admin is blocked
      ---
      duration_ms: 2.100265
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: direct completion is blocked before reading a reservation
    ok 149 - /api/admin/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 2.147227
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to pending
    ok 150 - /api/admin/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 2.531753
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to approved
    ok 151 - /api/admin/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 6.803077
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to rejected
    ok 152 - /api/admin/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 4.227886
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to cancelled
    ok 153 - /api/admin/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 2.308072
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 103 cannot be reopened
    ok 154 - /api/admin/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 2.260605
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 104 cannot be reopened
    ok 155 - /api/admin/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 2.25806
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 105 cannot be reopened
    ok 156 - /api/admin/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 2.246474
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 157 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 2.914755
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 158 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 2.66703
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
    ok 159 - /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 6.460982
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: retrying an unchanged pre-check-in status does not write
    ok 160 - /api/admin/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 1.909201
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: invalid IDs and status are rejected without reservation writes
    ok 161 - /api/admin/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 8.561191
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing reservation returns 404
    ok 162 - /api/admin/bookings: missing reservation returns 404
      ---
      duration_ms: 2.009611
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent check-in cannot be overwritten
    ok 163 - /api/admin/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 2.803745
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent completion cannot be overwritten
    ok 164 - /api/admin/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 2.312012
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: missing caller cannot write payment state
    ok 165 - legacy payment 101/mark-paid: missing caller cannot write payment state
      ---
      duration_ms: 2.060217
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: fake caller cannot write payment state
    ok 166 - legacy payment 101/mark-paid: fake caller cannot write payment state
      ---
      duration_ms: 2.287484
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Front Desk caller cannot write payment state
    ok 167 - legacy payment 101/mark-paid: Front Desk caller cannot write payment state
      ---
      duration_ms: 2.072523
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Admin caller cannot write payment state
    ok 168 - legacy payment 101/mark-paid: Admin caller cannot write payment state
      ---
      duration_ms: 2.767482
      type: 'test'
      ...
    # Subtest: legacy payment 101: missing caller cannot write payment state
    ok 169 - legacy payment 101: missing caller cannot write payment state
      ---
      duration_ms: 2.92482
      type: 'test'
      ...
    # Subtest: legacy payment 101: fake caller cannot write payment state
    ok 170 - legacy payment 101: fake caller cannot write payment state
      ---
      duration_ms: 2.148417
      type: 'test'
      ...
    # Subtest: legacy payment 101: Front Desk caller cannot write payment state
    ok 171 - legacy payment 101: Front Desk caller cannot write payment state
      ---
      duration_ms: 1.802398
      type: 'test'
      ...
    # Subtest: legacy payment 101: Admin caller cannot write payment state
    ok 172 - legacy payment 101: Admin caller cannot write payment state
      ---
      duration_ms: 1.835661
      type: 'test'
      ...
    # Subtest: UI-77 six overview cards preserve every existing metric ID once
    ok 173 - UI-77 six overview cards preserve every existing metric ID once
      ---
      duration_ms: 1.21316
      type: 'test'
      ...
    # Subtest: UI-77 existing counters and revenue remain intact while daily sources combine
    ok 174 - UI-77 existing counters and revenue remain intact while daily sources combine
      ---
      duration_ms: 3.853653
      type: 'test'
      ...
    # Subtest: UI-77 dashboard responsive grid has three, two, and one columns
    ok 175 - UI-77 dashboard responsive grid has three, two, and one columns
      ---
      duration_ms: 0.374011
      type: 'test'
      ...
    # Subtest: UI-156B2 five status options group unsuccessful reservations without changing records
    ok 176 - UI-156B2 five status options group unsuccessful reservations without changing records
      ---
      duration_ms: 4.193063
      type: 'test'
      ...
    # Subtest: Admin password disclosure begins hidden and preserves signed password API
    ok 177 - Admin password disclosure begins hidden and preserves signed password API
      ---
      duration_ms: 1.530811
      type: 'test'
      ...
    # Subtest: Open, close, reset passwords and prevent collapse during submission
    ok 178 - Open, close, reset passwords and prevent collapse during submission
      ---
      duration_ms: 2.063689
      type: 'test'
      ...
    # Subtest: Admin receipt offers distinct thermal and A4 controls
    ok 179 - Admin receipt offers distinct thermal and A4 controls
      ---
      duration_ms: 1.90043
      type: 'test'
      ...
    # Subtest: A4 print stylesheet names A4 paper and retains thermal CSS
    ok 180 - A4 print stylesheet names A4 paper and retains thermal CSS
      ---
      duration_ms: 0.442162
      type: 'test'
      ...
    # Subtest: printer controls choose a mode and return to normal after preview
    ok 181 - printer controls choose a mode and return to normal after preview
      ---
      duration_ms: 1.888656
      type: 'test'
      ...
    # Subtest: Admin receipt HTML includes the preview container and stylesheet
    ok 182 - Admin receipt HTML includes the preview container and stylesheet
      ---
      duration_ms: 1.549617
      type: 'test'
      ...
    # Subtest: Admin CSS overrides legacy hidden \#thermalReceipt rule
    ok 183 - Admin CSS overrides legacy hidden \#thermalReceipt rule
      ---
      duration_ms: 0.448062
      type: 'test'
      ...
    # Subtest: Admin receipt retains 80mm preview and print layout
    ok 184 - Admin receipt retains 80mm preview and print layout
      ---
      duration_ms: 0.367987
      type: 'test'
      ...
    # Subtest: Admin receipt loader renders content or a visible error
    ok 185 - Admin receipt loader renders content or a visible error
      ---
      duration_ms: 0.302257
      type: 'test'
      ...
    # Subtest: Bar charts hide the misleading single-swatch legend
    ok 186 - Bar charts hide the misleading single-swatch legend
      ---
      duration_ms: 2.545194
      type: 'test'
      ...
    # Subtest: Most-booked accommodation displays whole-number count ticks
    ok 187 - Most-booked accommodation displays whole-number count ticks
      ---
      duration_ms: 1.445491
      type: 'test'
      ...
    # Subtest: Only signed Admin can read independent financial report
    ok 188 - Only signed Admin can read independent financial report
      ---
      duration_ms: 0.94502
      type: 'test'
      ...
    # Subtest: Invalid dates rejected without database queries
    ok 189 - Invalid dates rejected without database queries
      ---
      duration_ms: 0.658667
      type: 'test'
      ...
    # Subtest: Dated verified PHP receipts counted before check-in, independently of reservation date/status
    ok 190 - Dated verified PHP receipts counted before check-in, independently of reservation date/status
      ---
      duration_ms: 0.82851
      type: 'test'
      ...
    # Subtest: Manual snapshot residual, entrance and bed amounts added once
    ok 191 - Manual snapshot residual, entrance and bed amounts added once
      ---
      duration_ms: 0.195905
      type: 'test'
      ...
    # Subtest: Admin card reads financial rows independent of filtered bookings and fails closed
    ok 192 - Admin card reads financial rows independent of filtered bookings and fails closed
      ---
      duration_ms: 2.735528
      type: 'test'
      ...
    # Subtest: UI-81 reports retain both paid-charge figures in one card, not the three removed cards
    ok 193 - UI-81 reports retain both paid-charge figures in one card, not the three removed cards
      ---
      duration_ms: 6.341091
      type: 'test'
      ...
    # Subtest: UI-34 reports retain paid charges, accurate caveat and balanced print layout
    ok 194 - UI-34 reports retain paid charges, accurate caveat and balanced print layout
      ---
      duration_ms: 4.464144
      type: 'test'
      ...
    # Subtest: UI-34 walk-in preview shows full accommodation payment and NO 50% card
    ok 195 - UI-34 walk-in preview shows full accommodation payment and NO 50% card
      ---
      duration_ms: 35.526219
      type: 'test'
      ...
    # Subtest: UI-34 Facebook manual reservation still previews a 50% minimum payment
    ok 196 - UI-34 Facebook manual reservation still previews a 50% minimum payment
      ---
      duration_ms: 1.599034
      type: 'test'
      ...
    # Subtest: UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
    ok 197 - UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
      ---
      duration_ms: 0.509656
      type: 'test'
      ...
    # Subtest: Invalid report dates rejected without any query
    ok 198 - Invalid report dates rejected without any query
      ---
      duration_ms: 2.068957
      type: 'test'
      ...
    # Subtest: Only paid charges are read, using bounded inclusive date range
    ok 199 - Only paid charges are read, using bounded inclusive date range
      ---
      duration_ms: 1.615882
      type: 'test'
      ...
    # Subtest: The report endpoint is signed Admin-only
    ok 200 - The report endpoint is signed Admin-only
      ---
      duration_ms: 0.183084
      type: 'test'
