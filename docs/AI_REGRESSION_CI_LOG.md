# Isolated System Regression — testing branch

Source commit: eabb772ccc5b9c87b72ea9120dd78fec698c6224
Exit code: 1

Discovered ordinary test files: 163
Network isolated (loopback only); real database integration and standalone smoke tools excluded.

---
Summary:
      duration_ms: 0.729948
      type: 'test'
      ...
    1..1622
    # tests 1622
    # suites 0
    # pass 1620
    # fail 2
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 8461.843159

Failed subtests (if any):
    not ok 12 - UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
      ---
      duration_ms: 6.075475
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/action-confirm-ui140b.test.js:64:1'
      failureType: 'testCodeFailure'
      error: |-
        Expected values to be strictly equal:
        
        1 !== 2
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: 2
      actual: 1
      operator: 'strictEqual'
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/action-confirm-ui140b.test.js:77:12)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
        Test.processPendingSubtests (node:internal/test_runner/test:744:18)
        Test.postRun (node:internal/test_runner/test:1173:19)
        Test.run (node:internal/test_runner/test:1101:12)
    --
    not ok 1504 - UI-143D six role pages retain every original ID, script and stylesheet in order
      ---
      duration_ms: 4.695861
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/operations-compact-ui143d.test.js:231:1'
      failureType: 'testCodeFailure'
      error: |-
        housekeepingHTML/housekeepingDashboard.html
        + actual - expected
        ... Skipped lines
        
          [
            'accountEmail',
            'accountName',
            'hkArrivals',
            'hkCheckedIn',
        ...
            'hkTaskStatus',
        +   'hkUploadProofBody',
        +   'hkUploadProofClose',
        +   'hkUploadProofDialog',
        +   'hkUploadProofRoom',
        +   'hkUploadProofTitle',

First 1200 lines of TAP output (full output in workflow artifact):
    TAP version 13
    # Subtest: UI-134B canonical static paths resolve case and spelling on Vercel
    ok 1 - UI-134B canonical static paths resolve case and spelling on Vercel
      ---
      duration_ms: 4.047316
      type: 'test'
      ...
    # Subtest: UI-134B local frontend prefix, backend media and blob previews are preserved
    ok 2 - UI-134B local frontend prefix, backend media and blob previews are preserved
      ---
      duration_ms: 1.214024
      type: 'test'
      ...
    # Subtest: UI-134B spinner clears on load, error, timeout and cached image
    ok 3 - UI-134B spinner clears on load, error, timeout and cached image
      ---
      duration_ms: 2.622415
      type: 'test'
      ...
    # Subtest: UI-134B every manifest path exists with exact case
    ok 4 - UI-134B every manifest path exists with exact case
      ---
      duration_ms: 4.017799
      type: 'test'
      ...
    # Subtest: UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
    ok 5 - UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
      ---
      duration_ms: 1.102346
      type: 'test'
      ...
    # Subtest: accepts valid JPEG, PNG, WebP signatures
    ok 6 - accepts valid JPEG, PNG, WebP signatures
      ---
      duration_ms: 1.10979
      type: 'test'
      ...
    # Subtest: rejects scripts, renamed files and arbitrary bytes
    ok 7 - rejects scripts, renamed files and arbitrary bytes
      ---
      duration_ms: 0.173765
      type: 'test'
      ...
    # Subtest: prevents malformed media identifiers
    ok 8 - prevents malformed media identifiers
      ---
      duration_ms: 0.249717
      type: 'test'
      ...
    # Subtest: enforces bounded photo size
    ok 9 - enforces bounded photo size
      ---
      duration_ms: 0.132479
      type: 'test'
      ...
    # Subtest: UI-140B Admin staff and map actions use shared confirmation before write
    ok 10 - UI-140B Admin staff and map actions use shared confirmation before write
      ---
      duration_ms: 3.215206
      type: 'test'
      ...
    # Subtest: UI-140B confirmation executes callback once, locks controls, and does not replay failures
    ok 11 - UI-140B confirmation executes callback once, locks controls, and does not replay failures
      ---
      duration_ms: 3.846329
      type: 'test'
      ...
    # Subtest: UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
    not ok 12 - UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
      ---
      duration_ms: 6.075475
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/action-confirm-ui140b.test.js:64:1'
      failureType: 'testCodeFailure'
      error: |-
        Expected values to be strictly equal:
        
        1 !== 2
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: 2
      actual: 1
      operator: 'strictEqual'
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/action-confirm-ui140b.test.js:77:12)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
        Test.processPendingSubtests (node:internal/test_runner/test:744:18)
        Test.postRun (node:internal/test_runner/test:1173:19)
        Test.run (node:internal/test_runner/test:1101:12)
        async Test.processPendingSubtests (node:internal/test_runner/test:744:7)
      ...
    # Subtest: UI-140B3 active financial and housekeeping actions use the shared confirmation
    ok 13 - UI-140B3 active financial and housekeeping actions use the shared confirmation
      ---
      duration_ms: 8.626436
      type: 'test'
      ...
    # Subtest: UI156C3 normal Admin UI exposes no seed button or browser write action
    ok 14 - UI156C3 normal Admin UI exposes no seed button or browser write action
      ---
      duration_ms: 1.454666
      type: 'test'
      ...
    # Subtest: UI156C3 seeding is denied by default and blocked on production even with opt-in
    ok 15 - UI156C3 seeding is denied by default and blocked on production even with opt-in
      ---
      duration_ms: 0.226234
      type: 'test'
      ...
    # Subtest: UI156C3 only explicitly enabled designated test schema can seed
    ok 16 - UI156C3 only explicitly enabled designated test schema can seed
      ---
      duration_ms: 0.172122
      type: 'test'
      ...
    # Subtest: allows approved future reservation to be cancelled by Admin
    ok 17 - allows approved future reservation to be cancelled by Admin
      ---
      duration_ms: 1.883259
      type: 'test'
      ...
    # Subtest: rejects cancellation after scheduled check-in time
    ok 18 - rejects cancellation after scheduled check-in time
      ---
      duration_ms: 0.490369
      type: 'test'
      ...
    # Subtest: rejects cancellation exactly at check-in start
    ok 19 - rejects cancellation exactly at check-in start
      ---
      duration_ms: 1.189759
      type: 'test'
      ...
    # Subtest: rejects cancellation of a previously checked-in stay
    ok 20 - rejects cancellation of a previously checked-in stay
      ---
      duration_ms: 0.26682
      type: 'test'
      ...
    # Subtest: rejects cancellation when any accommodation item has invalid schedule
    ok 21 - rejects cancellation when any accommodation item has invalid schedule
      ---
      duration_ms: 0.421069
      type: 'test'
      ...
    # Subtest: rejects cancellation for completed or No-Show records
    ok 22 - rejects cancellation for completed or No-Show records
      ---
      duration_ms: 0.39453
      type: 'test'
      ...
    # Subtest: Admin UI hides cancellation after first check-in and retains No-Show option
    ok 23 - Admin UI hides cancellation after first check-in and retains No-Show option
      ---
      duration_ms: 0.739305
      type: 'test'
      ...
    # Subtest: Booking availability gives different explanations for booked vs ended
    ok 24 - Booking availability gives different explanations for booked vs ended
      ---
      duration_ms: 0.893224
      type: 'test'
      ...
    # Subtest: UI-143B compact styling is scoped to five active Admin pages and screen only
    ok 25 - UI-143B compact styling is scoped to five active Admin pages and screen only
      ---
      duration_ms: 2.160319
      type: 'test'
      ...
    # Subtest: UI-143B retains form controls and existing access boundaries
    ok 26 - UI-143B retains form controls and existing access boundaries
      ---
      duration_ms: 2.36915
      type: 'test'
      ...
    # Subtest: UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
    ok 27 - UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
      ---
      duration_ms: 5.049613
      type: 'test'
      ...
    # Subtest: UI-145 shared donut totals, percentages, exact peso values and reduced motion
    ok 28 - UI-145 shared donut totals, percentages, exact peso values and reduced motion
      ---
      duration_ms: 43.97297
      type: 'test'
      ...
    # Subtest: UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
    ok 29 - UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
      ---
      duration_ms: 3.438874
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: no token denied before DB access
    ok 30 - POST /api/rooms/categories: no token denied before DB access
      ---
      duration_ms: 110.9979
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: fake Admin token denied
    ok 31 - POST /api/rooms/categories: fake Admin token denied
      ---
      duration_ms: 7.925173
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Front Desk token denied
    ok 32 - POST /api/rooms/categories: Front Desk token denied
      ---
      duration_ms: 11.874914
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Customer token denied
    ok 33 - POST /api/rooms/categories: Customer token denied
      ---
      duration_ms: 10.308629
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: valid Admin can reach handler
    ok 34 - POST /api/rooms/categories: valid Admin can reach handler
      ---
      duration_ms: 7.858127
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: no token denied before DB access
    ok 35 - POST /api/rooms/seed-defaults: no token denied before DB access
      ---
      duration_ms: 5.25045
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: fake Admin token denied
    ok 36 - POST /api/rooms/seed-defaults: fake Admin token denied
      ---
      duration_ms: 5.215524
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Front Desk token denied
    ok 37 - POST /api/rooms/seed-defaults: Front Desk token denied
      ---
      duration_ms: 9.871551
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Customer token denied
    ok 38 - POST /api/rooms/seed-defaults: Customer token denied
      ---
      duration_ms: 8.418206
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: valid Admin can reach handler
    ok 39 - POST /api/rooms/seed-defaults: valid Admin can reach handler
      ---
      duration_ms: 15.146565
      type: 'test'
      ...
    # Subtest: POST /api/rooms: no token denied before DB access
    ok 40 - POST /api/rooms: no token denied before DB access
      ---
      duration_ms: 6.540507
      type: 'test'
      ...
    # Subtest: POST /api/rooms: fake Admin token denied
    ok 41 - POST /api/rooms: fake Admin token denied
      ---
      duration_ms: 12.482613
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Front Desk token denied
    ok 42 - POST /api/rooms: Front Desk token denied
      ---
      duration_ms: 8.547819
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Customer token denied
    ok 43 - POST /api/rooms: Customer token denied
      ---
      duration_ms: 9.915492
      type: 'test'
      ...
    # Subtest: POST /api/rooms: valid Admin can reach handler
    ok 44 - POST /api/rooms: valid Admin can reach handler
      ---
      duration_ms: 3.776017
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: no token denied before DB access
    ok 45 - PUT /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 4.097459
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: fake Admin token denied
    ok 46 - PUT /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 6.840459
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Front Desk token denied
    ok 47 - PUT /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 7.252411
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Customer token denied
    ok 48 - PUT /api/rooms/7: Customer token denied
      ---
      duration_ms: 3.138923
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: valid Admin can reach handler
    ok 49 - PUT /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 3.489469
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: no token denied before DB access
    ok 50 - DELETE /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 6.062552
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: fake Admin token denied
    ok 51 - DELETE /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 4.616822
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Front Desk token denied
    ok 52 - DELETE /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 6.015333
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Customer token denied
    ok 53 - DELETE /api/rooms/7: Customer token denied
      ---
      duration_ms: 4.584692
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: valid Admin can reach handler
    ok 54 - DELETE /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 3.786376
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: no token denied before DB access
    ok 55 - POST /api/map-markers: no token denied before DB access
      ---
      duration_ms: 3.985362
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: fake Admin token denied
    ok 56 - POST /api/map-markers: fake Admin token denied
      ---
      duration_ms: 2.660296
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Front Desk token denied
    ok 57 - POST /api/map-markers: Front Desk token denied
      ---
      duration_ms: 2.86546
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Customer token denied
    ok 58 - POST /api/map-markers: Customer token denied
      ---
      duration_ms: 5.164588
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: valid Admin can reach handler
    ok 59 - POST /api/map-markers: valid Admin can reach handler
      ---
      duration_ms: 2.526314
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: no token denied before DB access
    ok 60 - PUT /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 2.090899
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: fake Admin token denied
    ok 61 - PUT /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 2.103252
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Front Desk token denied
    ok 62 - PUT /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 2.068205
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Customer token denied
    ok 63 - PUT /api/map-markers/7: Customer token denied
      ---
      duration_ms: 1.962979
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: valid Admin can reach handler
    ok 64 - PUT /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 2.087421
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: no token denied before DB access
    ok 65 - DELETE /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 2.053097
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: fake Admin token denied
    ok 66 - DELETE /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 2.252201
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Front Desk token denied
    ok 67 - DELETE /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 4.499402
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Customer token denied
    ok 68 - DELETE /api/map-markers/7: Customer token denied
      ---
      duration_ms: 4.67435
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: valid Admin can reach handler
    ok 69 - DELETE /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 4.260494
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/categories
    ok 70 - Public browsing stays read-only: GET /api/rooms/categories
      ---
      duration_ms: 2.634507
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms
    ok 71 - Public browsing stays read-only: GET /api/rooms
      ---
      duration_ms: 1.880555
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/available
    ok 72 - Public browsing stays read-only: GET /api/rooms/available
      ---
      duration_ms: 1.554643
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/7
    ok 73 - Public browsing stays read-only: GET /api/rooms/7
      ---
      duration_ms: 1.783783
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/map-markers
    ok 74 - Public browsing stays read-only: GET /api/map-markers
      ---
      duration_ms: 1.71327
      type: 'test'
      ...
    # Subtest: Admin token cannot bypass current Front Desk database role
    ok 75 - Admin token cannot bypass current Front Desk database role
      ---
      duration_ms: 2.590775
      type: 'test'
      ...
    # Subtest: Disabled Admin token cannot modify Map Editor data
    ok 76 - Disabled Admin token cannot modify Map Editor data
      ---
      duration_ms: 2.664794
      type: 'test'
      ...
    # Subtest: Unverified Admin token cannot change accommodation prices
    ok 77 - Unverified Admin token cannot change accommodation prices
      ---
      duration_ms: 2.501118
      type: 'test'
      ...
    # Subtest: Admin Accommodation UI sends bearer token on mutations
    ok 78 - Admin Accommodation UI sends bearer token on mutations
      ---
      duration_ms: 1.357905
      type: 'test'
      ...
    # Subtest: Admin Map Editor UI sends bearer token on mutations
    ok 79 - Admin Map Editor UI sends bearer token on mutations
      ---
      duration_ms: 0.978234
      type: 'test'
      ...
    # Subtest: Seed route permits only signed Admin with explicit test opt-in, never defaultdb
    ok 80 - Seed route permits only signed Admin with explicit test opt-in, never defaultdb
      ---
      duration_ms: 13.963558
      type: 'test'
      ...
    # Subtest: UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
    ok 81 - UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
      ---
      duration_ms: 2.418822
      type: 'test'
      ...
    # Subtest: UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
    ok 82 - UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
      ---
      duration_ms: 2.02203
      type: 'test'
      ...
    # Subtest: UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
    ok 83 - UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
      ---
      duration_ms: 1.225035
      type: 'test'
      ...
    # Subtest: UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
    ok 84 - UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
      ---
      duration_ms: 0.464621
      type: 'test'
      ...
    # Subtest: UI-134E all seven active Admin pages use scoped loading helper and valid scripts
    ok 85 - UI-134E all seven active Admin pages use scoped loading helper and valid scripts
      ---
      duration_ms: 6.383212
      type: 'test'
      ...
    # Subtest: map and marker layer use the same scrollable mobile viewport
    ok 86 - map and marker layer use the same scrollable mobile viewport
      ---
      duration_ms: 1.484141
      type: 'test'
      ...
    # Subtest: mobile screen scrolls enlarged map horizontally instead of shrinking markers
    ok 87 - mobile screen scrolls enlarged map horizontally instead of shrinking markers
      ---
      duration_ms: 0.453029
      type: 'test'
      ...
    # Subtest: existing percentage calculation remains correct when canvas scrolls
    ok 88 - existing percentage calculation remains correct when canvas scrolls
      ---
      duration_ms: 1.689606
      type: 'test'
      ...
    # Subtest: UI-148 Manage Map is collapsed by default, retains controls and visible status
    ok 89 - UI-148 Manage Map is collapsed by default, retains controls and visible status
      ---
      duration_ms: 2.028121
      type: 'test'
      ...
    # Subtest: UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
    ok 90 - UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
      ---
      duration_ms: 0.633857
      type: 'test'
      ...
    # Subtest: UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
    ok 91 - UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
      ---
      duration_ms: 2.710249
      type: 'test'
      ...
    # Subtest: UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
    ok 92 - UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
      ---
      duration_ms: 1.380898
      type: 'test'
      ...
    # Subtest: UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
    ok 93 - UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
      ---
      duration_ms: 0.203341
      type: 'test'
      ...
    # Subtest: UI-148C coordinate inputs and list labels are removed; movement remains available
    ok 94 - UI-148C coordinate inputs and list labels are removed; movement remains available
      ---
      duration_ms: 0.451346
      type: 'test'
      ...
    # Subtest: UI-148C marker movement clamps values, obeys locks and preserves non-position edits
    ok 95 - UI-148C marker movement clamps values, obeys locks and preserves non-position edits
      ---
      duration_ms: 1.214436
      type: 'test'
      ...
    # Subtest: QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
    ok 96 - QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
      ---
      duration_ms: 16.97407
      type: 'test'
      ...
    # Subtest: all Admin navbar pages load mobile navigation and a valid favicon path
    ok 97 - all Admin navbar pages load mobile navigation and a valid favicon path
      ---
      duration_ms: 3.552337
      type: 'test'
      ...
    # Subtest: responsive CSS makes the mobile toggle and open menu visible
    ok 98 - responsive CSS makes the mobile toggle and open menu visible
      ---
      duration_ms: 0.413956
      type: 'test'
      ...
    # Subtest: mobile menu supports open, Escape, link selection and desktop reset
    ok 99 - mobile menu supports open, Escape, link selection and desktop reset
      ---
      duration_ms: 2.109383
      type: 'test'
      ...
    # Subtest: Seven Admin-only pages load the same theme last and opt in via body class
    ok 100 - Seven Admin-only pages load the same theme last and opt in via body class
      ---
      duration_ms: 2.61999
      type: 'test'
      ...
    # Subtest: Shared Front Desk pages and Admin redirects are not visually modified
    ok 101 - Shared Front Desk pages and Admin redirects are not visually modified
      ---
      duration_ms: 1.449837
      type: 'test'
      ...
    # Subtest: Muted Admin palette uses Manager navy/teal colors and neutral cards
    ok 102 - Muted Admin palette uses Manager navy/teal colors and neutral cards
      ---
      duration_ms: 0.424285
      type: 'test'
      ...
    # Subtest: Screen-only, scoped stylesheet never changes printed reports or booking logic
    ok 103 - Screen-only, scoped stylesheet never changes printed reports or booking logic
      ---
      duration_ms: 0.480551
      type: 'test'
      ...
    # Subtest: Theme does not remove Admin operational and financial controls
    ok 104 - Theme does not remove Admin operational and financial controls
      ---
      duration_ms: 0.497873
      type: 'test'
      ...
    # Subtest: /api/bookings: missing token cannot cancel
    ok 105 - /api/bookings: missing token cannot cancel
      ---
      duration_ms: 94.801769
      type: 'test'
      ...
    # Subtest: /api/bookings: fake token cannot cancel
    ok 106 - /api/bookings: fake token cannot cancel
      ---
      duration_ms: 12.33684
      type: 'test'
      ...
    # Subtest: /api/bookings: Front Desk token cannot cancel
    ok 107 - /api/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 5.559659
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current frontdesk role
    ok 108 - /api/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 5.739937
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current staff role
    ok 109 - /api/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 6.32872
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current manager role
    ok 110 - /api/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 5.417723
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current owner role
    ok 111 - /api/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 8.096604
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current housekeeping role
    ok 112 - /api/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 5.286047
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current customer role
    ok 113 - /api/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 6.832352
      type: 'test'
      ...
    # Subtest: /api/bookings: disabled Admin is blocked
    ok 114 - /api/bookings: disabled Admin is blocked
      ---
      duration_ms: 3.975771
      type: 'test'
      ...
    # Subtest: /api/bookings: unverified Admin is blocked
    ok 115 - /api/bookings: unverified Admin is blocked
      ---
      duration_ms: 9.128558
      type: 'test'
      ...
    # Subtest: /api/bookings: direct completion is blocked before reading a reservation
    ok 116 - /api/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 6.708622
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to pending
    ok 117 - /api/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 7.917498
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to approved
    ok 118 - /api/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 5.244699
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to rejected
    ok 119 - /api/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 9.246489
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to cancelled
    ok 120 - /api/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 3.396535
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 103 cannot be reopened
    ok 121 - /api/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 4.256587
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 104 cannot be reopened
    ok 122 - /api/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 3.238629
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 105 cannot be reopened
    ok 123 - /api/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 2.601896
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 124 - /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 33.157229
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 125 - /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 6.739931
      type: 'test'
      ...
    # Subtest: /api/bookings: expired or missing cancellation schedule cannot change reservation
    ok 126 - /api/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 5.570789
      type: 'test'
      ...
    # Subtest: /api/bookings: retrying an unchanged pre-check-in status does not write
    ok 127 - /api/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 2.165358
      type: 'test'
      ...
    # Subtest: /api/bookings: invalid IDs and status are rejected without reservation writes
    ok 128 - /api/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 10.434534
      type: 'test'
      ...
    # Subtest: /api/bookings: missing reservation returns 404
    ok 129 - /api/bookings: missing reservation returns 404
      ---
      duration_ms: 3.448596
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent check-in cannot be overwritten
    ok 130 - /api/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 4.217153
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent completion cannot be overwritten
    ok 131 - /api/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 3.147779
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing token cannot cancel
    ok 132 - /api/admin/bookings: missing token cannot cancel
      ---
      duration_ms: 2.767065
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: fake token cannot cancel
    ok 133 - /api/admin/bookings: fake token cannot cancel
      ---
      duration_ms: 2.947493
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: Front Desk token cannot cancel
    ok 134 - /api/admin/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 2.122267
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current frontdesk role
    ok 135 - /api/admin/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 2.156361
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current staff role
    ok 136 - /api/admin/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 2.595705
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current manager role
    ok 137 - /api/admin/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 2.148606
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current owner role
    ok 138 - /api/admin/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 2.462906
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current housekeeping role
    ok 139 - /api/admin/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 4.446734
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current customer role
    ok 140 - /api/admin/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 3.018096
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: disabled Admin is blocked
    ok 141 - /api/admin/bookings: disabled Admin is blocked
      ---
      duration_ms: 3.014499
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: unverified Admin is blocked
    ok 142 - /api/admin/bookings: unverified Admin is blocked
      ---
      duration_ms: 3.070094
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: direct completion is blocked before reading a reservation
    ok 143 - /api/admin/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 3.08408
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to pending
    ok 144 - /api/admin/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 2.862034
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to approved
    ok 145 - /api/admin/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 6.884832
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to rejected
    ok 146 - /api/admin/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 5.025037
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to cancelled
    ok 147 - /api/admin/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 2.687767
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 103 cannot be reopened
    ok 148 - /api/admin/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 2.322683
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 104 cannot be reopened
    ok 149 - /api/admin/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 2.29482
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 105 cannot be reopened
    ok 150 - /api/admin/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 3.620184
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 151 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 4.123738
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 152 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 2.59834
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
    ok 153 - /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 4.054999
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: retrying an unchanged pre-check-in status does not write
    ok 154 - /api/admin/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 1.776069
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: invalid IDs and status are rejected without reservation writes
    ok 155 - /api/admin/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 8.59787
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing reservation returns 404
    ok 156 - /api/admin/bookings: missing reservation returns 404
      ---
      duration_ms: 2.708967
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent check-in cannot be overwritten
    ok 157 - /api/admin/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 2.743644
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent completion cannot be overwritten
    ok 158 - /api/admin/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 2.165589
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: missing caller cannot write payment state
    ok 159 - legacy payment 101/mark-paid: missing caller cannot write payment state
      ---
      duration_ms: 2.097701
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: fake caller cannot write payment state
    ok 160 - legacy payment 101/mark-paid: fake caller cannot write payment state
      ---
      duration_ms: 2.113261
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Front Desk caller cannot write payment state
    ok 161 - legacy payment 101/mark-paid: Front Desk caller cannot write payment state
      ---
      duration_ms: 2.212717
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Admin caller cannot write payment state
    ok 162 - legacy payment 101/mark-paid: Admin caller cannot write payment state
      ---
      duration_ms: 3.620264
      type: 'test'
      ...
    # Subtest: legacy payment 101: missing caller cannot write payment state
    ok 163 - legacy payment 101: missing caller cannot write payment state
      ---
      duration_ms: 2.734574
      type: 'test'
      ...
    # Subtest: legacy payment 101: fake caller cannot write payment state
    ok 164 - legacy payment 101: fake caller cannot write payment state
      ---
      duration_ms: 2.035806
      type: 'test'
      ...
    # Subtest: legacy payment 101: Front Desk caller cannot write payment state
    ok 165 - legacy payment 101: Front Desk caller cannot write payment state
      ---
      duration_ms: 1.777631
      type: 'test'
      ...
    # Subtest: legacy payment 101: Admin caller cannot write payment state
    ok 166 - legacy payment 101: Admin caller cannot write payment state
      ---
      duration_ms: 1.870736
      type: 'test'
      ...
    # Subtest: UI-77 six overview cards preserve every existing metric ID once
    ok 167 - UI-77 six overview cards preserve every existing metric ID once
      ---
      duration_ms: 5.259207
      type: 'test'
      ...
    # Subtest: UI-77 existing counters and revenue remain intact while daily sources combine
    ok 168 - UI-77 existing counters and revenue remain intact while daily sources combine
      ---
      duration_ms: 3.071847
      type: 'test'
      ...
    # Subtest: UI-77 dashboard responsive grid has three, two, and one columns
    ok 169 - UI-77 dashboard responsive grid has three, two, and one columns
      ---
      duration_ms: 0.326492
      type: 'test'
      ...
    # Subtest: UI-156B2 five status options group unsuccessful reservations without changing records
    ok 170 - UI-156B2 five status options group unsuccessful reservations without changing records
      ---
      duration_ms: 4.18853
      type: 'test'
      ...
    # Subtest: Admin password disclosure begins hidden and preserves signed password API
    ok 171 - Admin password disclosure begins hidden and preserves signed password API
      ---
      duration_ms: 1.512234
      type: 'test'
      ...
    # Subtest: Open, close, reset passwords and prevent collapse during submission
    ok 172 - Open, close, reset passwords and prevent collapse during submission
      ---
      duration_ms: 4.32208
      type: 'test'
      ...
    # Subtest: Admin receipt offers distinct thermal and A4 controls
    ok 173 - Admin receipt offers distinct thermal and A4 controls
      ---
      duration_ms: 1.56884
      type: 'test'
      ...
    # Subtest: A4 print stylesheet names A4 paper and retains thermal CSS
    ok 174 - A4 print stylesheet names A4 paper and retains thermal CSS
      ---
      duration_ms: 0.466224
      type: 'test'
      ...
    # Subtest: printer controls choose a mode and return to normal after preview
    ok 175 - printer controls choose a mode and return to normal after preview
      ---
      duration_ms: 2.160078
      type: 'test'
      ...
    # Subtest: Admin receipt HTML includes the preview container and stylesheet
    ok 176 - Admin receipt HTML includes the preview container and stylesheet
      ---
      duration_ms: 1.868882
      type: 'test'
      ...
    # Subtest: Admin CSS overrides legacy hidden \#thermalReceipt rule
    ok 177 - Admin CSS overrides legacy hidden \#thermalReceipt rule
      ---
      duration_ms: 0.392776
      type: 'test'
      ...
    # Subtest: Admin receipt retains 80mm preview and print layout
    ok 178 - Admin receipt retains 80mm preview and print layout
      ---
      duration_ms: 0.495198
      type: 'test'
      ...
    # Subtest: Admin receipt loader renders content or a visible error
    ok 179 - Admin receipt loader renders content or a visible error
      ---
      duration_ms: 0.276858
      type: 'test'
      ...
    # Subtest: Bar charts hide the misleading single-swatch legend
    ok 180 - Bar charts hide the misleading single-swatch legend
      ---
      duration_ms: 2.835624
      type: 'test'
      ...
    # Subtest: Most-booked accommodation displays whole-number count ticks
    ok 181 - Most-booked accommodation displays whole-number count ticks
      ---
      duration_ms: 1.40835
      type: 'test'
      ...
    # Subtest: UI-81 reports retain both paid-charge figures in one card, not the three removed cards
    ok 182 - UI-81 reports retain both paid-charge figures in one card, not the three removed cards
      ---
      duration_ms: 4.994369
      type: 'test'
      ...
    # Subtest: UI-34 reports retain paid charges, accurate caveat and balanced print layout
    ok 183 - UI-34 reports retain paid charges, accurate caveat and balanced print layout
      ---
      duration_ms: 0.508914
      type: 'test'
      ...
    # Subtest: UI-34 walk-in preview shows full accommodation payment and NO 50% card
    ok 184 - UI-34 walk-in preview shows full accommodation payment and NO 50% card
      ---
      duration_ms: 34.507329
      type: 'test'
      ...
    # Subtest: UI-34 Facebook manual reservation still previews a 50% minimum payment
    ok 185 - UI-34 Facebook manual reservation still previews a 50% minimum payment
      ---
      duration_ms: 1.998526
      type: 'test'
      ...
    # Subtest: UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
    ok 186 - UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
      ---
      duration_ms: 0.553728
      type: 'test'
      ...
    # Subtest: Invalid report dates rejected without any query
    ok 187 - Invalid report dates rejected without any query
      ---
      duration_ms: 1.831753
      type: 'test'
      ...
    # Subtest: Only paid charges are read, using bounded inclusive date range
    ok 188 - Only paid charges are read, using bounded inclusive date range
      ---
      duration_ms: 1.19528
      type: 'test'
      ...
    # Subtest: The report endpoint is signed Admin-only
    ok 189 - The report endpoint is signed Admin-only
      ---
      duration_ms: 0.143689
      type: 'test'
      ...
    # Subtest: October receipt reconciles to ₱5850 after extra-bed overlap
    ok 190 - October receipt reconciles to ₱5850 after extra-bed overlap
      ---
      duration_ms: 0.408445
      type: 'test'
      ...
    # Subtest: Extra-bed not in legacy window is NOT deducted
    ok 191 - Extra-bed not in legacy window is NOT deducted
      ---
      duration_ms: 0.180208
      type: 'test'
      ...
    # Subtest: Paid charges may occur even when booking is outside reservation list
    ok 192 - Paid charges may occur even when booking is outside reservation list
      ---
      duration_ms: 0.14396
      type: 'test'
      ...
    # Subtest: The report makes all financial sources visible as estimates
    ok 193 - The report makes all financial sources visible as estimates
      ---
      duration_ms: 0.301024
      type: 'test'
      ...
    # Subtest: Dated entrance refunds and corrections are returned without guest details
    ok 194 - Dated entrance refunds and corrections are returned without guest details
      ---
      duration_ms: 0.417894
      type: 'test'
      ...
    # Subtest: Separate displayed estimates preserve base and paid-charge overlap; dated refunds reconcile independently
    ok 195 - Separate displayed estimates preserve base and paid-charge overlap; dated refunds reconcile independently
      ---
      duration_ms: 1.581444
      type: 'test'
      ...
    # Subtest: Without verified refund totals the UI must not show net collections
    ok 196 - Without verified refund totals the UI must not show net collections
      ---
      duration_ms: 0.418564
      type: 'test'
      ...
    # Subtest: Global page decorations exist, but Admin Reports hides them when printing
    ok 197 - Global page decorations exist, but Admin Reports hides them when printing
      ---
