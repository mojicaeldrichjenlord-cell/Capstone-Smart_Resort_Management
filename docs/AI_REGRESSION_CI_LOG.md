# Isolated System Regression — testing branch

Source commit: 7828d5c97af23758cd261f42874af16ef0b8b821
Exit code: 1

Discovered ordinary test files: 162
Network isolated (loopback only); real database integration and standalone smoke tools excluded.

---
Summary:
      duration_ms: 0.478462
      type: 'test'
      ...
    1..1608
    # tests 1608
    # suites 0
    # pass 1600
    # fail 8
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 5691.719113

Failed subtests (if any):
    not ok 165 - UI-77 six overview cards preserve every existing metric ID once
      ---
      duration_ms: 0.808049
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
      duration_ms: 2.104936
      type: 'test'
      ...
    # Subtest: UI-77 dashboard responsive grid has three, two, and one columns
    --
    not ok 882 - DM-06 Customer AI Dark CSS follows the base dark and mobile layers
      ---
      duration_ms: 1.601747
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
      duration_ms: 1.969311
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
            '../customerCSS/customer-theme-tokens.css?v=20261121-dm01',
        +   '../customerCSS/customer-theme-toggle.css?v=20261205-ui153',
        -   '../customerCSS/customer-theme-toggle.css?v=20261121-dm04',
            '../customerCSS/customer-dark-skin-dm03.css?v=20261121-dm03',
            '../customerCSS/customer-comfort-polish-dm04.css?v=20261121-dm04',
            '../customerCSS/customer-mobile-nav-dm05.css?v=20261130-ui141',
    --
    not ok 950 - DM-01 tokens loaded once after current theme on all eight signed-in Customer pages
      ---
      duration_ms: 0.622539
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/customer-dark-comfort-dm04.test.js:43:1'
      failureType: 'testCodeFailure'
      error: 'index.html DM-02 toggle remains loaded'
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected:
      actual: |-
        customer-theme-tokens.css?v=20261121-dm01" />
          <link rel="stylesheet" href="../customerCSS/customer-theme-toggle.css?v=20261205-ui153" />
          <!-- DM-03: Soft Dark styling, screen-only and customer-only. Light Mode unaffected. -->
          <link rel="stylesheet" href="../customerCSS/customer-dark-skin-dm03.css?v=20261121-dm03" />
          <!-- DM-04: Soft Dark polish, background icon removal and My Bookings fixes. -->
          <link rel="stylesheet" href="../customerCSS/customer-comfort-polish-dm04.css?v=20261121-dm04" />
          <!-- DM-05: Compact signed-in Customer mobile menu, touch-friendly Theme row. -->
          <link rel="stylesheet" href="../customerCSS/customer-mobile-nav-dm05.css?v=20261130-ui141" />
          <!-- DM-06: Last dark-only AI concierge palette; keep Light Mode untouched. -->
          <link rel="stylesheet" href="../customerCSS/customer-ai-dark-polish-dm06.css?v=20261121-dm06" />
          <!-- DM-07: one compact, unified Customer AI concierge skin (must load last). -->
          <link rel="stylesheet" href="../sharedCSS/ai-concierge-dm07.css?v=20261121-dm08" />
    --
    not ok 956 - DM-04 polish loads before the mobile layer, never on public or staff pages
      ---
      duration_ms: 0.776762
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/customer-dark-theme-foundation-dm01.test.js:65:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /customer-theme-toggle\.css\?v=20261121-dm04/. Input:
        
        '<!doctype html>\n' +
          '<html lang="en">\n' +
          '  <head>\n' +
          '    <meta charset="UTF-8" />\n' +
          '  <!-- DM-02: Restore Customer theme before first paint; navbar switch initializes after DOM load. -->\n' +
          '  <script src="../sharedJS/customer-theme-toggle.js?v=20261130-ui141"></script>\n' +
          '\n' +
          '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n' +
          '\n' +
          '    <title>Arvic Seaside | Home</title>\n' +
          '    <!-- Arvic Seaside: square brand favicon for browser tabs and Google Search. -->\n' +
          '    <link rel="icon" type="image/svg+xml" sizes="any" href="../favicon.svg" />\n' +
          '\n' +
          '    <link rel="stylesheet" href="../sharedCSS/global.css" />\n' +
    --
    not ok 1096 - UI-143C all five operational pages retain original IDs and script dependencies
      ---
      duration_ms: 1.918544
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/frontdesk-compact-ui143c.test.js:292:1'
      failureType: 'testCodeFailure'
      error: |-
        frontdeskHTML/frontdeskReservations.html
        + actual - expected
        
          [
        +   '../sharedJS/frontdesk-theme-toggle.js?v=20261205-ui153',
        -   '../sharedJS/frontdesk-theme-toggle.js?v=20261126-fddm06',
            '../sharedJS/toast.js',
            '../sharedJS/api-config.js?v=20261126-auth101',
            '../sharedJS/customer-booking-note-ui90.js?v=20261125-ui90',
            '../sharedJS/frontdesk-action-loading-ui134f.js?v=20261130-ui134f',
            '../frontdeskJS/frontdeskReservations.js?v=20261130-ui134f',
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected:
        0: '../sharedJS/frontdesk-theme-toggle.js?v=20261126-fddm06'
    --
    not ok 1490 - UI-143D six role pages retain every original ID, script and stylesheet in order
      ---
      duration_ms: 2.248926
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
    --
    not ok 1492 - UI-143D native theme button persists only its role preference, syncs storage and survives blocked storage
      ---
      duration_ms: 1.48268
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/operations-compact-ui143d.test.js:270:1'
      failureType: 'testCodeFailure'
      error: |-
        Expected values to be strictly equal:
        
        'span' !== 'button'
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: 'button'
      actual: 'span'
      operator: 'strictEqual'
      stack: |-
        Object.createElement (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/operations-compact-ui143d.test.js:265:351)
        init (evalmachine.<anonymous>:37:27)
        boot (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/operations-compact-ui143d.test.js:267:49)
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/operations-compact-ui143d.test.js:272:12)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)

First 1200 lines of TAP output (full output in workflow artifact):
    TAP version 13
    # Subtest: UI-134B canonical static paths resolve case and spelling on Vercel
    ok 1 - UI-134B canonical static paths resolve case and spelling on Vercel
      ---
      duration_ms: 2.206519
      type: 'test'
      ...
    # Subtest: UI-134B local frontend prefix, backend media and blob previews are preserved
    ok 2 - UI-134B local frontend prefix, backend media and blob previews are preserved
      ---
      duration_ms: 0.780678
      type: 'test'
      ...
    # Subtest: UI-134B spinner clears on load, error, timeout and cached image
    ok 3 - UI-134B spinner clears on load, error, timeout and cached image
      ---
      duration_ms: 2.435831
      type: 'test'
      ...
    # Subtest: UI-134B every manifest path exists with exact case
    ok 4 - UI-134B every manifest path exists with exact case
      ---
      duration_ms: 3.834655
      type: 'test'
      ...
    # Subtest: UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
    ok 5 - UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
      ---
      duration_ms: 0.587747
      type: 'test'
      ...
    # Subtest: accepts valid JPEG, PNG, WebP signatures
    ok 6 - accepts valid JPEG, PNG, WebP signatures
      ---
      duration_ms: 0.694137
      type: 'test'
      ...
    # Subtest: rejects scripts, renamed files and arbitrary bytes
    ok 7 - rejects scripts, renamed files and arbitrary bytes
      ---
      duration_ms: 0.105579
      type: 'test'
      ...
    # Subtest: prevents malformed media identifiers
    ok 8 - prevents malformed media identifiers
      ---
      duration_ms: 0.157277
      type: 'test'
      ...
    # Subtest: enforces bounded photo size
    ok 9 - enforces bounded photo size
      ---
      duration_ms: 0.061943
      type: 'test'
      ...
    # Subtest: UI-140B Admin staff and map actions use shared confirmation before write
    ok 10 - UI-140B Admin staff and map actions use shared confirmation before write
      ---
      duration_ms: 1.920602
      type: 'test'
      ...
    # Subtest: UI-140B confirmation executes callback once, locks controls, and does not replay failures
    ok 11 - UI-140B confirmation executes callback once, locks controls, and does not replay failures
      ---
      duration_ms: 1.668368
      type: 'test'
      ...
    # Subtest: UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
    ok 12 - UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
      ---
      duration_ms: 5.841834
      type: 'test'
      ...
    # Subtest: UI-140B3 active financial and housekeeping actions use the shared confirmation
    ok 13 - UI-140B3 active financial and housekeeping actions use the shared confirmation
      ---
      duration_ms: 5.139029
      type: 'test'
      ...
    # Subtest: Cancel seed confirmation never sends a database-writing request
    ok 14 - Cancel seed confirmation never sends a database-writing request
      ---
      duration_ms: 1.394865
      type: 'test'
      ...
    # Subtest: Confirmed seed makes one request and refreshes inventory
    ok 15 - Confirmed seed makes one request and refreshes inventory
      ---
      duration_ms: 0.924505
      type: 'test'
      ...
    # Subtest: Busy inventory blocks seeding before confirmation or request
    ok 16 - Busy inventory blocks seeding before confirmation or request
      ---
      duration_ms: 0.468507
      type: 'test'
      ...
    # Subtest: allows approved future reservation to be cancelled by Admin
    ok 17 - allows approved future reservation to be cancelled by Admin
      ---
      duration_ms: 1.122133
      type: 'test'
      ...
    # Subtest: rejects cancellation after scheduled check-in time
    ok 18 - rejects cancellation after scheduled check-in time
      ---
      duration_ms: 0.334154
      type: 'test'
      ...
    # Subtest: rejects cancellation exactly at check-in start
    ok 19 - rejects cancellation exactly at check-in start
      ---
      duration_ms: 1.252029
      type: 'test'
      ...
    # Subtest: rejects cancellation of a previously checked-in stay
    ok 20 - rejects cancellation of a previously checked-in stay
      ---
      duration_ms: 0.169495
      type: 'test'
      ...
    # Subtest: rejects cancellation when any accommodation item has invalid schedule
    ok 21 - rejects cancellation when any accommodation item has invalid schedule
      ---
      duration_ms: 0.202977
      type: 'test'
      ...
    # Subtest: rejects cancellation for completed or No-Show records
    ok 22 - rejects cancellation for completed or No-Show records
      ---
      duration_ms: 0.170707
      type: 'test'
      ...
    # Subtest: Admin UI hides cancellation after first check-in and retains No-Show option
    ok 23 - Admin UI hides cancellation after first check-in and retains No-Show option
      ---
      duration_ms: 0.355145
      type: 'test'
      ...
    # Subtest: Booking availability gives different explanations for booked vs ended
    ok 24 - Booking availability gives different explanations for booked vs ended
      ---
      duration_ms: 0.395797
      type: 'test'
      ...
    # Subtest: UI-143B compact styling is scoped to five active Admin pages and screen only
    ok 25 - UI-143B compact styling is scoped to five active Admin pages and screen only
      ---
      duration_ms: 1.399402
      type: 'test'
      ...
    # Subtest: UI-143B retains form controls and existing access boundaries
    ok 26 - UI-143B retains form controls and existing access boundaries
      ---
      duration_ms: 1.484359
      type: 'test'
      ...
    # Subtest: UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
    ok 27 - UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
      ---
      duration_ms: 3.092946
      type: 'test'
      ...
    # Subtest: UI-145 shared donut totals, percentages, exact peso values and reduced motion
    ok 28 - UI-145 shared donut totals, percentages, exact peso values and reduced motion
      ---
      duration_ms: 33.682763
      type: 'test'
      ...
    # Subtest: UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
    ok 29 - UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
      ---
      duration_ms: 2.075121
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: no token denied before DB access
    ok 30 - POST /api/rooms/categories: no token denied before DB access
      ---
      duration_ms: 59.362988
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: fake Admin token denied
    ok 31 - POST /api/rooms/categories: fake Admin token denied
      ---
      duration_ms: 22.142047
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Front Desk token denied
    ok 32 - POST /api/rooms/categories: Front Desk token denied
      ---
      duration_ms: 9.945936
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Customer token denied
    ok 33 - POST /api/rooms/categories: Customer token denied
      ---
      duration_ms: 7.426385
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: valid Admin can reach handler
    ok 34 - POST /api/rooms/categories: valid Admin can reach handler
      ---
      duration_ms: 10.841768
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: no token denied before DB access
    ok 35 - POST /api/rooms/seed-defaults: no token denied before DB access
      ---
      duration_ms: 4.054146
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: fake Admin token denied
    ok 36 - POST /api/rooms/seed-defaults: fake Admin token denied
      ---
      duration_ms: 3.505329
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Front Desk token denied
    ok 37 - POST /api/rooms/seed-defaults: Front Desk token denied
      ---
      duration_ms: 8.566255
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Customer token denied
    ok 38 - POST /api/rooms/seed-defaults: Customer token denied
      ---
      duration_ms: 6.100314
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: valid Admin can reach handler
    ok 39 - POST /api/rooms/seed-defaults: valid Admin can reach handler
      ---
      duration_ms: 3.736878
      type: 'test'
      ...
    # Subtest: POST /api/rooms: no token denied before DB access
    ok 40 - POST /api/rooms: no token denied before DB access
      ---
      duration_ms: 2.759534
      type: 'test'
      ...
    # Subtest: POST /api/rooms: fake Admin token denied
    ok 41 - POST /api/rooms: fake Admin token denied
      ---
      duration_ms: 7.752517
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Front Desk token denied
    ok 42 - POST /api/rooms: Front Desk token denied
      ---
      duration_ms: 4.270333
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Customer token denied
    ok 43 - POST /api/rooms: Customer token denied
      ---
      duration_ms: 2.990382
      type: 'test'
      ...
    # Subtest: POST /api/rooms: valid Admin can reach handler
    ok 44 - POST /api/rooms: valid Admin can reach handler
      ---
      duration_ms: 2.506532
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: no token denied before DB access
    ok 45 - PUT /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 5.957879
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: fake Admin token denied
    ok 46 - PUT /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 7.430501
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Front Desk token denied
    ok 47 - PUT /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 2.782879
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Customer token denied
    ok 48 - PUT /api/rooms/7: Customer token denied
      ---
      duration_ms: 2.599512
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: valid Admin can reach handler
    ok 49 - PUT /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 2.739904
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: no token denied before DB access
    ok 50 - DELETE /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 5.212554
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: fake Admin token denied
    ok 51 - DELETE /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 5.50721
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Front Desk token denied
    ok 52 - DELETE /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 2.871022
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Customer token denied
    ok 53 - DELETE /api/rooms/7: Customer token denied
      ---
      duration_ms: 3.953591
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: valid Admin can reach handler
    ok 54 - DELETE /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 2.532301
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: no token denied before DB access
    ok 55 - POST /api/map-markers: no token denied before DB access
      ---
      duration_ms: 2.998274
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: fake Admin token denied
    ok 56 - POST /api/map-markers: fake Admin token denied
      ---
      duration_ms: 2.02178
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Front Desk token denied
    ok 57 - POST /api/map-markers: Front Desk token denied
      ---
      duration_ms: 1.555246
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Customer token denied
    ok 58 - POST /api/map-markers: Customer token denied
      ---
      duration_ms: 3.845616
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: valid Admin can reach handler
    ok 59 - POST /api/map-markers: valid Admin can reach handler
      ---
      duration_ms: 2.299625
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: no token denied before DB access
    ok 60 - PUT /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 1.224958
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: fake Admin token denied
    ok 61 - PUT /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 1.672944
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Front Desk token denied
    ok 62 - PUT /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 1.591131
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Customer token denied
    ok 63 - PUT /api/map-markers/7: Customer token denied
      ---
      duration_ms: 1.432251
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: valid Admin can reach handler
    ok 64 - PUT /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 1.634355
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: no token denied before DB access
    ok 65 - DELETE /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 1.856722
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: fake Admin token denied
    ok 66 - DELETE /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 1.846646
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Front Desk token denied
    ok 67 - DELETE /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 2.164656
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Customer token denied
    ok 68 - DELETE /api/map-markers/7: Customer token denied
      ---
      duration_ms: 3.041308
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: valid Admin can reach handler
    ok 69 - DELETE /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 2.321392
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/categories
    ok 70 - Public browsing stays read-only: GET /api/rooms/categories
      ---
      duration_ms: 1.970964
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms
    ok 71 - Public browsing stays read-only: GET /api/rooms
      ---
      duration_ms: 1.410308
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/available
    ok 72 - Public browsing stays read-only: GET /api/rooms/available
      ---
      duration_ms: 1.221332
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/7
    ok 73 - Public browsing stays read-only: GET /api/rooms/7
      ---
      duration_ms: 1.220331
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/map-markers
    ok 74 - Public browsing stays read-only: GET /api/map-markers
      ---
      duration_ms: 1.260803
      type: 'test'
      ...
    # Subtest: Admin token cannot bypass current Front Desk database role
    ok 75 - Admin token cannot bypass current Front Desk database role
      ---
      duration_ms: 2.136012
      type: 'test'
      ...
    # Subtest: Disabled Admin token cannot modify Map Editor data
    ok 76 - Disabled Admin token cannot modify Map Editor data
      ---
      duration_ms: 2.715938
      type: 'test'
      ...
    # Subtest: Unverified Admin token cannot change accommodation prices
    ok 77 - Unverified Admin token cannot change accommodation prices
      ---
      duration_ms: 7.338472
      type: 'test'
      ...
    # Subtest: Admin Accommodation UI sends bearer token on mutations
    ok 78 - Admin Accommodation UI sends bearer token on mutations
      ---
      duration_ms: 1.330237
      type: 'test'
      ...
    # Subtest: Admin Map Editor UI sends bearer token on mutations
    ok 79 - Admin Map Editor UI sends bearer token on mutations
      ---
      duration_ms: 0.807208
      type: 'test'
      ...
    # Subtest: UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
    ok 80 - UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
      ---
      duration_ms: 2.151035
      type: 'test'
      ...
    # Subtest: UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
    ok 81 - UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
      ---
      duration_ms: 1.78293
      type: 'test'
      ...
    # Subtest: UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
    ok 82 - UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
      ---
      duration_ms: 1.478841
      type: 'test'
      ...
    # Subtest: UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
    ok 83 - UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
      ---
      duration_ms: 0.433133
      type: 'test'
      ...
    # Subtest: UI-134E all seven active Admin pages use scoped loading helper and valid scripts
    ok 84 - UI-134E all seven active Admin pages use scoped loading helper and valid scripts
      ---
      duration_ms: 5.604125
      type: 'test'
      ...
    # Subtest: map and marker layer use the same scrollable mobile viewport
    ok 85 - map and marker layer use the same scrollable mobile viewport
      ---
      duration_ms: 0.772806
      type: 'test'
      ...
    # Subtest: mobile screen scrolls enlarged map horizontally instead of shrinking markers
    ok 86 - mobile screen scrolls enlarged map horizontally instead of shrinking markers
      ---
      duration_ms: 0.278541
      type: 'test'
      ...
    # Subtest: existing percentage calculation remains correct when canvas scrolls
    ok 87 - existing percentage calculation remains correct when canvas scrolls
      ---
      duration_ms: 1.06031
      type: 'test'
      ...
    # Subtest: UI-148 Manage Map is collapsed by default, retains controls and visible status
    ok 88 - UI-148 Manage Map is collapsed by default, retains controls and visible status
      ---
      duration_ms: 0.794789
      type: 'test'
      ...
    # Subtest: UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
    ok 89 - UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
      ---
      duration_ms: 0.317279
      type: 'test'
      ...
    # Subtest: UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
    ok 90 - UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
      ---
      duration_ms: 1.124677
      type: 'test'
      ...
    # Subtest: UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
    ok 91 - UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
      ---
      duration_ms: 0.959017
      type: 'test'
      ...
    # Subtest: UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
    ok 92 - UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
      ---
      duration_ms: 0.180102
      type: 'test'
      ...
    # Subtest: UI-148C coordinate inputs and list labels are removed; movement remains available
    ok 93 - UI-148C coordinate inputs and list labels are removed; movement remains available
      ---
      duration_ms: 0.350369
      type: 'test'
      ...
    # Subtest: UI-148C marker movement clamps values, obeys locks and preserves non-position edits
    ok 94 - UI-148C marker movement clamps values, obeys locks and preserves non-position edits
      ---
      duration_ms: 0.956162
      type: 'test'
      ...
    # Subtest: all Admin navbar pages load mobile navigation and a valid favicon path
    ok 95 - all Admin navbar pages load mobile navigation and a valid favicon path
      ---
      duration_ms: 1.943302
      type: 'test'
      ...
    # Subtest: responsive CSS makes the mobile toggle and open menu visible
    ok 96 - responsive CSS makes the mobile toggle and open menu visible
      ---
      duration_ms: 0.197087
      type: 'test'
      ...
    # Subtest: mobile menu supports open, Escape, link selection and desktop reset
    ok 97 - mobile menu supports open, Escape, link selection and desktop reset
      ---
      duration_ms: 0.992878
      type: 'test'
      ...
    # Subtest: Seven Admin-only pages load the same theme last and opt in via body class
    ok 98 - Seven Admin-only pages load the same theme last and opt in via body class
      ---
      duration_ms: 1.960759
      type: 'test'
      ...
    # Subtest: Shared Front Desk pages and Admin redirects are not visually modified
    ok 99 - Shared Front Desk pages and Admin redirects are not visually modified
      ---
      duration_ms: 1.359951
      type: 'test'
      ...
    # Subtest: Muted Admin palette uses Manager navy/teal colors and neutral cards
    ok 100 - Muted Admin palette uses Manager navy/teal colors and neutral cards
      ---
      duration_ms: 0.280293
      type: 'test'
      ...
    # Subtest: Screen-only, scoped stylesheet never changes printed reports or booking logic
    ok 101 - Screen-only, scoped stylesheet never changes printed reports or booking logic
      ---
      duration_ms: 0.340634
      type: 'test'
      ...
    # Subtest: Theme does not remove Admin operational and financial controls
    ok 102 - Theme does not remove Admin operational and financial controls
      ---
      duration_ms: 0.31838
      type: 'test'
      ...
    # Subtest: /api/bookings: missing token cannot cancel
    ok 103 - /api/bookings: missing token cannot cancel
      ---
      duration_ms: 69.194087
      type: 'test'
      ...
    # Subtest: /api/bookings: fake token cannot cancel
    ok 104 - /api/bookings: fake token cannot cancel
      ---
      duration_ms: 6.067775
      type: 'test'
      ...
    # Subtest: /api/bookings: Front Desk token cannot cancel
    ok 105 - /api/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 8.392552
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current frontdesk role
    ok 106 - /api/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 8.443058
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current staff role
    ok 107 - /api/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 7.804015
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current manager role
    ok 108 - /api/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 4.393739
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current owner role
    ok 109 - /api/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 6.558886
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current housekeeping role
    ok 110 - /api/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 4.917519
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current customer role
    ok 111 - /api/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 5.738438
      type: 'test'
      ...
    # Subtest: /api/bookings: disabled Admin is blocked
    ok 112 - /api/bookings: disabled Admin is blocked
      ---
      duration_ms: 5.249665
      type: 'test'
      ...
    # Subtest: /api/bookings: unverified Admin is blocked
    ok 113 - /api/bookings: unverified Admin is blocked
      ---
      duration_ms: 3.630958
      type: 'test'
      ...
    # Subtest: /api/bookings: direct completion is blocked before reading a reservation
    ok 114 - /api/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 4.30791
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to pending
    ok 115 - /api/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 3.104194
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to approved
    ok 116 - /api/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 18.113344
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to rejected
    ok 117 - /api/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 6.560959
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to cancelled
    ok 118 - /api/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 5.737386
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 103 cannot be reopened
    ok 119 - /api/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 3.013577
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 104 cannot be reopened
    ok 120 - /api/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 3.497237
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 105 cannot be reopened
    ok 121 - /api/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 3.00956
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 122 - /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 21.52168
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 123 - /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 3.574473
      type: 'test'
      ...
    # Subtest: /api/bookings: expired or missing cancellation schedule cannot change reservation
    ok 124 - /api/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 4.028709
      type: 'test'
      ...
    # Subtest: /api/bookings: retrying an unchanged pre-check-in status does not write
    ok 125 - /api/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 1.738534
      type: 'test'
      ...
    # Subtest: /api/bookings: invalid IDs and status are rejected without reservation writes
    ok 126 - /api/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 6.147205
      type: 'test'
      ...
    # Subtest: /api/bookings: missing reservation returns 404
    ok 127 - /api/bookings: missing reservation returns 404
      ---
      duration_ms: 4.817038
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent check-in cannot be overwritten
    ok 128 - /api/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 2.093719
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent completion cannot be overwritten
    ok 129 - /api/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 1.911163
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing token cannot cancel
    ok 130 - /api/admin/bookings: missing token cannot cancel
      ---
      duration_ms: 1.632213
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: fake token cannot cancel
    ok 131 - /api/admin/bookings: fake token cannot cancel
      ---
      duration_ms: 2.298298
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: Front Desk token cannot cancel
    ok 132 - /api/admin/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 1.821298
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current frontdesk role
    ok 133 - /api/admin/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 1.975791
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current staff role
    ok 134 - /api/admin/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 2.229784
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current manager role
    ok 135 - /api/admin/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 2.015831
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current owner role
    ok 136 - /api/admin/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 1.681487
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current housekeeping role
    ok 137 - /api/admin/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 3.049581
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current customer role
    ok 138 - /api/admin/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 1.785964
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: disabled Admin is blocked
    ok 139 - /api/admin/bookings: disabled Admin is blocked
      ---
      duration_ms: 1.726364
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: unverified Admin is blocked
    ok 140 - /api/admin/bookings: unverified Admin is blocked
      ---
      duration_ms: 1.632373
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: direct completion is blocked before reading a reservation
    ok 141 - /api/admin/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 1.61732
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to pending
    ok 142 - /api/admin/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 5.614371
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to approved
    ok 143 - /api/admin/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 2.21329
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to rejected
    ok 144 - /api/admin/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 1.389356
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to cancelled
    ok 145 - /api/admin/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 1.074752
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 103 cannot be reopened
    ok 146 - /api/admin/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 1.44473
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 104 cannot be reopened
    ok 147 - /api/admin/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 1.333723
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 105 cannot be reopened
    ok 148 - /api/admin/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 1.229395
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 149 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 1.482888
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 150 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 1.766856
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
    ok 151 - /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 2.865433
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: retrying an unchanged pre-check-in status does not write
    ok 152 - /api/admin/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 1.181312
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: invalid IDs and status are rejected without reservation writes
    ok 153 - /api/admin/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 6.292213
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing reservation returns 404
    ok 154 - /api/admin/bookings: missing reservation returns 404
      ---
      duration_ms: 1.46148
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent check-in cannot be overwritten
    ok 155 - /api/admin/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 1.817973
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent completion cannot be overwritten
    ok 156 - /api/admin/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 1.841148
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: missing caller cannot write payment state
    ok 157 - legacy payment 101/mark-paid: missing caller cannot write payment state
      ---
      duration_ms: 1.541105
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: fake caller cannot write payment state
    ok 158 - legacy payment 101/mark-paid: fake caller cannot write payment state
      ---
      duration_ms: 1.275985
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Front Desk caller cannot write payment state
    ok 159 - legacy payment 101/mark-paid: Front Desk caller cannot write payment state
      ---
      duration_ms: 1.374413
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Admin caller cannot write payment state
    ok 160 - legacy payment 101/mark-paid: Admin caller cannot write payment state
      ---
      duration_ms: 1.706885
      type: 'test'
      ...
    # Subtest: legacy payment 101: missing caller cannot write payment state
    ok 161 - legacy payment 101: missing caller cannot write payment state
      ---
      duration_ms: 1.505682
      type: 'test'
      ...
    # Subtest: legacy payment 101: fake caller cannot write payment state
    ok 162 - legacy payment 101: fake caller cannot write payment state
      ---
      duration_ms: 1.933607
      type: 'test'
      ...
    # Subtest: legacy payment 101: Front Desk caller cannot write payment state
    ok 163 - legacy payment 101: Front Desk caller cannot write payment state
      ---
      duration_ms: 1.498781
      type: 'test'
      ...
    # Subtest: legacy payment 101: Admin caller cannot write payment state
    ok 164 - legacy payment 101: Admin caller cannot write payment state
      ---
      duration_ms: 1.34553
      type: 'test'
      ...
    # Subtest: UI-77 six overview cards preserve every existing metric ID once
    not ok 165 - UI-77 six overview cards preserve every existing metric ID once
      ---
      duration_ms: 0.808049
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
      duration_ms: 2.104936
      type: 'test'
      ...
    # Subtest: UI-77 dashboard responsive grid has three, two, and one columns
    ok 167 - UI-77 dashboard responsive grid has three, two, and one columns
      ---
      duration_ms: 0.14589
      type: 'test'
      ...
    # Subtest: Admin password disclosure begins hidden and preserves signed password API
    ok 168 - Admin password disclosure begins hidden and preserves signed password API
      ---
      duration_ms: 1.055182
      type: 'test'
      ...
    # Subtest: Open, close, reset passwords and prevent collapse during submission
    ok 169 - Open, close, reset passwords and prevent collapse during submission
      ---
      duration_ms: 1.405581
      type: 'test'
      ...
    # Subtest: Admin receipt offers distinct thermal and A4 controls
    ok 170 - Admin receipt offers distinct thermal and A4 controls
      ---
      duration_ms: 0.830553
      type: 'test'
      ...
    # Subtest: A4 print stylesheet names A4 paper and retains thermal CSS
    ok 171 - A4 print stylesheet names A4 paper and retains thermal CSS
      ---
      duration_ms: 0.301785
      type: 'test'
      ...
    # Subtest: printer controls choose a mode and return to normal after preview
    ok 172 - printer controls choose a mode and return to normal after preview
      ---
      duration_ms: 1.275995
      type: 'test'
      ...
    # Subtest: Admin receipt HTML includes the preview container and stylesheet
    ok 173 - Admin receipt HTML includes the preview container and stylesheet
      ---
      duration_ms: 3.059366
      type: 'test'
      ...
    # Subtest: Admin CSS overrides legacy hidden \#thermalReceipt rule
    ok 174 - Admin CSS overrides legacy hidden \#thermalReceipt rule
      ---
      duration_ms: 0.449889
      type: 'test'
      ...
    # Subtest: Admin receipt retains 80mm preview and print layout
    ok 175 - Admin receipt retains 80mm preview and print layout
      ---
      duration_ms: 0.293793
      type: 'test'
      ...
    # Subtest: Admin receipt loader renders content or a visible error
    ok 176 - Admin receipt loader renders content or a visible error
      ---
      duration_ms: 0.200763
      type: 'test'
      ...
    # Subtest: Bar charts hide the misleading single-swatch legend
    ok 177 - Bar charts hide the misleading single-swatch legend
      ---
      duration_ms: 1.740897
      type: 'test'
      ...
    # Subtest: Most-booked accommodation displays whole-number count ticks
    ok 178 - Most-booked accommodation displays whole-number count ticks
      ---
      duration_ms: 3.760223
      type: 'test'
      ...
    # Subtest: UI-81 reports retain both paid-charge figures in one card, not the three removed cards
    ok 179 - UI-81 reports retain both paid-charge figures in one card, not the three removed cards
      ---
      duration_ms: 1.029483
      type: 'test'
      ...
    # Subtest: UI-34 reports retain paid charges, accurate caveat and balanced print layout
    ok 180 - UI-34 reports retain paid charges, accurate caveat and balanced print layout
      ---
      duration_ms: 0.346863
      type: 'test'
      ...
    # Subtest: UI-34 walk-in preview shows full accommodation payment and NO 50% card
    ok 181 - UI-34 walk-in preview shows full accommodation payment and NO 50% card
      ---
      duration_ms: 16.584963
      type: 'test'
      ...
    # Subtest: UI-34 Facebook manual reservation still previews a 50% minimum payment
    ok 182 - UI-34 Facebook manual reservation still previews a 50% minimum payment
      ---
      duration_ms: 1.532973
      type: 'test'
      ...
    # Subtest: UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
    ok 183 - UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
      ---
      duration_ms: 0.488256
      type: 'test'
      ...
    # Subtest: Invalid report dates rejected without any query
    ok 184 - Invalid report dates rejected without any query
      ---
      duration_ms: 1.330176
      type: 'test'
      ...
    # Subtest: Only paid charges are read, using bounded inclusive date range
    ok 185 - Only paid charges are read, using bounded inclusive date range
      ---
      duration_ms: 0.959808
      type: 'test'
      ...
    # Subtest: The report endpoint is signed Admin-only
    ok 186 - The report endpoint is signed Admin-only
      ---
      duration_ms: 0.107482
      type: 'test'
      ...
    # Subtest: October receipt reconciles to ₱5850 after extra-bed overlap
    ok 187 - October receipt reconciles to ₱5850 after extra-bed overlap
      ---
      duration_ms: 0.31125
      type: 'test'
      ...
    # Subtest: Extra-bed not in legacy window is NOT deducted
    ok 188 - Extra-bed not in legacy window is NOT deducted
      ---
      duration_ms: 0.13239
      type: 'test'
      ...
    # Subtest: Paid charges may occur even when booking is outside reservation list
    ok 189 - Paid charges may occur even when booking is outside reservation list
      ---
      duration_ms: 0.11284
      type: 'test'
      ...
    # Subtest: The report makes all financial sources visible as estimates
    ok 190 - The report makes all financial sources visible as estimates
      ---
      duration_ms: 0.244368
      type: 'test'
      ...
    # Subtest: Dated entrance refunds and corrections are returned without guest details
    ok 191 - Dated entrance refunds and corrections are returned without guest details
      ---
      duration_ms: 0.301645
      type: 'test'
      ...
    # Subtest: Separate displayed estimates preserve base and paid-charge overlap; dated refunds reconcile independently
    ok 192 - Separate displayed estimates preserve base and paid-charge overlap; dated refunds reconcile independently
      ---
      duration_ms: 1.463498
      type: 'test'
      ...
    # Subtest: Without verified refund totals the UI must not show net collections
    ok 193 - Without verified refund totals the UI must not show net collections
      ---
      duration_ms: 0.351841
      type: 'test'
      ...
    # Subtest: Global page decorations exist, but Admin Reports hides them when printing
    ok 194 - Global page decorations exist, but Admin Reports hides them when printing
      ---
      duration_ms: 0.865315
      type: 'test'
      ...
    # Subtest: A4 landscape print still displays reports and all nine charts
    ok 195 - A4 landscape print still displays reports and all nine charts
      ---
      duration_ms: 0.179401
      type: 'test'
      ...
    # Subtest: Print CSS section can be located after LF and CRLF checkout
    ok 196 - Print CSS section can be located after LF and CRLF checkout
      ---
      duration_ms: 0.938355
      type: 'test'
      ...
    # Subtest: Report makes estimated collection semantics explicit on screen and print
    ok 197 - Report makes estimated collection semantics explicit on screen and print
      ---
      duration_ms: 0.763042
      type: 'test'
      ...
    # Subtest: Unpaid downpayment is not counted as collected cash
    ok 198 - Unpaid downpayment is not counted as collected cash
      ---
      duration_ms: 1.907478
      type: 'test'
      ...
