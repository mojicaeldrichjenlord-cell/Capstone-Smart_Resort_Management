# Isolated System Regression — testing branch

Source commit: 14fb476a1191f5ee0be1cba60446581c4d6c6a95
Exit code: 0

Discovered ordinary test files: 163
Network isolated (loopback only); real database integration and standalone smoke tools excluded.

---
Summary:
      duration_ms: 0.602128
      type: 'test'
      ...
    1..1614
    # tests 1614
    # suites 0
    # pass 1614
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 6473.506526

Failed subtests (if any):

First 1200 lines of TAP output (full output in workflow artifact):
    TAP version 13
    # Subtest: UI-134B canonical static paths resolve case and spelling on Vercel
    ok 1 - UI-134B canonical static paths resolve case and spelling on Vercel
      ---
      duration_ms: 2.6182
      type: 'test'
      ...
    # Subtest: UI-134B local frontend prefix, backend media and blob previews are preserved
    ok 2 - UI-134B local frontend prefix, backend media and blob previews are preserved
      ---
      duration_ms: 0.859173
      type: 'test'
      ...
    # Subtest: UI-134B spinner clears on load, error, timeout and cached image
    ok 3 - UI-134B spinner clears on load, error, timeout and cached image
      ---
      duration_ms: 1.931987
      type: 'test'
      ...
    # Subtest: UI-134B every manifest path exists with exact case
    ok 4 - UI-134B every manifest path exists with exact case
      ---
      duration_ms: 3.032954
      type: 'test'
      ...
    # Subtest: UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
    ok 5 - UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
      ---
      duration_ms: 0.783679
      type: 'test'
      ...
    # Subtest: accepts valid JPEG, PNG, WebP signatures
    ok 6 - accepts valid JPEG, PNG, WebP signatures
      ---
      duration_ms: 0.85045
      type: 'test'
      ...
    # Subtest: rejects scripts, renamed files and arbitrary bytes
    ok 7 - rejects scripts, renamed files and arbitrary bytes
      ---
      duration_ms: 0.13287
      type: 'test'
      ...
    # Subtest: prevents malformed media identifiers
    ok 8 - prevents malformed media identifiers
      ---
      duration_ms: 0.193141
      type: 'test'
      ...
    # Subtest: enforces bounded photo size
    ok 9 - enforces bounded photo size
      ---
      duration_ms: 0.116715
      type: 'test'
      ...
    # Subtest: UI-140B Admin staff and map actions use shared confirmation before write
    ok 10 - UI-140B Admin staff and map actions use shared confirmation before write
      ---
      duration_ms: 1.665556
      type: 'test'
      ...
    # Subtest: UI-140B confirmation executes callback once, locks controls, and does not replay failures
    ok 11 - UI-140B confirmation executes callback once, locks controls, and does not replay failures
      ---
      duration_ms: 1.453787
      type: 'test'
      ...
    # Subtest: UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
    ok 12 - UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
      ---
      duration_ms: 5.777935
      type: 'test'
      ...
    # Subtest: UI-140B3 active financial and housekeeping actions use the shared confirmation
    ok 13 - UI-140B3 active financial and housekeeping actions use the shared confirmation
      ---
      duration_ms: 6.16025
      type: 'test'
      ...
    # Subtest: Cancel seed confirmation never sends a database-writing request
    ok 14 - Cancel seed confirmation never sends a database-writing request
      ---
      duration_ms: 1.61432
      type: 'test'
      ...
    # Subtest: Confirmed seed makes one request and refreshes inventory
    ok 15 - Confirmed seed makes one request and refreshes inventory
      ---
      duration_ms: 1.09665
      type: 'test'
      ...
    # Subtest: Busy inventory blocks seeding before confirmation or request
    ok 16 - Busy inventory blocks seeding before confirmation or request
      ---
      duration_ms: 0.552281
      type: 'test'
      ...
    # Subtest: allows approved future reservation to be cancelled by Admin
    ok 17 - allows approved future reservation to be cancelled by Admin
      ---
      duration_ms: 1.539327
      type: 'test'
      ...
    # Subtest: rejects cancellation after scheduled check-in time
    ok 18 - rejects cancellation after scheduled check-in time
      ---
      duration_ms: 0.420252
      type: 'test'
      ...
    # Subtest: rejects cancellation exactly at check-in start
    ok 19 - rejects cancellation exactly at check-in start
      ---
      duration_ms: 0.973855
      type: 'test'
      ...
    # Subtest: rejects cancellation of a previously checked-in stay
    ok 20 - rejects cancellation of a previously checked-in stay
      ---
      duration_ms: 0.19913
      type: 'test'
      ...
    # Subtest: rejects cancellation when any accommodation item has invalid schedule
    ok 21 - rejects cancellation when any accommodation item has invalid schedule
      ---
      duration_ms: 0.307112
      type: 'test'
      ...
    # Subtest: rejects cancellation for completed or No-Show records
    ok 22 - rejects cancellation for completed or No-Show records
      ---
      duration_ms: 0.25949
      type: 'test'
      ...
    # Subtest: Admin UI hides cancellation after first check-in and retains No-Show option
    ok 23 - Admin UI hides cancellation after first check-in and retains No-Show option
      ---
      duration_ms: 0.525941
      type: 'test'
      ...
    # Subtest: Booking availability gives different explanations for booked vs ended
    ok 24 - Booking availability gives different explanations for booked vs ended
      ---
      duration_ms: 0.71076
      type: 'test'
      ...
    # Subtest: UI-143B compact styling is scoped to five active Admin pages and screen only
    ok 25 - UI-143B compact styling is scoped to five active Admin pages and screen only
      ---
      duration_ms: 1.901481
      type: 'test'
      ...
    # Subtest: UI-143B retains form controls and existing access boundaries
    ok 26 - UI-143B retains form controls and existing access boundaries
      ---
      duration_ms: 1.726598
      type: 'test'
      ...
    # Subtest: UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
    ok 27 - UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
      ---
      duration_ms: 3.604441
      type: 'test'
      ...
    # Subtest: UI-145 shared donut totals, percentages, exact peso values and reduced motion
    ok 28 - UI-145 shared donut totals, percentages, exact peso values and reduced motion
      ---
      duration_ms: 119.861336
      type: 'test'
      ...
    # Subtest: UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
    ok 29 - UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
      ---
      duration_ms: 2.537032
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: no token denied before DB access
    ok 30 - POST /api/rooms/categories: no token denied before DB access
      ---
      duration_ms: 76.34262
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: fake Admin token denied
    ok 31 - POST /api/rooms/categories: fake Admin token denied
      ---
      duration_ms: 9.915842
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Front Desk token denied
    ok 32 - POST /api/rooms/categories: Front Desk token denied
      ---
      duration_ms: 5.061744
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Customer token denied
    ok 33 - POST /api/rooms/categories: Customer token denied
      ---
      duration_ms: 7.372292
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: valid Admin can reach handler
    ok 34 - POST /api/rooms/categories: valid Admin can reach handler
      ---
      duration_ms: 13.878378
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: no token denied before DB access
    ok 35 - POST /api/rooms/seed-defaults: no token denied before DB access
      ---
      duration_ms: 3.762121
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: fake Admin token denied
    ok 36 - POST /api/rooms/seed-defaults: fake Admin token denied
      ---
      duration_ms: 3.357757
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Front Desk token denied
    ok 37 - POST /api/rooms/seed-defaults: Front Desk token denied
      ---
      duration_ms: 9.609097
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Customer token denied
    ok 38 - POST /api/rooms/seed-defaults: Customer token denied
      ---
      duration_ms: 5.907618
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: valid Admin can reach handler
    ok 39 - POST /api/rooms/seed-defaults: valid Admin can reach handler
      ---
      duration_ms: 4.448683
      type: 'test'
      ...
    # Subtest: POST /api/rooms: no token denied before DB access
    ok 40 - POST /api/rooms: no token denied before DB access
      ---
      duration_ms: 3.224274
      type: 'test'
      ...
    # Subtest: POST /api/rooms: fake Admin token denied
    ok 41 - POST /api/rooms: fake Admin token denied
      ---
      duration_ms: 14.084591
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Front Desk token denied
    ok 42 - POST /api/rooms: Front Desk token denied
      ---
      duration_ms: 9.423875
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Customer token denied
    ok 43 - POST /api/rooms: Customer token denied
      ---
      duration_ms: 4.799646
      type: 'test'
      ...
    # Subtest: POST /api/rooms: valid Admin can reach handler
    ok 44 - POST /api/rooms: valid Admin can reach handler
      ---
      duration_ms: 3.691474
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: no token denied before DB access
    ok 45 - PUT /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 2.529259
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: fake Admin token denied
    ok 46 - PUT /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 6.467518
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Front Desk token denied
    ok 47 - PUT /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 4.786306
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Customer token denied
    ok 48 - PUT /api/rooms/7: Customer token denied
      ---
      duration_ms: 6.063244
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: valid Admin can reach handler
    ok 49 - PUT /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 2.619626
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: no token denied before DB access
    ok 50 - DELETE /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 4.770622
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: fake Admin token denied
    ok 51 - DELETE /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 3.307952
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Front Desk token denied
    ok 52 - DELETE /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 2.801623
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Customer token denied
    ok 53 - DELETE /api/rooms/7: Customer token denied
      ---
      duration_ms: 5.616486
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: valid Admin can reach handler
    ok 54 - DELETE /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 4.095728
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: no token denied before DB access
    ok 55 - POST /api/map-markers: no token denied before DB access
      ---
      duration_ms: 5.018939
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: fake Admin token denied
    ok 56 - POST /api/map-markers: fake Admin token denied
      ---
      duration_ms: 2.79345
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Front Desk token denied
    ok 57 - POST /api/map-markers: Front Desk token denied
      ---
      duration_ms: 2.006656
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Customer token denied
    ok 58 - POST /api/map-markers: Customer token denied
      ---
      duration_ms: 2.998261
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: valid Admin can reach handler
    ok 59 - POST /api/map-markers: valid Admin can reach handler
      ---
      duration_ms: 3.995005
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: no token denied before DB access
    ok 60 - PUT /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 1.669995
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: fake Admin token denied
    ok 61 - PUT /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 1.537013
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Front Desk token denied
    ok 62 - PUT /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 1.470402
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Customer token denied
    ok 63 - PUT /api/map-markers/7: Customer token denied
      ---
      duration_ms: 1.391622
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: valid Admin can reach handler
    ok 64 - PUT /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 1.525346
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: no token denied before DB access
    ok 65 - DELETE /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 1.54806
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: fake Admin token denied
    ok 66 - DELETE /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 1.841575
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Front Desk token denied
    ok 67 - DELETE /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 2.019375
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Customer token denied
    ok 68 - DELETE /api/map-markers/7: Customer token denied
      ---
      duration_ms: 2.379502
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: valid Admin can reach handler
    ok 69 - DELETE /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 2.440655
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/categories
    ok 70 - Public browsing stays read-only: GET /api/rooms/categories
      ---
      duration_ms: 2.090714
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms
    ok 71 - Public browsing stays read-only: GET /api/rooms
      ---
      duration_ms: 1.385263
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/available
    ok 72 - Public browsing stays read-only: GET /api/rooms/available
      ---
      duration_ms: 1.31104
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/7
    ok 73 - Public browsing stays read-only: GET /api/rooms/7
      ---
      duration_ms: 1.381366
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/map-markers
    ok 74 - Public browsing stays read-only: GET /api/map-markers
      ---
      duration_ms: 1.650846
      type: 'test'
      ...
    # Subtest: Admin token cannot bypass current Front Desk database role
    ok 75 - Admin token cannot bypass current Front Desk database role
      ---
      duration_ms: 3.556239
      type: 'test'
      ...
    # Subtest: Disabled Admin token cannot modify Map Editor data
    ok 76 - Disabled Admin token cannot modify Map Editor data
      ---
      duration_ms: 3.687267
      type: 'test'
      ...
    # Subtest: Unverified Admin token cannot change accommodation prices
    ok 77 - Unverified Admin token cannot change accommodation prices
      ---
      duration_ms: 2.740941
      type: 'test'
      ...
    # Subtest: Admin Accommodation UI sends bearer token on mutations
    ok 78 - Admin Accommodation UI sends bearer token on mutations
      ---
      duration_ms: 1.632558
      type: 'test'
      ...
    # Subtest: Admin Map Editor UI sends bearer token on mutations
    ok 79 - Admin Map Editor UI sends bearer token on mutations
      ---
      duration_ms: 1.075252
      type: 'test'
      ...
    # Subtest: UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
    ok 80 - UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
      ---
      duration_ms: 1.978934
      type: 'test'
      ...
    # Subtest: UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
    ok 81 - UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
      ---
      duration_ms: 1.516622
      type: 'test'
      ...
    # Subtest: UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
    ok 82 - UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
      ---
      duration_ms: 1.354557
      type: 'test'
      ...
    # Subtest: UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
    ok 83 - UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
      ---
      duration_ms: 0.364163
      type: 'test'
      ...
    # Subtest: UI-134E all seven active Admin pages use scoped loading helper and valid scripts
    ok 84 - UI-134E all seven active Admin pages use scoped loading helper and valid scripts
      ---
      duration_ms: 4.859177
      type: 'test'
      ...
    # Subtest: map and marker layer use the same scrollable mobile viewport
    ok 85 - map and marker layer use the same scrollable mobile viewport
      ---
      duration_ms: 0.78341
      type: 'test'
      ...
    # Subtest: mobile screen scrolls enlarged map horizontally instead of shrinking markers
    ok 86 - mobile screen scrolls enlarged map horizontally instead of shrinking markers
      ---
      duration_ms: 0.268258
      type: 'test'
      ...
    # Subtest: existing percentage calculation remains correct when canvas scrolls
    ok 87 - existing percentage calculation remains correct when canvas scrolls
      ---
      duration_ms: 0.923001
      type: 'test'
      ...
    # Subtest: UI-148 Manage Map is collapsed by default, retains controls and visible status
    ok 88 - UI-148 Manage Map is collapsed by default, retains controls and visible status
      ---
      duration_ms: 1.188875
      type: 'test'
      ...
    # Subtest: UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
    ok 89 - UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
      ---
      duration_ms: 0.447159
      type: 'test'
      ...
    # Subtest: UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
    ok 90 - UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
      ---
      duration_ms: 1.180312
      type: 'test'
      ...
    # Subtest: UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
    ok 91 - UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
      ---
      duration_ms: 0.854978
      type: 'test'
      ...
    # Subtest: UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
    ok 92 - UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
      ---
      duration_ms: 0.150117
      type: 'test'
      ...
    # Subtest: UI-148C coordinate inputs and list labels are removed; movement remains available
    ok 93 - UI-148C coordinate inputs and list labels are removed; movement remains available
      ---
      duration_ms: 0.438145
      type: 'test'
      ...
    # Subtest: UI-148C marker movement clamps values, obeys locks and preserves non-position edits
    ok 94 - UI-148C marker movement clamps values, obeys locks and preserves non-position edits
      ---
      duration_ms: 0.899275
      type: 'test'
      ...
    # Subtest: QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
    ok 95 - QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
      ---
      duration_ms: 7.388636
      type: 'test'
      ...
    # Subtest: all Admin navbar pages load mobile navigation and a valid favicon path
    ok 96 - all Admin navbar pages load mobile navigation and a valid favicon path
      ---
      duration_ms: 2.090424
      type: 'test'
      ...
    # Subtest: responsive CSS makes the mobile toggle and open menu visible
    ok 97 - responsive CSS makes the mobile toggle and open menu visible
      ---
      duration_ms: 0.295239
      type: 'test'
      ...
    # Subtest: mobile menu supports open, Escape, link selection and desktop reset
    ok 98 - mobile menu supports open, Escape, link selection and desktop reset
      ---
      duration_ms: 1.656254
      type: 'test'
      ...
    # Subtest: Seven Admin-only pages load the same theme last and opt in via body class
    ok 99 - Seven Admin-only pages load the same theme last and opt in via body class
      ---
      duration_ms: 1.985013
      type: 'test'
      ...
    # Subtest: Shared Front Desk pages and Admin redirects are not visually modified
    ok 100 - Shared Front Desk pages and Admin redirects are not visually modified
      ---
      duration_ms: 1.580279
      type: 'test'
      ...
    # Subtest: Muted Admin palette uses Manager navy/teal colors and neutral cards
    ok 101 - Muted Admin palette uses Manager navy/teal colors and neutral cards
      ---
      duration_ms: 0.309981
      type: 'test'
      ...
    # Subtest: Screen-only, scoped stylesheet never changes printed reports or booking logic
    ok 102 - Screen-only, scoped stylesheet never changes printed reports or booking logic
      ---
      duration_ms: 0.353496
      type: 'test'
      ...
    # Subtest: Theme does not remove Admin operational and financial controls
    ok 103 - Theme does not remove Admin operational and financial controls
      ---
      duration_ms: 0.440058
      type: 'test'
      ...
    # Subtest: /api/bookings: missing token cannot cancel
    ok 104 - /api/bookings: missing token cannot cancel
      ---
      duration_ms: 75.223022
      type: 'test'
      ...
    # Subtest: /api/bookings: fake token cannot cancel
    ok 105 - /api/bookings: fake token cannot cancel
      ---
      duration_ms: 12.769124
      type: 'test'
      ...
    # Subtest: /api/bookings: Front Desk token cannot cancel
    ok 106 - /api/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 6.621431
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current frontdesk role
    ok 107 - /api/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 6.458534
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current staff role
    ok 108 - /api/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 7.229875
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current manager role
    ok 109 - /api/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 4.949684
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current owner role
    ok 110 - /api/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 8.154068
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current housekeeping role
    ok 111 - /api/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 2.971731
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current customer role
    ok 112 - /api/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 5.760635
      type: 'test'
      ...
    # Subtest: /api/bookings: disabled Admin is blocked
    ok 113 - /api/bookings: disabled Admin is blocked
      ---
      duration_ms: 3.611643
      type: 'test'
      ...
    # Subtest: /api/bookings: unverified Admin is blocked
    ok 114 - /api/bookings: unverified Admin is blocked
      ---
      duration_ms: 13.803925
      type: 'test'
      ...
    # Subtest: /api/bookings: direct completion is blocked before reading a reservation
    ok 115 - /api/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 9.369764
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to pending
    ok 116 - /api/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 2.651355
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to approved
    ok 117 - /api/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 2.205709
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to rejected
    ok 118 - /api/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 7.796195
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to cancelled
    ok 119 - /api/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 3.748691
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 103 cannot be reopened
    ok 120 - /api/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 4.372748
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 104 cannot be reopened
    ok 121 - /api/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 2.706418
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 105 cannot be reopened
    ok 122 - /api/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 1.720742
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 123 - /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 90.941673
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 124 - /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 3.138114
      type: 'test'
      ...
    # Subtest: /api/bookings: expired or missing cancellation schedule cannot change reservation
    ok 125 - /api/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 3.773468
      type: 'test'
      ...
    # Subtest: /api/bookings: retrying an unchanged pre-check-in status does not write
    ok 126 - /api/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 1.904571
      type: 'test'
      ...
    # Subtest: /api/bookings: invalid IDs and status are rejected without reservation writes
    ok 127 - /api/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 7.477722
      type: 'test'
      ...
    # Subtest: /api/bookings: missing reservation returns 404
    ok 128 - /api/bookings: missing reservation returns 404
      ---
      duration_ms: 1.845612
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent check-in cannot be overwritten
    ok 129 - /api/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 2.480486
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent completion cannot be overwritten
    ok 130 - /api/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 2.188262
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing token cannot cancel
    ok 131 - /api/admin/bookings: missing token cannot cancel
      ---
      duration_ms: 1.941126
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: fake token cannot cancel
    ok 132 - /api/admin/bookings: fake token cannot cancel
      ---
      duration_ms: 2.381795
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: Front Desk token cannot cancel
    ok 133 - /api/admin/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 2.083633
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current frontdesk role
    ok 134 - /api/admin/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 1.593549
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current staff role
    ok 135 - /api/admin/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 1.928728
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current manager role
    ok 136 - /api/admin/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 1.619408
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current owner role
    ok 137 - /api/admin/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 1.608241
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current housekeeping role
    ok 138 - /api/admin/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 1.793953
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current customer role
    ok 139 - /api/admin/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 1.84392
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: disabled Admin is blocked
    ok 140 - /api/admin/bookings: disabled Admin is blocked
      ---
      duration_ms: 2.171126
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: unverified Admin is blocked
    ok 141 - /api/admin/bookings: unverified Admin is blocked
      ---
      duration_ms: 1.9175
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: direct completion is blocked before reading a reservation
    ok 142 - /api/admin/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 1.990272
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to pending
    ok 143 - /api/admin/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 1.90394
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to approved
    ok 144 - /api/admin/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 5.364664
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to rejected
    ok 145 - /api/admin/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 2.645867
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to cancelled
    ok 146 - /api/admin/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 1.704367
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 103 cannot be reopened
    ok 147 - /api/admin/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 1.692229
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 104 cannot be reopened
    ok 148 - /api/admin/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 1.669535
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 105 cannot be reopened
    ok 149 - /api/admin/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 1.630395
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 150 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 2.082661
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 151 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 1.962459
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
    ok 152 - /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 3.37303
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: retrying an unchanged pre-check-in status does not write
    ok 153 - /api/admin/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 1.712199
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: invalid IDs and status are rejected without reservation writes
    ok 154 - /api/admin/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 7.108661
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing reservation returns 404
    ok 155 - /api/admin/bookings: missing reservation returns 404
      ---
      duration_ms: 2.084183
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent check-in cannot be overwritten
    ok 156 - /api/admin/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 2.017592
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent completion cannot be overwritten
    ok 157 - /api/admin/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 2.209725
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: missing caller cannot write payment state
    ok 158 - legacy payment 101/mark-paid: missing caller cannot write payment state
      ---
      duration_ms: 1.564135
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: fake caller cannot write payment state
    ok 159 - legacy payment 101/mark-paid: fake caller cannot write payment state
      ---
      duration_ms: 1.560348
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Front Desk caller cannot write payment state
    ok 160 - legacy payment 101/mark-paid: Front Desk caller cannot write payment state
      ---
      duration_ms: 1.585507
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Admin caller cannot write payment state
    ok 161 - legacy payment 101/mark-paid: Admin caller cannot write payment state
      ---
      duration_ms: 2.020427
      type: 'test'
      ...
    # Subtest: legacy payment 101: missing caller cannot write payment state
    ok 162 - legacy payment 101: missing caller cannot write payment state
      ---
      duration_ms: 3.140087
      type: 'test'
      ...
    # Subtest: legacy payment 101: fake caller cannot write payment state
    ok 163 - legacy payment 101: fake caller cannot write payment state
      ---
      duration_ms: 1.375398
      type: 'test'
      ...
    # Subtest: legacy payment 101: Front Desk caller cannot write payment state
    ok 164 - legacy payment 101: Front Desk caller cannot write payment state
      ---
      duration_ms: 1.331581
      type: 'test'
      ...
    # Subtest: legacy payment 101: Admin caller cannot write payment state
    ok 165 - legacy payment 101: Admin caller cannot write payment state
      ---
      duration_ms: 1.377632
      type: 'test'
      ...
    # Subtest: UI-77 six overview cards preserve every existing metric ID once
    ok 166 - UI-77 six overview cards preserve every existing metric ID once
      ---
      duration_ms: 1.071957
      type: 'test'
      ...
    # Subtest: UI-77 existing counters and revenue remain intact while daily sources combine
    ok 167 - UI-77 existing counters and revenue remain intact while daily sources combine
      ---
      duration_ms: 2.783205
      type: 'test'
      ...
    # Subtest: UI-77 dashboard responsive grid has three, two, and one columns
    ok 168 - UI-77 dashboard responsive grid has three, two, and one columns
      ---
      duration_ms: 0.253425
      type: 'test'
      ...
    # Subtest: Admin password disclosure begins hidden and preserves signed password API
    ok 169 - Admin password disclosure begins hidden and preserves signed password API
      ---
      duration_ms: 1.164337
      type: 'test'
      ...
    # Subtest: Open, close, reset passwords and prevent collapse during submission
    ok 170 - Open, close, reset passwords and prevent collapse during submission
      ---
      duration_ms: 1.632388
      type: 'test'
      ...
    # Subtest: Admin receipt offers distinct thermal and A4 controls
    ok 171 - Admin receipt offers distinct thermal and A4 controls
      ---
      duration_ms: 0.933888
      type: 'test'
      ...
    # Subtest: A4 print stylesheet names A4 paper and retains thermal CSS
    ok 172 - A4 print stylesheet names A4 paper and retains thermal CSS
      ---
      duration_ms: 0.32904
      type: 'test'
      ...
    # Subtest: printer controls choose a mode and return to normal after preview
    ok 173 - printer controls choose a mode and return to normal after preview
      ---
      duration_ms: 1.428689
      type: 'test'
      ...
    # Subtest: Admin receipt HTML includes the preview container and stylesheet
    ok 174 - Admin receipt HTML includes the preview container and stylesheet
      ---
      duration_ms: 1.122374
      type: 'test'
      ...
    # Subtest: Admin CSS overrides legacy hidden \#thermalReceipt rule
    ok 175 - Admin CSS overrides legacy hidden \#thermalReceipt rule
      ---
      duration_ms: 0.270761
      type: 'test'
      ...
    # Subtest: Admin receipt retains 80mm preview and print layout
    ok 176 - Admin receipt retains 80mm preview and print layout
      ---
      duration_ms: 0.276109
      type: 'test'
      ...
    # Subtest: Admin receipt loader renders content or a visible error
    ok 177 - Admin receipt loader renders content or a visible error
      ---
      duration_ms: 0.246364
      type: 'test'
      ...
    # Subtest: Bar charts hide the misleading single-swatch legend
    ok 178 - Bar charts hide the misleading single-swatch legend
      ---
      duration_ms: 2.085696
      type: 'test'
      ...
    # Subtest: Most-booked accommodation displays whole-number count ticks
    ok 179 - Most-booked accommodation displays whole-number count ticks
      ---
      duration_ms: 1.092168
      type: 'test'
      ...
    # Subtest: UI-81 reports retain both paid-charge figures in one card, not the three removed cards
    ok 180 - UI-81 reports retain both paid-charge figures in one card, not the three removed cards
      ---
      duration_ms: 1.152149
      type: 'test'
      ...
    # Subtest: UI-34 reports retain paid charges, accurate caveat and balanced print layout
    ok 181 - UI-34 reports retain paid charges, accurate caveat and balanced print layout
      ---
      duration_ms: 0.371354
      type: 'test'
      ...
    # Subtest: UI-34 walk-in preview shows full accommodation payment and NO 50% card
    ok 182 - UI-34 walk-in preview shows full accommodation payment and NO 50% card
      ---
      duration_ms: 17.748914
      type: 'test'
      ...
    # Subtest: UI-34 Facebook manual reservation still previews a 50% minimum payment
    ok 183 - UI-34 Facebook manual reservation still previews a 50% minimum payment
      ---
      duration_ms: 1.434738
      type: 'test'
      ...
    # Subtest: UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
    ok 184 - UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
      ---
      duration_ms: 0.417283
      type: 'test'
      ...
    # Subtest: Invalid report dates rejected without any query
    ok 185 - Invalid report dates rejected without any query
      ---
      duration_ms: 2.103773
      type: 'test'
      ...
    # Subtest: Only paid charges are read, using bounded inclusive date range
    ok 186 - Only paid charges are read, using bounded inclusive date range
      ---
      duration_ms: 1.283979
      type: 'test'
      ...
    # Subtest: The report endpoint is signed Admin-only
    ok 187 - The report endpoint is signed Admin-only
      ---
      duration_ms: 0.213864
      type: 'test'
      ...
    # Subtest: October receipt reconciles to ₱5850 after extra-bed overlap
    ok 188 - October receipt reconciles to ₱5850 after extra-bed overlap
      ---
      duration_ms: 0.432777
      type: 'test'
      ...
    # Subtest: Extra-bed not in legacy window is NOT deducted
    ok 189 - Extra-bed not in legacy window is NOT deducted
      ---
      duration_ms: 0.175746
      type: 'test'
      ...
    # Subtest: Paid charges may occur even when booking is outside reservation list
    ok 190 - Paid charges may occur even when booking is outside reservation list
      ---
      duration_ms: 0.134755
      type: 'test'
      ...
    # Subtest: The report makes all financial sources visible as estimates
    ok 191 - The report makes all financial sources visible as estimates
      ---
      duration_ms: 0.301438
      type: 'test'
      ...
    # Subtest: Dated entrance refunds and corrections are returned without guest details
    ok 192 - Dated entrance refunds and corrections are returned without guest details
      ---
      duration_ms: 0.382391
      type: 'test'
      ...
    # Subtest: Separate displayed estimates preserve base and paid-charge overlap; dated refunds reconcile independently
    ok 193 - Separate displayed estimates preserve base and paid-charge overlap; dated refunds reconcile independently
      ---
      duration_ms: 1.585687
      type: 'test'
      ...
    # Subtest: Without verified refund totals the UI must not show net collections
    ok 194 - Without verified refund totals the UI must not show net collections
      ---
      duration_ms: 0.417194
      type: 'test'
      ...
    # Subtest: Global page decorations exist, but Admin Reports hides them when printing
    ok 195 - Global page decorations exist, but Admin Reports hides them when printing
      ---
      duration_ms: 1.442159
      type: 'test'
      ...
    # Subtest: A4 landscape print still displays reports and all nine charts
    ok 196 - A4 landscape print still displays reports and all nine charts
      ---
      duration_ms: 0.335279
      type: 'test'
      ...
    # Subtest: Print CSS section can be located after LF and CRLF checkout
    ok 197 - Print CSS section can be located after LF and CRLF checkout
      ---
      duration_ms: 1.661422
      type: 'test'
      ...
    # Subtest: Report makes estimated collection semantics explicit on screen and print
    ok 198 - Report makes estimated collection semantics explicit on screen and print
      ---
      duration_ms: 0.787285
      type: 'test'
      ...
    # Subtest: Unpaid downpayment is not counted as collected cash
    ok 199 - Unpaid downpayment is not counted as collected cash
      ---
      duration_ms: 1.585737
      type: 'test'
      ...
    # Subtest: Unpaid accommodation price is not counted at check-in
    ok 200 - Unpaid accommodation price is not counted at check-in
      ---
      duration_ms: 0.577537
      type: 'test'
