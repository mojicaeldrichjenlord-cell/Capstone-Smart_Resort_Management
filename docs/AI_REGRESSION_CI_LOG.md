# Isolated System Regression — testing branch

Source commit: 4264abc17796298c0b593b7ba5227d40be0c29f3
Exit code: 1

Discovered ordinary test files: 170
Network isolated (loopback only); real database integration and standalone smoke tools excluded.

---
Summary:
      duration_ms: 0.543913
      type: 'test'
      ...
    1..1675
    # tests 1675
    # suites 0
    # pass 1674
    # fail 1
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 5984.083158

Failed subtests (if any):
    not ok 425 - Payment option choice continues to the verified booking or walk-in handler
      ---
      duration_ms: 4.504622
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-booking-security.test.js:2578:1'
      failureType: 'testCodeFailure'
      error: |-
        Expected values to be strictly equal:
        + actual - expected
        
        + 'resort_scope_only'
        - 'concierge_booking'
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: 'concierge_booking'
      actual: 'resort_scope_only'
      operator: 'strictEqual'
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-booking-security.test.js:2585:12)
        process.processTicksAndRejections (node:internal/process/task_queues:103:5)
        async Test.run (node:internal/test_runner/test:1054:7)
        async Test.processPendingSubtests (node:internal/test_runner/test:744:7)

First 1200 lines of TAP output (full output in workflow artifact):
    TAP version 13
    # Subtest: UI-134B canonical static paths resolve case and spelling on Vercel
    ok 1 - UI-134B canonical static paths resolve case and spelling on Vercel
      ---
      duration_ms: 2.560405
      type: 'test'
      ...
    # Subtest: UI-134B local frontend prefix, backend media and blob previews are preserved
    ok 2 - UI-134B local frontend prefix, backend media and blob previews are preserved
      ---
      duration_ms: 0.901847
      type: 'test'
      ...
    # Subtest: UI-134B spinner clears on load, error, timeout and cached image
    ok 3 - UI-134B spinner clears on load, error, timeout and cached image
      ---
      duration_ms: 2.037652
      type: 'test'
      ...
    # Subtest: UI-134B every manifest path exists with exact case
    ok 4 - UI-134B every manifest path exists with exact case
      ---
      duration_ms: 1.943151
      type: 'test'
      ...
    # Subtest: UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
    ok 5 - UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
      ---
      duration_ms: 0.663765
      type: 'test'
      ...
    # Subtest: accepts valid JPEG, PNG, WebP signatures
    ok 6 - accepts valid JPEG, PNG, WebP signatures
      ---
      duration_ms: 1.042875
      type: 'test'
      ...
    # Subtest: rejects scripts, renamed files and arbitrary bytes
    ok 7 - rejects scripts, renamed files and arbitrary bytes
      ---
      duration_ms: 0.176809
      type: 'test'
      ...
    # Subtest: prevents malformed media identifiers
    ok 8 - prevents malformed media identifiers
      ---
      duration_ms: 0.255677
      type: 'test'
      ...
    # Subtest: enforces bounded photo size
    ok 9 - enforces bounded photo size
      ---
      duration_ms: 0.115622
      type: 'test'
      ...
    # Subtest: UI-140B Admin staff and map actions use shared confirmation before write
    ok 10 - UI-140B Admin staff and map actions use shared confirmation before write
      ---
      duration_ms: 2.012191
      type: 'test'
      ...
    # Subtest: UI-140B confirmation executes callback once, locks controls, and does not replay failures
    ok 11 - UI-140B confirmation executes callback once, locks controls, and does not replay failures
      ---
      duration_ms: 3.038536
      type: 'test'
      ...
    # Subtest: UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
    ok 12 - UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
      ---
      duration_ms: 7.667485
      type: 'test'
      ...
    # Subtest: UI-140B3 active financial and housekeeping actions use the shared confirmation
    ok 13 - UI-140B3 active financial and housekeeping actions use the shared confirmation
      ---
      duration_ms: 7.133849
      type: 'test'
      ...
    # Subtest: UI156C3 removed seed UI while accommodation deletion still requires confirmation
    ok 14 - UI156C3 removed seed UI while accommodation deletion still requires confirmation
      ---
      duration_ms: 0.29858
      type: 'test'
      ...
    # Subtest: UI156C3 normal Admin UI exposes no seed button or browser write action
    ok 15 - UI156C3 normal Admin UI exposes no seed button or browser write action
      ---
      duration_ms: 1.49965
      type: 'test'
      ...
    # Subtest: UI156C3 seeding is denied by default and blocked on production even with opt-in
    ok 16 - UI156C3 seeding is denied by default and blocked on production even with opt-in
      ---
      duration_ms: 0.223324
      type: 'test'
      ...
    # Subtest: UI156C3 only explicitly enabled designated test schema can seed
    ok 17 - UI156C3 only explicitly enabled designated test schema can seed
      ---
      duration_ms: 0.108188
      type: 'test'
      ...
    # Subtest: allows approved future reservation to be cancelled by Admin
    ok 18 - allows approved future reservation to be cancelled by Admin
      ---
      duration_ms: 0.941143
      type: 'test'
      ...
    # Subtest: rejects cancellation after scheduled check-in time
    ok 19 - rejects cancellation after scheduled check-in time
      ---
      duration_ms: 0.272284
      type: 'test'
      ...
    # Subtest: rejects cancellation exactly at check-in start
    ok 20 - rejects cancellation exactly at check-in start
      ---
      duration_ms: 0.756009
      type: 'test'
      ...
    # Subtest: rejects cancellation of a previously checked-in stay
    ok 21 - rejects cancellation of a previously checked-in stay
      ---
      duration_ms: 0.142867
      type: 'test'
      ...
    # Subtest: rejects cancellation when any accommodation item has invalid schedule
    ok 22 - rejects cancellation when any accommodation item has invalid schedule
      ---
      duration_ms: 0.170401
      type: 'test'
      ...
    # Subtest: rejects cancellation for completed or No-Show records
    ok 23 - rejects cancellation for completed or No-Show records
      ---
      duration_ms: 0.138653
      type: 'test'
      ...
    # Subtest: Admin UI hides cancellation after first check-in and retains No-Show option
    ok 24 - Admin UI hides cancellation after first check-in and retains No-Show option
      ---
      duration_ms: 0.308263
      type: 'test'
      ...
    # Subtest: Booking availability gives different explanations for booked vs ended
    ok 25 - Booking availability gives different explanations for booked vs ended
      ---
      duration_ms: 0.378423
      type: 'test'
      ...
    # Subtest: UI-143B compact styling is scoped to five active Admin pages and screen only
    ok 26 - UI-143B compact styling is scoped to five active Admin pages and screen only
      ---
      duration_ms: 1.335975
      type: 'test'
      ...
    # Subtest: UI-143B retains form controls and existing access boundaries
    ok 27 - UI-143B retains form controls and existing access boundaries
      ---
      duration_ms: 1.461517
      type: 'test'
      ...
    # Subtest: Admin dashboard navigation uses the approved Dashboard label without changing routes or access attributes
    ok 28 - Admin dashboard navigation uses the approved Dashboard label without changing routes or access attributes
      ---
      duration_ms: 1.710148
      type: 'test'
      ...
    # Subtest: default Manila month-to-date counts only reservations created in selected period
    ok 29 - default Manila month-to-date counts only reservations created in selected period
      ---
      duration_ms: 262.521033
      type: 'test'
      ...
    # Subtest: custom range and reset preserve live counters and all reservation records
    ok 30 - custom range and reset preserve live counters and all reservation records
      ---
      duration_ms: 3.711733
      type: 'test'
      ...
    # Subtest: period controls and overview donut alignment are scoped without affecting print
    ok 31 - period controls and overview donut alignment are scoped without affecting print
      ---
      duration_ms: 0.270061
      type: 'test'
      ...
    # Subtest: dashboard date range starts collapsed, opens on demand and closes after valid apply/reset
    ok 32 - dashboard date range starts collapsed, opens on demand and closes after valid apply/reset
      ---
      duration_ms: 3.08094
      type: 'test'
      ...
    # Subtest: UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
    ok 33 - UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
      ---
      duration_ms: 2.534483
      type: 'test'
      ...
    # Subtest: UI-145 shared donut totals, percentages, exact peso values and reduced motion
    ok 34 - UI-145 shared donut totals, percentages, exact peso values and reduced motion
      ---
      duration_ms: 244.410446
      type: 'test'
      ...
    # Subtest: UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
    ok 35 - UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
      ---
      duration_ms: 2.722481
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: no token denied before DB access
    ok 36 - POST /api/rooms/categories: no token denied before DB access
      ---
      duration_ms: 51.862429
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: fake Admin token denied
    ok 37 - POST /api/rooms/categories: fake Admin token denied
      ---
      duration_ms: 8.816045
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Front Desk token denied
    ok 38 - POST /api/rooms/categories: Front Desk token denied
      ---
      duration_ms: 4.024823
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Customer token denied
    ok 39 - POST /api/rooms/categories: Customer token denied
      ---
      duration_ms: 3.245452
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: valid Admin can reach handler
    ok 40 - POST /api/rooms/categories: valid Admin can reach handler
      ---
      duration_ms: 3.761324
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: no token denied before DB access
    ok 41 - POST /api/rooms/seed-defaults: no token denied before DB access
      ---
      duration_ms: 2.324048
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: fake Admin token denied
    ok 42 - POST /api/rooms/seed-defaults: fake Admin token denied
      ---
      duration_ms: 2.030551
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Front Desk token denied
    ok 43 - POST /api/rooms/seed-defaults: Front Desk token denied
      ---
      duration_ms: 2.492688
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Customer token denied
    ok 44 - POST /api/rooms/seed-defaults: Customer token denied
      ---
      duration_ms: 5.028402
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: valid Admin can reach handler
    ok 45 - POST /api/rooms/seed-defaults: valid Admin can reach handler
      ---
      duration_ms: 3.293326
      type: 'test'
      ...
    # Subtest: POST /api/rooms: no token denied before DB access
    ok 46 - POST /api/rooms: no token denied before DB access
      ---
      duration_ms: 3.109703
      type: 'test'
      ...
    # Subtest: POST /api/rooms: fake Admin token denied
    ok 47 - POST /api/rooms: fake Admin token denied
      ---
      duration_ms: 4.61117
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Front Desk token denied
    ok 48 - POST /api/rooms: Front Desk token denied
      ---
      duration_ms: 2.614528
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Customer token denied
    ok 49 - POST /api/rooms: Customer token denied
      ---
      duration_ms: 2.054181
      type: 'test'
      ...
    # Subtest: POST /api/rooms: valid Admin can reach handler
    ok 50 - POST /api/rooms: valid Admin can reach handler
      ---
      duration_ms: 4.042692
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: no token denied before DB access
    ok 51 - PUT /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 1.830658
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: fake Admin token denied
    ok 52 - PUT /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 1.791062
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Front Desk token denied
    ok 53 - PUT /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 2.631466
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Customer token denied
    ok 54 - PUT /api/rooms/7: Customer token denied
      ---
      duration_ms: 1.735587
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: valid Admin can reach handler
    ok 55 - PUT /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 2.063639
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: no token denied before DB access
    ok 56 - DELETE /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 4.506875
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: fake Admin token denied
    ok 57 - DELETE /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 3.133231
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Front Desk token denied
    ok 58 - DELETE /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 2.877028
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Customer token denied
    ok 59 - DELETE /api/rooms/7: Customer token denied
      ---
      duration_ms: 2.7459
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: valid Admin can reach handler
    ok 60 - DELETE /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 2.958052
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: no token denied before DB access
    ok 61 - POST /api/map-markers: no token denied before DB access
      ---
      duration_ms: 2.623039
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: fake Admin token denied
    ok 62 - POST /api/map-markers: fake Admin token denied
      ---
      duration_ms: 2.408806
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Front Desk token denied
    ok 63 - POST /api/map-markers: Front Desk token denied
      ---
      duration_ms: 3.740785
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Customer token denied
    ok 64 - POST /api/map-markers: Customer token denied
      ---
      duration_ms: 1.605906
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: valid Admin can reach handler
    ok 65 - POST /api/map-markers: valid Admin can reach handler
      ---
      duration_ms: 1.698833
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: no token denied before DB access
    ok 66 - PUT /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 1.347435
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: fake Admin token denied
    ok 67 - PUT /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 1.624216
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Front Desk token denied
    ok 68 - PUT /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 1.817901
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Customer token denied
    ok 69 - PUT /api/map-markers/7: Customer token denied
      ---
      duration_ms: 1.680234
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: valid Admin can reach handler
    ok 70 - PUT /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 1.813489
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: no token denied before DB access
    ok 71 - DELETE /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 1.934281
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: fake Admin token denied
    ok 72 - DELETE /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 1.969907
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Front Desk token denied
    ok 73 - DELETE /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 2.033736
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Customer token denied
    ok 74 - DELETE /api/map-markers/7: Customer token denied
      ---
      duration_ms: 2.141106
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: valid Admin can reach handler
    ok 75 - DELETE /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 2.468345
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/categories
    ok 76 - Public browsing stays read-only: GET /api/rooms/categories
      ---
      duration_ms: 2.060248
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms
    ok 77 - Public browsing stays read-only: GET /api/rooms
      ---
      duration_ms: 1.590765
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/available
    ok 78 - Public browsing stays read-only: GET /api/rooms/available
      ---
      duration_ms: 1.163307
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/7
    ok 79 - Public browsing stays read-only: GET /api/rooms/7
      ---
      duration_ms: 1.238268
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/map-markers
    ok 80 - Public browsing stays read-only: GET /api/map-markers
      ---
      duration_ms: 1.267741
      type: 'test'
      ...
    # Subtest: Admin token cannot bypass current Front Desk database role
    ok 81 - Admin token cannot bypass current Front Desk database role
      ---
      duration_ms: 1.821402
      type: 'test'
      ...
    # Subtest: Disabled Admin token cannot modify Map Editor data
    ok 82 - Disabled Admin token cannot modify Map Editor data
      ---
      duration_ms: 2.100257
      type: 'test'
      ...
    # Subtest: Unverified Admin token cannot change accommodation prices
    ok 83 - Unverified Admin token cannot change accommodation prices
      ---
      duration_ms: 1.927004
      type: 'test'
      ...
    # Subtest: Admin Accommodation UI sends bearer token on mutations
    ok 84 - Admin Accommodation UI sends bearer token on mutations
      ---
      duration_ms: 1.194603
      type: 'test'
      ...
    # Subtest: Admin Map Editor UI sends bearer token on mutations
    ok 85 - Admin Map Editor UI sends bearer token on mutations
      ---
      duration_ms: 0.938428
      type: 'test'
      ...
    # Subtest: Seed route permits only signed Admin with explicit test opt-in, never defaultdb
    ok 86 - Seed route permits only signed Admin with explicit test opt-in, never defaultdb
      ---
      duration_ms: 5.717237
      type: 'test'
      ...
    # Subtest: UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
    ok 87 - UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
      ---
      duration_ms: 1.781745
      type: 'test'
      ...
    # Subtest: UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
    ok 88 - UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
      ---
      duration_ms: 1.81021
      type: 'test'
      ...
    # Subtest: UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
    ok 89 - UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
      ---
      duration_ms: 1.185964
      type: 'test'
      ...
    # Subtest: UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
    ok 90 - UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
      ---
      duration_ms: 0.473438
      type: 'test'
      ...
    # Subtest: UI-134E all seven active Admin pages use scoped loading helper and valid scripts
    ok 91 - UI-134E all seven active Admin pages use scoped loading helper and valid scripts
      ---
      duration_ms: 5.041801
      type: 'test'
      ...
    # Subtest: map and marker layer use the same scrollable mobile viewport
    ok 92 - map and marker layer use the same scrollable mobile viewport
      ---
      duration_ms: 1.301513
      type: 'test'
      ...
    # Subtest: mobile screen scrolls enlarged map horizontally instead of shrinking markers
    ok 93 - mobile screen scrolls enlarged map horizontally instead of shrinking markers
      ---
      duration_ms: 0.31176
      type: 'test'
      ...
    # Subtest: existing percentage calculation remains correct when canvas scrolls
    ok 94 - existing percentage calculation remains correct when canvas scrolls
      ---
      duration_ms: 1.201303
      type: 'test'
      ...
    # Subtest: UI-148 Manage Map is collapsed by default, retains controls and visible status
    ok 95 - UI-148 Manage Map is collapsed by default, retains controls and visible status
      ---
      duration_ms: 1.133674
      type: 'test'
      ...
    # Subtest: UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
    ok 96 - UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
      ---
      duration_ms: 0.375953
      type: 'test'
      ...
    # Subtest: UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
    ok 97 - UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
      ---
      duration_ms: 1.057151
      type: 'test'
      ...
    # Subtest: UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
    ok 98 - UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
      ---
      duration_ms: 0.910093
      type: 'test'
      ...
    # Subtest: UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
    ok 99 - UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
      ---
      duration_ms: 0.148477
      type: 'test'
      ...
    # Subtest: UI-148C coordinate inputs and list labels are removed; movement remains available
    ok 100 - UI-148C coordinate inputs and list labels are removed; movement remains available
      ---
      duration_ms: 0.359103
      type: 'test'
      ...
    # Subtest: UI-148C marker movement clamps values, obeys locks and preserves non-position edits
    ok 101 - UI-148C marker movement clamps values, obeys locks and preserves non-position edits
      ---
      duration_ms: 0.792769
      type: 'test'
      ...
    # Subtest: QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
    ok 102 - QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
      ---
      duration_ms: 7.016323
      type: 'test'
      ...
    # Subtest: all Admin navbar pages load mobile navigation and a valid favicon path
    ok 103 - all Admin navbar pages load mobile navigation and a valid favicon path
      ---
      duration_ms: 2.355279
      type: 'test'
      ...
    # Subtest: responsive CSS makes the mobile toggle and open menu visible
    ok 104 - responsive CSS makes the mobile toggle and open menu visible
      ---
      duration_ms: 0.330367
      type: 'test'
      ...
    # Subtest: mobile menu supports open, Escape, link selection and desktop reset
    ok 105 - mobile menu supports open, Escape, link selection and desktop reset
      ---
      duration_ms: 1.92957
      type: 'test'
      ...
    # Subtest: Seven Admin-only pages load the same theme last and opt in via body class
    ok 106 - Seven Admin-only pages load the same theme last and opt in via body class
      ---
      duration_ms: 1.682045
      type: 'test'
      ...
    # Subtest: Shared Front Desk pages and Admin redirects are not visually modified
    ok 107 - Shared Front Desk pages and Admin redirects are not visually modified
      ---
      duration_ms: 1.205852
      type: 'test'
      ...
    # Subtest: Muted Admin palette uses Manager navy/teal colors and neutral cards
    ok 108 - Muted Admin palette uses Manager navy/teal colors and neutral cards
      ---
      duration_ms: 0.283448
      type: 'test'
      ...
    # Subtest: Screen-only, scoped stylesheet never changes printed reports or booking logic
    ok 109 - Screen-only, scoped stylesheet never changes printed reports or booking logic
      ---
      duration_ms: 0.35743
      type: 'test'
      ...
    # Subtest: Theme does not remove Admin operational and financial controls
    ok 110 - Theme does not remove Admin operational and financial controls
      ---
      duration_ms: 0.378459
      type: 'test'
      ...
    # Subtest: /api/bookings: missing token cannot cancel
    ok 111 - /api/bookings: missing token cannot cancel
      ---
      duration_ms: 68.6286
      type: 'test'
      ...
    # Subtest: /api/bookings: fake token cannot cancel
    ok 112 - /api/bookings: fake token cannot cancel
      ---
      duration_ms: 6.390238
      type: 'test'
      ...
    # Subtest: /api/bookings: Front Desk token cannot cancel
    ok 113 - /api/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 9.532811
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current frontdesk role
    ok 114 - /api/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 3.611248
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current staff role
    ok 115 - /api/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 4.232836
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current manager role
    ok 116 - /api/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 3.421703
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current owner role
    ok 117 - /api/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 5.523487
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current housekeeping role
    ok 118 - /api/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 6.35108
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current customer role
    ok 119 - /api/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 4.535075
      type: 'test'
      ...
    # Subtest: /api/bookings: disabled Admin is blocked
    ok 120 - /api/bookings: disabled Admin is blocked
      ---
      duration_ms: 4.124233
      type: 'test'
      ...
    # Subtest: /api/bookings: unverified Admin is blocked
    ok 121 - /api/bookings: unverified Admin is blocked
      ---
      duration_ms: 10.723571
      type: 'test'
      ...
    # Subtest: /api/bookings: direct completion is blocked before reading a reservation
    ok 122 - /api/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 4.985908
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to pending
    ok 123 - /api/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 2.187209
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to approved
    ok 124 - /api/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 4.080908
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to rejected
    ok 125 - /api/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 1.799034
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to cancelled
    ok 126 - /api/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 3.800746
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 103 cannot be reopened
    ok 127 - /api/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 1.468617
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 104 cannot be reopened
    ok 128 - /api/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 1.675615
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 105 cannot be reopened
    ok 129 - /api/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 1.930416
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 130 - /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 13.737872
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 131 - /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 2.103675
      type: 'test'
      ...
    # Subtest: /api/bookings: expired or missing cancellation schedule cannot change reservation
    ok 132 - /api/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 2.887891
      type: 'test'
      ...
    # Subtest: /api/bookings: retrying an unchanged pre-check-in status does not write
    ok 133 - /api/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 2.141162
      type: 'test'
      ...
    # Subtest: /api/bookings: invalid IDs and status are rejected without reservation writes
    ok 134 - /api/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 10.151077
      type: 'test'
      ...
    # Subtest: /api/bookings: missing reservation returns 404
    ok 135 - /api/bookings: missing reservation returns 404
      ---
      duration_ms: 2.38714
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent check-in cannot be overwritten
    ok 136 - /api/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 3.208547
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent completion cannot be overwritten
    ok 137 - /api/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 1.70898
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing token cannot cancel
    ok 138 - /api/admin/bookings: missing token cannot cancel
      ---
      duration_ms: 1.439313
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: fake token cannot cancel
    ok 139 - /api/admin/bookings: fake token cannot cancel
      ---
      duration_ms: 1.75184
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: Front Desk token cannot cancel
    ok 140 - /api/admin/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 1.741331
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current frontdesk role
    ok 141 - /api/admin/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 1.485123
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current staff role
    ok 142 - /api/admin/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 1.443236
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current manager role
    ok 143 - /api/admin/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 1.743804
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current owner role
    ok 144 - /api/admin/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 1.376389
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current housekeeping role
    ok 145 - /api/admin/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 1.901805
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current customer role
    ok 146 - /api/admin/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 1.64432
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: disabled Admin is blocked
    ok 147 - /api/admin/bookings: disabled Admin is blocked
      ---
      duration_ms: 1.43952
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: unverified Admin is blocked
    ok 148 - /api/admin/bookings: unverified Admin is blocked
      ---
      duration_ms: 1.39039
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: direct completion is blocked before reading a reservation
    ok 149 - /api/admin/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 1.394879
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to pending
    ok 150 - /api/admin/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 4.808137
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to approved
    ok 151 - /api/admin/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 1.372376
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to rejected
    ok 152 - /api/admin/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 1.453344
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to cancelled
    ok 153 - /api/admin/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 1.352156
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 103 cannot be reopened
    ok 154 - /api/admin/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 1.353367
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 104 cannot be reopened
    ok 155 - /api/admin/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 1.522021
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 105 cannot be reopened
    ok 156 - /api/admin/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 1.392977
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 157 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 1.657722
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 158 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 3.393316
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
    ok 159 - /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 2.692969
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: retrying an unchanged pre-check-in status does not write
    ok 160 - /api/admin/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 1.336968
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: invalid IDs and status are rejected without reservation writes
    ok 161 - /api/admin/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 6.935588
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing reservation returns 404
    ok 162 - /api/admin/bookings: missing reservation returns 404
      ---
      duration_ms: 2.222309
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent check-in cannot be overwritten
    ok 163 - /api/admin/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 2.205362
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent completion cannot be overwritten
    ok 164 - /api/admin/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 1.697337
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: missing caller cannot write payment state
    ok 165 - legacy payment 101/mark-paid: missing caller cannot write payment state
      ---
      duration_ms: 1.700574
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: fake caller cannot write payment state
    ok 166 - legacy payment 101/mark-paid: fake caller cannot write payment state
      ---
      duration_ms: 1.447499
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Front Desk caller cannot write payment state
    ok 167 - legacy payment 101/mark-paid: Front Desk caller cannot write payment state
      ---
      duration_ms: 1.609343
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Admin caller cannot write payment state
    ok 168 - legacy payment 101/mark-paid: Admin caller cannot write payment state
      ---
      duration_ms: 2.688921
      type: 'test'
      ...
    # Subtest: legacy payment 101: missing caller cannot write payment state
    ok 169 - legacy payment 101: missing caller cannot write payment state
      ---
      duration_ms: 2.222933
      type: 'test'
      ...
    # Subtest: legacy payment 101: fake caller cannot write payment state
    ok 170 - legacy payment 101: fake caller cannot write payment state
      ---
      duration_ms: 1.375022
      type: 'test'
      ...
    # Subtest: legacy payment 101: Front Desk caller cannot write payment state
    ok 171 - legacy payment 101: Front Desk caller cannot write payment state
      ---
      duration_ms: 1.236461
      type: 'test'
      ...
    # Subtest: legacy payment 101: Admin caller cannot write payment state
    ok 172 - legacy payment 101: Admin caller cannot write payment state
      ---
      duration_ms: 1.43808
      type: 'test'
      ...
    # Subtest: UI-77 six overview cards preserve every existing metric ID once
    ok 173 - UI-77 six overview cards preserve every existing metric ID once
      ---
      duration_ms: 1.029115
      type: 'test'
      ...
    # Subtest: UI-77 existing counters and revenue remain intact while daily sources combine
    ok 174 - UI-77 existing counters and revenue remain intact while daily sources combine
      ---
      duration_ms: 2.456606
      type: 'test'
      ...
    # Subtest: UI-77 dashboard responsive grid has three, two, and one columns
    ok 175 - UI-77 dashboard responsive grid has three, two, and one columns
      ---
      duration_ms: 0.262098
      type: 'test'
      ...
    # Subtest: UI-156B2 five status options group unsuccessful reservations without changing records
    ok 176 - UI-156B2 five status options group unsuccessful reservations without changing records
      ---
      duration_ms: 3.13566
      type: 'test'
      ...
    # Subtest: Admin password disclosure begins hidden and preserves signed password API
    ok 177 - Admin password disclosure begins hidden and preserves signed password API
      ---
      duration_ms: 1.03055
      type: 'test'
      ...
    # Subtest: Open, close, reset passwords and prevent collapse during submission
    ok 178 - Open, close, reset passwords and prevent collapse during submission
      ---
      duration_ms: 1.465523
      type: 'test'
      ...
    # Subtest: Admin receipt offers distinct thermal and A4 controls
    ok 179 - Admin receipt offers distinct thermal and A4 controls
      ---
      duration_ms: 0.917677
      type: 'test'
      ...
    # Subtest: A4 print stylesheet names A4 paper and retains thermal CSS
    ok 180 - A4 print stylesheet names A4 paper and retains thermal CSS
      ---
      duration_ms: 0.304179
      type: 'test'
      ...
    # Subtest: printer controls choose a mode and return to normal after preview
    ok 181 - printer controls choose a mode and return to normal after preview
      ---
      duration_ms: 1.342979
      type: 'test'
      ...
    # Subtest: Admin receipt HTML includes the preview container and stylesheet
    ok 182 - Admin receipt HTML includes the preview container and stylesheet
      ---
      duration_ms: 1.096696
      type: 'test'
      ...
    # Subtest: Admin CSS overrides legacy hidden \#thermalReceipt rule
    ok 183 - Admin CSS overrides legacy hidden \#thermalReceipt rule
      ---
      duration_ms: 0.320762
      type: 'test'
      ...
    # Subtest: Admin receipt retains 80mm preview and print layout
    ok 184 - Admin receipt retains 80mm preview and print layout
      ---
      duration_ms: 0.258635
      type: 'test'
      ...
    # Subtest: Admin receipt loader renders content or a visible error
    ok 185 - Admin receipt loader renders content or a visible error
      ---
      duration_ms: 0.245632
      type: 'test'
      ...
    # Subtest: Bar charts hide the misleading single-swatch legend
    ok 186 - Bar charts hide the misleading single-swatch legend
      ---
      duration_ms: 1.887355
      type: 'test'
      ...
    # Subtest: Most-booked accommodation displays whole-number count ticks
    ok 187 - Most-booked accommodation displays whole-number count ticks
      ---
      duration_ms: 1.068635
      type: 'test'
      ...
    # Subtest: UI-81 reports retain both paid-charge figures in one card, not the three removed cards
    ok 188 - UI-81 reports retain both paid-charge figures in one card, not the three removed cards
      ---
      duration_ms: 0.923478
      type: 'test'
      ...
    # Subtest: UI-34 reports retain paid charges, accurate caveat and balanced print layout
    ok 189 - UI-34 reports retain paid charges, accurate caveat and balanced print layout
      ---
      duration_ms: 0.352879
      type: 'test'
      ...
    # Subtest: UI-34 walk-in preview shows full accommodation payment and NO 50% card
    ok 190 - UI-34 walk-in preview shows full accommodation payment and NO 50% card
      ---
      duration_ms: 13.931671
      type: 'test'
      ...
    # Subtest: UI-34 Facebook manual reservation still previews a 50% minimum payment
    ok 191 - UI-34 Facebook manual reservation still previews a 50% minimum payment
      ---
      duration_ms: 1.170898
      type: 'test'
      ...
    # Subtest: UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
    ok 192 - UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
      ---
      duration_ms: 0.448184
      type: 'test'
      ...
    # Subtest: Invalid report dates rejected without any query
    ok 193 - Invalid report dates rejected without any query
      ---
      duration_ms: 1.290639
      type: 'test'
      ...
    # Subtest: Only paid charges are read, using bounded inclusive date range
    ok 194 - Only paid charges are read, using bounded inclusive date range
      ---
      duration_ms: 1.021248
      type: 'test'
      ...
    # Subtest: The report endpoint is signed Admin-only
    ok 195 - The report endpoint is signed Admin-only
      ---
      duration_ms: 0.11228
      type: 'test'
      ...
    # Subtest: October receipt reconciles to ₱5850 after extra-bed overlap
    ok 196 - October receipt reconciles to ₱5850 after extra-bed overlap
      ---
      duration_ms: 0.359616
      type: 'test'
      ...
    # Subtest: Extra-bed not in legacy window is NOT deducted
    ok 197 - Extra-bed not in legacy window is NOT deducted
      ---
      duration_ms: 0.129002
      type: 'test'
      ...
    # Subtest: Paid charges may occur even when booking is outside reservation list
    ok 198 - Paid charges may occur even when booking is outside reservation list
      ---
      duration_ms: 0.099583
      type: 'test'
      ...
    # Subtest: The report makes all financial sources visible as estimates
    ok 199 - The report makes all financial sources visible as estimates
      ---
      duration_ms: 0.256116
      type: 'test'
      ...
    # Subtest: Dated entrance refunds and corrections are returned without guest details
    ok 200 - Dated entrance refunds and corrections are returned without guest details
      ---
      duration_ms: 0.33551
      type: 'test'
