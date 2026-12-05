# Isolated System Regression — testing branch

Source commit: 964335babbc0e6033ca6456a7f2703287e2075dd
Exit code: 1

Discovered ordinary test files: 163
Network isolated (loopback only); real database integration and standalone smoke tools excluded.

---
Summary:
      duration_ms: 0.905783
      type: 'test'
      ...
    1..1616
    # tests 1616
    # suites 0
    # pass 1615
    # fail 1
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 8244.692004

Failed subtests (if any):
    not ok 166 - UI-77 six overview cards preserve every existing metric ID once
      ---
      duration_ms: 11.969604
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-overview-ui77.test.js:12:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /admin\.js\?v=20261130-ui134e/. Input:
        
        '<!doctype html>\n' +
          '<!-- Page structure for admin. Scripts update its interactive parts. Keep IDs aligned with the linked JavaScript. -->\n' +
          '<html lang="en">\n' +
          '  <head>\n' +
          '    <meta charset="UTF-8" />\n' +
          '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n' +
          '    <title>Admin Dashboard | ArvicSeaside</title>\n' +
          '\n' +
          '    <script src="../sharedJS/admin-theme-ui153.js?v=20261205-ui153"></script>\n' +
          '    <link rel="stylesheet" href="../sharedCSS/global.css" />\n' +
          '    <link rel="stylesheet" href="../css/style.css" />\n' +
          '    <link rel="stylesheet" href="../adminCSS/admin.css" />\n' +
          '    <!-- Resort favicon and accessible Admin mobile navigation. -->\n' +
          '  <link rel="stylesheet" href="../adminCSS/admin-mobile-nav.css" />\n' +

First 1200 lines of TAP output (full output in workflow artifact):
    TAP version 13
    # Subtest: UI-134B canonical static paths resolve case and spelling on Vercel
    ok 1 - UI-134B canonical static paths resolve case and spelling on Vercel
      ---
      duration_ms: 3.748259
      type: 'test'
      ...
    # Subtest: UI-134B local frontend prefix, backend media and blob previews are preserved
    ok 2 - UI-134B local frontend prefix, backend media and blob previews are preserved
      ---
      duration_ms: 1.211165
      type: 'test'
      ...
    # Subtest: UI-134B spinner clears on load, error, timeout and cached image
    ok 3 - UI-134B spinner clears on load, error, timeout and cached image
      ---
      duration_ms: 2.594472
      type: 'test'
      ...
    # Subtest: UI-134B every manifest path exists with exact case
    ok 4 - UI-134B every manifest path exists with exact case
      ---
      duration_ms: 3.723222
      type: 'test'
      ...
    # Subtest: UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
    ok 5 - UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
      ---
      duration_ms: 1.160821
      type: 'test'
      ...
    # Subtest: accepts valid JPEG, PNG, WebP signatures
    ok 6 - accepts valid JPEG, PNG, WebP signatures
      ---
      duration_ms: 1.543486
      type: 'test'
      ...
    # Subtest: rejects scripts, renamed files and arbitrary bytes
    ok 7 - rejects scripts, renamed files and arbitrary bytes
      ---
      duration_ms: 0.221314
      type: 'test'
      ...
    # Subtest: prevents malformed media identifiers
    ok 8 - prevents malformed media identifiers
      ---
      duration_ms: 0.348141
      type: 'test'
      ...
    # Subtest: enforces bounded photo size
    ok 9 - enforces bounded photo size
      ---
      duration_ms: 0.212117
      type: 'test'
      ...
    # Subtest: UI-140B Admin staff and map actions use shared confirmation before write
    ok 10 - UI-140B Admin staff and map actions use shared confirmation before write
      ---
      duration_ms: 2.193822
      type: 'test'
      ...
    # Subtest: UI-140B confirmation executes callback once, locks controls, and does not replay failures
    ok 11 - UI-140B confirmation executes callback once, locks controls, and does not replay failures
      ---
      duration_ms: 1.93072
      type: 'test'
      ...
    # Subtest: UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
    ok 12 - UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
      ---
      duration_ms: 6.916744
      type: 'test'
      ...
    # Subtest: UI-140B3 active financial and housekeeping actions use the shared confirmation
    ok 13 - UI-140B3 active financial and housekeeping actions use the shared confirmation
      ---
      duration_ms: 8.377314
      type: 'test'
      ...
    # Subtest: Cancel seed confirmation never sends a database-writing request
    ok 14 - Cancel seed confirmation never sends a database-writing request
      ---
      duration_ms: 3.027071
      type: 'test'
      ...
    # Subtest: Confirmed seed makes one request and refreshes inventory
    ok 15 - Confirmed seed makes one request and refreshes inventory
      ---
      duration_ms: 2.089137
      type: 'test'
      ...
    # Subtest: Busy inventory blocks seeding before confirmation or request
    ok 16 - Busy inventory blocks seeding before confirmation or request
      ---
      duration_ms: 0.96785
      type: 'test'
      ...
    # Subtest: allows approved future reservation to be cancelled by Admin
    ok 17 - allows approved future reservation to be cancelled by Admin
      ---
      duration_ms: 3.149509
      type: 'test'
      ...
    # Subtest: rejects cancellation after scheduled check-in time
    ok 18 - rejects cancellation after scheduled check-in time
      ---
      duration_ms: 0.49178
      type: 'test'
      ...
    # Subtest: rejects cancellation exactly at check-in start
    ok 19 - rejects cancellation exactly at check-in start
      ---
      duration_ms: 1.288589
      type: 'test'
      ...
    # Subtest: rejects cancellation of a previously checked-in stay
    ok 20 - rejects cancellation of a previously checked-in stay
      ---
      duration_ms: 0.278511
      type: 'test'
      ...
    # Subtest: rejects cancellation when any accommodation item has invalid schedule
    ok 21 - rejects cancellation when any accommodation item has invalid schedule
      ---
      duration_ms: 0.426427
      type: 'test'
      ...
    # Subtest: rejects cancellation for completed or No-Show records
    ok 22 - rejects cancellation for completed or No-Show records
      ---
      duration_ms: 0.360985
      type: 'test'
      ...
    # Subtest: Admin UI hides cancellation after first check-in and retains No-Show option
    ok 23 - Admin UI hides cancellation after first check-in and retains No-Show option
      ---
      duration_ms: 0.691333
      type: 'test'
      ...
    # Subtest: Booking availability gives different explanations for booked vs ended
    ok 24 - Booking availability gives different explanations for booked vs ended
      ---
      duration_ms: 0.952772
      type: 'test'
      ...
    # Subtest: UI-143B compact styling is scoped to five active Admin pages and screen only
    ok 25 - UI-143B compact styling is scoped to five active Admin pages and screen only
      ---
      duration_ms: 2.400169
      type: 'test'
      ...
    # Subtest: UI-143B retains form controls and existing access boundaries
    ok 26 - UI-143B retains form controls and existing access boundaries
      ---
      duration_ms: 2.572431
      type: 'test'
      ...
    # Subtest: UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
    ok 27 - UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
      ---
      duration_ms: 5.521986
      type: 'test'
      ...
    # Subtest: UI-145 shared donut totals, percentages, exact peso values and reduced motion
    ok 28 - UI-145 shared donut totals, percentages, exact peso values and reduced motion
      ---
      duration_ms: 40.49757
      type: 'test'
      ...
    # Subtest: UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
    ok 29 - UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
      ---
      duration_ms: 3.397744
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: no token denied before DB access
    ok 30 - POST /api/rooms/categories: no token denied before DB access
      ---
      duration_ms: 101.671036
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: fake Admin token denied
    ok 31 - POST /api/rooms/categories: fake Admin token denied
      ---
      duration_ms: 17.955126
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Front Desk token denied
    ok 32 - POST /api/rooms/categories: Front Desk token denied
      ---
      duration_ms: 14.330578
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Customer token denied
    ok 33 - POST /api/rooms/categories: Customer token denied
      ---
      duration_ms: 10.099386
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: valid Admin can reach handler
    ok 34 - POST /api/rooms/categories: valid Admin can reach handler
      ---
      duration_ms: 11.375512
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: no token denied before DB access
    ok 35 - POST /api/rooms/seed-defaults: no token denied before DB access
      ---
      duration_ms: 6.647812
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: fake Admin token denied
    ok 36 - POST /api/rooms/seed-defaults: fake Admin token denied
      ---
      duration_ms: 3.465771
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Front Desk token denied
    ok 37 - POST /api/rooms/seed-defaults: Front Desk token denied
      ---
      duration_ms: 7.198431
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Customer token denied
    ok 38 - POST /api/rooms/seed-defaults: Customer token denied
      ---
      duration_ms: 9.843318
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: valid Admin can reach handler
    ok 39 - POST /api/rooms/seed-defaults: valid Admin can reach handler
      ---
      duration_ms: 5.142016
      type: 'test'
      ...
    # Subtest: POST /api/rooms: no token denied before DB access
    ok 40 - POST /api/rooms: no token denied before DB access
      ---
      duration_ms: 3.769178
      type: 'test'
      ...
    # Subtest: POST /api/rooms: fake Admin token denied
    ok 41 - POST /api/rooms: fake Admin token denied
      ---
      duration_ms: 17.168675
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Front Desk token denied
    ok 42 - POST /api/rooms: Front Desk token denied
      ---
      duration_ms: 11.928997
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Customer token denied
    ok 43 - POST /api/rooms: Customer token denied
      ---
      duration_ms: 4.691704
      type: 'test'
      ...
    # Subtest: POST /api/rooms: valid Admin can reach handler
    ok 44 - POST /api/rooms: valid Admin can reach handler
      ---
      duration_ms: 2.759771
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: no token denied before DB access
    ok 45 - PUT /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 8.216916
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: fake Admin token denied
    ok 46 - PUT /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 7.615241
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Front Desk token denied
    ok 47 - PUT /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 7.333894
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Customer token denied
    ok 48 - PUT /api/rooms/7: Customer token denied
      ---
      duration_ms: 2.775229
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: valid Admin can reach handler
    ok 49 - PUT /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 3.091792
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: no token denied before DB access
    ok 50 - DELETE /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 7.21915
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: fake Admin token denied
    ok 51 - DELETE /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 5.712272
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Front Desk token denied
    ok 52 - DELETE /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 4.949705
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Customer token denied
    ok 53 - DELETE /api/rooms/7: Customer token denied
      ---
      duration_ms: 5.770871
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: valid Admin can reach handler
    ok 54 - DELETE /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 6.387906
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: no token denied before DB access
    ok 55 - POST /api/map-markers: no token denied before DB access
      ---
      duration_ms: 7.652419
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: fake Admin token denied
    ok 56 - POST /api/map-markers: fake Admin token denied
      ---
      duration_ms: 3.744834
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Front Desk token denied
    ok 57 - POST /api/map-markers: Front Desk token denied
      ---
      duration_ms: 2.352779
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Customer token denied
    ok 58 - POST /api/map-markers: Customer token denied
      ---
      duration_ms: 8.74328
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: valid Admin can reach handler
    ok 59 - POST /api/map-markers: valid Admin can reach handler
      ---
      duration_ms: 4.756635
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: no token denied before DB access
    ok 60 - PUT /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 3.098234
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: fake Admin token denied
    ok 61 - PUT /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 3.832497
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Front Desk token denied
    ok 62 - PUT /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 2.435785
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Customer token denied
    ok 63 - PUT /api/map-markers/7: Customer token denied
      ---
      duration_ms: 2.185617
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: valid Admin can reach handler
    ok 64 - PUT /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 2.288329
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: no token denied before DB access
    ok 65 - DELETE /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 3.313055
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: fake Admin token denied
    ok 66 - DELETE /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 2.380071
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Front Desk token denied
    ok 67 - DELETE /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 4.672206
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Customer token denied
    ok 68 - DELETE /api/map-markers/7: Customer token denied
      ---
      duration_ms: 4.26225
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: valid Admin can reach handler
    ok 69 - DELETE /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 3.640137
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/categories
    ok 70 - Public browsing stays read-only: GET /api/rooms/categories
      ---
      duration_ms: 2.955698
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms
    ok 71 - Public browsing stays read-only: GET /api/rooms
      ---
      duration_ms: 2.16039
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/available
    ok 72 - Public browsing stays read-only: GET /api/rooms/available
      ---
      duration_ms: 1.858876
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/7
    ok 73 - Public browsing stays read-only: GET /api/rooms/7
      ---
      duration_ms: 1.97877
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/map-markers
    ok 74 - Public browsing stays read-only: GET /api/map-markers
      ---
      duration_ms: 1.709858
      type: 'test'
      ...
    # Subtest: Admin token cannot bypass current Front Desk database role
    ok 75 - Admin token cannot bypass current Front Desk database role
      ---
      duration_ms: 3.76475
      type: 'test'
      ...
    # Subtest: Disabled Admin token cannot modify Map Editor data
    ok 76 - Disabled Admin token cannot modify Map Editor data
      ---
      duration_ms: 2.992487
      type: 'test'
      ...
    # Subtest: Unverified Admin token cannot change accommodation prices
    ok 77 - Unverified Admin token cannot change accommodation prices
      ---
      duration_ms: 9.987958
      type: 'test'
      ...
    # Subtest: Admin Accommodation UI sends bearer token on mutations
    ok 78 - Admin Accommodation UI sends bearer token on mutations
      ---
      duration_ms: 2.14979
      type: 'test'
      ...
    # Subtest: Admin Map Editor UI sends bearer token on mutations
    ok 79 - Admin Map Editor UI sends bearer token on mutations
      ---
      duration_ms: 1.302906
      type: 'test'
      ...
    # Subtest: UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
    ok 80 - UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
      ---
      duration_ms: 2.806107
      type: 'test'
      ...
    # Subtest: UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
    ok 81 - UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
      ---
      duration_ms: 2.504984
      type: 'test'
      ...
    # Subtest: UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
    ok 82 - UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
      ---
      duration_ms: 1.324627
      type: 'test'
      ...
    # Subtest: UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
    ok 83 - UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
      ---
      duration_ms: 0.561019
      type: 'test'
      ...
    # Subtest: UI-134E all seven active Admin pages use scoped loading helper and valid scripts
    ok 84 - UI-134E all seven active Admin pages use scoped loading helper and valid scripts
      ---
      duration_ms: 6.819182
      type: 'test'
      ...
    # Subtest: map and marker layer use the same scrollable mobile viewport
    ok 85 - map and marker layer use the same scrollable mobile viewport
      ---
      duration_ms: 1.291926
      type: 'test'
      ...
    # Subtest: mobile screen scrolls enlarged map horizontally instead of shrinking markers
    ok 86 - mobile screen scrolls enlarged map horizontally instead of shrinking markers
      ---
      duration_ms: 0.404386
      type: 'test'
      ...
    # Subtest: existing percentage calculation remains correct when canvas scrolls
    ok 87 - existing percentage calculation remains correct when canvas scrolls
      ---
      duration_ms: 1.65219
      type: 'test'
      ...
    # Subtest: UI-148 Manage Map is collapsed by default, retains controls and visible status
    ok 88 - UI-148 Manage Map is collapsed by default, retains controls and visible status
      ---
      duration_ms: 1.184204
      type: 'test'
      ...
    # Subtest: UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
    ok 89 - UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
      ---
      duration_ms: 0.421088
      type: 'test'
      ...
    # Subtest: UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
    ok 90 - UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
      ---
      duration_ms: 1.388717
      type: 'test'
      ...
    # Subtest: UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
    ok 91 - UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
      ---
      duration_ms: 1.242884
      type: 'test'
      ...
    # Subtest: UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
    ok 92 - UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
      ---
      duration_ms: 0.201326
      type: 'test'
      ...
    # Subtest: UI-148C coordinate inputs and list labels are removed; movement remains available
    ok 93 - UI-148C coordinate inputs and list labels are removed; movement remains available
      ---
      duration_ms: 0.377445
      type: 'test'
      ...
    # Subtest: UI-148C marker movement clamps values, obeys locks and preserves non-position edits
    ok 94 - UI-148C marker movement clamps values, obeys locks and preserves non-position edits
      ---
      duration_ms: 1.060634
      type: 'test'
      ...
    # Subtest: QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
    ok 95 - QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
      ---
      duration_ms: 11.940709
      type: 'test'
      ...
    # Subtest: all Admin navbar pages load mobile navigation and a valid favicon path
    ok 96 - all Admin navbar pages load mobile navigation and a valid favicon path
      ---
      duration_ms: 2.506717
      type: 'test'
      ...
    # Subtest: responsive CSS makes the mobile toggle and open menu visible
    ok 97 - responsive CSS makes the mobile toggle and open menu visible
      ---
      duration_ms: 0.295884
      type: 'test'
      ...
    # Subtest: mobile menu supports open, Escape, link selection and desktop reset
    ok 98 - mobile menu supports open, Escape, link selection and desktop reset
      ---
      duration_ms: 1.502399
      type: 'test'
      ...
    # Subtest: Seven Admin-only pages load the same theme last and opt in via body class
    ok 99 - Seven Admin-only pages load the same theme last and opt in via body class
      ---
      duration_ms: 2.790728
      type: 'test'
      ...
    # Subtest: Shared Front Desk pages and Admin redirects are not visually modified
    ok 100 - Shared Front Desk pages and Admin redirects are not visually modified
      ---
      duration_ms: 2.673049
      type: 'test'
      ...
    # Subtest: Muted Admin palette uses Manager navy/teal colors and neutral cards
    ok 101 - Muted Admin palette uses Manager navy/teal colors and neutral cards
      ---
      duration_ms: 0.441746
      type: 'test'
      ...
    # Subtest: Screen-only, scoped stylesheet never changes printed reports or booking logic
    ok 102 - Screen-only, scoped stylesheet never changes printed reports or booking logic
      ---
      duration_ms: 0.573072
      type: 'test'
      ...
    # Subtest: Theme does not remove Admin operational and financial controls
    ok 103 - Theme does not remove Admin operational and financial controls
      ---
      duration_ms: 0.552744
      type: 'test'
      ...
    # Subtest: /api/bookings: missing token cannot cancel
    ok 104 - /api/bookings: missing token cannot cancel
      ---
      duration_ms: 124.183884
      type: 'test'
      ...
    # Subtest: /api/bookings: fake token cannot cancel
    ok 105 - /api/bookings: fake token cannot cancel
      ---
      duration_ms: 11.49241
      type: 'test'
      ...
    # Subtest: /api/bookings: Front Desk token cannot cancel
    ok 106 - /api/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 12.172458
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current frontdesk role
    ok 107 - /api/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 4.922225
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current staff role
    ok 108 - /api/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 5.301935
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current manager role
    ok 109 - /api/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 4.266358
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current owner role
    ok 110 - /api/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 10.413493
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current housekeeping role
    ok 111 - /api/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 5.01599
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current customer role
    ok 112 - /api/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 7.046858
      type: 'test'
      ...
    # Subtest: /api/bookings: disabled Admin is blocked
    ok 113 - /api/bookings: disabled Admin is blocked
      ---
      duration_ms: 6.708385
      type: 'test'
      ...
    # Subtest: /api/bookings: unverified Admin is blocked
    ok 114 - /api/bookings: unverified Admin is blocked
      ---
      duration_ms: 13.105146
      type: 'test'
      ...
    # Subtest: /api/bookings: direct completion is blocked before reading a reservation
    ok 115 - /api/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 13.014228
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to pending
    ok 116 - /api/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 3.220642
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to approved
    ok 117 - /api/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 8.172826
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to rejected
    ok 118 - /api/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 4.203831
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to cancelled
    ok 119 - /api/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 3.760632
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 103 cannot be reopened
    ok 120 - /api/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 5.169467
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 104 cannot be reopened
    ok 121 - /api/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 3.619889
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 105 cannot be reopened
    ok 122 - /api/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 3.667107
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 123 - /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 24.379838
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 124 - /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 4.900254
      type: 'test'
      ...
    # Subtest: /api/bookings: expired or missing cancellation schedule cannot change reservation
    ok 125 - /api/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 4.340917
      type: 'test'
      ...
    # Subtest: /api/bookings: retrying an unchanged pre-check-in status does not write
    ok 126 - /api/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 2.510845
      type: 'test'
      ...
    # Subtest: /api/bookings: invalid IDs and status are rejected without reservation writes
    ok 127 - /api/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 9.649234
      type: 'test'
      ...
    # Subtest: /api/bookings: missing reservation returns 404
    ok 128 - /api/bookings: missing reservation returns 404
      ---
      duration_ms: 3.241451
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent check-in cannot be overwritten
    ok 129 - /api/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 3.216194
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent completion cannot be overwritten
    ok 130 - /api/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 3.191067
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing token cannot cancel
    ok 131 - /api/admin/bookings: missing token cannot cancel
      ---
      duration_ms: 4.53513
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: fake token cannot cancel
    ok 132 - /api/admin/bookings: fake token cannot cancel
      ---
      duration_ms: 2.719817
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: Front Desk token cannot cancel
    ok 133 - /api/admin/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 3.187441
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current frontdesk role
    ok 134 - /api/admin/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 3.352099
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current staff role
    ok 135 - /api/admin/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 3.06905
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current manager role
    ok 136 - /api/admin/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 3.180067
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current owner role
    ok 137 - /api/admin/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 2.762235
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current housekeeping role
    ok 138 - /api/admin/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 4.265075
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current customer role
    ok 139 - /api/admin/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 3.21396
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: disabled Admin is blocked
    ok 140 - /api/admin/bookings: disabled Admin is blocked
      ---
      duration_ms: 3.130534
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: unverified Admin is blocked
    ok 141 - /api/admin/bookings: unverified Admin is blocked
      ---
      duration_ms: 2.801609
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: direct completion is blocked before reading a reservation
    ok 142 - /api/admin/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 3.238356
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to pending
    ok 143 - /api/admin/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 10.563625
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to approved
    ok 144 - /api/admin/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 2.502429
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to rejected
    ok 145 - /api/admin/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 3.233937
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to cancelled
    ok 146 - /api/admin/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 2.373518
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 103 cannot be reopened
    ok 147 - /api/admin/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 3.115326
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 104 cannot be reopened
    ok 148 - /api/admin/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 3.255999
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 105 cannot be reopened
    ok 149 - /api/admin/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 2.641951
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 150 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 2.346268
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 151 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 2.552994
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
    ok 152 - /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 3.549378
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: retrying an unchanged pre-check-in status does not write
    ok 153 - /api/admin/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 1.985082
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: invalid IDs and status are rejected without reservation writes
    ok 154 - /api/admin/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 8.722164
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing reservation returns 404
    ok 155 - /api/admin/bookings: missing reservation returns 404
      ---
      duration_ms: 2.907247
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent check-in cannot be overwritten
    ok 156 - /api/admin/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 2.906054
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent completion cannot be overwritten
    ok 157 - /api/admin/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 2.196197
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: missing caller cannot write payment state
    ok 158 - legacy payment 101/mark-paid: missing caller cannot write payment state
      ---
      duration_ms: 2.250208
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: fake caller cannot write payment state
    ok 159 - legacy payment 101/mark-paid: fake caller cannot write payment state
      ---
      duration_ms: 1.923136
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Front Desk caller cannot write payment state
    ok 160 - legacy payment 101/mark-paid: Front Desk caller cannot write payment state
      ---
      duration_ms: 2.196086
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Admin caller cannot write payment state
    ok 161 - legacy payment 101/mark-paid: Admin caller cannot write payment state
      ---
      duration_ms: 2.874475
      type: 'test'
      ...
    # Subtest: legacy payment 101: missing caller cannot write payment state
    ok 162 - legacy payment 101: missing caller cannot write payment state
      ---
      duration_ms: 2.890505
      type: 'test'
      ...
    # Subtest: legacy payment 101: fake caller cannot write payment state
    ok 163 - legacy payment 101: fake caller cannot write payment state
      ---
      duration_ms: 2.773356
      type: 'test'
      ...
    # Subtest: legacy payment 101: Front Desk caller cannot write payment state
    ok 164 - legacy payment 101: Front Desk caller cannot write payment state
      ---
      duration_ms: 1.928905
      type: 'test'
      ...
    # Subtest: legacy payment 101: Admin caller cannot write payment state
    ok 165 - legacy payment 101: Admin caller cannot write payment state
      ---
      duration_ms: 2.078607
      type: 'test'
      ...
    # Subtest: UI-77 six overview cards preserve every existing metric ID once
    not ok 166 - UI-77 six overview cards preserve every existing metric ID once
      ---
      duration_ms: 11.969604
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-overview-ui77.test.js:12:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /admin\.js\?v=20261130-ui134e/. Input:
        
        '<!doctype html>\n' +
          '<!-- Page structure for admin. Scripts update its interactive parts. Keep IDs aligned with the linked JavaScript. -->\n' +
          '<html lang="en">\n' +
          '  <head>\n' +
          '    <meta charset="UTF-8" />\n' +
          '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n' +
          '    <title>Admin Dashboard | ArvicSeaside</title>\n' +
          '\n' +
          '    <script src="../sharedJS/admin-theme-ui153.js?v=20261205-ui153"></script>\n' +
          '    <link rel="stylesheet" href="../sharedCSS/global.css" />\n' +
          '    <link rel="stylesheet" href="../css/style.css" />\n' +
          '    <link rel="stylesheet" href="../adminCSS/admin.css" />\n' +
          '    <!-- Resort favicon and accessible Admin mobile navigation. -->\n' +
          '  <link rel="stylesheet" href="../adminCSS/admin-mobile-nav.css" />\n' +
          '  <link rel="icon" type="image/png" href="../images/arvic-logo.png" />\n' +
          '    <!-- Consistent, centered confirmation for accidental logout clicks. -->\n' +
          '    <link rel="stylesheet" href="../sharedCSS/logout-confirm.css" />\n' +
          '    <link rel="stylesheet" href="../sharedCSS/action-confirm.css?v=20261130-ui140b2" />\n' +
          '    <link rel="stylesheet" href="../adminCSS/admin-manager-tone.css?v=20261119-ui21" />\n' +
          '    <link rel="stylesheet" href="../adminCSS/admin-overview-ui77.css?v=20261124-ui77" />\n' +
          '  <link rel="stylesheet" href="../sharedCSS/customer-booking-note-ui90.css?v=20261125-ui90" />\n' +
          '    <link rel="stylesheet" href="../adminCSS/admin-compact-ui143b.css?v=20261130-ui143b" />\n' +
          '  <link rel="stylesheet" href="../adminCSS/admin-donuts-ui145.css?v=20261130-ui145" />\n' +
          '  <link rel="stylesheet" href="../sharedCSS/action-loading.css?v=20261130-ui134c" />\n' +
          '  <link rel="stylesheet" href="../sharedCSS/dashboard-compact-ui152.css?v=20261205-ui152" />\n' +
          '  <link rel="stylesheet" href="../adminCSS/admin-dark-ui153.css?v=20261205-ui153" />\n' +
          '</head>\n' +
          '\n' +
          '  <body class="has-fixed-navbar admin-manager-tone admin-compact-ui143b">\n' +
          '    <header class="navbar">\n' +
          '      <div class="logo">ArvicSeaside Admin</div>\n' +
          '\n' +
          '      <nav>\n' +
          '        <a href="admin.html">Bookings</a>\n' +
          '        <a href="admin-rooms.html">Accommodations</a>\n' +
          '        <a href="admin-map-editor.html">Map Editor</a>\n' +
          '        <a href="admin-reports.html">Reports</a>\n' +
          '        <!-- Administrator-only: staff directory, account status and secure password reset. -->\n' +
          '        <a href="admin-staff.html">Staff Accounts</a>\n' +
          '        <a href="admin-profile.html">Profile</a>\n' +
          '        <a href="#" id="logoutBtn">Logout</a>\n' +
          '      </nav>\n' +
          '    </header>\n' +
          '\n' +
          '    <main class="admin-wrapper">\n' +
          '      <section class="admin-hero">\n' +
          '        <h1>Admin Reservation Monitoring</h1>\n' +
          '\n' +
          '        <p>\n' +
          '          Monitor reservation and payment records, review receipts and payment\n' +
          '          proof, and manage resort system configuration. Daily onsite operations\n' +
          '          such as manual reservations, payment verification, check-in, guest\n' +
          '          adjustments, charges, and checkout are handled by Front Desk.\n' +
          '        </p>\n' +
          '\n' +
          '        <div class="hero-actions">\n' +
          '          <a href="admin-rooms.html" class="hero-btn primary">\n' +
          '            Manage Accommodations\n' +
          '          </a>\n' +
          '\n' +
          '          <a href="admin-map-editor.html" class="hero-btn secondary">\n' +
          '            Manage Map\n' +
          '          </a>\n' +
          '\n' +
          '          <a href="admin-reports.html" class="hero-btn secondary">\n' +
          '            View Reports\n' +
          '          </a>\n' +
          '        </div>\n' +
          '      </section>\n' +
          '\n' +
          '      <section class="admin-overview-grid ui152-admin-overview" aria-label="Reservation overview">\n' +
          '        <div class="ui152-admin-metrics" aria-label="Reservation and collection totals">\n' +
          '        <div class="overview-card">\n' +
          '          <div class="overview-card-heading"><svg class="overview-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg><div class="overview-label">Total Reservations</div></div>\n' +
          '          <div class="overview-value" id="totalBookings">0</div>\n' +
          '          <div class="overview-note">All reservation records</div>\n' +
          '        </div>\n' +
          '        <div class="overview-card">\n' +
          '          <div class="overview-card-heading"><svg class="overview-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/><path d="m8 15 3 3 5-5"/></svg><div class="overview-label">Approved</div></div>\n' +
          '          <div class="overview-value" id="approvedCount">0</div>\n' +
          '          <div class="overview-note">Confirmed reservations</div>\n' +
          '        </div>\n' +
          '        <div class="overview-card">\n' +
          '          <div class="overview-card-heading"><svg class="overview-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M22 21v-2a4 4 0 0 0-3-3.9"/><circle cx="9" cy="7" r="4"/><path d="M16 3.2a4 4 0 0 1 0 7.6"/></svg><div class="overview-label">Guests Inside</div></div>\n' +
          '          <div class="overview-value" id="guestsInside">0</div>\n' +
          '          <div class="overview-note" id="guestsInsideNote">Currently checked-in guests within checkout schedule</div>\n' +
          '        </div>\n' +
          '        <div class="overview-card">\n' +
          `          <div class="overview-card-heading"><svg class="overview-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 12h.01M18 12h.01"/></svg><div class="overview-label">Today's Collections (Estimate)</div></div>\n` +
          '          <div class="overview-value overview-money" id="todayRevenue">₱0</div>\n' +
          '          <div class="overview-note">Reservation payment estimate; may include earlier payments. Not actual daily revenue.</div>\n' +
          '        </div>\n' +
          '        </div>\n' +
          '        <div class="overview-card overview-breakdown-card">\n' +
          '          <div class="overview-card-heading"><svg class="overview-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/><path d="M12 13v3l2 1"/></svg><div class="overview-label">Reservations Today</div></div>\n' +
          '          <div class="overview-donut-layout">\n' +
          '            <div class="overview-donut" id="adminSourceDonut" role="img" aria-label="Reservation breakdown not loaded">\n' +
          '              <div class="overview-donut-center"><strong id="reservationsToday">0</strong><small>Today</small></div>\n' +
          '            </div>\n' +
          '          <div class="overview-breakdown">\n' +
          '            <div class="overview-breakdown-row"><span><i class="overview-swatch source-online" aria-hidden="true"></i>Online</span><strong id="onlineToday">0</strong><small id="onlineTodayShare">—</small></div>\n' +
          '            <div class="overview-breakdown-row"><span><i class="overview-swatch source-manual" aria-hidden="true"></i>Manual</span><strong id="walkinToday">0</strong><small id="manualTodayShare">—</small></div>\n' +
          '          </div>\n' +
          '          </div>\n' +
          '          <div class="overview-note">Reservations created today (Philippine time)</div>\n' +
          '        </div>\n' +
          '        <div class="overview-card overview-breakdown-card">\n' +
          '          <div class="overview-card-heading"><svg class="overview-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M16 15h2"/></svg><div class="overview-label">Payment Overview</div></div>\n' +
          '          <div class="overview-donut-layout">\n' +
          '            <div class="overview-donut" id="adminPaymentDonut" role="img" aria-label="Payment breakdown not loaded">\n' +
          '              <div class="overview-donut-center"><strong id="paidOverviewTotal">0</strong><small>With payment</small></div>\n' +
          '            </div>\n' +
          '            <div class="overview-breakdown overview-payment-breakdown">\n' +
          '            <div class="overview-breakdown-row"><span><i class="overview-swatch payment-partial" aria-hidden="true"></i>Partially Paid</span><strong class="overview-value" id="partiallyPaidCount">0</strong><small id="partialPaidShare">—</small></div>\n' +
          '            <div class="overview-breakdown-row"><span><i class="overview-swatch payment-full" aria-hidden="true"></i>Fully Paid</span><strong class="overview-value" id="paidCount">0</strong><small id="fullPaidShare">—</small></div>\n' +
          '          </div>\n' +
          '          </div>\n' +
          '          <div class="overview-note">Among partially and fully paid reservations only; unpaid records excluded.</div>\n' +
          '        </div>\n' +
          '      </section>\n' +
          '\n' +
          '      <section class="admin-panel">\n' +
          '        <div class="panel-header">\n' +
          '          <div>\n' +
          '            <h2>Search and Filter</h2>\n' +
          '\n' +
          '            <p>\n' +
          '              Active/current reservations are shown by default. Completed,\n' +
          '              cancelled, rejected, and No-Show records remain available through search\n' +
          '              and filters.\n' +
          '            </p>\n' +
          '          </div>\n' +
          '        </div>\n' +
          '\n' +
          '        <div class="filter-grid">\n' +
          '          <div class="filter-item">\n' +
          '            <label for="searchInput">Search</label>\n' +
          '\n' +
          '            <input\n' +
          '              type="text"\n' +
          '              id="searchInput"\n' +
          '              placeholder="Search reservation code, guest, phone, email, accommodation..."\n' +
          '            />\n' +
          '          </div>\n' +
          '\n' +
          '          <div class="filter-item">\n' +
          '            <label for="statusFilter">Reservation Status</label>\n' +
          '\n' +
          '            <select id="statusFilter">\n' +
          '              <option value="active" selected>Active / Current</option>\n' +
          '              <option value="pending">Pending</option>\n' +
          '              <option value="approved">Approved</option>\n' +
          '              <option value="completed">Completed</option>\n' +
          '              <option value="cancelled">Cancelled</option>\n' +
          '              <option value="rejected">Rejected</option>\n' +
          '              <option value="no_show">No-Show</option>\n' +
          '        '... 3590 more characters
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected:
      actual: |-
        <!doctype html>
        <!-- Page structure for admin. Scripts update its interactive parts. Keep IDs aligned with the linked JavaScript. -->
        <html lang="en">
          <head>
            <meta charset="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>Admin Dashboard | ArvicSeaside</title>
        
            <script src="../sharedJS/admin-theme-ui153.js?v=20261205-ui153"></script>
            <link rel="stylesheet" href="../sharedCSS/global.css" />
            <link rel="stylesheet" href="../css/style.css" />
            <link rel="stylesheet" href="../adminCSS/admin.css" />
            <!-- Resort favicon and accessible Admin mobile navigation. -->
          <link rel="stylesheet" href="../adminCSS/admin-mobile-nav.css" />
          <link rel="icon" type="image/png" href="../images/arvic-logo.png" />
            <!-- Consistent, centered confirmation for accidental logout clicks. -->
            <link rel="stylesheet" href="../sharedCSS/logout-confirm.css" />
            <link rel="stylesheet" href="../sharedCSS/action-confirm.css?v=20261130-ui140b2" />
            <link rel="stylesheet" href="../adminCSS/admin-manager-tone.css?v=20261119-ui21" />
            <link rel="stylesheet" href="../adminCSS/admin-overview-ui77.css?v=20261124-ui77" />
          <link rel="stylesheet" href="../sharedCSS/customer-booking-note-ui90.css?v=20261125-ui90" />
            <link rel="stylesheet" href="../adminCSS/admin-compact-ui143b.css?v=20261130-ui143b" />
          <link rel="stylesheet" href="../adminCSS/admin-donuts-ui145.css?v=20261130-ui145" />
          <link rel="stylesheet" href="../sharedCSS/action-loading.css?v=20261130-ui134c" />
          <link rel="stylesheet" href="../sharedCSS/dashboard-compact-ui152.css?v=20261205-ui152" />
          <link rel="stylesheet" href="../adminCSS/admin-dark-ui153.css?v=20261205-ui153" />
        </head>
        
          <body class="has-fixed-navbar admin-manager-tone admin-compact-ui143b">
            <header class="navbar">
              <div class="logo">ArvicSeaside Admin</div>
        
              <nav>
                <a href="admin.html">Bookings</a>
                <a href="admin-rooms.html">Accommodations</a>
                <a href="admin-map-editor.html">Map Editor</a>
                <a href="admin-reports.html">Reports</a>
