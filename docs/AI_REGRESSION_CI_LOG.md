# Isolated System Regression — testing branch

Source commit: edf66b4728a3ec41d4a4b538b0991c6d96f06c70
Exit code: 1

Discovered ordinary test files: 161
Network isolated (loopback only); real database integration and standalone smoke tools excluded.

---
Summary:
      duration_ms: 0.739775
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
    # duration_ms 8079.253882

Failed subtests (if any):
    not ok 165 - UI-77 six overview cards preserve every existing metric ID once
      ---
      duration_ms: 1.253597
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
      duration_ms: 3.829899
      type: 'test'
      ...
    # Subtest: UI-77 dashboard responsive grid has three, two, and one columns
    --
    not ok 882 - DM-06 Customer AI Dark CSS follows the base dark and mobile layers
      ---
      duration_ms: 2.495412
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
      duration_ms: 4.080108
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
      duration_ms: 3.840633
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/operations-compact-ui143d.test.js:231:1'
      failureType: 'testCodeFailure'
      error: |-
        managerHTML/managerDashboard.html
        + actual - expected
        
          [
            '../sharedJS/toast.js',
            '../sharedJS/api-config.js?v=20261126-auth101',
            '../sharedJS/manager-loading-ui134g.js?v=20261130-ui134g',
        +   '../managerJS/managerDashboard.js?v=20261205-ui152a',
        -   '../managerJS/managerDashboard.js?v=20261130-ui134g',
            '../sharedJS/logout-confirm.js?v=20261126-auth98'
          ]
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected:
        0: '../sharedJS/toast.js'

First 1200 lines of TAP output (full output in workflow artifact):
    TAP version 13
    # Subtest: UI-134B canonical static paths resolve case and spelling on Vercel
    ok 1 - UI-134B canonical static paths resolve case and spelling on Vercel
      ---
      duration_ms: 2.658627
      type: 'test'
      ...
    # Subtest: UI-134B local frontend prefix, backend media and blob previews are preserved
    ok 2 - UI-134B local frontend prefix, backend media and blob previews are preserved
      ---
      duration_ms: 0.820235
      type: 'test'
      ...
    # Subtest: UI-134B spinner clears on load, error, timeout and cached image
    ok 3 - UI-134B spinner clears on load, error, timeout and cached image
      ---
      duration_ms: 1.901098
      type: 'test'
      ...
    # Subtest: UI-134B every manifest path exists with exact case
    ok 4 - UI-134B every manifest path exists with exact case
      ---
      duration_ms: 3.838838
      type: 'test'
      ...
    # Subtest: UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
    ok 5 - UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
      ---
      duration_ms: 0.840052
      type: 'test'
      ...
    # Subtest: accepts valid JPEG, PNG, WebP signatures
    ok 6 - accepts valid JPEG, PNG, WebP signatures
      ---
      duration_ms: 1.616266
      type: 'test'
      ...
    # Subtest: rejects scripts, renamed files and arbitrary bytes
    ok 7 - rejects scripts, renamed files and arbitrary bytes
      ---
      duration_ms: 0.27245
      type: 'test'
      ...
    # Subtest: prevents malformed media identifiers
    ok 8 - prevents malformed media identifiers
      ---
      duration_ms: 0.359923
      type: 'test'
      ...
    # Subtest: enforces bounded photo size
    ok 9 - enforces bounded photo size
      ---
      duration_ms: 0.195325
      type: 'test'
      ...
    # Subtest: UI-140B Admin staff and map actions use shared confirmation before write
    ok 10 - UI-140B Admin staff and map actions use shared confirmation before write
      ---
      duration_ms: 2.912502
      type: 'test'
      ...
    # Subtest: UI-140B confirmation executes callback once, locks controls, and does not replay failures
    ok 11 - UI-140B confirmation executes callback once, locks controls, and does not replay failures
      ---
      duration_ms: 2.572285
      type: 'test'
      ...
    # Subtest: UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
    ok 12 - UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
      ---
      duration_ms: 8.784363
      type: 'test'
      ...
    # Subtest: UI-140B3 active financial and housekeeping actions use the shared confirmation
    ok 13 - UI-140B3 active financial and housekeeping actions use the shared confirmation
      ---
      duration_ms: 10.995403
      type: 'test'
      ...
    # Subtest: Cancel seed confirmation never sends a database-writing request
    ok 14 - Cancel seed confirmation never sends a database-writing request
      ---
      duration_ms: 3.15748
      type: 'test'
      ...
    # Subtest: Confirmed seed makes one request and refreshes inventory
    ok 15 - Confirmed seed makes one request and refreshes inventory
      ---
      duration_ms: 2.295186
      type: 'test'
      ...
    # Subtest: Busy inventory blocks seeding before confirmation or request
    ok 16 - Busy inventory blocks seeding before confirmation or request
      ---
      duration_ms: 1.110119
      type: 'test'
      ...
    # Subtest: allows approved future reservation to be cancelled by Admin
    ok 17 - allows approved future reservation to be cancelled by Admin
      ---
      duration_ms: 1.950361
      type: 'test'
      ...
    # Subtest: rejects cancellation after scheduled check-in time
    ok 18 - rejects cancellation after scheduled check-in time
      ---
      duration_ms: 0.488845
      type: 'test'
      ...
    # Subtest: rejects cancellation exactly at check-in start
    ok 19 - rejects cancellation exactly at check-in start
      ---
      duration_ms: 1.199295
      type: 'test'
      ...
    # Subtest: rejects cancellation of a previously checked-in stay
    ok 20 - rejects cancellation of a previously checked-in stay
      ---
      duration_ms: 0.251932
      type: 'test'
      ...
    # Subtest: rejects cancellation when any accommodation item has invalid schedule
    ok 21 - rejects cancellation when any accommodation item has invalid schedule
      ---
      duration_ms: 0.36884
      type: 'test'
      ...
    # Subtest: rejects cancellation for completed or No-Show records
    ok 22 - rejects cancellation for completed or No-Show records
      ---
      duration_ms: 0.339866
      type: 'test'
      ...
    # Subtest: Admin UI hides cancellation after first check-in and retains No-Show option
    ok 23 - Admin UI hides cancellation after first check-in and retains No-Show option
      ---
      duration_ms: 0.621974
      type: 'test'
      ...
    # Subtest: Booking availability gives different explanations for booked vs ended
    ok 24 - Booking availability gives different explanations for booked vs ended
      ---
      duration_ms: 0.85431
      type: 'test'
      ...
    # Subtest: UI-143B compact styling is scoped to five active Admin pages and screen only
    ok 25 - UI-143B compact styling is scoped to five active Admin pages and screen only
      ---
      duration_ms: 2.250272
      type: 'test'
      ...
    # Subtest: UI-143B retains form controls and existing access boundaries
    ok 26 - UI-143B retains form controls and existing access boundaries
      ---
      duration_ms: 2.214425
      type: 'test'
      ...
    # Subtest: UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
    ok 27 - UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
      ---
      duration_ms: 5.040486
      type: 'test'
      ...
    # Subtest: UI-145 shared donut totals, percentages, exact peso values and reduced motion
    ok 28 - UI-145 shared donut totals, percentages, exact peso values and reduced motion
      ---
      duration_ms: 47.8629
      type: 'test'
      ...
    # Subtest: UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
    ok 29 - UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
      ---
      duration_ms: 3.404383
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: no token denied before DB access
    ok 30 - POST /api/rooms/categories: no token denied before DB access
      ---
      duration_ms: 91.43406
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: fake Admin token denied
    ok 31 - POST /api/rooms/categories: fake Admin token denied
      ---
      duration_ms: 13.143985
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Front Desk token denied
    ok 32 - POST /api/rooms/categories: Front Desk token denied
      ---
      duration_ms: 13.345765
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Customer token denied
    ok 33 - POST /api/rooms/categories: Customer token denied
      ---
      duration_ms: 6.593232
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: valid Admin can reach handler
    ok 34 - POST /api/rooms/categories: valid Admin can reach handler
      ---
      duration_ms: 8.890292
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: no token denied before DB access
    ok 35 - POST /api/rooms/seed-defaults: no token denied before DB access
      ---
      duration_ms: 4.872381
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: fake Admin token denied
    ok 36 - POST /api/rooms/seed-defaults: fake Admin token denied
      ---
      duration_ms: 5.971729
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Front Desk token denied
    ok 37 - POST /api/rooms/seed-defaults: Front Desk token denied
      ---
      duration_ms: 10.521685
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Customer token denied
    ok 38 - POST /api/rooms/seed-defaults: Customer token denied
      ---
      duration_ms: 16.381415
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: valid Admin can reach handler
    ok 39 - POST /api/rooms/seed-defaults: valid Admin can reach handler
      ---
      duration_ms: 8.714764
      type: 'test'
      ...
    # Subtest: POST /api/rooms: no token denied before DB access
    ok 40 - POST /api/rooms: no token denied before DB access
      ---
      duration_ms: 5.058529
      type: 'test'
      ...
    # Subtest: POST /api/rooms: fake Admin token denied
    ok 41 - POST /api/rooms: fake Admin token denied
      ---
      duration_ms: 12.673994
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Front Desk token denied
    ok 42 - POST /api/rooms: Front Desk token denied
      ---
      duration_ms: 9.235177
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Customer token denied
    ok 43 - POST /api/rooms: Customer token denied
      ---
      duration_ms: 6.382106
      type: 'test'
      ...
    # Subtest: POST /api/rooms: valid Admin can reach handler
    ok 44 - POST /api/rooms: valid Admin can reach handler
      ---
      duration_ms: 3.437755
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: no token denied before DB access
    ok 45 - PUT /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 12.346261
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: fake Admin token denied
    ok 46 - PUT /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 6.040921
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Front Desk token denied
    ok 47 - PUT /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 3.618834
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Customer token denied
    ok 48 - PUT /api/rooms/7: Customer token denied
      ---
      duration_ms: 2.959881
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: valid Admin can reach handler
    ok 49 - PUT /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 4.067995
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: no token denied before DB access
    ok 50 - DELETE /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 14.981634
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: fake Admin token denied
    ok 51 - DELETE /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 6.981226
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Front Desk token denied
    ok 52 - DELETE /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 4.294098
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Customer token denied
    ok 53 - DELETE /api/rooms/7: Customer token denied
      ---
      duration_ms: 5.175077
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: valid Admin can reach handler
    ok 54 - DELETE /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 8.897065
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: no token denied before DB access
    ok 55 - POST /api/map-markers: no token denied before DB access
      ---
      duration_ms: 5.579575
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: fake Admin token denied
    ok 56 - POST /api/map-markers: fake Admin token denied
      ---
      duration_ms: 3.740803
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Front Desk token denied
    ok 57 - POST /api/map-markers: Front Desk token denied
      ---
      duration_ms: 3.080737
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Customer token denied
    ok 58 - POST /api/map-markers: Customer token denied
      ---
      duration_ms: 8.696509
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: valid Admin can reach handler
    ok 59 - POST /api/map-markers: valid Admin can reach handler
      ---
      duration_ms: 3.387522
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: no token denied before DB access
    ok 60 - PUT /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 3.197415
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: fake Admin token denied
    ok 61 - PUT /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 3.407488
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Front Desk token denied
    ok 62 - PUT /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 3.245335
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Customer token denied
    ok 63 - PUT /api/map-markers/7: Customer token denied
      ---
      duration_ms: 3.409643
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: valid Admin can reach handler
    ok 64 - PUT /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 2.74074
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: no token denied before DB access
    ok 65 - DELETE /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 3.026856
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: fake Admin token denied
    ok 66 - DELETE /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 2.918713
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Front Desk token denied
    ok 67 - DELETE /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 4.257911
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Customer token denied
    ok 68 - DELETE /api/map-markers/7: Customer token denied
      ---
      duration_ms: 4.146972
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: valid Admin can reach handler
    ok 69 - DELETE /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 3.814861
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/categories
    ok 70 - Public browsing stays read-only: GET /api/rooms/categories
      ---
      duration_ms: 3.206192
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms
    ok 71 - Public browsing stays read-only: GET /api/rooms
      ---
      duration_ms: 2.289065
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/available
    ok 72 - Public browsing stays read-only: GET /api/rooms/available
      ---
      duration_ms: 1.9927
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/7
    ok 73 - Public browsing stays read-only: GET /api/rooms/7
      ---
      duration_ms: 1.681758
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/map-markers
    ok 74 - Public browsing stays read-only: GET /api/map-markers
      ---
      duration_ms: 2.485392
      type: 'test'
      ...
    # Subtest: Admin token cannot bypass current Front Desk database role
    ok 75 - Admin token cannot bypass current Front Desk database role
      ---
      duration_ms: 2.345961
      type: 'test'
      ...
    # Subtest: Disabled Admin token cannot modify Map Editor data
    ok 76 - Disabled Admin token cannot modify Map Editor data
      ---
      duration_ms: 3.456932
      type: 'test'
      ...
    # Subtest: Unverified Admin token cannot change accommodation prices
    ok 77 - Unverified Admin token cannot change accommodation prices
      ---
      duration_ms: 9.379948
      type: 'test'
      ...
    # Subtest: Admin Accommodation UI sends bearer token on mutations
    ok 78 - Admin Accommodation UI sends bearer token on mutations
      ---
      duration_ms: 1.470253
      type: 'test'
      ...
    # Subtest: Admin Map Editor UI sends bearer token on mutations
    ok 79 - Admin Map Editor UI sends bearer token on mutations
      ---
      duration_ms: 0.987619
      type: 'test'
      ...
    # Subtest: UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
    ok 80 - UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
      ---
      duration_ms: 2.899858
      type: 'test'
      ...
    # Subtest: UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
    ok 81 - UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
      ---
      duration_ms: 2.40891
      type: 'test'
      ...
    # Subtest: UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
    ok 82 - UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
      ---
      duration_ms: 1.453103
      type: 'test'
      ...
    # Subtest: UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
    ok 83 - UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
      ---
      duration_ms: 0.50186
      type: 'test'
      ...
    # Subtest: UI-134E all seven active Admin pages use scoped loading helper and valid scripts
    ok 84 - UI-134E all seven active Admin pages use scoped loading helper and valid scripts
      ---
      duration_ms: 6.686927
      type: 'test'
      ...
    # Subtest: map and marker layer use the same scrollable mobile viewport
    ok 85 - map and marker layer use the same scrollable mobile viewport
      ---
      duration_ms: 1.295766
      type: 'test'
      ...
    # Subtest: mobile screen scrolls enlarged map horizontally instead of shrinking markers
    ok 86 - mobile screen scrolls enlarged map horizontally instead of shrinking markers
      ---
      duration_ms: 0.411561
      type: 'test'
      ...
    # Subtest: existing percentage calculation remains correct when canvas scrolls
    ok 87 - existing percentage calculation remains correct when canvas scrolls
      ---
      duration_ms: 1.594285
      type: 'test'
      ...
    # Subtest: UI-148 Manage Map is collapsed by default, retains controls and visible status
    ok 88 - UI-148 Manage Map is collapsed by default, retains controls and visible status
      ---
      duration_ms: 1.471565
      type: 'test'
      ...
    # Subtest: UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
    ok 89 - UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
      ---
      duration_ms: 0.495728
      type: 'test'
      ...
    # Subtest: UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
    ok 90 - UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
      ---
      duration_ms: 2.060798
      type: 'test'
      ...
    # Subtest: UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
    ok 91 - UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
      ---
      duration_ms: 1.243147
      type: 'test'
      ...
    # Subtest: UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
    ok 92 - UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
      ---
      duration_ms: 0.268312
      type: 'test'
      ...
    # Subtest: UI-148C coordinate inputs and list labels are removed; movement remains available
    ok 93 - UI-148C coordinate inputs and list labels are removed; movement remains available
      ---
      duration_ms: 0.573433
      type: 'test'
      ...
    # Subtest: UI-148C marker movement clamps values, obeys locks and preserves non-position edits
    ok 94 - UI-148C marker movement clamps values, obeys locks and preserves non-position edits
      ---
      duration_ms: 1.42088
      type: 'test'
      ...
    # Subtest: all Admin navbar pages load mobile navigation and a valid favicon path
    ok 95 - all Admin navbar pages load mobile navigation and a valid favicon path
      ---
      duration_ms: 3.869042
      type: 'test'
      ...
    # Subtest: responsive CSS makes the mobile toggle and open menu visible
    ok 96 - responsive CSS makes the mobile toggle and open menu visible
      ---
      duration_ms: 0.267641
      type: 'test'
      ...
    # Subtest: mobile menu supports open, Escape, link selection and desktop reset
    ok 97 - mobile menu supports open, Escape, link selection and desktop reset
      ---
      duration_ms: 1.75757
      type: 'test'
      ...
    # Subtest: Seven Admin-only pages load the same theme last and opt in via body class
    ok 98 - Seven Admin-only pages load the same theme last and opt in via body class
      ---
      duration_ms: 2.726805
      type: 'test'
      ...
    # Subtest: Shared Front Desk pages and Admin redirects are not visually modified
    ok 99 - Shared Front Desk pages and Admin redirects are not visually modified
      ---
      duration_ms: 1.985066
      type: 'test'
      ...
    # Subtest: Muted Admin palette uses Manager navy/teal colors and neutral cards
    ok 100 - Muted Admin palette uses Manager navy/teal colors and neutral cards
      ---
      duration_ms: 0.467135
      type: 'test'
      ...
    # Subtest: Screen-only, scoped stylesheet never changes printed reports or booking logic
    ok 101 - Screen-only, scoped stylesheet never changes printed reports or booking logic
      ---
      duration_ms: 0.478355
      type: 'test'
      ...
    # Subtest: Theme does not remove Admin operational and financial controls
    ok 102 - Theme does not remove Admin operational and financial controls
      ---
      duration_ms: 0.540361
      type: 'test'
      ...
    # Subtest: /api/bookings: missing token cannot cancel
    ok 103 - /api/bookings: missing token cannot cancel
      ---
      duration_ms: 120.450132
      type: 'test'
      ...
    # Subtest: /api/bookings: fake token cannot cancel
    ok 104 - /api/bookings: fake token cannot cancel
      ---
      duration_ms: 20.728743
      type: 'test'
      ...
    # Subtest: /api/bookings: Front Desk token cannot cancel
    ok 105 - /api/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 11.493025
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current frontdesk role
    ok 106 - /api/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 8.936569
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current staff role
    ok 107 - /api/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 6.261962
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current manager role
    ok 108 - /api/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 5.65712
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current owner role
    ok 109 - /api/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 9.739542
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current housekeeping role
    ok 110 - /api/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 4.542884
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current customer role
    ok 111 - /api/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 7.385034
      type: 'test'
      ...
    # Subtest: /api/bookings: disabled Admin is blocked
    ok 112 - /api/bookings: disabled Admin is blocked
      ---
      duration_ms: 4.289369
      type: 'test'
      ...
    # Subtest: /api/bookings: unverified Admin is blocked
    ok 113 - /api/bookings: unverified Admin is blocked
      ---
      duration_ms: 15.090178
      type: 'test'
      ...
    # Subtest: /api/bookings: direct completion is blocked before reading a reservation
    ok 114 - /api/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 14.023521
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to pending
    ok 115 - /api/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 8.540016
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to approved
    ok 116 - /api/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 7.023988
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to rejected
    ok 117 - /api/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 14.799694
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to cancelled
    ok 118 - /api/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 7.883828
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 103 cannot be reopened
    ok 119 - /api/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 5.70561
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 104 cannot be reopened
    ok 120 - /api/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 3.452453
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 105 cannot be reopened
    ok 121 - /api/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 3.309696
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 122 - /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 22.034389
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 123 - /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 3.704765
      type: 'test'
      ...
    # Subtest: /api/bookings: expired or missing cancellation schedule cannot change reservation
    ok 124 - /api/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 4.794555
      type: 'test'
      ...
    # Subtest: /api/bookings: retrying an unchanged pre-check-in status does not write
    ok 125 - /api/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 3.638168
      type: 'test'
      ...
    # Subtest: /api/bookings: invalid IDs and status are rejected without reservation writes
    ok 126 - /api/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 11.350092
      type: 'test'
      ...
    # Subtest: /api/bookings: missing reservation returns 404
    ok 127 - /api/bookings: missing reservation returns 404
      ---
      duration_ms: 2.992041
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent check-in cannot be overwritten
    ok 128 - /api/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 3.527764
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent completion cannot be overwritten
    ok 129 - /api/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 2.937409
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing token cannot cancel
    ok 130 - /api/admin/bookings: missing token cannot cancel
      ---
      duration_ms: 2.727405
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: fake token cannot cancel
    ok 131 - /api/admin/bookings: fake token cannot cancel
      ---
      duration_ms: 2.665791
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: Front Desk token cannot cancel
    ok 132 - /api/admin/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 2.846429
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current frontdesk role
    ok 133 - /api/admin/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 2.415902
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current staff role
    ok 134 - /api/admin/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 2.927601
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current manager role
    ok 135 - /api/admin/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 2.577305
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current owner role
    ok 136 - /api/admin/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 2.403359
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current housekeeping role
    ok 137 - /api/admin/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 2.955322
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current customer role
    ok 138 - /api/admin/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 2.794391
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: disabled Admin is blocked
    ok 139 - /api/admin/bookings: disabled Admin is blocked
      ---
      duration_ms: 2.588696
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: unverified Admin is blocked
    ok 140 - /api/admin/bookings: unverified Admin is blocked
      ---
      duration_ms: 2.052141
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: direct completion is blocked before reading a reservation
    ok 141 - /api/admin/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 1.890889
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to pending
    ok 142 - /api/admin/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 2.257376
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to approved
    ok 143 - /api/admin/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 5.654409
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to rejected
    ok 144 - /api/admin/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 5.217026
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to cancelled
    ok 145 - /api/admin/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 2.792296
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 103 cannot be reopened
    ok 146 - /api/admin/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 2.990929
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 104 cannot be reopened
    ok 147 - /api/admin/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 2.415471
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 105 cannot be reopened
    ok 148 - /api/admin/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 2.754957
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 149 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 3.20535
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 150 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 3.314064
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
    ok 151 - /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 4.207536
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: retrying an unchanged pre-check-in status does not write
    ok 152 - /api/admin/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 2.383773
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: invalid IDs and status are rejected without reservation writes
    ok 153 - /api/admin/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 11.979635
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing reservation returns 404
    ok 154 - /api/admin/bookings: missing reservation returns 404
      ---
      duration_ms: 4.367576
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent check-in cannot be overwritten
    ok 155 - /api/admin/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 3.575903
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent completion cannot be overwritten
    ok 156 - /api/admin/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 3.582366
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: missing caller cannot write payment state
    ok 157 - legacy payment 101/mark-paid: missing caller cannot write payment state
      ---
      duration_ms: 2.757773
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: fake caller cannot write payment state
    ok 158 - legacy payment 101/mark-paid: fake caller cannot write payment state
      ---
      duration_ms: 2.760928
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Front Desk caller cannot write payment state
    ok 159 - legacy payment 101/mark-paid: Front Desk caller cannot write payment state
      ---
      duration_ms: 2.454454
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Admin caller cannot write payment state
    ok 160 - legacy payment 101/mark-paid: Admin caller cannot write payment state
      ---
      duration_ms: 3.844456
      type: 'test'
      ...
    # Subtest: legacy payment 101: missing caller cannot write payment state
    ok 161 - legacy payment 101: missing caller cannot write payment state
      ---
      duration_ms: 2.82023
      type: 'test'
      ...
    # Subtest: legacy payment 101: fake caller cannot write payment state
    ok 162 - legacy payment 101: fake caller cannot write payment state
      ---
      duration_ms: 1.894106
      type: 'test'
      ...
    # Subtest: legacy payment 101: Front Desk caller cannot write payment state
    ok 163 - legacy payment 101: Front Desk caller cannot write payment state
      ---
      duration_ms: 1.950391
      type: 'test'
      ...
    # Subtest: legacy payment 101: Admin caller cannot write payment state
    ok 164 - legacy payment 101: Admin caller cannot write payment state
      ---
      duration_ms: 2.205318
      type: 'test'
      ...
    # Subtest: UI-77 six overview cards preserve every existing metric ID once
    not ok 165 - UI-77 six overview cards preserve every existing metric ID once
      ---
      duration_ms: 1.253597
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
      duration_ms: 3.829899
      type: 'test'
      ...
    # Subtest: UI-77 dashboard responsive grid has three, two, and one columns
    ok 167 - UI-77 dashboard responsive grid has three, two, and one columns
      ---
      duration_ms: 0.249447
      type: 'test'
      ...
    # Subtest: Admin password disclosure begins hidden and preserves signed password API
    ok 168 - Admin password disclosure begins hidden and preserves signed password API
      ---
      duration_ms: 1.764583
      type: 'test'
      ...
    # Subtest: Open, close, reset passwords and prevent collapse during submission
    ok 169 - Open, close, reset passwords and prevent collapse during submission
      ---
      duration_ms: 2.239482
      type: 'test'
      ...
    # Subtest: Admin receipt offers distinct thermal and A4 controls
    ok 170 - Admin receipt offers distinct thermal and A4 controls
      ---
      duration_ms: 1.007536
      type: 'test'
      ...
    # Subtest: A4 print stylesheet names A4 paper and retains thermal CSS
    ok 171 - A4 print stylesheet names A4 paper and retains thermal CSS
      ---
      duration_ms: 0.724546
      type: 'test'
      ...
    # Subtest: printer controls choose a mode and return to normal after preview
    ok 172 - printer controls choose a mode and return to normal after preview
      ---
      duration_ms: 1.872094
      type: 'test'
      ...
    # Subtest: Admin receipt HTML includes the preview container and stylesheet
    ok 173 - Admin receipt HTML includes the preview container and stylesheet
      ---
      duration_ms: 1.523913
      type: 'test'
      ...
    # Subtest: Admin CSS overrides legacy hidden \#thermalReceipt rule
    ok 174 - Admin CSS overrides legacy hidden \#thermalReceipt rule
      ---
      duration_ms: 0.33687
      type: 'test'
      ...
    # Subtest: Admin receipt retains 80mm preview and print layout
    ok 175 - Admin receipt retains 80mm preview and print layout
      ---
      duration_ms: 0.360124
      type: 'test'
      ...
    # Subtest: Admin receipt loader renders content or a visible error
    ok 176 - Admin receipt loader renders content or a visible error
      ---
      duration_ms: 0.257282
      type: 'test'
      ...
    # Subtest: Bar charts hide the misleading single-swatch legend
    ok 177 - Bar charts hide the misleading single-swatch legend
      ---
      duration_ms: 2.81526
      type: 'test'
      ...
    # Subtest: Most-booked accommodation displays whole-number count ticks
    ok 178 - Most-booked accommodation displays whole-number count ticks
      ---
      duration_ms: 1.537348
      type: 'test'
      ...
    # Subtest: UI-81 reports retain both paid-charge figures in one card, not the three removed cards
    ok 179 - UI-81 reports retain both paid-charge figures in one card, not the three removed cards
      ---
      duration_ms: 1.541635
      type: 'test'
      ...
    # Subtest: UI-34 reports retain paid charges, accurate caveat and balanced print layout
    ok 180 - UI-34 reports retain paid charges, accurate caveat and balanced print layout
      ---
      duration_ms: 0.510245
      type: 'test'
      ...
    # Subtest: UI-34 walk-in preview shows full accommodation payment and NO 50% card
    ok 181 - UI-34 walk-in preview shows full accommodation payment and NO 50% card
      ---
      duration_ms: 24.975993
      type: 'test'
      ...
    # Subtest: UI-34 Facebook manual reservation still previews a 50% minimum payment
    ok 182 - UI-34 Facebook manual reservation still previews a 50% minimum payment
      ---
      duration_ms: 1.719639
      type: 'test'
      ...
    # Subtest: UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
    ok 183 - UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
      ---
      duration_ms: 0.498514
      type: 'test'
      ...
    # Subtest: Invalid report dates rejected without any query
    ok 184 - Invalid report dates rejected without any query
      ---
      duration_ms: 2.794601
      type: 'test'
      ...
    # Subtest: Only paid charges are read, using bounded inclusive date range
    ok 185 - Only paid charges are read, using bounded inclusive date range
      ---
      duration_ms: 3.787099
      type: 'test'
      ...
    # Subtest: The report endpoint is signed Admin-only
    ok 186 - The report endpoint is signed Admin-only
      ---
      duration_ms: 0.242514
      type: 'test'
      ...
    # Subtest: October receipt reconciles to ₱5850 after extra-bed overlap
    ok 187 - October receipt reconciles to ₱5850 after extra-bed overlap
      ---
      duration_ms: 0.613529
      type: 'test'
      ...
    # Subtest: Extra-bed not in legacy window is NOT deducted
    ok 188 - Extra-bed not in legacy window is NOT deducted
      ---
      duration_ms: 0.285745
      type: 'test'
      ...
    # Subtest: Paid charges may occur even when booking is outside reservation list
    ok 189 - Paid charges may occur even when booking is outside reservation list
      ---
      duration_ms: 0.266058
      type: 'test'
      ...
    # Subtest: The report makes all financial sources visible as estimates
    ok 190 - The report makes all financial sources visible as estimates
      ---
      duration_ms: 0.503913
      type: 'test'
      ...
    # Subtest: Dated entrance refunds and corrections are returned without guest details
    ok 191 - Dated entrance refunds and corrections are returned without guest details
      ---
      duration_ms: 0.606655
      type: 'test'
      ...
    # Subtest: Separate displayed estimates preserve base and paid-charge overlap; dated refunds reconcile independently
    ok 192 - Separate displayed estimates preserve base and paid-charge overlap; dated refunds reconcile independently
      ---
      duration_ms: 2.471727
      type: 'test'
      ...
    # Subtest: Without verified refund totals the UI must not show net collections
    ok 193 - Without verified refund totals the UI must not show net collections
      ---
      duration_ms: 3.022748
      type: 'test'
      ...
    # Subtest: Global page decorations exist, but Admin Reports hides them when printing
    ok 194 - Global page decorations exist, but Admin Reports hides them when printing
      ---
      duration_ms: 1.469621
      type: 'test'
      ...
    # Subtest: A4 landscape print still displays reports and all nine charts
    ok 195 - A4 landscape print still displays reports and all nine charts
      ---
      duration_ms: 0.399628
      type: 'test'
      ...
    # Subtest: Print CSS section can be located after LF and CRLF checkout
    ok 196 - Print CSS section can be located after LF and CRLF checkout
      ---
      duration_ms: 1.421521
      type: 'test'
      ...
    # Subtest: Report makes estimated collection semantics explicit on screen and print
    ok 197 - Report makes estimated collection semantics explicit on screen and print
      ---
      duration_ms: 1.65582
      type: 'test'
      ...
    # Subtest: Unpaid downpayment is not counted as collected cash
    ok 198 - Unpaid downpayment is not counted as collected cash
      ---
      duration_ms: 3.294728
      type: 'test'
      ...
