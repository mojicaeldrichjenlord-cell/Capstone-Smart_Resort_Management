# Isolated System Regression — testing branch

Source commit: 5f785e46cda8bacab45e2e8fc84ad25dd3aab8a0
Exit code: 1

Discovered ordinary test files: 201
Network isolated (loopback only); real database integration and standalone smoke tools excluded.

---
Summary:
      duration_ms: 0.913798
      type: 'test'
      ...
    1..1926
    # tests 1926
    # suites 0
    # pass 1925
    # fail 1
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 7825.201292

Failed subtests (if any):
    not ok 1449 - UI-146B Manager protected photo viewer is compact, centered and proportional on desktop and mobile
      ---
      duration_ms: 1.736958
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/housekeeping-proof-preview-ui146.test.js:25:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /managerHousekeeping-review\.css\?v=20261130-managerproof/. Input:
        
        '<!doctype html>\n' +
          '<html lang="en">\n' +
          '<head>\n' +
          '<meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" />\n' +
          '<title>Housekeeping Tasks | Resort Manager</title>\n' +
          '<link rel="stylesheet" href="../sharedCSS/global.css" />\n' +
          '<link rel="stylesheet" href="../managerCSS/managerDashboard.css?v=20261121-mgr47" />\n' +
          '<link rel="stylesheet" href="../managerCSS/managerHousekeeping-review.css?v=20261214-hkfix" />\n' +
          '    <!-- Consistent, centered confirmation for accidental logout clicks. -->\n' +
          '    <link rel="stylesheet" href="../sharedCSS/logout-confirm.css" />\n' +
          '    <link rel="stylesheet" href="../sharedCSS/action-confirm.css?v=20261130-ui140b3" />\n' +
          '    <script src="../sharedJS/operations-theme-ui143d.js?v=20261205-ui153" data-ops-role="manager"></script>\n' +
          '  <link rel="stylesheet" href="../sharedCSS/action-loading.css?v=20261130-ui134c" />\n' +
          '  <link rel="stylesheet" href="../sharedCSS/operations-compact-ui143d.css?v=20261205-ui153" />\n' +

First 1200 lines of TAP output (full output in workflow artifact):
    TAP version 13
    # Subtest: UI-134B canonical static paths resolve case and spelling on Vercel
    ok 1 - UI-134B canonical static paths resolve case and spelling on Vercel
      ---
      duration_ms: 2.698018
      type: 'test'
      ...
    # Subtest: UI-134B local frontend prefix, backend media and blob previews are preserved
    ok 2 - UI-134B local frontend prefix, backend media and blob previews are preserved
      ---
      duration_ms: 0.953708
      type: 'test'
      ...
    # Subtest: UI-134B spinner clears on load, error, timeout and cached image
    ok 3 - UI-134B spinner clears on load, error, timeout and cached image
      ---
      duration_ms: 2.387299
      type: 'test'
      ...
    # Subtest: UI-134B every manifest path exists with exact case
    ok 4 - UI-134B every manifest path exists with exact case
      ---
      duration_ms: 2.382972
      type: 'test'
      ...
    # Subtest: UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
    ok 5 - UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
      ---
      duration_ms: 0.771523
      type: 'test'
      ...
    # Subtest: accepts valid JPEG, PNG, WebP signatures
    ok 6 - accepts valid JPEG, PNG, WebP signatures
      ---
      duration_ms: 0.865995
      type: 'test'
      ...
    # Subtest: rejects scripts, renamed files and arbitrary bytes
    ok 7 - rejects scripts, renamed files and arbitrary bytes
      ---
      duration_ms: 0.154402
      type: 'test'
      ...
    # Subtest: prevents malformed media identifiers
    ok 8 - prevents malformed media identifiers
      ---
      duration_ms: 0.199941
      type: 'test'
      ...
    # Subtest: enforces bounded photo size
    ok 9 - enforces bounded photo size
      ---
      duration_ms: 0.09276
      type: 'test'
      ...
    # Subtest: UI-140B Admin staff and map actions use shared confirmation before write
    ok 10 - UI-140B Admin staff and map actions use shared confirmation before write
      ---
      duration_ms: 2.24161
      type: 'test'
      ...
    # Subtest: UI-140B confirmation executes callback once, locks controls, and does not replay failures
    ok 11 - UI-140B confirmation executes callback once, locks controls, and does not replay failures
      ---
      duration_ms: 3.42989
      type: 'test'
      ...
    # Subtest: UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
    ok 12 - UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
      ---
      duration_ms: 6.054397
      type: 'test'
      ...
    # Subtest: UI-140B3 active financial and housekeeping actions use the shared confirmation
    ok 13 - UI-140B3 active financial and housekeeping actions use the shared confirmation
      ---
      duration_ms: 7.218041
      type: 'test'
      ...
    # Subtest: UI156C3 removed seed UI while accommodation deletion still requires confirmation
    ok 14 - UI156C3 removed seed UI while accommodation deletion still requires confirmation
      ---
      duration_ms: 0.533795
      type: 'test'
      ...
    # Subtest: UI156C3 normal Admin UI exposes no seed button or browser write action
    ok 15 - UI156C3 normal Admin UI exposes no seed button or browser write action
      ---
      duration_ms: 1.183714
      type: 'test'
      ...
    # Subtest: UI156C3 seeding is denied by default and blocked on production even with opt-in
    ok 16 - UI156C3 seeding is denied by default and blocked on production even with opt-in
      ---
      duration_ms: 0.216697
      type: 'test'
      ...
    # Subtest: UI156C3 only explicitly enabled designated test schema can seed
    ok 17 - UI156C3 only explicitly enabled designated test schema can seed
      ---
      duration_ms: 0.120251
      type: 'test'
      ...
    # Subtest: Legacy status endpoint rejects cancellation regardless of schedule without writes
    ok 18 - Legacy status endpoint rejects cancellation regardless of schedule without writes
      ---
      duration_ms: 0.950453
      type: 'test'
      ...
    # Subtest: Unified Admin cancellation allows a confirmed operational reason before check-in
    ok 19 - Unified Admin cancellation allows a confirmed operational reason before check-in
      ---
      duration_ms: 1.378938
      type: 'test'
      ...
    # Subtest: Unified Admin No-Show rejects future check-in
    ok 20 - Unified Admin No-Show rejects future check-in
      ---
      duration_ms: 0.229687
      type: 'test'
      ...
    # Subtest: Confirmed No-Show is available exactly at scheduled check-in
    ok 21 - Confirmed No-Show is available exactly at scheduled check-in
      ---
      duration_ms: 0.16578
      type: 'test'
      ...
    # Subtest: Past unresolved approved reservations can be cancelled for an operational reason
    ok 22 - Past unresolved approved reservations can be cancelled for an operational reason
      ---
      duration_ms: 0.223276
      type: 'test'
      ...
    # Subtest: Unified cancellation rejects checked-in, terminal and invalid schedules
    ok 23 - Unified cancellation rejects checked-in, terminal and invalid schedules
      ---
      duration_ms: 0.581827
      type: 'test'
      ...
    # Subtest: Unified cancellation requires explicit confirmation and a reason
    ok 24 - Unified cancellation requires explicit confirmation and a reason
      ---
      duration_ms: 0.123826
      type: 'test'
      ...
    # Subtest: Admin renders unified staff cancellation action
    ok 25 - Admin renders unified staff cancellation action
      ---
      duration_ms: 0.442477
      type: 'test'
      ...
    # Subtest: Booking availability gives different explanations for booked vs ended
    ok 26 - Booking availability gives different explanations for booked vs ended
      ---
      duration_ms: 0.669859
      type: 'test'
      ...
    # Subtest: UI-143B compact styling is scoped to five active Admin pages and screen only
    ok 27 - UI-143B compact styling is scoped to five active Admin pages and screen only
      ---
      duration_ms: 1.722717
      type: 'test'
      ...
    # Subtest: UI-143B retains form controls and existing access boundaries
    ok 28 - UI-143B retains form controls and existing access boundaries
      ---
      duration_ms: 2.213647
      type: 'test'
      ...
    # Subtest: Admin dashboard navigation uses the approved Dashboard label without changing routes or access attributes
    ok 29 - Admin dashboard navigation uses the approved Dashboard label without changing routes or access attributes
      ---
      duration_ms: 2.171694
      type: 'test'
      ...
    # Subtest: default Manila month-to-date counts only reservations created in selected period
    ok 30 - default Manila month-to-date counts only reservations created in selected period
      ---
      duration_ms: 41.413761
      type: 'test'
      ...
    # Subtest: custom range and reset preserve live counters and all reservation records
    ok 31 - custom range and reset preserve live counters and all reservation records
      ---
      duration_ms: 6.228108
      type: 'test'
      ...
    # Subtest: period controls and overview donut alignment are scoped without affecting print
    ok 32 - period controls and overview donut alignment are scoped without affecting print
      ---
      duration_ms: 0.346262
      type: 'test'
      ...
    # Subtest: dashboard date range starts collapsed, opens on demand and closes after valid apply/reset
    ok 33 - dashboard date range starts collapsed, opens on demand and closes after valid apply/reset
      ---
      duration_ms: 5.457818
      type: 'test'
      ...
    # Subtest: UI-145 report categorical counts stay donuts; net collections support signed bars and trends stay bar/line
    ok 34 - UI-145 report categorical counts stay donuts; net collections support signed bars and trends stay bar/line
      ---
      duration_ms: 6.693511
      type: 'test'
      ...
    # Subtest: UI-145 shared donut totals, percentages, exact peso values and reduced motion
    ok 35 - UI-145 shared donut totals, percentages, exact peso values and reduced motion
      ---
      duration_ms: 15.608149
      type: 'test'
      ...
    # Subtest: UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
    ok 36 - UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
      ---
      duration_ms: 2.665388
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: no token denied before DB access
    ok 37 - POST /api/rooms/categories: no token denied before DB access
      ---
      duration_ms: 80.555038
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: fake Admin token denied
    ok 38 - POST /api/rooms/categories: fake Admin token denied
      ---
      duration_ms: 16.384119
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Front Desk token denied
    ok 39 - POST /api/rooms/categories: Front Desk token denied
      ---
      duration_ms: 11.772177
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Customer token denied
    ok 40 - POST /api/rooms/categories: Customer token denied
      ---
      duration_ms: 13.066678
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: valid Admin can reach handler
    ok 41 - POST /api/rooms/categories: valid Admin can reach handler
      ---
      duration_ms: 5.286409
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: no token denied before DB access
    ok 42 - POST /api/rooms/seed-defaults: no token denied before DB access
      ---
      duration_ms: 3.996004
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: fake Admin token denied
    ok 43 - POST /api/rooms/seed-defaults: fake Admin token denied
      ---
      duration_ms: 3.193894
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Front Desk token denied
    ok 44 - POST /api/rooms/seed-defaults: Front Desk token denied
      ---
      duration_ms: 8.083737
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Customer token denied
    ok 45 - POST /api/rooms/seed-defaults: Customer token denied
      ---
      duration_ms: 5.327481
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: valid Admin can reach handler
    ok 46 - POST /api/rooms/seed-defaults: valid Admin can reach handler
      ---
      duration_ms: 3.233384
      type: 'test'
      ...
    # Subtest: POST /api/rooms: no token denied before DB access
    ok 47 - POST /api/rooms: no token denied before DB access
      ---
      duration_ms: 3.278663
      type: 'test'
      ...
    # Subtest: POST /api/rooms: fake Admin token denied
    ok 48 - POST /api/rooms: fake Admin token denied
      ---
      duration_ms: 6.582193
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Front Desk token denied
    ok 49 - POST /api/rooms: Front Desk token denied
      ---
      duration_ms: 9.063934
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Customer token denied
    ok 50 - POST /api/rooms: Customer token denied
      ---
      duration_ms: 11.17742
      type: 'test'
      ...
    # Subtest: POST /api/rooms: valid Admin can reach handler
    ok 51 - POST /api/rooms: valid Admin can reach handler
      ---
      duration_ms: 5.049673
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: no token denied before DB access
    ok 52 - PUT /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 1.856599
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: fake Admin token denied
    ok 53 - PUT /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 8.482668
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Front Desk token denied
    ok 54 - PUT /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 5.04195
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Customer token denied
    ok 55 - PUT /api/rooms/7: Customer token denied
      ---
      duration_ms: 3.327386
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: valid Admin can reach handler
    ok 56 - PUT /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 2.868624
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: no token denied before DB access
    ok 57 - DELETE /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 6.556745
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: fake Admin token denied
    ok 58 - DELETE /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 4.461686
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Front Desk token denied
    ok 59 - DELETE /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 4.354154
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Customer token denied
    ok 60 - DELETE /api/rooms/7: Customer token denied
      ---
      duration_ms: 4.061222
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: valid Admin can reach handler
    ok 61 - DELETE /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 4.527656
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: no token denied before DB access
    ok 62 - POST /api/map-markers: no token denied before DB access
      ---
      duration_ms: 3.546426
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: fake Admin token denied
    ok 63 - POST /api/map-markers: fake Admin token denied
      ---
      duration_ms: 2.33525
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Front Desk token denied
    ok 64 - POST /api/map-markers: Front Desk token denied
      ---
      duration_ms: 1.803419
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Customer token denied
    ok 65 - POST /api/map-markers: Customer token denied
      ---
      duration_ms: 4.276097
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: valid Admin can reach handler
    ok 66 - POST /api/map-markers: valid Admin can reach handler
      ---
      duration_ms: 1.753744
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: no token denied before DB access
    ok 67 - PUT /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 1.628015
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: fake Admin token denied
    ok 68 - PUT /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 1.583056
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Front Desk token denied
    ok 69 - PUT /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 1.459811
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Customer token denied
    ok 70 - PUT /api/map-markers/7: Customer token denied
      ---
      duration_ms: 1.522635
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: valid Admin can reach handler
    ok 71 - PUT /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 2.076521
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: no token denied before DB access
    ok 72 - DELETE /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 1.789087
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: fake Admin token denied
    ok 73 - DELETE /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 1.936379
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Front Desk token denied
    ok 74 - DELETE /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 2.090572
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Customer token denied
    ok 75 - DELETE /api/map-markers/7: Customer token denied
      ---
      duration_ms: 2.239997
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: valid Admin can reach handler
    ok 76 - DELETE /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 2.445136
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/categories
    ok 77 - Public browsing stays read-only: GET /api/rooms/categories
      ---
      duration_ms: 1.796038
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms
    ok 78 - Public browsing stays read-only: GET /api/rooms
      ---
      duration_ms: 1.340781
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/available
    ok 79 - Public browsing stays read-only: GET /api/rooms/available
      ---
      duration_ms: 1.231126
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/7
    ok 80 - Public browsing stays read-only: GET /api/rooms/7
      ---
      duration_ms: 1.28672
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/map-markers
    ok 81 - Public browsing stays read-only: GET /api/map-markers
      ---
      duration_ms: 1.371347
      type: 'test'
      ...
    # Subtest: Admin token cannot bypass current Front Desk database role
    ok 82 - Admin token cannot bypass current Front Desk database role
      ---
      duration_ms: 1.815356
      type: 'test'
      ...
    # Subtest: Disabled Admin token cannot modify Map Editor data
    ok 83 - Disabled Admin token cannot modify Map Editor data
      ---
      duration_ms: 2.841693
      type: 'test'
      ...
    # Subtest: Unverified Admin token cannot change accommodation prices
    ok 84 - Unverified Admin token cannot change accommodation prices
      ---
      duration_ms: 2.062589
      type: 'test'
      ...
    # Subtest: Admin Accommodation UI sends bearer token on mutations
    ok 85 - Admin Accommodation UI sends bearer token on mutations
      ---
      duration_ms: 2.326647
      type: 'test'
      ...
    # Subtest: Admin Map Editor UI sends bearer token on mutations
    ok 86 - Admin Map Editor UI sends bearer token on mutations
      ---
      duration_ms: 0.779055
      type: 'test'
      ...
    # Subtest: Seed route permits only signed Admin with explicit test opt-in, never defaultdb
    ok 87 - Seed route permits only signed Admin with explicit test opt-in, never defaultdb
      ---
      duration_ms: 11.566827
      type: 'test'
      ...
    # Subtest: UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
    ok 88 - UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
      ---
      duration_ms: 2.360087
      type: 'test'
      ...
    # Subtest: UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
    ok 89 - UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
      ---
      duration_ms: 1.94348
      type: 'test'
      ...
    # Subtest: UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
    ok 90 - UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
      ---
      duration_ms: 1.688566
      type: 'test'
      ...
    # Subtest: UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
    ok 91 - UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
      ---
      duration_ms: 0.46462
      type: 'test'
      ...
    # Subtest: UI-134E all seven active Admin pages use scoped loading helper and valid scripts
    ok 92 - UI-134E all seven active Admin pages use scoped loading helper and valid scripts
      ---
      duration_ms: 9.319009
      type: 'test'
      ...
    # Subtest: map and marker layer use the same scrollable mobile viewport
    ok 93 - map and marker layer use the same scrollable mobile viewport
      ---
      duration_ms: 1.020388
      type: 'test'
      ...
    # Subtest: mobile screen scrolls enlarged map horizontally instead of shrinking markers
    ok 94 - mobile screen scrolls enlarged map horizontally instead of shrinking markers
      ---
      duration_ms: 0.337599
      type: 'test'
      ...
    # Subtest: existing percentage calculation remains correct when canvas scrolls
    ok 95 - existing percentage calculation remains correct when canvas scrolls
      ---
      duration_ms: 1.659081
      type: 'test'
      ...
    # Subtest: UI-148 Manage Map is collapsed by default, retains controls and visible status
    ok 96 - UI-148 Manage Map is collapsed by default, retains controls and visible status
      ---
      duration_ms: 1.154761
      type: 'test'
      ...
    # Subtest: UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
    ok 97 - UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
      ---
      duration_ms: 0.423328
      type: 'test'
      ...
    # Subtest: UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
    ok 98 - UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
      ---
      duration_ms: 1.534704
      type: 'test'
      ...
    # Subtest: UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
    ok 99 - UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
      ---
      duration_ms: 1.168571
      type: 'test'
      ...
    # Subtest: UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
    ok 100 - UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
      ---
      duration_ms: 0.217658
      type: 'test'
      ...
    # Subtest: UI-148C coordinate inputs and list labels are removed; movement remains available
    ok 101 - UI-148C coordinate inputs and list labels are removed; movement remains available
      ---
      duration_ms: 0.479182
      type: 'test'
      ...
    # Subtest: UI-148C marker movement clamps values, obeys locks and preserves non-position edits
    ok 102 - UI-148C marker movement clamps values, obeys locks and preserves non-position edits
      ---
      duration_ms: 1.195472
      type: 'test'
      ...
    # Subtest: QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
    ok 103 - QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
      ---
      duration_ms: 11.52226
      type: 'test'
      ...
    # Subtest: all Admin navbar pages load mobile navigation and a valid favicon path
    ok 104 - all Admin navbar pages load mobile navigation and a valid favicon path
      ---
      duration_ms: 1.903579
      type: 'test'
      ...
    # Subtest: responsive CSS makes the mobile toggle and open menu visible
    ok 105 - responsive CSS makes the mobile toggle and open menu visible
      ---
      duration_ms: 0.217738
      type: 'test'
      ...
    # Subtest: mobile menu supports open, Escape, link selection and desktop reset
    ok 106 - mobile menu supports open, Escape, link selection and desktop reset
      ---
      duration_ms: 1.18698
      type: 'test'
      ...
    # Subtest: Seven Admin-only pages load the same theme last and opt in via body class
    ok 107 - Seven Admin-only pages load the same theme last and opt in via body class
      ---
      duration_ms: 1.806744
      type: 'test'
      ...
    # Subtest: Shared Front Desk pages and Admin redirects are not visually modified
    ok 108 - Shared Front Desk pages and Admin redirects are not visually modified
      ---
      duration_ms: 1.568214
      type: 'test'
      ...
    # Subtest: Muted Admin palette uses Manager navy/teal colors and neutral cards
    ok 109 - Muted Admin palette uses Manager navy/teal colors and neutral cards
      ---
      duration_ms: 0.290068
      type: 'test'
      ...
    # Subtest: Screen-only, scoped stylesheet never changes printed reports or booking logic
    ok 110 - Screen-only, scoped stylesheet never changes printed reports or booking logic
      ---
      duration_ms: 0.347945
      type: 'test'
      ...
    # Subtest: Theme does not remove Admin operational and financial controls
    ok 111 - Theme does not remove Admin operational and financial controls
      ---
      duration_ms: 0.361325
      type: 'test'
      ...
    # Subtest: /api/bookings: missing token cannot cancel
    ok 112 - /api/bookings: missing token cannot cancel
      ---
      duration_ms: 105.347724
      type: 'test'
      ...
    # Subtest: /api/bookings: fake token cannot cancel
    ok 113 - /api/bookings: fake token cannot cancel
      ---
      duration_ms: 16.368116
      type: 'test'
      ...
    # Subtest: /api/bookings: Front Desk token cannot cancel
    ok 114 - /api/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 10.047106
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current frontdesk role
    ok 115 - /api/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 8.927258
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current staff role
    ok 116 - /api/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 6.184363
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current manager role
    ok 117 - /api/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 6.244544
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current owner role
    ok 118 - /api/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 8.569078
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current housekeeping role
    ok 119 - /api/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 4.761076
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current customer role
    ok 120 - /api/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 5.424918
      type: 'test'
      ...
    # Subtest: /api/bookings: disabled Admin is blocked
    ok 121 - /api/bookings: disabled Admin is blocked
      ---
      duration_ms: 3.391763
      type: 'test'
      ...
    # Subtest: /api/bookings: unverified Admin is blocked
    ok 122 - /api/bookings: unverified Admin is blocked
      ---
      duration_ms: 5.64495
      type: 'test'
      ...
    # Subtest: /api/bookings: direct completion is blocked before reading a reservation
    ok 123 - /api/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 16.128434
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to pending
    ok 124 - /api/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 5.644899
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to approved
    ok 125 - /api/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 2.736836
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to rejected
    ok 126 - /api/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 7.553126
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to cancelled
    ok 127 - /api/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 3.290691
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 103 cannot be reopened
    ok 128 - /api/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 1.785772
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 104 cannot be reopened
    ok 129 - /api/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 1.76451
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 105 cannot be reopened
    ok 130 - /api/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 1.960475
      type: 'test'
      ...
    # Subtest: /api/bookings: legacy pre-check-in cancellation cannot bypass staff audit (101)
    ok 131 - /api/bookings: legacy pre-check-in cancellation cannot bypass staff audit (101)
      ---
      duration_ms: 3.282298
      type: 'test'
      ...
    # Subtest: /api/bookings: legacy pre-check-in cancellation cannot bypass staff audit (106)
    ok 132 - /api/bookings: legacy pre-check-in cancellation cannot bypass staff audit (106)
      ---
      duration_ms: 1.944441
      type: 'test'
      ...
    # Subtest: /api/bookings: expired or missing cancellation schedule cannot change reservation
    ok 133 - /api/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 3.287747
      type: 'test'
      ...
    # Subtest: /api/bookings: retrying an unchanged pre-check-in status does not write
    ok 134 - /api/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 1.730018
      type: 'test'
      ...
    # Subtest: /api/bookings: invalid IDs and status are rejected without reservation writes
    ok 135 - /api/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 8.71574
      type: 'test'
      ...
    # Subtest: /api/bookings: missing reservation returns 404
    ok 136 - /api/bookings: missing reservation returns 404
      ---
      duration_ms: 2.505167
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent check-in cannot be overwritten
    ok 137 - /api/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 2.622424
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent completion cannot be overwritten
    ok 138 - /api/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 2.185124
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing token cannot cancel
    ok 139 - /api/admin/bookings: missing token cannot cancel
      ---
      duration_ms: 2.101809
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: fake token cannot cancel
    ok 140 - /api/admin/bookings: fake token cannot cancel
      ---
      duration_ms: 2.761232
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: Front Desk token cannot cancel
    ok 141 - /api/admin/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 2.34792
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current frontdesk role
    ok 142 - /api/admin/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 2.314949
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current staff role
    ok 143 - /api/admin/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 2.69312
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current manager role
    ok 144 - /api/admin/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 3.067184
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current owner role
    ok 145 - /api/admin/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 2.85863
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current housekeeping role
    ok 146 - /api/admin/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 2.611697
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current customer role
    ok 147 - /api/admin/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 2.787422
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: disabled Admin is blocked
    ok 148 - /api/admin/bookings: disabled Admin is blocked
      ---
      duration_ms: 1.86418
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: unverified Admin is blocked
    ok 149 - /api/admin/bookings: unverified Admin is blocked
      ---
      duration_ms: 1.892863
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: direct completion is blocked before reading a reservation
    ok 150 - /api/admin/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 1.77794
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to pending
    ok 151 - /api/admin/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 1.549886
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to approved
    ok 152 - /api/admin/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 1.344106
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to rejected
    ok 153 - /api/admin/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 5.259328
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to cancelled
    ok 154 - /api/admin/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 1.3663
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 103 cannot be reopened
    ok 155 - /api/admin/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 1.333881
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 104 cannot be reopened
    ok 156 - /api/admin/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 1.269314
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 105 cannot be reopened
    ok 157 - /api/admin/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 1.300821
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: legacy pre-check-in cancellation cannot bypass staff audit (101)
    ok 158 - /api/admin/bookings: legacy pre-check-in cancellation cannot bypass staff audit (101)
      ---
      duration_ms: 1.463386
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: legacy pre-check-in cancellation cannot bypass staff audit (106)
    ok 159 - /api/admin/bookings: legacy pre-check-in cancellation cannot bypass staff audit (106)
      ---
      duration_ms: 1.399319
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
    ok 160 - /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 2.390243
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: retrying an unchanged pre-check-in status does not write
    ok 161 - /api/admin/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 1.278518
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: invalid IDs and status are rejected without reservation writes
    ok 162 - /api/admin/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 6.323352
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing reservation returns 404
    ok 163 - /api/admin/bookings: missing reservation returns 404
      ---
      duration_ms: 1.474313
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent check-in cannot be overwritten
    ok 164 - /api/admin/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 1.787355
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent completion cannot be overwritten
    ok 165 - /api/admin/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 1.5655
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: missing caller cannot write payment state
    ok 166 - legacy payment 101/mark-paid: missing caller cannot write payment state
      ---
      duration_ms: 1.73816
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: fake caller cannot write payment state
    ok 167 - legacy payment 101/mark-paid: fake caller cannot write payment state
      ---
      duration_ms: 2.187728
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Front Desk caller cannot write payment state
    ok 168 - legacy payment 101/mark-paid: Front Desk caller cannot write payment state
      ---
      duration_ms: 4.107512
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Admin caller cannot write payment state
    ok 169 - legacy payment 101/mark-paid: Admin caller cannot write payment state
      ---
      duration_ms: 2.85907
      type: 'test'
      ...
    # Subtest: legacy payment 101: missing caller cannot write payment state
    ok 170 - legacy payment 101: missing caller cannot write payment state
      ---
      duration_ms: 2.985281
      type: 'test'
      ...
    # Subtest: legacy payment 101: fake caller cannot write payment state
    ok 171 - legacy payment 101: fake caller cannot write payment state
      ---
      duration_ms: 1.546081
      type: 'test'
      ...
    # Subtest: legacy payment 101: Front Desk caller cannot write payment state
    ok 172 - legacy payment 101: Front Desk caller cannot write payment state
      ---
      duration_ms: 1.52544
      type: 'test'
      ...
    # Subtest: legacy payment 101: Admin caller cannot write payment state
    ok 173 - legacy payment 101: Admin caller cannot write payment state
      ---
      duration_ms: 1.862598
      type: 'test'
      ...
    # Subtest: UI-77 six overview cards preserve every existing metric ID once
    ok 174 - UI-77 six overview cards preserve every existing metric ID once
      ---
      duration_ms: 1.168411
      type: 'test'
      ...
    # Subtest: UI-77 existing counters and revenue remain intact while daily sources combine
    ok 175 - UI-77 existing counters and revenue remain intact while daily sources combine
      ---
      duration_ms: 2.89916
      type: 'test'
      ...
    # Subtest: UI-77 dashboard responsive grid has three, two, and one columns
    ok 176 - UI-77 dashboard responsive grid has three, two, and one columns
      ---
      duration_ms: 0.307834
      type: 'test'
      ...
    # Subtest: UI-156B2 five status options group unsuccessful reservations without changing records
    ok 177 - UI-156B2 five status options group unsuccessful reservations without changing records
      ---
      duration_ms: 6.20226
      type: 'test'
      ...
    # Subtest: Admin password disclosure begins hidden and preserves signed password API
    ok 178 - Admin password disclosure begins hidden and preserves signed password API
      ---
      duration_ms: 1.364206
      type: 'test'
      ...
    # Subtest: Open, close, reset passwords and prevent collapse during submission
    ok 179 - Open, close, reset passwords and prevent collapse during submission
      ---
      duration_ms: 1.637599
      type: 'test'
      ...
    # Subtest: Admin receipt offers distinct thermal and A4 controls
    ok 180 - Admin receipt offers distinct thermal and A4 controls
      ---
      duration_ms: 1.10769
      type: 'test'
      ...
    # Subtest: A4 print stylesheet names A4 paper and retains thermal CSS
    ok 181 - A4 print stylesheet names A4 paper and retains thermal CSS
      ---
      duration_ms: 0.360303
      type: 'test'
      ...
    # Subtest: printer controls choose a mode and return to normal after preview
    ok 182 - printer controls choose a mode and return to normal after preview
      ---
      duration_ms: 1.553172
      type: 'test'
      ...
    # Subtest: Admin receipt HTML includes the preview container and stylesheet
    ok 183 - Admin receipt HTML includes the preview container and stylesheet
      ---
      duration_ms: 1.282694
      type: 'test'
      ...
    # Subtest: Admin CSS overrides legacy hidden \#thermalReceipt rule
    ok 184 - Admin CSS overrides legacy hidden \#thermalReceipt rule
      ---
      duration_ms: 0.250948
      type: 'test'
      ...
    # Subtest: Admin receipt retains 80mm preview and print layout
    ok 185 - Admin receipt retains 80mm preview and print layout
      ---
      duration_ms: 0.246772
      type: 'test'
      ...
    # Subtest: Admin receipt loader renders content or a visible error
    ok 186 - Admin receipt loader renders content or a visible error
      ---
      duration_ms: 0.233001
      type: 'test'
      ...
    # Subtest: Bar charts hide the misleading single-swatch legend
    ok 187 - Bar charts hide the misleading single-swatch legend
      ---
      duration_ms: 1.959834
      type: 'test'
      ...
    # Subtest: Most-booked accommodation displays whole-number count ticks
    ok 188 - Most-booked accommodation displays whole-number count ticks
      ---
      duration_ms: 1.072867
      type: 'test'
      ...
    # Subtest: Only signed Admin can read independent financial report
    ok 189 - Only signed Admin can read independent financial report
      ---
      duration_ms: 0.96124
      type: 'test'
      ...
    # Subtest: Invalid dates rejected without database queries
    ok 190 - Invalid dates rejected without database queries
      ---
      duration_ms: 0.774137
      type: 'test'
      ...
    # Subtest: Dated verified PHP receipts counted before check-in, independently of reservation date/status
    ok 191 - Dated verified PHP receipts counted before check-in, independently of reservation date/status
      ---
      duration_ms: 0.895229
      type: 'test'
      ...
    # Subtest: Manual snapshot residual, entrance and bed amounts added once
    ok 192 - Manual snapshot residual, entrance and bed amounts added once
      ---
      duration_ms: 0.29856
      type: 'test'
      ...
    # Subtest: Admin card reads financial rows independent of filtered bookings and fails closed
    ok 193 - Admin card reads financial rows independent of filtered bookings and fails closed
      ---
      duration_ms: 1.761336
      type: 'test'
      ...
    # Subtest: REV-13: pending refunds remain collected and queue includes all dates
    ok 194 - REV-13: pending refunds remain collected and queue includes all dates
      ---
      duration_ms: 0.325751
      type: 'test'
      ...
    # Subtest: REV-13: same-period completed refund deducts exactly once
    ok 195 - REV-13: same-period completed refund deducts exactly once
      ---
      duration_ms: 0.274834
      type: 'test'
      ...
    # Subtest: REV-13: cross-month refund alone produces negative net and correct UTC boundaries
    ok 196 - REV-13: cross-month refund alone produces negative net and correct UTC boundaries
      ---
      duration_ms: 0.230428
      type: 'test'
      ...
    # Subtest: REV-13: zero payments and refunds return verified zero summary
    ok 197 - REV-13: zero payments and refunds return verified zero summary
      ---
      duration_ms: 0.437319
      type: 'test'
      ...
    # Subtest: REV-13: Admin chart supports signed amounts and refund recording requires explicit confirmation
    ok 198 - REV-13: Admin chart supports signed amounts and refund recording requires explicit confirmation
      ---
      duration_ms: 0.880387
      type: 'test'
      ...
    # Subtest: UI-81 reports retain both paid-charge figures in one card, not the three removed cards
    ok 199 - UI-81 reports retain both paid-charge figures in one card, not the three removed cards
      ---
      duration_ms: 1.116523
      type: 'test'
      ...
    # Subtest: UI-34 reports retain paid charges, accurate caveat and balanced print layout
    ok 200 - UI-34 reports retain paid charges, accurate caveat and balanced print layout
      ---
      duration_ms: 0.371931
      type: 'test'
