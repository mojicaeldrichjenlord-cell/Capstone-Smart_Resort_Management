# Isolated System Regression — testing branch

Source commit: e29e9027373781337daaab8b0f48c0b534308dcc
Exit code: 1

Discovered ordinary test files: 201
Network isolated (loopback only); real database integration and standalone smoke tools excluded.

---
Summary:
      duration_ms: 0.818934
      type: 'test'
      ...
    1..1920
    # tests 1920
    # suites 0
    # pass 1918
    # fail 2
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 7318.747303

Failed subtests (if any):
    not ok 1233 - UI-32 mobile receipt title does not use a 340px vertical flex basis
      ---
      duration_ms: 2.06749
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/customer-landing-receipt-ui32.test.js:50:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /booking-receipt\.css\?v=20261120-ui32/. Input:
        
        '<!DOCTYPE html>\n' +
          '<!-- Page structure for booking receipt. Scripts update its interactive parts. Keep IDs aligned with the linked JavaScript. -->\n' +
          '<html lang="en">\n' +
          '<head>\n' +
          '  <meta charset="UTF-8" />\n' +
          '  <!-- DM-02: Restore Customer theme before first paint; navbar switch initializes after DOM load. -->\n' +
          '  <script src="../sharedJS/customer-theme-toggle.js?v=20261130-ui141"></script>\n' +
          '  <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n' +
          '\n' +
          '  <title>Booking Receipt | Arvic Seaside</title>\n' +
          '\n' +
          '  <link rel="stylesheet" href="../sharedCSS/global.css" />\n' +
          '  <link rel="stylesheet" href="../sharedCSS/action-loading.css?v=20261130-ui134c" />\n' +
          '  <link rel="stylesheet" href="../css/style.css" />\n' +
    --
    not ok 1279 - UI-29 receipt has one back control and one accessible main heading
      ---
      duration_ms: 1.869495
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/customer-receipt-ui29.test.js:19:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /booking-receipt\.css\?v=20261120-ui32/. Input:
        
        '<!DOCTYPE html>\n' +
          '<!-- Page structure for booking receipt. Scripts update its interactive parts. Keep IDs aligned with the linked JavaScript. -->\n' +
          '<html lang="en">\n' +
          '<head>\n' +
          '  <meta charset="UTF-8" />\n' +
          '  <!-- DM-02: Restore Customer theme before first paint; navbar switch initializes after DOM load. -->\n' +
          '  <script src="../sharedJS/customer-theme-toggle.js?v=20261130-ui141"></script>\n' +
          '  <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n' +
          '\n' +
          '  <title>Booking Receipt | Arvic Seaside</title>\n' +
          '\n' +
          '  <link rel="stylesheet" href="../sharedCSS/global.css" />\n' +
          '  <link rel="stylesheet" href="../sharedCSS/action-loading.css?v=20261130-ui134c" />\n' +
          '  <link rel="stylesheet" href="../css/style.css" />\n' +

First 1200 lines of TAP output (full output in workflow artifact):
    TAP version 13
    # Subtest: UI-134B canonical static paths resolve case and spelling on Vercel
    ok 1 - UI-134B canonical static paths resolve case and spelling on Vercel
      ---
      duration_ms: 2.714874
      type: 'test'
      ...
    # Subtest: UI-134B local frontend prefix, backend media and blob previews are preserved
    ok 2 - UI-134B local frontend prefix, backend media and blob previews are preserved
      ---
      duration_ms: 0.862498
      type: 'test'
      ...
    # Subtest: UI-134B spinner clears on load, error, timeout and cached image
    ok 3 - UI-134B spinner clears on load, error, timeout and cached image
      ---
      duration_ms: 2.259109
      type: 'test'
      ...
    # Subtest: UI-134B every manifest path exists with exact case
    ok 4 - UI-134B every manifest path exists with exact case
      ---
      duration_ms: 2.327861
      type: 'test'
      ...
    # Subtest: UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
    ok 5 - UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
      ---
      duration_ms: 1.07288
      type: 'test'
      ...
    # Subtest: accepts valid JPEG, PNG, WebP signatures
    ok 6 - accepts valid JPEG, PNG, WebP signatures
      ---
      duration_ms: 0.86336
      type: 'test'
      ...
    # Subtest: rejects scripts, renamed files and arbitrary bytes
    ok 7 - rejects scripts, renamed files and arbitrary bytes
      ---
      duration_ms: 0.143493
      type: 'test'
      ...
    # Subtest: prevents malformed media identifiers
    ok 8 - prevents malformed media identifiers
      ---
      duration_ms: 0.199426
      type: 'test'
      ...
    # Subtest: enforces bounded photo size
    ok 9 - enforces bounded photo size
      ---
      duration_ms: 0.099498
      type: 'test'
      ...
    # Subtest: UI-140B Admin staff and map actions use shared confirmation before write
    ok 10 - UI-140B Admin staff and map actions use shared confirmation before write
      ---
      duration_ms: 3.691872
      type: 'test'
      ...
    # Subtest: UI-140B confirmation executes callback once, locks controls, and does not replay failures
    ok 11 - UI-140B confirmation executes callback once, locks controls, and does not replay failures
      ---
      duration_ms: 5.775241
      type: 'test'
      ...
    # Subtest: UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
    ok 12 - UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
      ---
      duration_ms: 6.091163
      type: 'test'
      ...
    # Subtest: UI-140B3 active financial and housekeeping actions use the shared confirmation
    ok 13 - UI-140B3 active financial and housekeeping actions use the shared confirmation
      ---
      duration_ms: 5.980434
      type: 'test'
      ...
    # Subtest: UI156C3 removed seed UI while accommodation deletion still requires confirmation
    ok 14 - UI156C3 removed seed UI while accommodation deletion still requires confirmation
      ---
      duration_ms: 0.525268
      type: 'test'
      ...
    # Subtest: UI156C3 normal Admin UI exposes no seed button or browser write action
    ok 15 - UI156C3 normal Admin UI exposes no seed button or browser write action
      ---
      duration_ms: 1.41647
      type: 'test'
      ...
    # Subtest: UI156C3 seeding is denied by default and blocked on production even with opt-in
    ok 16 - UI156C3 seeding is denied by default and blocked on production even with opt-in
      ---
      duration_ms: 0.229731
      type: 'test'
      ...
    # Subtest: UI156C3 only explicitly enabled designated test schema can seed
    ok 17 - UI156C3 only explicitly enabled designated test schema can seed
      ---
      duration_ms: 0.118385
      type: 'test'
      ...
    # Subtest: Legacy status endpoint rejects cancellation regardless of schedule without writes
    ok 18 - Legacy status endpoint rejects cancellation regardless of schedule without writes
      ---
      duration_ms: 1.365564
      type: 'test'
      ...
    # Subtest: Unified Admin cancellation allows a confirmed operational reason before check-in
    ok 19 - Unified Admin cancellation allows a confirmed operational reason before check-in
      ---
      duration_ms: 2.140152
      type: 'test'
      ...
    # Subtest: Unified Admin No-Show rejects future check-in
    ok 20 - Unified Admin No-Show rejects future check-in
      ---
      duration_ms: 0.346653
      type: 'test'
      ...
    # Subtest: Confirmed No-Show is available exactly at scheduled check-in
    ok 21 - Confirmed No-Show is available exactly at scheduled check-in
      ---
      duration_ms: 0.288658
      type: 'test'
      ...
    # Subtest: Past unresolved approved reservations can be cancelled for an operational reason
    ok 22 - Past unresolved approved reservations can be cancelled for an operational reason
      ---
      duration_ms: 0.368686
      type: 'test'
      ...
    # Subtest: Unified cancellation rejects checked-in, terminal and invalid schedules
    ok 23 - Unified cancellation rejects checked-in, terminal and invalid schedules
      ---
      duration_ms: 0.93783
      type: 'test'
      ...
    # Subtest: Unified cancellation requires explicit confirmation and a reason
    ok 24 - Unified cancellation requires explicit confirmation and a reason
      ---
      duration_ms: 0.238664
      type: 'test'
      ...
    # Subtest: Admin renders unified staff cancellation action
    ok 25 - Admin renders unified staff cancellation action
      ---
      duration_ms: 0.580561
      type: 'test'
      ...
    # Subtest: Booking availability gives different explanations for booked vs ended
    ok 26 - Booking availability gives different explanations for booked vs ended
      ---
      duration_ms: 0.974955
      type: 'test'
      ...
    # Subtest: UI-143B compact styling is scoped to five active Admin pages and screen only
    ok 27 - UI-143B compact styling is scoped to five active Admin pages and screen only
      ---
      duration_ms: 1.524008
      type: 'test'
      ...
    # Subtest: UI-143B retains form controls and existing access boundaries
    ok 28 - UI-143B retains form controls and existing access boundaries
      ---
      duration_ms: 1.573383
      type: 'test'
      ...
    # Subtest: Admin dashboard navigation uses the approved Dashboard label without changing routes or access attributes
    ok 29 - Admin dashboard navigation uses the approved Dashboard label without changing routes or access attributes
      ---
      duration_ms: 1.979063
      type: 'test'
      ...
    # Subtest: default Manila month-to-date counts only reservations created in selected period
    ok 30 - default Manila month-to-date counts only reservations created in selected period
      ---
      duration_ms: 36.989095
      type: 'test'
      ...
    # Subtest: custom range and reset preserve live counters and all reservation records
    ok 31 - custom range and reset preserve live counters and all reservation records
      ---
      duration_ms: 5.873045
      type: 'test'
      ...
    # Subtest: period controls and overview donut alignment are scoped without affecting print
    ok 32 - period controls and overview donut alignment are scoped without affecting print
      ---
      duration_ms: 0.289039
      type: 'test'
      ...
    # Subtest: dashboard date range starts collapsed, opens on demand and closes after valid apply/reset
    ok 33 - dashboard date range starts collapsed, opens on demand and closes after valid apply/reset
      ---
      duration_ms: 7.058362
      type: 'test'
      ...
    # Subtest: UI-145 report categorical counts stay donuts; net collections support signed bars and trends stay bar/line
    ok 34 - UI-145 report categorical counts stay donuts; net collections support signed bars and trends stay bar/line
      ---
      duration_ms: 5.473222
      type: 'test'
      ...
    # Subtest: UI-145 shared donut totals, percentages, exact peso values and reduced motion
    ok 35 - UI-145 shared donut totals, percentages, exact peso values and reduced motion
      ---
      duration_ms: 16.947369
      type: 'test'
      ...
    # Subtest: UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
    ok 36 - UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
      ---
      duration_ms: 1.966644
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: no token denied before DB access
    ok 37 - POST /api/rooms/categories: no token denied before DB access
      ---
      duration_ms: 59.964063
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: fake Admin token denied
    ok 38 - POST /api/rooms/categories: fake Admin token denied
      ---
      duration_ms: 12.647376
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Front Desk token denied
    ok 39 - POST /api/rooms/categories: Front Desk token denied
      ---
      duration_ms: 5.233317
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Customer token denied
    ok 40 - POST /api/rooms/categories: Customer token denied
      ---
      duration_ms: 3.762717
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: valid Admin can reach handler
    ok 41 - POST /api/rooms/categories: valid Admin can reach handler
      ---
      duration_ms: 6.276603
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: no token denied before DB access
    ok 42 - POST /api/rooms/seed-defaults: no token denied before DB access
      ---
      duration_ms: 4.948595
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: fake Admin token denied
    ok 43 - POST /api/rooms/seed-defaults: fake Admin token denied
      ---
      duration_ms: 4.343908
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Front Desk token denied
    ok 44 - POST /api/rooms/seed-defaults: Front Desk token denied
      ---
      duration_ms: 5.591778
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Customer token denied
    ok 45 - POST /api/rooms/seed-defaults: Customer token denied
      ---
      duration_ms: 9.151947
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: valid Admin can reach handler
    ok 46 - POST /api/rooms/seed-defaults: valid Admin can reach handler
      ---
      duration_ms: 4.514516
      type: 'test'
      ...
    # Subtest: POST /api/rooms: no token denied before DB access
    ok 47 - POST /api/rooms: no token denied before DB access
      ---
      duration_ms: 3.464572
      type: 'test'
      ...
    # Subtest: POST /api/rooms: fake Admin token denied
    ok 48 - POST /api/rooms: fake Admin token denied
      ---
      duration_ms: 10.256161
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Front Desk token denied
    ok 49 - POST /api/rooms: Front Desk token denied
      ---
      duration_ms: 10.215421
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Customer token denied
    ok 50 - POST /api/rooms: Customer token denied
      ---
      duration_ms: 4.804178
      type: 'test'
      ...
    # Subtest: POST /api/rooms: valid Admin can reach handler
    ok 51 - POST /api/rooms: valid Admin can reach handler
      ---
      duration_ms: 7.326686
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: no token denied before DB access
    ok 52 - PUT /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 2.490771
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: fake Admin token denied
    ok 53 - PUT /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 6.527145
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Front Desk token denied
    ok 54 - PUT /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 4.434457
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Customer token denied
    ok 55 - PUT /api/rooms/7: Customer token denied
      ---
      duration_ms: 5.249441
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: valid Admin can reach handler
    ok 56 - PUT /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 5.545583
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: no token denied before DB access
    ok 57 - DELETE /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 8.401538
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: fake Admin token denied
    ok 58 - DELETE /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 3.845039
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Front Desk token denied
    ok 59 - DELETE /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 6.474727
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Customer token denied
    ok 60 - DELETE /api/rooms/7: Customer token denied
      ---
      duration_ms: 5.825169
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: valid Admin can reach handler
    ok 61 - DELETE /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 3.734564
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: no token denied before DB access
    ok 62 - POST /api/map-markers: no token denied before DB access
      ---
      duration_ms: 4.667695
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: fake Admin token denied
    ok 63 - POST /api/map-markers: fake Admin token denied
      ---
      duration_ms: 2.750769
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Front Desk token denied
    ok 64 - POST /api/map-markers: Front Desk token denied
      ---
      duration_ms: 2.420446
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Customer token denied
    ok 65 - POST /api/map-markers: Customer token denied
      ---
      duration_ms: 6.581405
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: valid Admin can reach handler
    ok 66 - POST /api/map-markers: valid Admin can reach handler
      ---
      duration_ms: 1.860101
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: no token denied before DB access
    ok 67 - PUT /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 1.492324
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: fake Admin token denied
    ok 68 - PUT /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 1.656027
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Front Desk token denied
    ok 69 - PUT /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 1.747384
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Customer token denied
    ok 70 - PUT /api/map-markers/7: Customer token denied
      ---
      duration_ms: 1.675977
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: valid Admin can reach handler
    ok 71 - PUT /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 2.036615
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: no token denied before DB access
    ok 72 - DELETE /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 1.756017
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: fake Admin token denied
    ok 73 - DELETE /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 1.920301
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Front Desk token denied
    ok 74 - DELETE /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 2.397722
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Customer token denied
    ok 75 - DELETE /api/map-markers/7: Customer token denied
      ---
      duration_ms: 2.462148
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: valid Admin can reach handler
    ok 76 - DELETE /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 2.988683
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/categories
    ok 77 - Public browsing stays read-only: GET /api/rooms/categories
      ---
      duration_ms: 2.753743
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms
    ok 78 - Public browsing stays read-only: GET /api/rooms
      ---
      duration_ms: 2.135912
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/available
    ok 79 - Public browsing stays read-only: GET /api/rooms/available
      ---
      duration_ms: 1.916235
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/7
    ok 80 - Public browsing stays read-only: GET /api/rooms/7
      ---
      duration_ms: 1.85897
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/map-markers
    ok 81 - Public browsing stays read-only: GET /api/map-markers
      ---
      duration_ms: 1.79205
      type: 'test'
      ...
    # Subtest: Admin token cannot bypass current Front Desk database role
    ok 82 - Admin token cannot bypass current Front Desk database role
      ---
      duration_ms: 8.241199
      type: 'test'
      ...
    # Subtest: Disabled Admin token cannot modify Map Editor data
    ok 83 - Disabled Admin token cannot modify Map Editor data
      ---
      duration_ms: 4.798048
      type: 'test'
      ...
    # Subtest: Unverified Admin token cannot change accommodation prices
    ok 84 - Unverified Admin token cannot change accommodation prices
      ---
      duration_ms: 6.593023
      type: 'test'
      ...
    # Subtest: Admin Accommodation UI sends bearer token on mutations
    ok 85 - Admin Accommodation UI sends bearer token on mutations
      ---
      duration_ms: 1.623009
      type: 'test'
      ...
    # Subtest: Admin Map Editor UI sends bearer token on mutations
    ok 86 - Admin Map Editor UI sends bearer token on mutations
      ---
      duration_ms: 0.740323
      type: 'test'
      ...
    # Subtest: Seed route permits only signed Admin with explicit test opt-in, never defaultdb
    ok 87 - Seed route permits only signed Admin with explicit test opt-in, never defaultdb
      ---
      duration_ms: 7.786501
      type: 'test'
      ...
    # Subtest: UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
    ok 88 - UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
      ---
      duration_ms: 2.513856
      type: 'test'
      ...
    # Subtest: UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
    ok 89 - UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
      ---
      duration_ms: 2.019694
      type: 'test'
      ...
    # Subtest: UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
    ok 90 - UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
      ---
      duration_ms: 1.531109
      type: 'test'
      ...
    # Subtest: UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
    ok 91 - UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
      ---
      duration_ms: 0.448725
      type: 'test'
      ...
    # Subtest: UI-134E all seven active Admin pages use scoped loading helper and valid scripts
    ok 92 - UI-134E all seven active Admin pages use scoped loading helper and valid scripts
      ---
      duration_ms: 7.326098
      type: 'test'
      ...
    # Subtest: map and marker layer use the same scrollable mobile viewport
    ok 93 - map and marker layer use the same scrollable mobile viewport
      ---
      duration_ms: 0.981464
      type: 'test'
      ...
    # Subtest: mobile screen scrolls enlarged map horizontally instead of shrinking markers
    ok 94 - mobile screen scrolls enlarged map horizontally instead of shrinking markers
      ---
      duration_ms: 0.354776
      type: 'test'
      ...
    # Subtest: existing percentage calculation remains correct when canvas scrolls
    ok 95 - existing percentage calculation remains correct when canvas scrolls
      ---
      duration_ms: 1.333196
      type: 'test'
      ...
    # Subtest: UI-148 Manage Map is collapsed by default, retains controls and visible status
    ok 96 - UI-148 Manage Map is collapsed by default, retains controls and visible status
      ---
      duration_ms: 1.182273
      type: 'test'
      ...
    # Subtest: UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
    ok 97 - UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
      ---
      duration_ms: 0.458009
      type: 'test'
      ...
    # Subtest: UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
    ok 98 - UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
      ---
      duration_ms: 1.455347
      type: 'test'
      ...
    # Subtest: UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
    ok 99 - UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
      ---
      duration_ms: 1.361789
      type: 'test'
      ...
    # Subtest: UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
    ok 100 - UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
      ---
      duration_ms: 0.20912
      type: 'test'
      ...
    # Subtest: UI-148C coordinate inputs and list labels are removed; movement remains available
    ok 101 - UI-148C coordinate inputs and list labels are removed; movement remains available
      ---
      duration_ms: 0.432852
      type: 'test'
      ...
    # Subtest: UI-148C marker movement clamps values, obeys locks and preserves non-position edits
    ok 102 - UI-148C marker movement clamps values, obeys locks and preserves non-position edits
      ---
      duration_ms: 3.452297
      type: 'test'
      ...
    # Subtest: QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
    ok 103 - QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
      ---
      duration_ms: 9.771583
      type: 'test'
      ...
    # Subtest: all Admin navbar pages load mobile navigation and a valid favicon path
    ok 104 - all Admin navbar pages load mobile navigation and a valid favicon path
      ---
      duration_ms: 1.927587
      type: 'test'
      ...
    # Subtest: responsive CSS makes the mobile toggle and open menu visible
    ok 105 - responsive CSS makes the mobile toggle and open menu visible
      ---
      duration_ms: 0.213356
      type: 'test'
      ...
    # Subtest: mobile menu supports open, Escape, link selection and desktop reset
    ok 106 - mobile menu supports open, Escape, link selection and desktop reset
      ---
      duration_ms: 1.211426
      type: 'test'
      ...
    # Subtest: Seven Admin-only pages load the same theme last and opt in via body class
    ok 107 - Seven Admin-only pages load the same theme last and opt in via body class
      ---
      duration_ms: 1.826727
      type: 'test'
      ...
    # Subtest: Shared Front Desk pages and Admin redirects are not visually modified
    ok 108 - Shared Front Desk pages and Admin redirects are not visually modified
      ---
      duration_ms: 1.582205
      type: 'test'
      ...
    # Subtest: Muted Admin palette uses Manager navy/teal colors and neutral cards
    ok 109 - Muted Admin palette uses Manager navy/teal colors and neutral cards
      ---
      duration_ms: 0.302167
      type: 'test'
      ...
    # Subtest: Screen-only, scoped stylesheet never changes printed reports or booking logic
    ok 110 - Screen-only, scoped stylesheet never changes printed reports or booking logic
      ---
      duration_ms: 0.347946
      type: 'test'
      ...
    # Subtest: Theme does not remove Admin operational and financial controls
    ok 111 - Theme does not remove Admin operational and financial controls
      ---
      duration_ms: 0.415215
      type: 'test'
      ...
    # Subtest: /api/bookings: missing token cannot cancel
    ok 112 - /api/bookings: missing token cannot cancel
      ---
      duration_ms: 74.332296
      type: 'test'
      ...
    # Subtest: /api/bookings: fake token cannot cancel
    ok 113 - /api/bookings: fake token cannot cancel
      ---
      duration_ms: 15.910335
      type: 'test'
      ...
    # Subtest: /api/bookings: Front Desk token cannot cancel
    ok 114 - /api/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 9.461177
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current frontdesk role
    ok 115 - /api/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 6.207208
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current staff role
    ok 116 - /api/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 10.525001
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current manager role
    ok 117 - /api/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 3.196072
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current owner role
    ok 118 - /api/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 10.292515
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current housekeeping role
    ok 119 - /api/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 3.220258
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current customer role
    ok 120 - /api/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 7.264183
      type: 'test'
      ...
    # Subtest: /api/bookings: disabled Admin is blocked
    ok 121 - /api/bookings: disabled Admin is blocked
      ---
      duration_ms: 4.977426
      type: 'test'
      ...
    # Subtest: /api/bookings: unverified Admin is blocked
    ok 122 - /api/bookings: unverified Admin is blocked
      ---
      duration_ms: 13.319495
      type: 'test'
      ...
    # Subtest: /api/bookings: direct completion is blocked before reading a reservation
    ok 123 - /api/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 8.039208
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to pending
    ok 124 - /api/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 3.077094
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to approved
    ok 125 - /api/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 3.035863
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to rejected
    ok 126 - /api/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 6.149953
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to cancelled
    ok 127 - /api/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 3.416691
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 103 cannot be reopened
    ok 128 - /api/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 2.177905
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 104 cannot be reopened
    ok 129 - /api/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 2.507496
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 105 cannot be reopened
    ok 130 - /api/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 2.811299
      type: 'test'
      ...
    # Subtest: /api/bookings: legacy pre-check-in cancellation cannot bypass staff audit (101)
    ok 131 - /api/bookings: legacy pre-check-in cancellation cannot bypass staff audit (101)
      ---
      duration_ms: 3.618201
      type: 'test'
      ...
    # Subtest: /api/bookings: legacy pre-check-in cancellation cannot bypass staff audit (106)
    ok 132 - /api/bookings: legacy pre-check-in cancellation cannot bypass staff audit (106)
      ---
      duration_ms: 2.095172
      type: 'test'
      ...
    # Subtest: /api/bookings: expired or missing cancellation schedule cannot change reservation
    ok 133 - /api/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 3.618912
      type: 'test'
      ...
    # Subtest: /api/bookings: retrying an unchanged pre-check-in status does not write
    ok 134 - /api/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 2.104886
      type: 'test'
      ...
    # Subtest: /api/bookings: invalid IDs and status are rejected without reservation writes
    ok 135 - /api/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 7.315139
      type: 'test'
      ...
    # Subtest: /api/bookings: missing reservation returns 404
    ok 136 - /api/bookings: missing reservation returns 404
      ---
      duration_ms: 3.846331
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent check-in cannot be overwritten
    ok 137 - /api/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 2.131075
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent completion cannot be overwritten
    ok 138 - /api/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 1.876345
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing token cannot cancel
    ok 139 - /api/admin/bookings: missing token cannot cancel
      ---
      duration_ms: 1.613744
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: fake token cannot cancel
    ok 140 - /api/admin/bookings: fake token cannot cancel
      ---
      duration_ms: 3.642252
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: Front Desk token cannot cancel
    ok 141 - /api/admin/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 1.781003
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current frontdesk role
    ok 142 - /api/admin/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 1.681655
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current staff role
    ok 143 - /api/admin/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 1.846481
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current manager role
    ok 144 - /api/admin/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 1.639853
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current owner role
    ok 145 - /api/admin/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 1.610389
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current housekeeping role
    ok 146 - /api/admin/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 1.925819
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current customer role
    ok 147 - /api/admin/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 2.351243
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: disabled Admin is blocked
    ok 148 - /api/admin/bookings: disabled Admin is blocked
      ---
      duration_ms: 1.691179
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: unverified Admin is blocked
    ok 149 - /api/admin/bookings: unverified Admin is blocked
      ---
      duration_ms: 1.65083
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: direct completion is blocked before reading a reservation
    ok 150 - /api/admin/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 1.712081
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to pending
    ok 151 - /api/admin/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 1.786632
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to approved
    ok 152 - /api/admin/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 1.774834
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to rejected
    ok 153 - /api/admin/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 6.460736
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to cancelled
    ok 154 - /api/admin/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 1.961673
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 103 cannot be reopened
    ok 155 - /api/admin/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 1.654605
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 104 cannot be reopened
    ok 156 - /api/admin/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 2.360968
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 105 cannot be reopened
    ok 157 - /api/admin/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 1.699532
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: legacy pre-check-in cancellation cannot bypass staff audit (101)
    ok 158 - /api/admin/bookings: legacy pre-check-in cancellation cannot bypass staff audit (101)
      ---
      duration_ms: 1.868214
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: legacy pre-check-in cancellation cannot bypass staff audit (106)
    ok 159 - /api/admin/bookings: legacy pre-check-in cancellation cannot bypass staff audit (106)
      ---
      duration_ms: 1.701595
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
    ok 160 - /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 3.323863
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: retrying an unchanged pre-check-in status does not write
    ok 161 - /api/admin/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 1.807964
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: invalid IDs and status are rejected without reservation writes
    ok 162 - /api/admin/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 9.201129
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing reservation returns 404
    ok 163 - /api/admin/bookings: missing reservation returns 404
      ---
      duration_ms: 3.342049
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent check-in cannot be overwritten
    ok 164 - /api/admin/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 2.406996
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent completion cannot be overwritten
    ok 165 - /api/admin/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 1.790297
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: missing caller cannot write payment state
    ok 166 - legacy payment 101/mark-paid: missing caller cannot write payment state
      ---
      duration_ms: 1.608346
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: fake caller cannot write payment state
    ok 167 - legacy payment 101/mark-paid: fake caller cannot write payment state
      ---
      duration_ms: 1.42971
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Front Desk caller cannot write payment state
    ok 168 - legacy payment 101/mark-paid: Front Desk caller cannot write payment state
      ---
      duration_ms: 1.775896
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Admin caller cannot write payment state
    ok 169 - legacy payment 101/mark-paid: Admin caller cannot write payment state
      ---
      duration_ms: 1.803366
      type: 'test'
      ...
    # Subtest: legacy payment 101: missing caller cannot write payment state
    ok 170 - legacy payment 101: missing caller cannot write payment state
      ---
      duration_ms: 2.218375
      type: 'test'
      ...
    # Subtest: legacy payment 101: fake caller cannot write payment state
    ok 171 - legacy payment 101: fake caller cannot write payment state
      ---
      duration_ms: 1.539483
      type: 'test'
      ...
    # Subtest: legacy payment 101: Front Desk caller cannot write payment state
    ok 172 - legacy payment 101: Front Desk caller cannot write payment state
      ---
      duration_ms: 1.575948
      type: 'test'
      ...
    # Subtest: legacy payment 101: Admin caller cannot write payment state
    ok 173 - legacy payment 101: Admin caller cannot write payment state
      ---
      duration_ms: 2.380196
      type: 'test'
      ...
    # Subtest: UI-77 six overview cards preserve every existing metric ID once
    ok 174 - UI-77 six overview cards preserve every existing metric ID once
      ---
      duration_ms: 1.177024
      type: 'test'
      ...
    # Subtest: UI-77 existing counters and revenue remain intact while daily sources combine
    ok 175 - UI-77 existing counters and revenue remain intact while daily sources combine
      ---
      duration_ms: 4.336691
      type: 'test'
      ...
    # Subtest: UI-77 dashboard responsive grid has three, two, and one columns
    ok 176 - UI-77 dashboard responsive grid has three, two, and one columns
      ---
      duration_ms: 0.239446
      type: 'test'
      ...
    # Subtest: UI-156B2 five status options group unsuccessful reservations without changing records
    ok 177 - UI-156B2 five status options group unsuccessful reservations without changing records
      ---
      duration_ms: 3.184815
      type: 'test'
      ...
    # Subtest: Admin password disclosure begins hidden and preserves signed password API
    ok 178 - Admin password disclosure begins hidden and preserves signed password API
      ---
      duration_ms: 1.265345
      type: 'test'
      ...
    # Subtest: Open, close, reset passwords and prevent collapse during submission
    ok 179 - Open, close, reset passwords and prevent collapse during submission
      ---
      duration_ms: 2.03392
      type: 'test'
      ...
    # Subtest: Admin receipt offers distinct thermal and A4 controls
    ok 180 - Admin receipt offers distinct thermal and A4 controls
      ---
      duration_ms: 0.786412
      type: 'test'
      ...
    # Subtest: A4 print stylesheet names A4 paper and retains thermal CSS
    ok 181 - A4 print stylesheet names A4 paper and retains thermal CSS
      ---
      duration_ms: 0.272155
      type: 'test'
      ...
    # Subtest: printer controls choose a mode and return to normal after preview
    ok 182 - printer controls choose a mode and return to normal after preview
      ---
      duration_ms: 1.279717
      type: 'test'
      ...
    # Subtest: Admin receipt HTML includes the preview container and stylesheet
    ok 183 - Admin receipt HTML includes the preview container and stylesheet
      ---
      duration_ms: 1.112187
      type: 'test'
      ...
    # Subtest: Admin CSS overrides legacy hidden \#thermalReceipt rule
    ok 184 - Admin CSS overrides legacy hidden \#thermalReceipt rule
      ---
      duration_ms: 0.26181
      type: 'test'
      ...
    # Subtest: Admin receipt retains 80mm preview and print layout
    ok 185 - Admin receipt retains 80mm preview and print layout
      ---
      duration_ms: 0.298555
      type: 'test'
      ...
    # Subtest: Admin receipt loader renders content or a visible error
    ok 186 - Admin receipt loader renders content or a visible error
      ---
      duration_ms: 0.196153
      type: 'test'
      ...
    # Subtest: Bar charts hide the misleading single-swatch legend
    ok 187 - Bar charts hide the misleading single-swatch legend
      ---
      duration_ms: 2.254599
      type: 'test'
      ...
    # Subtest: Most-booked accommodation displays whole-number count ticks
    ok 188 - Most-booked accommodation displays whole-number count ticks
      ---
      duration_ms: 1.147019
      type: 'test'
      ...
    # Subtest: Only signed Admin can read independent financial report
    ok 189 - Only signed Admin can read independent financial report
      ---
      duration_ms: 1.223513
      type: 'test'
      ...
    # Subtest: Invalid dates rejected without database queries
    ok 190 - Invalid dates rejected without database queries
      ---
      duration_ms: 0.91271
      type: 'test'
      ...
    # Subtest: Dated verified PHP receipts counted before check-in, independently of reservation date/status
    ok 191 - Dated verified PHP receipts counted before check-in, independently of reservation date/status
      ---
      duration_ms: 1.155632
      type: 'test'
      ...
    # Subtest: Manual snapshot residual, entrance and bed amounts added once
    ok 192 - Manual snapshot residual, entrance and bed amounts added once
      ---
      duration_ms: 0.356672
      type: 'test'
      ...
    # Subtest: Admin card reads financial rows independent of filtered bookings and fails closed
    ok 193 - Admin card reads financial rows independent of filtered bookings and fails closed
      ---
      duration_ms: 2.375059
      type: 'test'
      ...
    # Subtest: REV-13: pending refunds remain collected and queue includes all dates
    ok 194 - REV-13: pending refunds remain collected and queue includes all dates
      ---
      duration_ms: 0.315109
      type: 'test'
      ...
    # Subtest: REV-13: same-period completed refund deducts exactly once
    ok 195 - REV-13: same-period completed refund deducts exactly once
      ---
      duration_ms: 0.397642
      type: 'test'
      ...
    # Subtest: REV-13: cross-month refund alone produces negative net and correct UTC boundaries
    ok 196 - REV-13: cross-month refund alone produces negative net and correct UTC boundaries
      ---
      duration_ms: 0.298174
      type: 'test'
      ...
    # Subtest: REV-13: zero payments and refunds return verified zero summary
    ok 197 - REV-13: zero payments and refunds return verified zero summary
      ---
      duration_ms: 0.535468
      type: 'test'
      ...
    # Subtest: REV-13: Admin chart supports signed amounts and refund recording requires explicit confirmation
    ok 198 - REV-13: Admin chart supports signed amounts and refund recording requires explicit confirmation
      ---
      duration_ms: 1.002734
      type: 'test'
      ...
    # Subtest: UI-81 reports retain both paid-charge figures in one card, not the three removed cards
    ok 199 - UI-81 reports retain both paid-charge figures in one card, not the three removed cards
      ---
      duration_ms: 0.89986
      type: 'test'
      ...
    # Subtest: UI-34 reports retain paid charges, accurate caveat and balanced print layout
    ok 200 - UI-34 reports retain paid charges, accurate caveat and balanced print layout
      ---
      duration_ms: 0.358975
      type: 'test'
