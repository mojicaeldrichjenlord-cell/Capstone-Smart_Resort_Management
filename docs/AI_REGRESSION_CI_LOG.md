# Isolated System Regression — testing branch

Source commit: 555314af4ee8fae1fe954e3594c027c9f0fbbe9c
Exit code: 1

Discovered ordinary test files: 197
Network isolated (loopback only); real database integration and standalone smoke tools excluded.

---
Summary:
      duration_ms: 1.116785
      type: 'test'
      ...
    1..1873
    # tests 1873
    # suites 0
    # pass 1871
    # fail 2
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 9452.195525

Failed subtests (if any):
    not ok 110 - Theme does not remove Admin operational and financial controls
      ---
      duration_ms: 5.805087
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-muted-manager-theme.test.js:65:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /Booking Collections Estimate/i. Input:
        
        '<!doctype html>\n' +
          '<html lang="en">\n' +
          '  <head>\n' +
          '    <meta charset="UTF-8" />\n' +
          '\n' +
          '    <!-- ======================================================\n' +
          '       RESPONSIVE VIEWPORT\n' +
          '       Makes reports page mobile-friendly.\n' +
          '    ======================================================= -->\n' +
          '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n' +
          '\n' +
          '    <title>Admin Reports | Arvic Seaside</title>\n' +
          '\n' +
          '    <!-- ======================================================\n' +
    --
    not ok 194 - UI-34 reports retain paid charges, accurate caveat and balanced print layout
      ---
      duration_ms: 3.352056
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-report-manual-preview-ui34.test.js:40:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /summarizePaidAdditionalCharges\(bookings, paidChargeRows\)/. Input:
        
        '// ============================================================\n' +
          '// ARVICSEASIDE ADMIN REPORTS SCRIPT\n' +
          '// Purpose:\n' +
          '// - Check admin/staff access\n' +
          '// - Load today-only reports by default\n' +
          '// - Load filtered reports only when admin/staff selects date range\n' +
          '// - Render monthly meeting-friendly cards and charts using Chart.js\n' +
          '// - Print reports\n' +
          '// - Works from frontend/adminHTML/admin-reports.html\n' +
          '// ============================================================\n' +
          '\n' +
          'let allBookings = [];\n' +
          'let collectionRows = null; // null means the independent finance read failed\n' +
          '// Paid charge aggregates are read independently of reservation creation dates.\n' +

First 1200 lines of TAP output (full output in workflow artifact):
    TAP version 13
    # Subtest: UI-134B canonical static paths resolve case and spelling on Vercel
    ok 1 - UI-134B canonical static paths resolve case and spelling on Vercel
      ---
      duration_ms: 2.687378
      type: 'test'
      ...
    # Subtest: UI-134B local frontend prefix, backend media and blob previews are preserved
    ok 2 - UI-134B local frontend prefix, backend media and blob previews are preserved
      ---
      duration_ms: 0.845022
      type: 'test'
      ...
    # Subtest: UI-134B spinner clears on load, error, timeout and cached image
    ok 3 - UI-134B spinner clears on load, error, timeout and cached image
      ---
      duration_ms: 2.066585
      type: 'test'
      ...
    # Subtest: UI-134B every manifest path exists with exact case
    ok 4 - UI-134B every manifest path exists with exact case
      ---
      duration_ms: 2.735046
      type: 'test'
      ...
    # Subtest: UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
    ok 5 - UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
      ---
      duration_ms: 1.020688
      type: 'test'
      ...
    # Subtest: accepts valid JPEG, PNG, WebP signatures
    ok 6 - accepts valid JPEG, PNG, WebP signatures
      ---
      duration_ms: 1.598534
      type: 'test'
      ...
    # Subtest: rejects scripts, renamed files and arbitrary bytes
    ok 7 - rejects scripts, renamed files and arbitrary bytes
      ---
      duration_ms: 0.257329
      type: 'test'
      ...
    # Subtest: prevents malformed media identifiers
    ok 8 - prevents malformed media identifiers
      ---
      duration_ms: 0.380968
      type: 'test'
      ...
    # Subtest: enforces bounded photo size
    ok 9 - enforces bounded photo size
      ---
      duration_ms: 0.191927
      type: 'test'
      ...
    # Subtest: UI-140B Admin staff and map actions use shared confirmation before write
    ok 10 - UI-140B Admin staff and map actions use shared confirmation before write
      ---
      duration_ms: 3.18833
      type: 'test'
      ...
    # Subtest: UI-140B confirmation executes callback once, locks controls, and does not replay failures
    ok 11 - UI-140B confirmation executes callback once, locks controls, and does not replay failures
      ---
      duration_ms: 4.427965
      type: 'test'
      ...
    # Subtest: UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
    ok 12 - UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
      ---
      duration_ms: 8.738822
      type: 'test'
      ...
    # Subtest: UI-140B3 active financial and housekeeping actions use the shared confirmation
    ok 13 - UI-140B3 active financial and housekeeping actions use the shared confirmation
      ---
      duration_ms: 12.541311
      type: 'test'
      ...
    # Subtest: UI156C3 removed seed UI while accommodation deletion still requires confirmation
    ok 14 - UI156C3 removed seed UI while accommodation deletion still requires confirmation
      ---
      duration_ms: 0.554542
      type: 'test'
      ...
    # Subtest: UI156C3 normal Admin UI exposes no seed button or browser write action
    ok 15 - UI156C3 normal Admin UI exposes no seed button or browser write action
      ---
      duration_ms: 2.08622
      type: 'test'
      ...
    # Subtest: UI156C3 seeding is denied by default and blocked on production even with opt-in
    ok 16 - UI156C3 seeding is denied by default and blocked on production even with opt-in
      ---
      duration_ms: 0.342728
      type: 'test'
      ...
    # Subtest: UI156C3 only explicitly enabled designated test schema can seed
    ok 17 - UI156C3 only explicitly enabled designated test schema can seed
      ---
      duration_ms: 0.211824
      type: 'test'
      ...
    # Subtest: allows approved future reservation to be cancelled by Admin
    ok 18 - allows approved future reservation to be cancelled by Admin
      ---
      duration_ms: 2.065031
      type: 'test'
      ...
    # Subtest: rejects cancellation after scheduled check-in time
    ok 19 - rejects cancellation after scheduled check-in time
      ---
      duration_ms: 0.518795
      type: 'test'
      ...
    # Subtest: rejects cancellation exactly at check-in start
    ok 20 - rejects cancellation exactly at check-in start
      ---
      duration_ms: 1.719037
      type: 'test'
      ...
    # Subtest: rejects cancellation of a previously checked-in stay
    ok 21 - rejects cancellation of a previously checked-in stay
      ---
      duration_ms: 0.266245
      type: 'test'
      ...
    # Subtest: rejects cancellation when any accommodation item has invalid schedule
    ok 22 - rejects cancellation when any accommodation item has invalid schedule
      ---
      duration_ms: 0.447593
      type: 'test'
      ...
    # Subtest: rejects cancellation for completed or No-Show records
    ok 23 - rejects cancellation for completed or No-Show records
      ---
      duration_ms: 0.333841
      type: 'test'
      ...
    # Subtest: Admin UI hides cancellation after first check-in and retains No-Show option
    ok 24 - Admin UI hides cancellation after first check-in and retains No-Show option
      ---
      duration_ms: 0.605927
      type: 'test'
      ...
    # Subtest: Booking availability gives different explanations for booked vs ended
    ok 25 - Booking availability gives different explanations for booked vs ended
      ---
      duration_ms: 0.864217
      type: 'test'
      ...
    # Subtest: UI-143B compact styling is scoped to five active Admin pages and screen only
    ok 26 - UI-143B compact styling is scoped to five active Admin pages and screen only
      ---
      duration_ms: 5.321707
      type: 'test'
      ...
    # Subtest: UI-143B retains form controls and existing access boundaries
    ok 27 - UI-143B retains form controls and existing access boundaries
      ---
      duration_ms: 4.228244
      type: 'test'
      ...
    # Subtest: Admin dashboard navigation uses the approved Dashboard label without changing routes or access attributes
    ok 28 - Admin dashboard navigation uses the approved Dashboard label without changing routes or access attributes
      ---
      duration_ms: 2.58093
      type: 'test'
      ...
    # Subtest: default Manila month-to-date counts only reservations created in selected period
    ok 29 - default Manila month-to-date counts only reservations created in selected period
      ---
      duration_ms: 52.428154
      type: 'test'
      ...
    # Subtest: custom range and reset preserve live counters and all reservation records
    ok 30 - custom range and reset preserve live counters and all reservation records
      ---
      duration_ms: 6.674132
      type: 'test'
      ...
    # Subtest: period controls and overview donut alignment are scoped without affecting print
    ok 31 - period controls and overview donut alignment are scoped without affecting print
      ---
      duration_ms: 0.367263
      type: 'test'
      ...
    # Subtest: dashboard date range starts collapsed, opens on demand and closes after valid apply/reset
    ok 32 - dashboard date range starts collapsed, opens on demand and closes after valid apply/reset
      ---
      duration_ms: 6.598061
      type: 'test'
      ...
    # Subtest: UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
    ok 33 - UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
      ---
      duration_ms: 3.720539
      type: 'test'
      ...
    # Subtest: UI-145 shared donut totals, percentages, exact peso values and reduced motion
    ok 34 - UI-145 shared donut totals, percentages, exact peso values and reduced motion
      ---
      duration_ms: 18.48098
      type: 'test'
      ...
    # Subtest: UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
    ok 35 - UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
      ---
      duration_ms: 2.764622
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: no token denied before DB access
    ok 36 - POST /api/rooms/categories: no token denied before DB access
      ---
      duration_ms: 98.47197
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: fake Admin token denied
    ok 37 - POST /api/rooms/categories: fake Admin token denied
      ---
      duration_ms: 12.12533
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Front Desk token denied
    ok 38 - POST /api/rooms/categories: Front Desk token denied
      ---
      duration_ms: 5.407717
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Customer token denied
    ok 39 - POST /api/rooms/categories: Customer token denied
      ---
      duration_ms: 7.923105
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: valid Admin can reach handler
    ok 40 - POST /api/rooms/categories: valid Admin can reach handler
      ---
      duration_ms: 7.255443
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: no token denied before DB access
    ok 41 - POST /api/rooms/seed-defaults: no token denied before DB access
      ---
      duration_ms: 5.323179
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: fake Admin token denied
    ok 42 - POST /api/rooms/seed-defaults: fake Admin token denied
      ---
      duration_ms: 4.710771
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Front Desk token denied
    ok 43 - POST /api/rooms/seed-defaults: Front Desk token denied
      ---
      duration_ms: 7.348566
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Customer token denied
    ok 44 - POST /api/rooms/seed-defaults: Customer token denied
      ---
      duration_ms: 10.603871
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: valid Admin can reach handler
    ok 45 - POST /api/rooms/seed-defaults: valid Admin can reach handler
      ---
      duration_ms: 5.647493
      type: 'test'
      ...
    # Subtest: POST /api/rooms: no token denied before DB access
    ok 46 - POST /api/rooms: no token denied before DB access
      ---
      duration_ms: 4.119681
      type: 'test'
      ...
    # Subtest: POST /api/rooms: fake Admin token denied
    ok 47 - POST /api/rooms: fake Admin token denied
      ---
      duration_ms: 9.371519
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Front Desk token denied
    ok 48 - POST /api/rooms: Front Desk token denied
      ---
      duration_ms: 8.556773
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Customer token denied
    ok 49 - POST /api/rooms: Customer token denied
      ---
      duration_ms: 4.844029
      type: 'test'
      ...
    # Subtest: POST /api/rooms: valid Admin can reach handler
    ok 50 - POST /api/rooms: valid Admin can reach handler
      ---
      duration_ms: 9.286363
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: no token denied before DB access
    ok 51 - PUT /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 3.522369
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: fake Admin token denied
    ok 52 - PUT /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 6.583314
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Front Desk token denied
    ok 53 - PUT /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 4.019846
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Customer token denied
    ok 54 - PUT /api/rooms/7: Customer token denied
      ---
      duration_ms: 4.059951
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: valid Admin can reach handler
    ok 55 - PUT /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 3.296731
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: no token denied before DB access
    ok 56 - DELETE /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 10.57693
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: fake Admin token denied
    ok 57 - DELETE /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 4.921894
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Front Desk token denied
    ok 58 - DELETE /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 5.526107
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Customer token denied
    ok 59 - DELETE /api/rooms/7: Customer token denied
      ---
      duration_ms: 4.96852
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: valid Admin can reach handler
    ok 60 - DELETE /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 6.11334
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: no token denied before DB access
    ok 61 - POST /api/map-markers: no token denied before DB access
      ---
      duration_ms: 5.759942
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: fake Admin token denied
    ok 62 - POST /api/map-markers: fake Admin token denied
      ---
      duration_ms: 3.671949
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Front Desk token denied
    ok 63 - POST /api/map-markers: Front Desk token denied
      ---
      duration_ms: 8.405312
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Customer token denied
    ok 64 - POST /api/map-markers: Customer token denied
      ---
      duration_ms: 10.940077
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: valid Admin can reach handler
    ok 65 - POST /api/map-markers: valid Admin can reach handler
      ---
      duration_ms: 2.623329
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: no token denied before DB access
    ok 66 - PUT /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 4.491042
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: fake Admin token denied
    ok 67 - PUT /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 3.080939
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Front Desk token denied
    ok 68 - PUT /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 2.665196
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Customer token denied
    ok 69 - PUT /api/map-markers/7: Customer token denied
      ---
      duration_ms: 5.680665
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: valid Admin can reach handler
    ok 70 - PUT /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 4.266254
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: no token denied before DB access
    ok 71 - DELETE /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 2.793846
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: fake Admin token denied
    ok 72 - DELETE /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 2.306241
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Front Desk token denied
    ok 73 - DELETE /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 2.934077
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Customer token denied
    ok 74 - DELETE /api/map-markers/7: Customer token denied
      ---
      duration_ms: 2.968862
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: valid Admin can reach handler
    ok 75 - DELETE /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 3.198548
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/categories
    ok 76 - Public browsing stays read-only: GET /api/rooms/categories
      ---
      duration_ms: 2.464183
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms
    ok 77 - Public browsing stays read-only: GET /api/rooms
      ---
      duration_ms: 1.955697
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/available
    ok 78 - Public browsing stays read-only: GET /api/rooms/available
      ---
      duration_ms: 1.681647
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/7
    ok 79 - Public browsing stays read-only: GET /api/rooms/7
      ---
      duration_ms: 2.356773
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/map-markers
    ok 80 - Public browsing stays read-only: GET /api/map-markers
      ---
      duration_ms: 2.145249
      type: 'test'
      ...
    # Subtest: Admin token cannot bypass current Front Desk database role
    ok 81 - Admin token cannot bypass current Front Desk database role
      ---
      duration_ms: 5.853175
      type: 'test'
      ...
    # Subtest: Disabled Admin token cannot modify Map Editor data
    ok 82 - Disabled Admin token cannot modify Map Editor data
      ---
      duration_ms: 4.062014
      type: 'test'
      ...
    # Subtest: Unverified Admin token cannot change accommodation prices
    ok 83 - Unverified Admin token cannot change accommodation prices
      ---
      duration_ms: 2.984298
      type: 'test'
      ...
    # Subtest: Admin Accommodation UI sends bearer token on mutations
    ok 84 - Admin Accommodation UI sends bearer token on mutations
      ---
      duration_ms: 1.439127
      type: 'test'
      ...
    # Subtest: Admin Map Editor UI sends bearer token on mutations
    ok 85 - Admin Map Editor UI sends bearer token on mutations
      ---
      duration_ms: 1.012824
      type: 'test'
      ...
    # Subtest: Seed route permits only signed Admin with explicit test opt-in, never defaultdb
    ok 86 - Seed route permits only signed Admin with explicit test opt-in, never defaultdb
      ---
      duration_ms: 6.436069
      type: 'test'
      ...
    # Subtest: UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
    ok 87 - UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
      ---
      duration_ms: 2.326757
      type: 'test'
      ...
    # Subtest: UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
    ok 88 - UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
      ---
      duration_ms: 2.496453
      type: 'test'
      ...
    # Subtest: UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
    ok 89 - UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
      ---
      duration_ms: 2.088464
      type: 'test'
      ...
    # Subtest: UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
    ok 90 - UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
      ---
      duration_ms: 0.610786
      type: 'test'
      ...
    # Subtest: UI-134E all seven active Admin pages use scoped loading helper and valid scripts
    ok 91 - UI-134E all seven active Admin pages use scoped loading helper and valid scripts
      ---
      duration_ms: 9.479129
      type: 'test'
      ...
    # Subtest: map and marker layer use the same scrollable mobile viewport
    ok 92 - map and marker layer use the same scrollable mobile viewport
      ---
      duration_ms: 1.195093
      type: 'test'
      ...
    # Subtest: mobile screen scrolls enlarged map horizontally instead of shrinking markers
    ok 93 - mobile screen scrolls enlarged map horizontally instead of shrinking markers
      ---
      duration_ms: 0.395476
      type: 'test'
      ...
    # Subtest: existing percentage calculation remains correct when canvas scrolls
    ok 94 - existing percentage calculation remains correct when canvas scrolls
      ---
      duration_ms: 1.212726
      type: 'test'
      ...
    # Subtest: UI-148 Manage Map is collapsed by default, retains controls and visible status
    ok 95 - UI-148 Manage Map is collapsed by default, retains controls and visible status
      ---
      duration_ms: 1.193419
      type: 'test'
      ...
    # Subtest: UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
    ok 96 - UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
      ---
      duration_ms: 0.446631
      type: 'test'
      ...
    # Subtest: UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
    ok 97 - UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
      ---
      duration_ms: 1.413108
      type: 'test'
      ...
    # Subtest: UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
    ok 98 - UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
      ---
      duration_ms: 1.010189
      type: 'test'
      ...
    # Subtest: UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
    ok 99 - UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
      ---
      duration_ms: 0.194462
      type: 'test'
      ...
    # Subtest: UI-148C coordinate inputs and list labels are removed; movement remains available
    ok 100 - UI-148C coordinate inputs and list labels are removed; movement remains available
      ---
      duration_ms: 0.43017
      type: 'test'
      ...
    # Subtest: UI-148C marker movement clamps values, obeys locks and preserves non-position edits
    ok 101 - UI-148C marker movement clamps values, obeys locks and preserves non-position edits
      ---
      duration_ms: 1.080109
      type: 'test'
      ...
    # Subtest: QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
    ok 102 - QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
      ---
      duration_ms: 11.277043
      type: 'test'
      ...
    # Subtest: all Admin navbar pages load mobile navigation and a valid favicon path
    ok 103 - all Admin navbar pages load mobile navigation and a valid favicon path
      ---
      duration_ms: 3.432574
      type: 'test'
      ...
    # Subtest: responsive CSS makes the mobile toggle and open menu visible
    ok 104 - responsive CSS makes the mobile toggle and open menu visible
      ---
      duration_ms: 0.394574
      type: 'test'
      ...
    # Subtest: mobile menu supports open, Escape, link selection and desktop reset
    ok 105 - mobile menu supports open, Escape, link selection and desktop reset
      ---
      duration_ms: 2.272997
      type: 'test'
      ...
    # Subtest: Seven Admin-only pages load the same theme last and opt in via body class
    ok 106 - Seven Admin-only pages load the same theme last and opt in via body class
      ---
      duration_ms: 2.609894
      type: 'test'
      ...
    # Subtest: Shared Front Desk pages and Admin redirects are not visually modified
    ok 107 - Shared Front Desk pages and Admin redirects are not visually modified
      ---
      duration_ms: 1.539964
      type: 'test'
      ...
    # Subtest: Muted Admin palette uses Manager navy/teal colors and neutral cards
    ok 108 - Muted Admin palette uses Manager navy/teal colors and neutral cards
      ---
      duration_ms: 0.382
      type: 'test'
      ...
    # Subtest: Screen-only, scoped stylesheet never changes printed reports or booking logic
    ok 109 - Screen-only, scoped stylesheet never changes printed reports or booking logic
      ---
      duration_ms: 0.507664
      type: 'test'
      ...
    # Subtest: Theme does not remove Admin operational and financial controls
    not ok 110 - Theme does not remove Admin operational and financial controls
      ---
      duration_ms: 5.805087
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-muted-manager-theme.test.js:65:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /Booking Collections Estimate/i. Input:
        
        '<!doctype html>\n' +
          '<html lang="en">\n' +
          '  <head>\n' +
          '    <meta charset="UTF-8" />\n' +
          '\n' +
          '    <!-- ======================================================\n' +
          '       RESPONSIVE VIEWPORT\n' +
          '       Makes reports page mobile-friendly.\n' +
          '    ======================================================= -->\n' +
          '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n' +
          '\n' +
          '    <title>Admin Reports | Arvic Seaside</title>\n' +
          '\n' +
          '    <!-- ======================================================\n' +
          '       PAGE CSS FILES\n' +
          '       global.css = shared base styles\n' +
          '       style.css = old navbar/button styles for now\n' +
          '       admin-reports.css = reports page only\n' +
          '    ======================================================= -->\n' +
          '    <script src="../sharedJS/admin-theme-ui153.js?v=20261205-ui153"></script>\n' +
          '    <link rel="stylesheet" href="../sharedCSS/global.css" />\n' +
          '    <link rel="stylesheet" href="../css/style.css" />\n' +
          '    <link rel="stylesheet" href="../adminCSS/admin-reports.css" />\n' +
          '\n' +
          '    <!-- ======================================================\n' +
          '       CHART.JS\n' +
          '       Required for reports charts.\n' +
          '    ======================================================= -->\n' +
          '    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>\n' +
          '    <!-- Resort favicon and accessible Admin mobile navigation. -->\n' +
          '  <link rel="stylesheet" href="../adminCSS/admin-mobile-nav.css" />\n' +
          '  <link rel="icon" type="image/png" href="../images/arvic-logo.png" />\n' +
          '    <!-- Consistent, centered confirmation for accidental logout clicks. -->\n' +
          '    <link rel="stylesheet" href="../sharedCSS/logout-confirm.css" />\n' +
          '    <!-- Reports-20: compact screen charts and separate printer-friendly layout. -->\n' +
          '    <link rel="stylesheet" href="../adminCSS/admin-reports-minimal.css?v=20261124-ui81" />\n' +
          '    <link rel="stylesheet" href="../adminCSS/admin-manager-tone.css?v=20261119-ui21" />\n' +
          '  <link rel="stylesheet" href="../adminCSS/admin-compact-ui143b.css?v=20261130-ui143b" />\n' +
          '  <link rel="stylesheet" href="../adminCSS/admin-donuts-ui145.css?v=20261130-ui145" />\n' +
          '  <link rel="stylesheet" href="../sharedCSS/action-loading.css?v=20261130-ui134c" />\n' +
          '  <link rel="stylesheet" href="../adminCSS/admin-dark-ui153.css?v=20261205-ui153" />\n' +
          '  <link rel="stylesheet" href="../adminCSS/admin-reports-final.css?v=20261207-reports-final-hero" />\n' +
          '</head>\n' +
          '\n' +
          '  <body class="has-fixed-navbar reports-minimal-page admin-manager-tone admin-compact-ui143b">\n' +
          '    <!-- ======================================================\n' +
          '       ADMIN NAVBAR\n' +
          '    ======================================================= -->\n' +
          '    <header class="navbar">\n' +
          '      <div class="logo">Arvic Seaside Admin</div>\n' +
          '\n' +
          '      <nav>\n' +
          '        <a href="admin.html">Dashboard</a>\n' +
          '        <a href="admin-rooms.html">Accommodations</a>\n' +
          '        <a href="admin-map-editor.html">Map Editor</a>\n' +
          '        <a href="admin-reports.html" class="active-nav">Reports</a>\n' +
          '        <!-- Administrator-only: staff directory, account status and secure password reset. -->\n' +
          '        <a href="admin-staff.html">Staff Accounts</a>\n' +
          '        <a href="admin-profile.html">Profile</a>\n' +
          '        <a href="#" id="logoutBtn">Logout</a>\n' +
          '      </nav>\n' +
          '    </header>\n' +
          '\n' +
          '    <!-- ======================================================\n' +
          '       MAIN REPORTS PAGE\n' +
          '    ======================================================= -->\n' +
          '    <main class="reports-shell">\n' +
          '      <div class="admin-top-link">\n' +
          '        <a href="admin.html" class="reports-back-btn">\n' +
          '          ← Back to Admin Dashboard\n' +
          '        </a>\n' +
          '      </div>\n' +
          '\n' +
          '      <section class="reports-hero">\n' +
          '        <h1>Reservation Reports</h1>\n' +
          '\n' +
          '        <p>\n' +
          '          Monthly meeting-friendly analytics for reservations, guests, collected\n' +
          '          money, online bookings, walk-in/manual reservations, accommodation\n' +
          '          demand, peak days, guest trend, and cancellations.\n' +
          '        </p>\n' +
          '\n' +
          '        <div class="print-report-meta">\n' +
          '          <strong id="printReportDate">Generated: -</strong>\n' +
          '          <span id="printReportRange">Date Range: Today</span>\n' +
          '        </div>\n' +
          '      </section>\n' +
          '\n' +
          '      <!-- ======================================================\n' +
          '         DATE FILTER PANEL\n' +
          '      ======================================================= -->\n' +
          '      <section class="reports-panel report-compact-filters">\n' +
          '        <h2>Filter Report</h2>\n' +
          '\n' +
          '        <p>\n' +
          '          By default, this page loads today only. Select a start and end date\n' +
          '          when administration needs monthly, yearly, or custom analytics for\n' +
          '          printing and meetings.\n' +
          '        </p>\n' +
          '\n' +
          '        <div class="filter-grid">\n' +
          '          <div>\n' +
          '            <label for="reportStartDate">Start Date</label>\n' +
          '            <input type="date" id="reportStartDate" />\n' +
          '          </div>\n' +
          '\n' +
          '          <div>\n' +
          '            <label for="reportEndDate">End Date</label>\n' +
          '            <input type="date" id="reportEndDate" />\n' +
          '          </div>\n' +
          '        </div>\n' +
          '\n' +
          '        <div class="report-filter-actions">\n' +
          '          <button id="applyReportFilterBtn" class="btn-primary" type="button">\n' +
          '            View Report\n' +
          '          </button>\n' +
          '\n' +
          '          <button id="clearReportFilterBtn" class="btn-secondary" type="button">\n' +
          '            Reset to Today\n' +
          '          </button>\n' +
          '\n' +
          '          <button id="printReportBtn" class="btn-primary" type="button">\n' +
          '            Print Report\n' +
          '          </button>\n' +
          '        </div>\n' +
          '      </section>\n' +
          '\n' +
          '      <p id="reportErrorMessage" class="report-error" style="display: none"></p>\n' +
          '\n' +
          '      <!-- ======================================================\n' +
          '         SUMMARY CARDS\n' +
          '      ======================================================= -->\n' +
          '      <section class="stats-grid" aria-label="Report summary">\n' +
          '        <div class="stat-card">\n' +
          '          <h3>Total Reservations</h3>\n' +
          '          <p id="totalBookingsCount">0</p>\n' +
          '          <div class="report-kpi-detail"><span>Approved <strong id="approvedBookingsCount">0</strong></span><span>Completed <strong id="completedBookingsCount">0</strong></span></div>\n' +
          '          <div class="report-kpi-detail"><span>Online <strong id="onlineBookingsCount">0</strong></span><span>Walk-in / Manual <strong id="manualBookingsCount">0</strong></span></div>\n' +
          '          <div class="report-source-track" aria-hidden="true"><span id="reportOnlineBar"></span><span id="reportManualBar"></span></div>\n' +
          '        </div>\n' +
          '        <div class="stat-card">\n' +
          '          <h3>Estimated Guests</h3>\n' +
          '          <p id="totalGuestsCount">0</p>\n' +
          '        </div>\n' +
          '        <div class="stat-card">\n' +
          '          <h3>Bookings Collected</h3>\n' +
          '          <small>Includes legacy estimates</small>\n' +
          '          <p id="totalRevenueAmount">₱0.00</p>\n' +
          '        </div>\n' +
          '        <div class="stat-card report-breakdown-card" aria-label="Paid charge reconciliation">\n' +
          '          <h3>Paid Additional Charges</h3>\n' +
          '          <p id="paidBookingChargesAmount">Loading…</p>\n' +
          '          <div class="report-breakdown-row"><span>Extra bed already counted</span><strong id="paidBedOverlapAmount">Loading…</strong></div>\n' +
          '          <small class="report-breakdown-note">Paid charges in the selected period include extra beds; overlap is shown separately to avoid double-counting.</small>\n' +
          '        </div>\n' +
          '      </section>\n' +
          '\n' +
          '      <!-- UI-34: Admin chose a simpler report. Keep a truthful accounting\n' +
          '           disclaimer even though refund and correction cards are hidden. -->\n' +
          '      <div class="report-notes-control"><button type="button" id="reportNotesToggle" aria-expanded="false" aria-controls="reportAccountingNote">Financial reporting notes <span aria-hidden="true">▾</span></button><span>Estimates, not audited net revenue.</span></div>\n' +
          '      <p class="revenue-report-disclaimer" role="note" id="reportAccountingNote">\n' +
          '        Collections include dated paid accommodation transactions regardless of reservation status or checkout.\n' +
          '        Legacy manual initial receipts, entrance fees and extra beds include <strong>estimates from reservation payment snapshots</strong>,\n' +
          '        not audited net revenue. Undated online payments are not assumed collected in the selected period. Paid additional charges and possible duplicate extra-bed\n' +
          '        amounts appear above. Refunds, payment corrections, and differences between\n' +
          '        reservation and payment dates for legacy snapshot-only amounts are <strong>not included in these displayed totals</strong>.\n' +
          '        Check final receipts and dated payment records for accurate reconciliation.\n' +
          '      </p>\n' +
          '\n' +
          '      <!-- ======================================================\n' +
          '         REPORT CHARTS\n' +
          '      ======================================================= -->\n' +
          '      <!-- Show one concise state instead of nine oversized empty graphs. -->\n' +
          '      <p id="adminReportLoading" class="action-loading-status" role="status" aria-live="polite" hidden>Loading report data...</p>\n' +
          '      <p id="reportEmptyOverview" class="report-empty-overview" role="status" hidden></p>\n' +
          '\n' +
          '      <nav class="report-section-tabs" aria-label="Report categories">\n' +
          '        <button type="button" data-report-section="overview" aria-pressed="true">Overview</button>\n' +
          '        <button type="button" data-report-section="accommodation" aria-pressed="false">Accommodation</button>\n' +
          '        <button type="button" data-report-section="activity" aria-pressed="false">Guest Activity</button>\n' +
          '        <button type="button" data-report-section="collections" aria-pressed="false">Collections</button>\n' +
          '      </nav>\n' +
          '      <section class="chart-grid">\n' +
          '        <div class="chart-box">\n' +
          '          <div class="chart-header">\n' +
          '            <h2>Reservation Outcome Summary</h2>\n' +
          '            <p>\n' +
          '              Shows approved, completed, cancelled and no-show reservations in the selected period. Pending, rejected and other statuses are excluded.\n' +
          '            </p>\n' +
          '          </div>\n' +
          '\n' +
          '          <div class="chart-canvas-wrap">\n' +
          '            <canvas id="bookingStatusChart" role="img" aria-label="Chart data is listed below"></canvas>\n' +
          '          </div>\n' +
          '          <div class="report-donut-legend" id="bookingStatusChartLegend" aria-label="Chart values and shares"></div>\n' +
          '        </div>\n' +
          '\n' +
          '        <div class="chart-box">\n' +
          '          <div class="chart-header">\n' +
          '            <h2>Online vs Walk-in / Manual</h2>\n' +
          '            <p>\n' +
          '              Compares customer online reservations '... 6065 more characters
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected:
      actual: |-
        <!doctype html>
        <html lang="en">
          <head>
            <meta charset="UTF-8" />
        
            <!-- ======================================================
               RESPONSIVE VIEWPORT
               Makes reports page mobile-friendly.
            ======================================================= -->
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        
            <title>Admin Reports | Arvic Seaside</title>
        
            <!-- ======================================================
               PAGE CSS FILES
               global.css = shared base styles
               style.css = old navbar/button styles for now
               admin-reports.css = reports page only
            ======================================================= -->
            <script src="../sharedJS/admin-theme-ui153.js?v=20261205-ui153"></script>
            <link rel="stylesheet" href="../sharedCSS/global.css" />
            <link rel="stylesheet" href="../css/style.css" />
            <link rel="stylesheet" href="../adminCSS/admin-reports.css" />
        
            <!-- ======================================================
               CHART.JS
               Required for reports charts.
            ======================================================= -->
            <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
            <!-- Resort favicon and accessible Admin mobile navigation. -->
          <link rel="stylesheet" href="../adminCSS/admin-mobile-nav.css" />
          <link rel="icon" type="image/png" href="../images/arvic-logo.png" />
            <!-- Consistent, centered confirmation for accidental logout clicks. -->
            <link rel="stylesheet" href="../sharedCSS/logout-confirm.css" />
            <!-- Reports-20: compact screen charts and separate printer-friendly layout. -->
            <link rel="stylesheet" href="../adminCSS/admin-reports-minimal.css?v=20261124-ui81" />
            <link rel="stylesheet" href="../adminCSS/admin-manager-tone.css?v=20261119-ui21" />
          <link rel="stylesheet" href="../adminCSS/admin-compact-ui143b.css?v=20261130-ui143b" />
          <link rel="stylesheet" href="../adminCSS/admin-donuts-ui145.css?v=20261130-ui145" />
          <link rel="stylesheet" href="../sharedCSS/action-loading.css?v=20261130-ui134c" />
          <link rel="stylesheet" href="../adminCSS/admin-dark-ui153.css?v=20261205-ui153" />
          <link rel="stylesheet" href="../adminCSS/admin-reports-final.css?v=20261207-reports-final-hero" />
        </head>
        
          <body class="has-fixed-navbar reports-minimal-page admin-manager-tone admin-compact-ui143b">
            <!-- ======================================================
               ADMIN NAVBAR
            ======================================================= -->
            <header class="navbar">
              <div class="logo">Arvic Seaside Admin</div>
        
              <nav>
                <a href="admin.html">Dashboard</a>
                <a href="admin-rooms.html">Accommodations</a>
                <a href="admin-map-editor.html">Map Editor</a>
                <a href="admin-reports.html" class="active-nav">Reports</a>
                <!-- Administrator-only: staff directory, account status and secure password reset. -->
                <a href="admin-staff.html">Staff Accounts</a>
                <a href="admin-profile.html">Profile</a>
                <a href="#" id="logoutBtn">Logout</a>
              </nav>
            </header>
        
            <!-- ======================================================
               MAIN REPORTS PAGE
            ======================================================= -->
            <main class="reports-shell">
              <div class="admin-top-link">
                <a href="admin.html" class="reports-back-btn">
                  ← Back to Admin Dashboard
                </a>
              </div>
        
              <section class="reports-hero">
                <h1>Reservation Reports</h1>
        
                <p>
                  Monthly meeting-friendly analytics for reservations, guests, collected
                  money, online bookings, walk-in/manual reservations, accommodation
                  demand, peak days, guest trend, and cancellations.
                </p>
        
                <div class="print-report-meta">
                  <strong id="printReportDate">Generated: -</strong>
                  <span id="printReportRange">Date Range: Today</span>
                </div>
              </section>
        
              <!-- ======================================================
                 DATE FILTER PANEL
              ======================================================= -->
              <section class="reports-panel report-compact-filters">
                <h2>Filter Report</h2>
        
                <p>
                  By default, this page loads today only. Select a start and end date
                  when administration needs monthly, yearly, or custom analytics for
                  printing and meetings.
                </p>
        
                <div class="filter-grid">
                  <div>
                    <label for="reportStartDate">Start Date</label>
                    <input type="date" id="reportStartDate" />
                  </div>
        
                  <div>
                    <label for="reportEndDate">End Date</label>
                    <input type="date" id="reportEndDate" />
                  </div>
                </div>
        
                <div class="report-filter-actions">
                  <button id="applyReportFilterBtn" class="btn-primary" type="button">
                    View Report
                  </button>
        
                  <button id="clearReportFilterBtn" class="btn-secondary" type="button">
                    Reset to Today
                  </button>
        
                  <button id="printReportBtn" class="btn-primary" type="button">
                    Print Report
                  </button>
                </div>
              </section>
        
              <p id="reportErrorMessage" class="report-error" style="display: none"></p>
        
              <!-- ======================================================
                 SUMMARY CARDS
              ======================================================= -->
              <section class="stats-grid" aria-label="Report summary">
                <div class="stat-card">
                  <h3>Total Reservations</h3>
                  <p id="totalBookingsCount">0</p>
                  <div class="report-kpi-detail"><span>Approved <strong id="approvedBookingsCount">0</strong></span><span>Completed <strong id="completedBookingsCount">0</strong></span></div>
                  <div class="report-kpi-detail"><span>Online <strong id="onlineBookingsCount">0</strong></span><span>Walk-in / Manual <strong id="manualBookingsCount">0</strong></span></div>
                  <div class="report-source-track" aria-hidden="true"><span id="reportOnlineBar"></span><span id="reportManualBar"></span></div>
                </div>
                <div class="stat-card">
                  <h3>Estimated Guests</h3>
                  <p id="totalGuestsCount">0</p>
                </div>
                <div class="stat-card">
                  <h3>Bookings Collected</h3>
                  <small>Includes legacy estimates</small>
                  <p id="totalRevenueAmount">₱0.00</p>
                </div>
                <div class="stat-card report-breakdown-card" aria-label="Paid charge reconciliation">
                  <h3>Paid Additional Charges</h3>
                  <p id="paidBookingChargesAmount">Loading…</p>
                  <div class="report-breakdown-row"><span>Extra bed already counted</span><strong id="paidBedOverlapAmount">Loading…</strong></div>
                  <small class="report-breakdown-note">Paid charges in the selected period include extra beds; overlap is shown separately to avoid double-counting.</small>
                </div>
              </section>
        
              <!-- UI-34: Admin chose a simpler report. Keep a truthful accounting
                   disclaimer even though refund and correction cards are hidden. -->
              <div class="report-notes-control"><button type="button" id="reportNotesToggle" aria-expanded="false" aria-controls="reportAccountingNote">Financial reporting notes <span aria-hidden="true">▾</span></button><span>Estimates, not audited net revenue.</span></div>
              <p class="revenue-report-disclaimer" role="note" id="reportAccountingNote">
                Collections include dated paid accommodation transactions regardless of reservation status or checkout.
                Legacy manual initial receipts, entrance fees and extra beds include <strong>estimates from reservation payment snapshots</strong>,
                not audited net revenue. Undated online payments are not assumed collected in the selected period. Paid additional charges and possible duplicate extra-bed
                amounts appear above. Refunds, payment corrections, and differences between
                reservation and payment dates for legacy snapshot-only amounts are <strong>not included in these displayed totals</strong>.
                Check final receipts and dated payment records for accurate reconciliation.
              </p>
        
              <!-- ======================================================
                 REPORT CHARTS
              ======================================================= -->
              <!-- Show one concise state instead of nine oversized empty graphs. -->
              <p id="adminReportLoading" class="action-loading-status" role="status" aria-live="polite" hidden>Loading report data...</p>
              <p id="reportEmptyOverview" class="report-empty-overview" role="status" hidden></p>
        
              <nav class="report-section-tabs" aria-label="Report categories">
                <button type="button" data-report-section="overview" aria-pressed="true">Overview</button>
                <button type="button" data-report-section="accommodation" aria-pressed="false">Accommodation</button>
                <button type="button" data-report-section="activity" aria-pressed="false">Guest Activity</button>
                <button type="button" data-report-section="collections" aria-pressed="false">Collections</button>
              </nav>
              <section class="chart-grid">
                <div class="chart-box">
                  <div class="chart-header">
                    <h2>Reservation Outcome Summary</h2>
                    <p>
                      Shows approved, completed, cancelled and no-show reservations in the selected period. Pending, rejected and other statuses are excluded.
                    </p>
                  </div>
        
                  <div class="chart-canvas-wrap">
                    <canvas id="bookingStatusChart" role="img" aria-label="Chart data is listed below"></canvas>
                  </div>
                  <div class="report-donut-legend" id="bookingStatusChartLegend" aria-label="Chart values and shares"></div>
                </div>
        
                <div class="chart-box">
                  <div class="chart-header">
                    <h2>Online vs Walk-in / Manual</h2>
                    <p>
                      Compares customer online reservations and Front Desk manual
                      reservations.
                    </p>
                  </div>
        
                  <div class="chart-canvas-wrap">
                    <canvas id="bookingSourceChart" role="img" aria-label="Chart data is listed below"></canvas>
                  </div>
                  <div class="report-donut-legend" id="bookingSourceChartLegend" aria-label="Chart values and shares"></div>
                </div>
        
                <section class="report-chart-group" aria-labelledby="reportAccommodationMetricTitle">
                  <div class="report-chart-group-heading">
                    <h2 id="reportAccommodationMetricTitle">Accommodation Performance</h2>
                    <label for="reportAccommodationMetric">View metric</label>
                    <select id="reportAccommodationMetric" class="report-chart-selector">
                      <option value="popularRoomsChart">Reservations</option>
                      <option value="guestsPerRoomChart">Estimated Guests</option>
                    </select>
                  </div>
                <div class="chart-box report-chart-view" id="popularRoomsChartView">
                  <div class="chart-header">
                    <h2>Most Booked Accommodations</h2>
                    <p>Top accommodations based on reservation count.</p>
                  </div>
        
                  <div class="chart-canvas-wrap">
                    <canvas id="popularRoomsChart"></canvas>
                  </div>
                </div>
                <div class="chart-box report-chart-view" id="guestsPerRoomChartView" hidden>
                  <div class="chart-header">
                    <h2>Estimated Guests per Accommodation</h2>
                    <p>Estimated guest count grouped by accommodation.</p>
                  </div>
        
                  <div class="chart-canvas-wrap">
                    <canvas id="guestsPerRoomChart"></canvas>
                  </div>
                </div>
                </section>
        
                <div class="chart-box">
                  <div class="chart-header">
                    <h2>Estimated Collections by Accommodation Category</h2>
                    <p>
                      Compares estimated booking collections by category. Excludes
                      separately recorded paid booking charges and refunds.
                    </p>
                  </div>
        
                  <div class="chart-canvas-wrap">
                    <canvas id="salesByCategoryChart" role="img" aria-label="Chart data is listed below"></canvas>
                  </div>
                  <div class="report-donut-legend" id="salesByCategoryChartLegend" aria-label="Chart values and shares"></div>
                </div>
        
        
        
                <div class="chart-box">
                  <div class="chart-header">
                    <h2>Slot Usage</h2>
                    <p>Shows recorded reservation counts by slot type, not the percentage of available slots occupied.</p>
                  </div>
        
                  <div class="chart-canvas-wrap">
                    <canvas id="slotUsageChart" role="img" aria-label="Chart data is listed below"></canvas>
                  </div>
                  <div class="report-donut-legend" id="slotUsageChartLegend" aria-label="Chart values and shares"></div>
                </div>
        
                <div class="chart-box">
                  <div class="chart-header">
                    <h2>Monthly Cancellation Summary</h2>
                    <p>
                      Compares approved/completed, cancelled and no-show reservations. Other statuses are excluded.
                    </p>
                  </div>
        
                  <div class="chart-canvas-wrap">
                    <canvas id="monthlyCancellationChart" role="img" aria-label="Chart data is listed below"></canvas>
                  </div>
                  <div class="report-donut-legend" id="monthlyCancellationChartLegend" aria-label="Chart values and shares"></div>
                </div>
        
                <section class="report-chart-group" aria-labelledby="reportActivityMetricTitle">
                  <div class="report-chart-group-heading">
                    <h2 id="reportActivityMetricTitle">Reservation &amp; Guest Activity</h2>
                    <label for="reportActivityMetric">View metric</label>
                    <select id="reportActivityMetric" class="report-chart-selector">
                      <option value="peakReservationDaysChart">Peak Days</option>
                      <option value="guestVolumeTrendChart">Guest Trend</option>
                    </select>
                  </div>
                <div class="chart-box report-chart-view" id="peakReservationDaysChartView">
                  <div class="chart-header">
                    <h2>Peak Reservation Days</h2>
                    <p>
                      Shows which days get the most reservations, useful for staffing
                      and promo planning.
                    </p>
                  </div>
        
                  <div class="chart-canvas-wrap">
                    <canvas id="peakReservationDaysChart"></canvas>
                  </div>
                </div>
                <div class="chart-box report-chart-view" id="guestVolumeTrendChartView" hidden>
                  <div class="chart-header">
                    <h2>Estimated Guest Volume Trend</h2>
                    <p>
                      Shows how guest volume changes across the selected period.
                    </p>
                  </div>
        
                  <div class="chart-canvas-wrap">
                    <canvas id="guestVolumeTrendChart"></canvas>
                  </div>
                </div>
                </section>
              </section>
        
              <!-- Print uses readable data tables instead of printing oversized chart
                   canvases; the numbers are derived from the SAME chart datasets. -->
              <section id="reportPrintDetails" class="report-print-details"
                aria-label="Printed report chart details"></section>
            </main>
