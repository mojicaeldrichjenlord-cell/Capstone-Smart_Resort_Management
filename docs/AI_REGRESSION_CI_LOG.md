# Isolated System Regression — testing branch

Source commit: 4b3fd75b1b7a5046e7c022e95d630f515429e667
Exit code: 1

Discovered ordinary test files: 161
Network isolated (loopback only); real database integration and standalone smoke tools excluded.

---
Summary:
      duration_ms: 0.759668
      type: 'test'
      ...
    1..1604
    # tests 1604
    # suites 0
    # pass 1600
    # fail 4
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 7919.899304

Failed subtests (if any):
    not ok 165 - UI-77 six overview cards preserve every existing metric ID once
      ---
      duration_ms: 3.265285
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-overview-ui77.test.js:12:1'
      failureType: 'testCodeFailure'
      error: "Cannot read properties of null (reading '0')"
      code: 'ERR_TEST_FAILURE'
      name: 'TypeError'
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-overview-ui77.test.js:13:95)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
        Test.start (node:internal/test_runner/test:944:17)
        startSubtestAfterBootstrap (node:internal/test_runner/harness:296:17)
      ...
    # Subtest: UI-77 existing counters and revenue remain intact while daily sources combine
    ok 166 - UI-77 existing counters and revenue remain intact while daily sources combine
      ---
      duration_ms: 3.583618
      type: 'test'
      ...
    # Subtest: UI-77 dashboard responsive grid has three, two, and one columns
    --
    not ok 882 - DM-06 Customer AI Dark CSS follows the base dark and mobile layers
      ---
      duration_ms: 2.443143
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/customer-ai-dark-contrast-dm06.test.js:14:1'
      failureType: 'testCodeFailure'
      error: |-
        index.html dark layer order changed
        + actual - expected
        
          [
            'ai-concierge-dm07.css',
            'customer-compact-ui143e.css',
        +   'dashboard-compact-ui152.css'
          ]
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected:
        0: 'ai-concierge-dm07.css'
        1: 'customer-compact-ui143e.css'
      actual:
        0: 'ai-concierge-dm07.css'
    --
    not ok 946 - UI-143E all nine signed-in customer pages preserve IDs and original scripts and styles, public page stays isolated
      ---
      duration_ms: 2.701594
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/customer-compact-ui143e.test.js:553:1'
      failureType: 'testCodeFailure'
      error: |-
        index
        + actual - expected
        ... Skipped lines
        
          [
            '../favicon.svg',
            '../sharedCSS/global.css',
            '../css/style.css',
            '../customerCSS/index.css',
        ...
            '../customerCSS/customer-compact-ui143e.css?v=20261130-ui143e',
        +   '../sharedCSS/dashboard-compact-ui152.css?v=20261205-ui152'
          ]
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
    --
    not ok 1489 - UI-143D six role pages retain every original ID, script and stylesheet in order
      ---
      duration_ms: 3.182048
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/operations-compact-ui143d.test.js:231:1'
      failureType: 'testCodeFailure'
      error: |-
        managerHTML/managerDashboard.html
        + actual - expected
        
          [
        -   'accommodationCount',
            'accountEmail',
            'accountName',
        -   'approvedReservations',
        -   'availableListings',
        -   'completedReservations',
            'guestsInside',
            'logoutBtn',
            'mainContent',
            'managerStatus',
        -   'managerSummary',
            'pendingReservations',

First 1200 lines of TAP output (full output in workflow artifact):
    TAP version 13
    # Subtest: UI-134B canonical static paths resolve case and spelling on Vercel
    ok 1 - UI-134B canonical static paths resolve case and spelling on Vercel
      ---
      duration_ms: 5.42688
      type: 'test'
      ...
    # Subtest: UI-134B local frontend prefix, backend media and blob previews are preserved
    ok 2 - UI-134B local frontend prefix, backend media and blob previews are preserved
      ---
      duration_ms: 1.8881
      type: 'test'
      ...
    # Subtest: UI-134B spinner clears on load, error, timeout and cached image
    ok 3 - UI-134B spinner clears on load, error, timeout and cached image
      ---
      duration_ms: 2.903952
      type: 'test'
      ...
    # Subtest: UI-134B every manifest path exists with exact case
    ok 4 - UI-134B every manifest path exists with exact case
      ---
      duration_ms: 2.648656
      type: 'test'
      ...
    # Subtest: UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
    ok 5 - UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
      ---
      duration_ms: 0.956795
      type: 'test'
      ...
    # Subtest: accepts valid JPEG, PNG, WebP signatures
    ok 6 - accepts valid JPEG, PNG, WebP signatures
      ---
      duration_ms: 1.0558
      type: 'test'
      ...
    # Subtest: rejects scripts, renamed files and arbitrary bytes
    ok 7 - rejects scripts, renamed files and arbitrary bytes
      ---
      duration_ms: 0.189859
      type: 'test'
      ...
    # Subtest: prevents malformed media identifiers
    ok 8 - prevents malformed media identifiers
      ---
      duration_ms: 0.244863
      type: 'test'
      ...
    # Subtest: enforces bounded photo size
    ok 9 - enforces bounded photo size
      ---
      duration_ms: 0.109335
      type: 'test'
      ...
    # Subtest: UI-140B Admin staff and map actions use shared confirmation before write
    ok 10 - UI-140B Admin staff and map actions use shared confirmation before write
      ---
      duration_ms: 3.045773
      type: 'test'
      ...
    # Subtest: UI-140B confirmation executes callback once, locks controls, and does not replay failures
    ok 11 - UI-140B confirmation executes callback once, locks controls, and does not replay failures
      ---
      duration_ms: 2.727378
      type: 'test'
      ...
    # Subtest: UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
    ok 12 - UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
      ---
      duration_ms: 10.424529
      type: 'test'
      ...
    # Subtest: UI-140B3 active financial and housekeeping actions use the shared confirmation
    ok 13 - UI-140B3 active financial and housekeeping actions use the shared confirmation
      ---
      duration_ms: 8.609191
      type: 'test'
      ...
    # Subtest: Cancel seed confirmation never sends a database-writing request
    ok 14 - Cancel seed confirmation never sends a database-writing request
      ---
      duration_ms: 2.458187
      type: 'test'
      ...
    # Subtest: Confirmed seed makes one request and refreshes inventory
    ok 15 - Confirmed seed makes one request and refreshes inventory
      ---
      duration_ms: 1.557357
      type: 'test'
      ...
    # Subtest: Busy inventory blocks seeding before confirmation or request
    ok 16 - Busy inventory blocks seeding before confirmation or request
      ---
      duration_ms: 0.6544
      type: 'test'
      ...
    # Subtest: allows approved future reservation to be cancelled by Admin
    ok 17 - allows approved future reservation to be cancelled by Admin
      ---
      duration_ms: 1.985874
      type: 'test'
      ...
    # Subtest: rejects cancellation after scheduled check-in time
    ok 18 - rejects cancellation after scheduled check-in time
      ---
      duration_ms: 0.520625
      type: 'test'
      ...
    # Subtest: rejects cancellation exactly at check-in start
    ok 19 - rejects cancellation exactly at check-in start
      ---
      duration_ms: 1.579891
      type: 'test'
      ...
    # Subtest: rejects cancellation of a previously checked-in stay
    ok 20 - rejects cancellation of a previously checked-in stay
      ---
      duration_ms: 0.243059
      type: 'test'
      ...
    # Subtest: rejects cancellation when any accommodation item has invalid schedule
    ok 21 - rejects cancellation when any accommodation item has invalid schedule
      ---
      duration_ms: 0.399256
      type: 'test'
      ...
    # Subtest: rejects cancellation for completed or No-Show records
    ok 22 - rejects cancellation for completed or No-Show records
      ---
      duration_ms: 0.304755
      type: 'test'
      ...
    # Subtest: Admin UI hides cancellation after first check-in and retains No-Show option
    ok 23 - Admin UI hides cancellation after first check-in and retains No-Show option
      ---
      duration_ms: 0.663975
      type: 'test'
      ...
    # Subtest: Booking availability gives different explanations for booked vs ended
    ok 24 - Booking availability gives different explanations for booked vs ended
      ---
      duration_ms: 0.94378
      type: 'test'
      ...
    # Subtest: UI-143B compact styling is scoped to five active Admin pages and screen only
    ok 25 - UI-143B compact styling is scoped to five active Admin pages and screen only
      ---
      duration_ms: 2.292314
      type: 'test'
      ...
    # Subtest: UI-143B retains form controls and existing access boundaries
    ok 26 - UI-143B retains form controls and existing access boundaries
      ---
      duration_ms: 2.422677
      type: 'test'
      ...
    # Subtest: UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
    ok 27 - UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
      ---
      duration_ms: 5.647745
      type: 'test'
      ...
    # Subtest: UI-145 shared donut totals, percentages, exact peso values and reduced motion
    ok 28 - UI-145 shared donut totals, percentages, exact peso values and reduced motion
      ---
      duration_ms: 280.319932
      type: 'test'
      ...
    # Subtest: UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
    ok 29 - UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
      ---
      duration_ms: 3.298101
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: no token denied before DB access
    ok 30 - POST /api/rooms/categories: no token denied before DB access
      ---
      duration_ms: 142.705057
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: fake Admin token denied
    ok 31 - POST /api/rooms/categories: fake Admin token denied
      ---
      duration_ms: 14.154842
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Front Desk token denied
    ok 32 - POST /api/rooms/categories: Front Desk token denied
      ---
      duration_ms: 5.771637
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Customer token denied
    ok 33 - POST /api/rooms/categories: Customer token denied
      ---
      duration_ms: 6.332751
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: valid Admin can reach handler
    ok 34 - POST /api/rooms/categories: valid Admin can reach handler
      ---
      duration_ms: 7.105127
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: no token denied before DB access
    ok 35 - POST /api/rooms/seed-defaults: no token denied before DB access
      ---
      duration_ms: 5.923369
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: fake Admin token denied
    ok 36 - POST /api/rooms/seed-defaults: fake Admin token denied
      ---
      duration_ms: 4.749515
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Front Desk token denied
    ok 37 - POST /api/rooms/seed-defaults: Front Desk token denied
      ---
      duration_ms: 7.512783
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Customer token denied
    ok 38 - POST /api/rooms/seed-defaults: Customer token denied
      ---
      duration_ms: 8.540099
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: valid Admin can reach handler
    ok 39 - POST /api/rooms/seed-defaults: valid Admin can reach handler
      ---
      duration_ms: 5.160046
      type: 'test'
      ...
    # Subtest: POST /api/rooms: no token denied before DB access
    ok 40 - POST /api/rooms: no token denied before DB access
      ---
      duration_ms: 3.388916
      type: 'test'
      ...
    # Subtest: POST /api/rooms: fake Admin token denied
    ok 41 - POST /api/rooms: fake Admin token denied
      ---
      duration_ms: 7.574427
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Front Desk token denied
    ok 42 - POST /api/rooms: Front Desk token denied
      ---
      duration_ms: 3.645591
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Customer token denied
    ok 43 - POST /api/rooms: Customer token denied
      ---
      duration_ms: 3.302015
      type: 'test'
      ...
    # Subtest: POST /api/rooms: valid Admin can reach handler
    ok 44 - POST /api/rooms: valid Admin can reach handler
      ---
      duration_ms: 11.892789
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: no token denied before DB access
    ok 45 - PUT /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 8.038879
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: fake Admin token denied
    ok 46 - PUT /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 7.930888
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Front Desk token denied
    ok 47 - PUT /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 4.425973
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Customer token denied
    ok 48 - PUT /api/rooms/7: Customer token denied
      ---
      duration_ms: 3.681614
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: valid Admin can reach handler
    ok 49 - PUT /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 7.228774
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: no token denied before DB access
    ok 50 - DELETE /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 12.99016
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: fake Admin token denied
    ok 51 - DELETE /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 4.988785
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Front Desk token denied
    ok 52 - DELETE /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 5.824342
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Customer token denied
    ok 53 - DELETE /api/rooms/7: Customer token denied
      ---
      duration_ms: 6.091983
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: valid Admin can reach handler
    ok 54 - DELETE /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 4.733614
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: no token denied before DB access
    ok 55 - POST /api/map-markers: no token denied before DB access
      ---
      duration_ms: 6.082228
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: fake Admin token denied
    ok 56 - POST /api/map-markers: fake Admin token denied
      ---
      duration_ms: 3.549563
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Front Desk token denied
    ok 57 - POST /api/map-markers: Front Desk token denied
      ---
      duration_ms: 8.71913
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Customer token denied
    ok 58 - POST /api/map-markers: Customer token denied
      ---
      duration_ms: 5.738593
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: valid Admin can reach handler
    ok 59 - POST /api/map-markers: valid Admin can reach handler
      ---
      duration_ms: 2.92104
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: no token denied before DB access
    ok 60 - PUT /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 2.980556
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: fake Admin token denied
    ok 61 - PUT /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 3.015375
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Front Desk token denied
    ok 62 - PUT /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 2.879674
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Customer token denied
    ok 63 - PUT /api/map-markers/7: Customer token denied
      ---
      duration_ms: 2.926265
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: valid Admin can reach handler
    ok 64 - PUT /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 2.988797
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: no token denied before DB access
    ok 65 - DELETE /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 3.353268
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: fake Admin token denied
    ok 66 - DELETE /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 3.585498
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Front Desk token denied
    ok 67 - DELETE /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 4.788789
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Customer token denied
    ok 68 - DELETE /api/map-markers/7: Customer token denied
      ---
      duration_ms: 4.498965
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: valid Admin can reach handler
    ok 69 - DELETE /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 4.619215
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/categories
    ok 70 - Public browsing stays read-only: GET /api/rooms/categories
      ---
      duration_ms: 4.099957
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms
    ok 71 - Public browsing stays read-only: GET /api/rooms
      ---
      duration_ms: 3.178684
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/available
    ok 72 - Public browsing stays read-only: GET /api/rooms/available
      ---
      duration_ms: 2.623841
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/7
    ok 73 - Public browsing stays read-only: GET /api/rooms/7
      ---
      duration_ms: 3.19271
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/map-markers
    ok 74 - Public browsing stays read-only: GET /api/map-markers
      ---
      duration_ms: 3.218197
      type: 'test'
      ...
    # Subtest: Admin token cannot bypass current Front Desk database role
    ok 75 - Admin token cannot bypass current Front Desk database role
      ---
      duration_ms: 3.880658
      type: 'test'
      ...
    # Subtest: Disabled Admin token cannot modify Map Editor data
    ok 76 - Disabled Admin token cannot modify Map Editor data
      ---
      duration_ms: 4.236685
      type: 'test'
      ...
    # Subtest: Unverified Admin token cannot change accommodation prices
    ok 77 - Unverified Admin token cannot change accommodation prices
      ---
      duration_ms: 2.885803
      type: 'test'
      ...
    # Subtest: Admin Accommodation UI sends bearer token on mutations
    ok 78 - Admin Accommodation UI sends bearer token on mutations
      ---
      duration_ms: 1.650968
      type: 'test'
      ...
    # Subtest: Admin Map Editor UI sends bearer token on mutations
    ok 79 - Admin Map Editor UI sends bearer token on mutations
      ---
      duration_ms: 1.084309
      type: 'test'
      ...
    # Subtest: UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
    ok 80 - UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
      ---
      duration_ms: 3.155418
      type: 'test'
      ...
    # Subtest: UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
    ok 81 - UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
      ---
      duration_ms: 2.650025
      type: 'test'
      ...
    # Subtest: UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
    ok 82 - UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
      ---
      duration_ms: 1.830386
      type: 'test'
      ...
    # Subtest: UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
    ok 83 - UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
      ---
      duration_ms: 0.423184
      type: 'test'
      ...
    # Subtest: UI-134E all seven active Admin pages use scoped loading helper and valid scripts
    ok 84 - UI-134E all seven active Admin pages use scoped loading helper and valid scripts
      ---
      duration_ms: 9.126458
      type: 'test'
      ...
    # Subtest: map and marker layer use the same scrollable mobile viewport
    ok 85 - map and marker layer use the same scrollable mobile viewport
      ---
      duration_ms: 0.902522
      type: 'test'
      ...
    # Subtest: mobile screen scrolls enlarged map horizontally instead of shrinking markers
    ok 86 - mobile screen scrolls enlarged map horizontally instead of shrinking markers
      ---
      duration_ms: 0.305848
      type: 'test'
      ...
    # Subtest: existing percentage calculation remains correct when canvas scrolls
    ok 87 - existing percentage calculation remains correct when canvas scrolls
      ---
      duration_ms: 1.170712
      type: 'test'
      ...
    # Subtest: UI-148 Manage Map is collapsed by default, retains controls and visible status
    ok 88 - UI-148 Manage Map is collapsed by default, retains controls and visible status
      ---
      duration_ms: 1.047788
      type: 'test'
      ...
    # Subtest: UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
    ok 89 - UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
      ---
      duration_ms: 0.41893
      type: 'test'
      ...
    # Subtest: UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
    ok 90 - UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
      ---
      duration_ms: 1.403517
      type: 'test'
      ...
    # Subtest: UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
    ok 91 - UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
      ---
      duration_ms: 1.069207
      type: 'test'
      ...
    # Subtest: UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
    ok 92 - UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
      ---
      duration_ms: 0.188447
      type: 'test'
      ...
    # Subtest: UI-148C coordinate inputs and list labels are removed; movement remains available
    ok 93 - UI-148C coordinate inputs and list labels are removed; movement remains available
      ---
      duration_ms: 0.407427
      type: 'test'
      ...
    # Subtest: UI-148C marker movement clamps values, obeys locks and preserves non-position edits
    ok 94 - UI-148C marker movement clamps values, obeys locks and preserves non-position edits
      ---
      duration_ms: 1.04917
      type: 'test'
      ...
    # Subtest: all Admin navbar pages load mobile navigation and a valid favicon path
    ok 95 - all Admin navbar pages load mobile navigation and a valid favicon path
      ---
      duration_ms: 2.375465
      type: 'test'
      ...
    # Subtest: responsive CSS makes the mobile toggle and open menu visible
    ok 96 - responsive CSS makes the mobile toggle and open menu visible
      ---
      duration_ms: 0.373572
      type: 'test'
      ...
    # Subtest: mobile menu supports open, Escape, link selection and desktop reset
    ok 97 - mobile menu supports open, Escape, link selection and desktop reset
      ---
      duration_ms: 2.105729
      type: 'test'
      ...
    # Subtest: Seven Admin-only pages load the same theme last and opt in via body class
    ok 98 - Seven Admin-only pages load the same theme last and opt in via body class
      ---
      duration_ms: 2.373603
      type: 'test'
      ...
    # Subtest: Shared Front Desk pages and Admin redirects are not visually modified
    ok 99 - Shared Front Desk pages and Admin redirects are not visually modified
      ---
      duration_ms: 1.938256
      type: 'test'
      ...
    # Subtest: Muted Admin palette uses Manager navy/teal colors and neutral cards
    ok 100 - Muted Admin palette uses Manager navy/teal colors and neutral cards
      ---
      duration_ms: 0.380957
      type: 'test'
      ...
    # Subtest: Screen-only, scoped stylesheet never changes printed reports or booking logic
    ok 101 - Screen-only, scoped stylesheet never changes printed reports or booking logic
      ---
      duration_ms: 0.47775
      type: 'test'
      ...
    # Subtest: Theme does not remove Admin operational and financial controls
    ok 102 - Theme does not remove Admin operational and financial controls
      ---
      duration_ms: 0.486282
      type: 'test'
      ...
    # Subtest: /api/bookings: missing token cannot cancel
    ok 103 - /api/bookings: missing token cannot cancel
      ---
      duration_ms: 81.132136
      type: 'test'
      ...
    # Subtest: /api/bookings: fake token cannot cancel
    ok 104 - /api/bookings: fake token cannot cancel
      ---
      duration_ms: 8.577039
      type: 'test'
      ...
    # Subtest: /api/bookings: Front Desk token cannot cancel
    ok 105 - /api/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 13.600931
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current frontdesk role
    ok 106 - /api/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 10.42334
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current staff role
    ok 107 - /api/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 6.09253
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current manager role
    ok 108 - /api/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 5.160931
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current owner role
    ok 109 - /api/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 9.997612
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current housekeeping role
    ok 110 - /api/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 7.080401
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current customer role
    ok 111 - /api/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 8.884749
      type: 'test'
      ...
    # Subtest: /api/bookings: disabled Admin is blocked
    ok 112 - /api/bookings: disabled Admin is blocked
      ---
      duration_ms: 4.501147
      type: 'test'
      ...
    # Subtest: /api/bookings: unverified Admin is blocked
    ok 113 - /api/bookings: unverified Admin is blocked
      ---
      duration_ms: 13.232282
      type: 'test'
      ...
    # Subtest: /api/bookings: direct completion is blocked before reading a reservation
    ok 114 - /api/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 17.6774
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to pending
    ok 115 - /api/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 8.083257
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to approved
    ok 116 - /api/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 10.353563
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to rejected
    ok 117 - /api/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 3.061606
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to cancelled
    ok 118 - /api/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 2.966951
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 103 cannot be reopened
    ok 119 - /api/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 7.671176
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 104 cannot be reopened
    ok 120 - /api/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 3.718197
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 105 cannot be reopened
    ok 121 - /api/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 3.275519
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 122 - /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 42.864408
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 123 - /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 3.880473
      type: 'test'
      ...
    # Subtest: /api/bookings: expired or missing cancellation schedule cannot change reservation
    ok 124 - /api/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 4.059763
      type: 'test'
      ...
    # Subtest: /api/bookings: retrying an unchanged pre-check-in status does not write
    ok 125 - /api/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 2.166645
      type: 'test'
      ...
    # Subtest: /api/bookings: invalid IDs and status are rejected without reservation writes
    ok 126 - /api/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 8.311026
      type: 'test'
      ...
    # Subtest: /api/bookings: missing reservation returns 404
    ok 127 - /api/bookings: missing reservation returns 404
      ---
      duration_ms: 4.080114
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent check-in cannot be overwritten
    ok 128 - /api/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 2.715329
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent completion cannot be overwritten
    ok 129 - /api/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 2.568513
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing token cannot cancel
    ok 130 - /api/admin/bookings: missing token cannot cancel
      ---
      duration_ms: 2.560114
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: fake token cannot cancel
    ok 131 - /api/admin/bookings: fake token cannot cancel
      ---
      duration_ms: 2.674155
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: Front Desk token cannot cancel
    ok 132 - /api/admin/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 1.973934
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current frontdesk role
    ok 133 - /api/admin/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 2.604362
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current staff role
    ok 134 - /api/admin/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 2.079095
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current manager role
    ok 135 - /api/admin/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 2.066541
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current owner role
    ok 136 - /api/admin/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 2.199866
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current housekeeping role
    ok 137 - /api/admin/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 2.432701
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current customer role
    ok 138 - /api/admin/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 2.177516
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: disabled Admin is blocked
    ok 139 - /api/admin/bookings: disabled Admin is blocked
      ---
      duration_ms: 2.055711
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: unverified Admin is blocked
    ok 140 - /api/admin/bookings: unverified Admin is blocked
      ---
      duration_ms: 2.457825
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: direct completion is blocked before reading a reservation
    ok 141 - /api/admin/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 2.706963
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to pending
    ok 142 - /api/admin/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 8.073228
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to approved
    ok 143 - /api/admin/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 2.541174
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to rejected
    ok 144 - /api/admin/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 2.346552
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to cancelled
    ok 145 - /api/admin/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 2.210712
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 103 cannot be reopened
    ok 146 - /api/admin/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 2.241008
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 104 cannot be reopened
    ok 147 - /api/admin/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 2.313468
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 105 cannot be reopened
    ok 148 - /api/admin/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 2.102637
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 149 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 2.630363
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 150 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 3.039764
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
    ok 151 - /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 4.856803
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: retrying an unchanged pre-check-in status does not write
    ok 152 - /api/admin/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 2.136907
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: invalid IDs and status are rejected without reservation writes
    ok 153 - /api/admin/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 8.407038
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing reservation returns 404
    ok 154 - /api/admin/bookings: missing reservation returns 404
      ---
      duration_ms: 2.841841
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent check-in cannot be overwritten
    ok 155 - /api/admin/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 2.657432
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent completion cannot be overwritten
    ok 156 - /api/admin/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 2.378395
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: missing caller cannot write payment state
    ok 157 - legacy payment 101/mark-paid: missing caller cannot write payment state
      ---
      duration_ms: 2.06424
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: fake caller cannot write payment state
    ok 158 - legacy payment 101/mark-paid: fake caller cannot write payment state
      ---
      duration_ms: 2.265595
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Front Desk caller cannot write payment state
    ok 159 - legacy payment 101/mark-paid: Front Desk caller cannot write payment state
      ---
      duration_ms: 2.013143
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Admin caller cannot write payment state
    ok 160 - legacy payment 101/mark-paid: Admin caller cannot write payment state
      ---
      duration_ms: 2.93597
      type: 'test'
      ...
    # Subtest: legacy payment 101: missing caller cannot write payment state
    ok 161 - legacy payment 101: missing caller cannot write payment state
      ---
      duration_ms: 2.566092
      type: 'test'
      ...
    # Subtest: legacy payment 101: fake caller cannot write payment state
    ok 162 - legacy payment 101: fake caller cannot write payment state
      ---
      duration_ms: 2.714435
      type: 'test'
      ...
    # Subtest: legacy payment 101: Front Desk caller cannot write payment state
    ok 163 - legacy payment 101: Front Desk caller cannot write payment state
      ---
      duration_ms: 1.892001
      type: 'test'
      ...
    # Subtest: legacy payment 101: Admin caller cannot write payment state
    ok 164 - legacy payment 101: Admin caller cannot write payment state
      ---
      duration_ms: 1.959012
      type: 'test'
      ...
    # Subtest: UI-77 six overview cards preserve every existing metric ID once
    not ok 165 - UI-77 six overview cards preserve every existing metric ID once
      ---
      duration_ms: 3.265285
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-overview-ui77.test.js:12:1'
      failureType: 'testCodeFailure'
      error: "Cannot read properties of null (reading '0')"
      code: 'ERR_TEST_FAILURE'
      name: 'TypeError'
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-overview-ui77.test.js:13:95)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
        Test.start (node:internal/test_runner/test:944:17)
        startSubtestAfterBootstrap (node:internal/test_runner/harness:296:17)
      ...
    # Subtest: UI-77 existing counters and revenue remain intact while daily sources combine
    ok 166 - UI-77 existing counters and revenue remain intact while daily sources combine
      ---
      duration_ms: 3.583618
      type: 'test'
      ...
    # Subtest: UI-77 dashboard responsive grid has three, two, and one columns
    ok 167 - UI-77 dashboard responsive grid has three, two, and one columns
      ---
      duration_ms: 0.310579
      type: 'test'
      ...
    # Subtest: Admin password disclosure begins hidden and preserves signed password API
    ok 168 - Admin password disclosure begins hidden and preserves signed password API
      ---
      duration_ms: 1.651204
      type: 'test'
      ...
    # Subtest: Open, close, reset passwords and prevent collapse during submission
    ok 169 - Open, close, reset passwords and prevent collapse during submission
      ---
      duration_ms: 2.223813
      type: 'test'
      ...
    # Subtest: Admin receipt offers distinct thermal and A4 controls
    ok 170 - Admin receipt offers distinct thermal and A4 controls
      ---
      duration_ms: 1.469751
      type: 'test'
      ...
    # Subtest: A4 print stylesheet names A4 paper and retains thermal CSS
    ok 171 - A4 print stylesheet names A4 paper and retains thermal CSS
      ---
      duration_ms: 0.488071
      type: 'test'
      ...
    # Subtest: printer controls choose a mode and return to normal after preview
    ok 172 - printer controls choose a mode and return to normal after preview
      ---
      duration_ms: 2.025943
      type: 'test'
      ...
    # Subtest: Admin receipt HTML includes the preview container and stylesheet
    ok 173 - Admin receipt HTML includes the preview container and stylesheet
      ---
      duration_ms: 1.49483
      type: 'test'
      ...
    # Subtest: Admin CSS overrides legacy hidden \#thermalReceipt rule
    ok 174 - Admin CSS overrides legacy hidden \#thermalReceipt rule
      ---
      duration_ms: 0.362083
      type: 'test'
      ...
    # Subtest: Admin receipt retains 80mm preview and print layout
    ok 175 - Admin receipt retains 80mm preview and print layout
      ---
      duration_ms: 0.379333
      type: 'test'
      ...
    # Subtest: Admin receipt loader renders content or a visible error
    ok 176 - Admin receipt loader renders content or a visible error
      ---
      duration_ms: 0.26419
      type: 'test'
      ...
    # Subtest: Bar charts hide the misleading single-swatch legend
    ok 177 - Bar charts hide the misleading single-swatch legend
      ---
      duration_ms: 2.599281
      type: 'test'
      ...
    # Subtest: Most-booked accommodation displays whole-number count ticks
    ok 178 - Most-booked accommodation displays whole-number count ticks
      ---
      duration_ms: 1.482717
      type: 'test'
      ...
    # Subtest: UI-81 reports retain both paid-charge figures in one card, not the three removed cards
    ok 179 - UI-81 reports retain both paid-charge figures in one card, not the three removed cards
      ---
      duration_ms: 1.520329
      type: 'test'
      ...
    # Subtest: UI-34 reports retain paid charges, accurate caveat and balanced print layout
    ok 180 - UI-34 reports retain paid charges, accurate caveat and balanced print layout
      ---
      duration_ms: 0.509051
      type: 'test'
      ...
    # Subtest: UI-34 walk-in preview shows full accommodation payment and NO 50% card
    ok 181 - UI-34 walk-in preview shows full accommodation payment and NO 50% card
      ---
      duration_ms: 26.21253
      type: 'test'
      ...
    # Subtest: UI-34 Facebook manual reservation still previews a 50% minimum payment
    ok 182 - UI-34 Facebook manual reservation still previews a 50% minimum payment
      ---
      duration_ms: 1.821589
      type: 'test'
      ...
    # Subtest: UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
    ok 183 - UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
      ---
      duration_ms: 0.554947
      type: 'test'
      ...
    # Subtest: Invalid report dates rejected without any query
    ok 184 - Invalid report dates rejected without any query
      ---
      duration_ms: 2.194461
      type: 'test'
      ...
    # Subtest: Only paid charges are read, using bounded inclusive date range
    ok 185 - Only paid charges are read, using bounded inclusive date range
      ---
      duration_ms: 1.620463
      type: 'test'
      ...
    # Subtest: The report endpoint is signed Admin-only
    ok 186 - The report endpoint is signed Admin-only
      ---
      duration_ms: 0.202753
      type: 'test'
      ...
    # Subtest: October receipt reconciles to ₱5850 after extra-bed overlap
    ok 187 - October receipt reconciles to ₱5850 after extra-bed overlap
      ---
      duration_ms: 0.615873
      type: 'test'
      ...
    # Subtest: Extra-bed not in legacy window is NOT deducted
    ok 188 - Extra-bed not in legacy window is NOT deducted
      ---
      duration_ms: 0.240862
      type: 'test'
      ...
    # Subtest: Paid charges may occur even when booking is outside reservation list
    ok 189 - Paid charges may occur even when booking is outside reservation list
      ---
      duration_ms: 0.191799
      type: 'test'
      ...
    # Subtest: The report makes all financial sources visible as estimates
    ok 190 - The report makes all financial sources visible as estimates
      ---
      duration_ms: 0.404967
      type: 'test'
      ...
    # Subtest: Dated entrance refunds and corrections are returned without guest details
    ok 191 - Dated entrance refunds and corrections are returned without guest details
      ---
      duration_ms: 0.976911
      type: 'test'
      ...
    # Subtest: Separate displayed estimates preserve base and paid-charge overlap; dated refunds reconcile independently
    ok 192 - Separate displayed estimates preserve base and paid-charge overlap; dated refunds reconcile independently
      ---
      duration_ms: 1.951877
      type: 'test'
      ...
    # Subtest: Without verified refund totals the UI must not show net collections
    ok 193 - Without verified refund totals the UI must not show net collections
      ---
      duration_ms: 0.769769
      type: 'test'
      ...
    # Subtest: Global page decorations exist, but Admin Reports hides them when printing
    ok 194 - Global page decorations exist, but Admin Reports hides them when printing
      ---
      duration_ms: 1.765689
      type: 'test'
      ...
    # Subtest: A4 landscape print still displays reports and all nine charts
    ok 195 - A4 landscape print still displays reports and all nine charts
      ---
      duration_ms: 0.387663
      type: 'test'
      ...
    # Subtest: Print CSS section can be located after LF and CRLF checkout
    ok 196 - Print CSS section can be located after LF and CRLF checkout
      ---
      duration_ms: 1.582712
      type: 'test'
      ...
    # Subtest: Report makes estimated collection semantics explicit on screen and print
    ok 197 - Report makes estimated collection semantics explicit on screen and print
      ---
      duration_ms: 1.117543
      type: 'test'
      ...
    # Subtest: Unpaid downpayment is not counted as collected cash
    ok 198 - Unpaid downpayment is not counted as collected cash
      ---
      duration_ms: 2.011495
      type: 'test'
      ...
