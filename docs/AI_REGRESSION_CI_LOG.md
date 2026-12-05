# Isolated System Regression — testing branch

Source commit: 0592b0d81934e2b861e38a147d2a82e99620327e
Exit code: 0

Discovered ordinary test files: 162
Network isolated (loopback only); real database integration and standalone smoke tools excluded.

---
Summary:
      duration_ms: 0.783799
      type: 'test'
      ...
    1..1609
    # tests 1609
    # suites 0
    # pass 1609
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 5594.245824

Failed subtests (if any):

First 1200 lines of TAP output (full output in workflow artifact):
    TAP version 13
    # Subtest: UI-134B canonical static paths resolve case and spelling on Vercel
    ok 1 - UI-134B canonical static paths resolve case and spelling on Vercel
      ---
      duration_ms: 2.003268
      type: 'test'
      ...
    # Subtest: UI-134B local frontend prefix, backend media and blob previews are preserved
    ok 2 - UI-134B local frontend prefix, backend media and blob previews are preserved
      ---
      duration_ms: 0.638419
      type: 'test'
      ...
    # Subtest: UI-134B spinner clears on load, error, timeout and cached image
    ok 3 - UI-134B spinner clears on load, error, timeout and cached image
      ---
      duration_ms: 1.430457
      type: 'test'
      ...
    # Subtest: UI-134B every manifest path exists with exact case
    ok 4 - UI-134B every manifest path exists with exact case
      ---
      duration_ms: 2.793221
      type: 'test'
      ...
    # Subtest: UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
    ok 5 - UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
      ---
      duration_ms: 0.469128
      type: 'test'
      ...
    # Subtest: accepts valid JPEG, PNG, WebP signatures
    ok 6 - accepts valid JPEG, PNG, WebP signatures
      ---
      duration_ms: 1.048446
      type: 'test'
      ...
    # Subtest: rejects scripts, renamed files and arbitrary bytes
    ok 7 - rejects scripts, renamed files and arbitrary bytes
      ---
      duration_ms: 0.179959
      type: 'test'
      ...
    # Subtest: prevents malformed media identifiers
    ok 8 - prevents malformed media identifiers
      ---
      duration_ms: 0.231117
      type: 'test'
      ...
    # Subtest: enforces bounded photo size
    ok 9 - enforces bounded photo size
      ---
      duration_ms: 0.105928
      type: 'test'
      ...
    # Subtest: UI-140B Admin staff and map actions use shared confirmation before write
    ok 10 - UI-140B Admin staff and map actions use shared confirmation before write
      ---
      duration_ms: 2.11302
      type: 'test'
      ...
    # Subtest: UI-140B confirmation executes callback once, locks controls, and does not replay failures
    ok 11 - UI-140B confirmation executes callback once, locks controls, and does not replay failures
      ---
      duration_ms: 1.874494
      type: 'test'
      ...
    # Subtest: UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
    ok 12 - UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
      ---
      duration_ms: 5.906443
      type: 'test'
      ...
    # Subtest: UI-140B3 active financial and housekeeping actions use the shared confirmation
    ok 13 - UI-140B3 active financial and housekeeping actions use the shared confirmation
      ---
      duration_ms: 5.429334
      type: 'test'
      ...
    # Subtest: Cancel seed confirmation never sends a database-writing request
    ok 14 - Cancel seed confirmation never sends a database-writing request
      ---
      duration_ms: 1.939123
      type: 'test'
      ...
    # Subtest: Confirmed seed makes one request and refreshes inventory
    ok 15 - Confirmed seed makes one request and refreshes inventory
      ---
      duration_ms: 1.360061
      type: 'test'
      ...
    # Subtest: Busy inventory blocks seeding before confirmation or request
    ok 16 - Busy inventory blocks seeding before confirmation or request
      ---
      duration_ms: 0.721474
      type: 'test'
      ...
    # Subtest: allows approved future reservation to be cancelled by Admin
    ok 17 - allows approved future reservation to be cancelled by Admin
      ---
      duration_ms: 1.312534
      type: 'test'
      ...
    # Subtest: rejects cancellation after scheduled check-in time
    ok 18 - rejects cancellation after scheduled check-in time
      ---
      duration_ms: 0.365924
      type: 'test'
      ...
    # Subtest: rejects cancellation exactly at check-in start
    ok 19 - rejects cancellation exactly at check-in start
      ---
      duration_ms: 1.25959
      type: 'test'
      ...
    # Subtest: rejects cancellation of a previously checked-in stay
    ok 20 - rejects cancellation of a previously checked-in stay
      ---
      duration_ms: 0.17716
      type: 'test'
      ...
    # Subtest: rejects cancellation when any accommodation item has invalid schedule
    ok 21 - rejects cancellation when any accommodation item has invalid schedule
      ---
      duration_ms: 0.250267
      type: 'test'
      ...
    # Subtest: rejects cancellation for completed or No-Show records
    ok 22 - rejects cancellation for completed or No-Show records
      ---
      duration_ms: 0.21593
      type: 'test'
      ...
    # Subtest: Admin UI hides cancellation after first check-in and retains No-Show option
    ok 23 - Admin UI hides cancellation after first check-in and retains No-Show option
      ---
      duration_ms: 0.537464
      type: 'test'
      ...
    # Subtest: Booking availability gives different explanations for booked vs ended
    ok 24 - Booking availability gives different explanations for booked vs ended
      ---
      duration_ms: 0.623231
      type: 'test'
      ...
    # Subtest: UI-143B compact styling is scoped to five active Admin pages and screen only
    ok 25 - UI-143B compact styling is scoped to five active Admin pages and screen only
      ---
      duration_ms: 1.514213
      type: 'test'
      ...
    # Subtest: UI-143B retains form controls and existing access boundaries
    ok 26 - UI-143B retains form controls and existing access boundaries
      ---
      duration_ms: 1.705293
      type: 'test'
      ...
    # Subtest: UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
    ok 27 - UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
      ---
      duration_ms: 3.448469
      type: 'test'
      ...
    # Subtest: UI-145 shared donut totals, percentages, exact peso values and reduced motion
    ok 28 - UI-145 shared donut totals, percentages, exact peso values and reduced motion
      ---
      duration_ms: 505.156422
      type: 'test'
      ...
    # Subtest: UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
    ok 29 - UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
      ---
      duration_ms: 2.345428
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: no token denied before DB access
    ok 30 - POST /api/rooms/categories: no token denied before DB access
      ---
      duration_ms: 54.773537
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: fake Admin token denied
    ok 31 - POST /api/rooms/categories: fake Admin token denied
      ---
      duration_ms: 7.274761
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Front Desk token denied
    ok 32 - POST /api/rooms/categories: Front Desk token denied
      ---
      duration_ms: 2.696497
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Customer token denied
    ok 33 - POST /api/rooms/categories: Customer token denied
      ---
      duration_ms: 2.518609
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: valid Admin can reach handler
    ok 34 - POST /api/rooms/categories: valid Admin can reach handler
      ---
      duration_ms: 4.67131
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: no token denied before DB access
    ok 35 - POST /api/rooms/seed-defaults: no token denied before DB access
      ---
      duration_ms: 3.755801
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: fake Admin token denied
    ok 36 - POST /api/rooms/seed-defaults: fake Admin token denied
      ---
      duration_ms: 3.043636
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Front Desk token denied
    ok 37 - POST /api/rooms/seed-defaults: Front Desk token denied
      ---
      duration_ms: 4.960027
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Customer token denied
    ok 38 - POST /api/rooms/seed-defaults: Customer token denied
      ---
      duration_ms: 8.920498
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: valid Admin can reach handler
    ok 39 - POST /api/rooms/seed-defaults: valid Admin can reach handler
      ---
      duration_ms: 3.773335
      type: 'test'
      ...
    # Subtest: POST /api/rooms: no token denied before DB access
    ok 40 - POST /api/rooms: no token denied before DB access
      ---
      duration_ms: 2.387277
      type: 'test'
      ...
    # Subtest: POST /api/rooms: fake Admin token denied
    ok 41 - POST /api/rooms: fake Admin token denied
      ---
      duration_ms: 16.909769
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Front Desk token denied
    ok 42 - POST /api/rooms: Front Desk token denied
      ---
      duration_ms: 2.171419
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Customer token denied
    ok 43 - POST /api/rooms: Customer token denied
      ---
      duration_ms: 1.678114
      type: 'test'
      ...
    # Subtest: POST /api/rooms: valid Admin can reach handler
    ok 44 - POST /api/rooms: valid Admin can reach handler
      ---
      duration_ms: 5.634615
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: no token denied before DB access
    ok 45 - PUT /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 2.6029
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: fake Admin token denied
    ok 46 - PUT /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 3.354164
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Front Desk token denied
    ok 47 - PUT /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 2.230213
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Customer token denied
    ok 48 - PUT /api/rooms/7: Customer token denied
      ---
      duration_ms: 1.958632
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: valid Admin can reach handler
    ok 49 - PUT /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 2.162301
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: no token denied before DB access
    ok 50 - DELETE /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 5.238768
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: fake Admin token denied
    ok 51 - DELETE /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 3.106793
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Front Desk token denied
    ok 52 - DELETE /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 3.040384
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Customer token denied
    ok 53 - DELETE /api/rooms/7: Customer token denied
      ---
      duration_ms: 3.652284
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: valid Admin can reach handler
    ok 54 - DELETE /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 4.069822
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: no token denied before DB access
    ok 55 - POST /api/map-markers: no token denied before DB access
      ---
      duration_ms: 3.284861
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: fake Admin token denied
    ok 56 - POST /api/map-markers: fake Admin token denied
      ---
      duration_ms: 2.457322
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Front Desk token denied
    ok 57 - POST /api/map-markers: Front Desk token denied
      ---
      duration_ms: 2.453133
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Customer token denied
    ok 58 - POST /api/map-markers: Customer token denied
      ---
      duration_ms: 3.503918
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: valid Admin can reach handler
    ok 59 - POST /api/map-markers: valid Admin can reach handler
      ---
      duration_ms: 1.901676
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: no token denied before DB access
    ok 60 - PUT /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 1.80429
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: fake Admin token denied
    ok 61 - PUT /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 1.632286
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Front Desk token denied
    ok 62 - PUT /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 1.638185
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Customer token denied
    ok 63 - PUT /api/map-markers/7: Customer token denied
      ---
      duration_ms: 1.570592
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: valid Admin can reach handler
    ok 64 - PUT /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 1.928854
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: no token denied before DB access
    ok 65 - DELETE /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 1.779413
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: fake Admin token denied
    ok 66 - DELETE /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 1.570829
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Front Desk token denied
    ok 67 - DELETE /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 3.175999
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Customer token denied
    ok 68 - DELETE /api/map-markers/7: Customer token denied
      ---
      duration_ms: 2.955894
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: valid Admin can reach handler
    ok 69 - DELETE /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 2.978107
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/categories
    ok 70 - Public browsing stays read-only: GET /api/rooms/categories
      ---
      duration_ms: 2.477245
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms
    ok 71 - Public browsing stays read-only: GET /api/rooms
      ---
      duration_ms: 1.932469
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/available
    ok 72 - Public browsing stays read-only: GET /api/rooms/available
      ---
      duration_ms: 1.637902
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/7
    ok 73 - Public browsing stays read-only: GET /api/rooms/7
      ---
      duration_ms: 1.442649
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/map-markers
    ok 74 - Public browsing stays read-only: GET /api/map-markers
      ---
      duration_ms: 1.616895
      type: 'test'
      ...
    # Subtest: Admin token cannot bypass current Front Desk database role
    ok 75 - Admin token cannot bypass current Front Desk database role
      ---
      duration_ms: 5.66636
      type: 'test'
      ...
    # Subtest: Disabled Admin token cannot modify Map Editor data
    ok 76 - Disabled Admin token cannot modify Map Editor data
      ---
      duration_ms: 2.330181
      type: 'test'
      ...
    # Subtest: Unverified Admin token cannot change accommodation prices
    ok 77 - Unverified Admin token cannot change accommodation prices
      ---
      duration_ms: 1.850075
      type: 'test'
      ...
    # Subtest: Admin Accommodation UI sends bearer token on mutations
    ok 78 - Admin Accommodation UI sends bearer token on mutations
      ---
      duration_ms: 1.109719
      type: 'test'
      ...
    # Subtest: Admin Map Editor UI sends bearer token on mutations
    ok 79 - Admin Map Editor UI sends bearer token on mutations
      ---
      duration_ms: 0.920946
      type: 'test'
      ...
    # Subtest: UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
    ok 80 - UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
      ---
      duration_ms: 1.516244
      type: 'test'
      ...
    # Subtest: UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
    ok 81 - UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
      ---
      duration_ms: 1.444247
      type: 'test'
      ...
    # Subtest: UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
    ok 82 - UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
      ---
      duration_ms: 0.886184
      type: 'test'
      ...
    # Subtest: UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
    ok 83 - UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
      ---
      duration_ms: 0.328847
      type: 'test'
      ...
    # Subtest: UI-134E all seven active Admin pages use scoped loading helper and valid scripts
    ok 84 - UI-134E all seven active Admin pages use scoped loading helper and valid scripts
      ---
      duration_ms: 3.603311
      type: 'test'
      ...
    # Subtest: map and marker layer use the same scrollable mobile viewport
    ok 85 - map and marker layer use the same scrollable mobile viewport
      ---
      duration_ms: 0.623692
      type: 'test'
      ...
    # Subtest: mobile screen scrolls enlarged map horizontally instead of shrinking markers
    ok 86 - mobile screen scrolls enlarged map horizontally instead of shrinking markers
      ---
      duration_ms: 0.206979
      type: 'test'
      ...
    # Subtest: existing percentage calculation remains correct when canvas scrolls
    ok 87 - existing percentage calculation remains correct when canvas scrolls
      ---
      duration_ms: 0.865387
      type: 'test'
      ...
    # Subtest: UI-148 Manage Map is collapsed by default, retains controls and visible status
    ok 88 - UI-148 Manage Map is collapsed by default, retains controls and visible status
      ---
      duration_ms: 0.69539
      type: 'test'
      ...
    # Subtest: UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
    ok 89 - UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
      ---
      duration_ms: 0.284297
      type: 'test'
      ...
    # Subtest: UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
    ok 90 - UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
      ---
      duration_ms: 0.994623
      type: 'test'
      ...
    # Subtest: UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
    ok 91 - UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
      ---
      duration_ms: 0.730127
      type: 'test'
      ...
    # Subtest: UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
    ok 92 - UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
      ---
      duration_ms: 0.15752
      type: 'test'
      ...
    # Subtest: UI-148C coordinate inputs and list labels are removed; movement remains available
    ok 93 - UI-148C coordinate inputs and list labels are removed; movement remains available
      ---
      duration_ms: 0.303752
      type: 'test'
      ...
    # Subtest: UI-148C marker movement clamps values, obeys locks and preserves non-position edits
    ok 94 - UI-148C marker movement clamps values, obeys locks and preserves non-position edits
      ---
      duration_ms: 0.737336
      type: 'test'
      ...
    # Subtest: all Admin navbar pages load mobile navigation and a valid favicon path
    ok 95 - all Admin navbar pages load mobile navigation and a valid favicon path
      ---
      duration_ms: 1.866895
      type: 'test'
      ...
    # Subtest: responsive CSS makes the mobile toggle and open menu visible
    ok 96 - responsive CSS makes the mobile toggle and open menu visible
      ---
      duration_ms: 0.248001
      type: 'test'
      ...
    # Subtest: mobile menu supports open, Escape, link selection and desktop reset
    ok 97 - mobile menu supports open, Escape, link selection and desktop reset
      ---
      duration_ms: 1.171803
      type: 'test'
      ...
    # Subtest: Seven Admin-only pages load the same theme last and opt in via body class
    ok 98 - Seven Admin-only pages load the same theme last and opt in via body class
      ---
      duration_ms: 1.719818
      type: 'test'
      ...
    # Subtest: Shared Front Desk pages and Admin redirects are not visually modified
    ok 99 - Shared Front Desk pages and Admin redirects are not visually modified
      ---
      duration_ms: 1.000084
      type: 'test'
      ...
    # Subtest: Muted Admin palette uses Manager navy/teal colors and neutral cards
    ok 100 - Muted Admin palette uses Manager navy/teal colors and neutral cards
      ---
      duration_ms: 0.203275
      type: 'test'
      ...
    # Subtest: Screen-only, scoped stylesheet never changes printed reports or booking logic
    ok 101 - Screen-only, scoped stylesheet never changes printed reports or booking logic
      ---
      duration_ms: 0.254509
      type: 'test'
      ...
    # Subtest: Theme does not remove Admin operational and financial controls
    ok 102 - Theme does not remove Admin operational and financial controls
      ---
      duration_ms: 0.244493
      type: 'test'
      ...
    # Subtest: /api/bookings: missing token cannot cancel
    ok 103 - /api/bookings: missing token cannot cancel
      ---
      duration_ms: 43.415528
      type: 'test'
      ...
    # Subtest: /api/bookings: fake token cannot cancel
    ok 104 - /api/bookings: fake token cannot cancel
      ---
      duration_ms: 8.895404
      type: 'test'
      ...
    # Subtest: /api/bookings: Front Desk token cannot cancel
    ok 105 - /api/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 3.645591
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current frontdesk role
    ok 106 - /api/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 3.3614
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current staff role
    ok 107 - /api/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 3.610956
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current manager role
    ok 108 - /api/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 2.729345
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current owner role
    ok 109 - /api/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 7.420214
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current housekeeping role
    ok 110 - /api/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 2.578239
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current customer role
    ok 111 - /api/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 4.160805
      type: 'test'
      ...
    # Subtest: /api/bookings: disabled Admin is blocked
    ok 112 - /api/bookings: disabled Admin is blocked
      ---
      duration_ms: 3.068482
      type: 'test'
      ...
    # Subtest: /api/bookings: unverified Admin is blocked
    ok 113 - /api/bookings: unverified Admin is blocked
      ---
      duration_ms: 5.097111
      type: 'test'
      ...
    # Subtest: /api/bookings: direct completion is blocked before reading a reservation
    ok 114 - /api/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 4.6858
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to pending
    ok 115 - /api/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 4.354099
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to approved
    ok 116 - /api/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 2.860929
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to rejected
    ok 117 - /api/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 6.767374
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to cancelled
    ok 118 - /api/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 4.555692
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 103 cannot be reopened
    ok 119 - /api/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 2.157007
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 104 cannot be reopened
    ok 120 - /api/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 2.311976
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 105 cannot be reopened
    ok 121 - /api/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 2.975457
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 122 - /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 35.701748
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 123 - /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 2.126554
      type: 'test'
      ...
    # Subtest: /api/bookings: expired or missing cancellation schedule cannot change reservation
    ok 124 - /api/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 3.177615
      type: 'test'
      ...
    # Subtest: /api/bookings: retrying an unchanged pre-check-in status does not write
    ok 125 - /api/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 1.697608
      type: 'test'
      ...
    # Subtest: /api/bookings: invalid IDs and status are rejected without reservation writes
    ok 126 - /api/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 8.140701
      type: 'test'
      ...
    # Subtest: /api/bookings: missing reservation returns 404
    ok 127 - /api/bookings: missing reservation returns 404
      ---
      duration_ms: 4.501064
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent check-in cannot be overwritten
    ok 128 - /api/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 2.245639
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent completion cannot be overwritten
    ok 129 - /api/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 2.022531
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing token cannot cancel
    ok 130 - /api/admin/bookings: missing token cannot cancel
      ---
      duration_ms: 1.701815
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: fake token cannot cancel
    ok 131 - /api/admin/bookings: fake token cannot cancel
      ---
      duration_ms: 2.125207
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: Front Desk token cannot cancel
    ok 132 - /api/admin/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 1.815472
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current frontdesk role
    ok 133 - /api/admin/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 1.778917
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current staff role
    ok 134 - /api/admin/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 1.915113
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current manager role
    ok 135 - /api/admin/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 1.640748
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current owner role
    ok 136 - /api/admin/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 1.642653
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current housekeeping role
    ok 137 - /api/admin/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 1.900573
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current customer role
    ok 138 - /api/admin/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 2.315227
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: disabled Admin is blocked
    ok 139 - /api/admin/bookings: disabled Admin is blocked
      ---
      duration_ms: 1.715094
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: unverified Admin is blocked
    ok 140 - /api/admin/bookings: unverified Admin is blocked
      ---
      duration_ms: 1.66483
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: direct completion is blocked before reading a reservation
    ok 141 - /api/admin/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 1.69342
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to pending
    ok 142 - /api/admin/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 1.71965
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to approved
    ok 143 - /api/admin/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 4.874861
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to rejected
    ok 144 - /api/admin/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 3.058313
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to cancelled
    ok 145 - /api/admin/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 1.630347
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 103 cannot be reopened
    ok 146 - /api/admin/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 2.120892
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 104 cannot be reopened
    ok 147 - /api/admin/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 1.600042
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 105 cannot be reopened
    ok 148 - /api/admin/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 1.415855
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 149 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 1.681301
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 150 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 1.635565
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
    ok 151 - /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 3.290628
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: retrying an unchanged pre-check-in status does not write
    ok 152 - /api/admin/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 1.385245
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: invalid IDs and status are rejected without reservation writes
    ok 153 - /api/admin/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 6.397502
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing reservation returns 404
    ok 154 - /api/admin/bookings: missing reservation returns 404
      ---
      duration_ms: 1.321939
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent check-in cannot be overwritten
    ok 155 - /api/admin/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 2.368122
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent completion cannot be overwritten
    ok 156 - /api/admin/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 1.579757
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: missing caller cannot write payment state
    ok 157 - legacy payment 101/mark-paid: missing caller cannot write payment state
      ---
      duration_ms: 1.483485
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: fake caller cannot write payment state
    ok 158 - legacy payment 101/mark-paid: fake caller cannot write payment state
      ---
      duration_ms: 1.454976
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Front Desk caller cannot write payment state
    ok 159 - legacy payment 101/mark-paid: Front Desk caller cannot write payment state
      ---
      duration_ms: 1.538595
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Admin caller cannot write payment state
    ok 160 - legacy payment 101/mark-paid: Admin caller cannot write payment state
      ---
      duration_ms: 2.798504
      type: 'test'
      ...
    # Subtest: legacy payment 101: missing caller cannot write payment state
    ok 161 - legacy payment 101: missing caller cannot write payment state
      ---
      duration_ms: 2.243815
      type: 'test'
      ...
    # Subtest: legacy payment 101: fake caller cannot write payment state
    ok 162 - legacy payment 101: fake caller cannot write payment state
      ---
      duration_ms: 1.285522
      type: 'test'
      ...
    # Subtest: legacy payment 101: Front Desk caller cannot write payment state
    ok 163 - legacy payment 101: Front Desk caller cannot write payment state
      ---
      duration_ms: 1.296112
      type: 'test'
      ...
    # Subtest: legacy payment 101: Admin caller cannot write payment state
    ok 164 - legacy payment 101: Admin caller cannot write payment state
      ---
      duration_ms: 1.306184
      type: 'test'
      ...
    # Subtest: UI-77 six overview cards preserve every existing metric ID once
    ok 165 - UI-77 six overview cards preserve every existing metric ID once
      ---
      duration_ms: 0.738917
      type: 'test'
      ...
    # Subtest: UI-77 existing counters and revenue remain intact while daily sources combine
    ok 166 - UI-77 existing counters and revenue remain intact while daily sources combine
      ---
      duration_ms: 1.687149
      type: 'test'
      ...
    # Subtest: UI-77 dashboard responsive grid has three, two, and one columns
    ok 167 - UI-77 dashboard responsive grid has three, two, and one columns
      ---
      duration_ms: 0.184193
      type: 'test'
      ...
    # Subtest: Admin password disclosure begins hidden and preserves signed password API
    ok 168 - Admin password disclosure begins hidden and preserves signed password API
      ---
      duration_ms: 0.724617
      type: 'test'
      ...
    # Subtest: Open, close, reset passwords and prevent collapse during submission
    ok 169 - Open, close, reset passwords and prevent collapse during submission
      ---
      duration_ms: 1.079516
      type: 'test'
      ...
    # Subtest: Admin receipt offers distinct thermal and A4 controls
    ok 170 - Admin receipt offers distinct thermal and A4 controls
      ---
      duration_ms: 0.872177
      type: 'test'
      ...
    # Subtest: A4 print stylesheet names A4 paper and retains thermal CSS
    ok 171 - A4 print stylesheet names A4 paper and retains thermal CSS
      ---
      duration_ms: 0.306232
      type: 'test'
      ...
    # Subtest: printer controls choose a mode and return to normal after preview
    ok 172 - printer controls choose a mode and return to normal after preview
      ---
      duration_ms: 1.291692
      type: 'test'
      ...
    # Subtest: Admin receipt HTML includes the preview container and stylesheet
    ok 173 - Admin receipt HTML includes the preview container and stylesheet
      ---
      duration_ms: 1.156104
      type: 'test'
      ...
    # Subtest: Admin CSS overrides legacy hidden \#thermalReceipt rule
    ok 174 - Admin CSS overrides legacy hidden \#thermalReceipt rule
      ---
      duration_ms: 0.294979
      type: 'test'
      ...
    # Subtest: Admin receipt retains 80mm preview and print layout
    ok 175 - Admin receipt retains 80mm preview and print layout
      ---
      duration_ms: 0.298031
      type: 'test'
      ...
    # Subtest: Admin receipt loader renders content or a visible error
    ok 176 - Admin receipt loader renders content or a visible error
      ---
      duration_ms: 0.259895
      type: 'test'
      ...
    # Subtest: Bar charts hide the misleading single-swatch legend
    ok 177 - Bar charts hide the misleading single-swatch legend
      ---
      duration_ms: 1.681539
      type: 'test'
      ...
    # Subtest: Most-booked accommodation displays whole-number count ticks
    ok 178 - Most-booked accommodation displays whole-number count ticks
      ---
      duration_ms: 1.104175
      type: 'test'
      ...
    # Subtest: UI-81 reports retain both paid-charge figures in one card, not the three removed cards
    ok 179 - UI-81 reports retain both paid-charge figures in one card, not the three removed cards
      ---
      duration_ms: 1.06585
      type: 'test'
      ...
    # Subtest: UI-34 reports retain paid charges, accurate caveat and balanced print layout
    ok 180 - UI-34 reports retain paid charges, accurate caveat and balanced print layout
      ---
      duration_ms: 0.388025
      type: 'test'
      ...
    # Subtest: UI-34 walk-in preview shows full accommodation payment and NO 50% card
    ok 181 - UI-34 walk-in preview shows full accommodation payment and NO 50% card
      ---
      duration_ms: 16.937507
      type: 'test'
      ...
    # Subtest: UI-34 Facebook manual reservation still previews a 50% minimum payment
    ok 182 - UI-34 Facebook manual reservation still previews a 50% minimum payment
      ---
      duration_ms: 1.120921
      type: 'test'
      ...
    # Subtest: UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
    ok 183 - UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
      ---
      duration_ms: 0.403531
      type: 'test'
      ...
    # Subtest: Invalid report dates rejected without any query
    ok 184 - Invalid report dates rejected without any query
      ---
      duration_ms: 2.502085
      type: 'test'
      ...
    # Subtest: Only paid charges are read, using bounded inclusive date range
    ok 185 - Only paid charges are read, using bounded inclusive date range
      ---
      duration_ms: 1.024016
      type: 'test'
      ...
    # Subtest: The report endpoint is signed Admin-only
    ok 186 - The report endpoint is signed Admin-only
      ---
      duration_ms: 0.110195
      type: 'test'
      ...
    # Subtest: October receipt reconciles to ₱5850 after extra-bed overlap
    ok 187 - October receipt reconciles to ₱5850 after extra-bed overlap
      ---
      duration_ms: 0.347493
      type: 'test'
      ...
    # Subtest: Extra-bed not in legacy window is NOT deducted
    ok 188 - Extra-bed not in legacy window is NOT deducted
      ---
      duration_ms: 0.130057
      type: 'test'
      ...
    # Subtest: Paid charges may occur even when booking is outside reservation list
    ok 189 - Paid charges may occur even when booking is outside reservation list
      ---
      duration_ms: 0.105661
      type: 'test'
      ...
    # Subtest: The report makes all financial sources visible as estimates
    ok 190 - The report makes all financial sources visible as estimates
      ---
      duration_ms: 0.251518
      type: 'test'
      ...
    # Subtest: Dated entrance refunds and corrections are returned without guest details
    ok 191 - Dated entrance refunds and corrections are returned without guest details
      ---
      duration_ms: 0.340112
      type: 'test'
      ...
    # Subtest: Separate displayed estimates preserve base and paid-charge overlap; dated refunds reconcile independently
    ok 192 - Separate displayed estimates preserve base and paid-charge overlap; dated refunds reconcile independently
      ---
      duration_ms: 1.453666
      type: 'test'
      ...
    # Subtest: Without verified refund totals the UI must not show net collections
    ok 193 - Without verified refund totals the UI must not show net collections
      ---
      duration_ms: 0.383278
      type: 'test'
      ...
    # Subtest: Global page decorations exist, but Admin Reports hides them when printing
    ok 194 - Global page decorations exist, but Admin Reports hides them when printing
      ---
      duration_ms: 1.157241
      type: 'test'
      ...
    # Subtest: A4 landscape print still displays reports and all nine charts
    ok 195 - A4 landscape print still displays reports and all nine charts
      ---
      duration_ms: 0.306742
      type: 'test'
      ...
    # Subtest: Print CSS section can be located after LF and CRLF checkout
    ok 196 - Print CSS section can be located after LF and CRLF checkout
      ---
      duration_ms: 1.114035
      type: 'test'
      ...
    # Subtest: Report makes estimated collection semantics explicit on screen and print
    ok 197 - Report makes estimated collection semantics explicit on screen and print
      ---
      duration_ms: 0.718179
      type: 'test'
      ...
    # Subtest: Unpaid downpayment is not counted as collected cash
    ok 198 - Unpaid downpayment is not counted as collected cash
      ---
      duration_ms: 1.375154
      type: 'test'
      ...
    # Subtest: Unpaid accommodation price is not counted at check-in
    ok 199 - Unpaid accommodation price is not counted at check-in
      ---
      duration_ms: 0.707631
      type: 'test'
      ...
    # Subtest: Paid accommodation, entrance and separately paid legacy bed are estimates only
    ok 200 - Paid accommodation, entrance and separately paid legacy bed are estimates only
      ---
      duration_ms: 0.680087
      type: 'test'
