# Isolated System Regression — testing branch

Source commit: faea8bd1065745498965c5fa340eb4f3f5b2d1ed
Exit code: 0

Discovered ordinary test files: 163
Network isolated (loopback only); real database integration and standalone smoke tools excluded.

---
Summary:
      duration_ms: 0.754474
      type: 'test'
      ...
    1..1623
    # tests 1623
    # suites 0
    # pass 1623
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 8433.085433

Failed subtests (if any):

First 1200 lines of TAP output (full output in workflow artifact):
    TAP version 13
    # Subtest: UI-134B canonical static paths resolve case and spelling on Vercel
    ok 1 - UI-134B canonical static paths resolve case and spelling on Vercel
      ---
      duration_ms: 3.790033
      type: 'test'
      ...
    # Subtest: UI-134B local frontend prefix, backend media and blob previews are preserved
    ok 2 - UI-134B local frontend prefix, backend media and blob previews are preserved
      ---
      duration_ms: 1.290699
      type: 'test'
      ...
    # Subtest: UI-134B spinner clears on load, error, timeout and cached image
    ok 3 - UI-134B spinner clears on load, error, timeout and cached image
      ---
      duration_ms: 3.096022
      type: 'test'
      ...
    # Subtest: UI-134B every manifest path exists with exact case
    ok 4 - UI-134B every manifest path exists with exact case
      ---
      duration_ms: 6.03509
      type: 'test'
      ...
    # Subtest: UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
    ok 5 - UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
      ---
      duration_ms: 1.615498
      type: 'test'
      ...
    # Subtest: accepts valid JPEG, PNG, WebP signatures
    ok 6 - accepts valid JPEG, PNG, WebP signatures
      ---
      duration_ms: 1.197344
      type: 'test'
      ...
    # Subtest: rejects scripts, renamed files and arbitrary bytes
    ok 7 - rejects scripts, renamed files and arbitrary bytes
      ---
      duration_ms: 0.182903
      type: 'test'
      ...
    # Subtest: prevents malformed media identifiers
    ok 8 - prevents malformed media identifiers
      ---
      duration_ms: 0.283111
      type: 'test'
      ...
    # Subtest: enforces bounded photo size
    ok 9 - enforces bounded photo size
      ---
      duration_ms: 0.139852
      type: 'test'
      ...
    # Subtest: UI-140B Admin staff and map actions use shared confirmation before write
    ok 10 - UI-140B Admin staff and map actions use shared confirmation before write
      ---
      duration_ms: 3.176103
      type: 'test'
      ...
    # Subtest: UI-140B confirmation executes callback once, locks controls, and does not replay failures
    ok 11 - UI-140B confirmation executes callback once, locks controls, and does not replay failures
      ---
      duration_ms: 4.062644
      type: 'test'
      ...
    # Subtest: UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
    ok 12 - UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
      ---
      duration_ms: 7.539209
      type: 'test'
      ...
    # Subtest: UI-140B3 active financial and housekeeping actions use the shared confirmation
    ok 13 - UI-140B3 active financial and housekeeping actions use the shared confirmation
      ---
      duration_ms: 11.714102
      type: 'test'
      ...
    # Subtest: UI156C3 removed seed UI while accommodation deletion still requires confirmation
    ok 14 - UI156C3 removed seed UI while accommodation deletion still requires confirmation
      ---
      duration_ms: 0.712466
      type: 'test'
      ...
    # Subtest: UI156C3 normal Admin UI exposes no seed button or browser write action
    ok 15 - UI156C3 normal Admin UI exposes no seed button or browser write action
      ---
      duration_ms: 2.077042
      type: 'test'
      ...
    # Subtest: UI156C3 seeding is denied by default and blocked on production even with opt-in
    ok 16 - UI156C3 seeding is denied by default and blocked on production even with opt-in
      ---
      duration_ms: 0.437781
      type: 'test'
      ...
    # Subtest: UI156C3 only explicitly enabled designated test schema can seed
    ok 17 - UI156C3 only explicitly enabled designated test schema can seed
      ---
      duration_ms: 0.181681
      type: 'test'
      ...
    # Subtest: allows approved future reservation to be cancelled by Admin
    ok 18 - allows approved future reservation to be cancelled by Admin
      ---
      duration_ms: 2.330748
      type: 'test'
      ...
    # Subtest: rejects cancellation after scheduled check-in time
    ok 19 - rejects cancellation after scheduled check-in time
      ---
      duration_ms: 0.684392
      type: 'test'
      ...
    # Subtest: rejects cancellation exactly at check-in start
    ok 20 - rejects cancellation exactly at check-in start
      ---
      duration_ms: 1.36088
      type: 'test'
      ...
    # Subtest: rejects cancellation of a previously checked-in stay
    ok 21 - rejects cancellation of a previously checked-in stay
      ---
      duration_ms: 2.156501
      type: 'test'
      ...
    # Subtest: rejects cancellation when any accommodation item has invalid schedule
    ok 22 - rejects cancellation when any accommodation item has invalid schedule
      ---
      duration_ms: 0.490228
      type: 'test'
      ...
    # Subtest: rejects cancellation for completed or No-Show records
    ok 23 - rejects cancellation for completed or No-Show records
      ---
      duration_ms: 0.350026
      type: 'test'
      ...
    # Subtest: Admin UI hides cancellation after first check-in and retains No-Show option
    ok 24 - Admin UI hides cancellation after first check-in and retains No-Show option
      ---
      duration_ms: 0.730449
      type: 'test'
      ...
    # Subtest: Booking availability gives different explanations for booked vs ended
    ok 25 - Booking availability gives different explanations for booked vs ended
      ---
      duration_ms: 0.962985
      type: 'test'
      ...
    # Subtest: UI-143B compact styling is scoped to five active Admin pages and screen only
    ok 26 - UI-143B compact styling is scoped to five active Admin pages and screen only
      ---
      duration_ms: 2.120834
      type: 'test'
      ...
    # Subtest: UI-143B retains form controls and existing access boundaries
    ok 27 - UI-143B retains form controls and existing access boundaries
      ---
      duration_ms: 2.385731
      type: 'test'
      ...
    # Subtest: UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
    ok 28 - UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
      ---
      duration_ms: 5.839193
      type: 'test'
      ...
    # Subtest: UI-145 shared donut totals, percentages, exact peso values and reduced motion
    ok 29 - UI-145 shared donut totals, percentages, exact peso values and reduced motion
      ---
      duration_ms: 36.243171
      type: 'test'
      ...
    # Subtest: UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
    ok 30 - UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
      ---
      duration_ms: 2.553007
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: no token denied before DB access
    ok 31 - POST /api/rooms/categories: no token denied before DB access
      ---
      duration_ms: 111.98842
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: fake Admin token denied
    ok 32 - POST /api/rooms/categories: fake Admin token denied
      ---
      duration_ms: 17.834712
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Front Desk token denied
    ok 33 - POST /api/rooms/categories: Front Desk token denied
      ---
      duration_ms: 8.599255
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Customer token denied
    ok 34 - POST /api/rooms/categories: Customer token denied
      ---
      duration_ms: 12.675504
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: valid Admin can reach handler
    ok 35 - POST /api/rooms/categories: valid Admin can reach handler
      ---
      duration_ms: 8.421973
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: no token denied before DB access
    ok 36 - POST /api/rooms/seed-defaults: no token denied before DB access
      ---
      duration_ms: 5.717094
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: fake Admin token denied
    ok 37 - POST /api/rooms/seed-defaults: fake Admin token denied
      ---
      duration_ms: 4.687535
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Front Desk token denied
    ok 38 - POST /api/rooms/seed-defaults: Front Desk token denied
      ---
      duration_ms: 10.526387
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Customer token denied
    ok 39 - POST /api/rooms/seed-defaults: Customer token denied
      ---
      duration_ms: 9.727249
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: valid Admin can reach handler
    ok 40 - POST /api/rooms/seed-defaults: valid Admin can reach handler
      ---
      duration_ms: 8.221939
      type: 'test'
      ...
    # Subtest: POST /api/rooms: no token denied before DB access
    ok 41 - POST /api/rooms: no token denied before DB access
      ---
      duration_ms: 8.829236
      type: 'test'
      ...
    # Subtest: POST /api/rooms: fake Admin token denied
    ok 42 - POST /api/rooms: fake Admin token denied
      ---
      duration_ms: 19.929849
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Front Desk token denied
    ok 43 - POST /api/rooms: Front Desk token denied
      ---
      duration_ms: 6.876296
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Customer token denied
    ok 44 - POST /api/rooms: Customer token denied
      ---
      duration_ms: 6.692121
      type: 'test'
      ...
    # Subtest: POST /api/rooms: valid Admin can reach handler
    ok 45 - POST /api/rooms: valid Admin can reach handler
      ---
      duration_ms: 12.026879
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: no token denied before DB access
    ok 46 - PUT /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 4.122877
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: fake Admin token denied
    ok 47 - PUT /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 7.266267
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Front Desk token denied
    ok 48 - PUT /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 3.189825
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Customer token denied
    ok 49 - PUT /api/rooms/7: Customer token denied
      ---
      duration_ms: 2.83861
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: valid Admin can reach handler
    ok 50 - PUT /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 2.815539
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: no token denied before DB access
    ok 51 - DELETE /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 4.613446
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: fake Admin token denied
    ok 52 - DELETE /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 3.697659
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Front Desk token denied
    ok 53 - DELETE /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 3.971142
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Customer token denied
    ok 54 - DELETE /api/rooms/7: Customer token denied
      ---
      duration_ms: 4.960554
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: valid Admin can reach handler
    ok 55 - DELETE /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 4.477251
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: no token denied before DB access
    ok 56 - POST /api/map-markers: no token denied before DB access
      ---
      duration_ms: 4.615011
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: fake Admin token denied
    ok 57 - POST /api/map-markers: fake Admin token denied
      ---
      duration_ms: 3.040969
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Front Desk token denied
    ok 58 - POST /api/map-markers: Front Desk token denied
      ---
      duration_ms: 2.842557
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Customer token denied
    ok 59 - POST /api/map-markers: Customer token denied
      ---
      duration_ms: 4.603708
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: valid Admin can reach handler
    ok 60 - POST /api/map-markers: valid Admin can reach handler
      ---
      duration_ms: 4.084414
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: no token denied before DB access
    ok 61 - PUT /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 2.552924
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: fake Admin token denied
    ok 62 - PUT /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 2.724536
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Front Desk token denied
    ok 63 - PUT /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 2.889696
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Customer token denied
    ok 64 - PUT /api/map-markers/7: Customer token denied
      ---
      duration_ms: 2.975837
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: valid Admin can reach handler
    ok 65 - PUT /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 3.395693
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: no token denied before DB access
    ok 66 - DELETE /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 3.065965
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: fake Admin token denied
    ok 67 - DELETE /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 3.335541
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Front Desk token denied
    ok 68 - DELETE /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 5.582131
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Customer token denied
    ok 69 - DELETE /api/map-markers/7: Customer token denied
      ---
      duration_ms: 4.488201
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: valid Admin can reach handler
    ok 70 - DELETE /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 4.628423
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/categories
    ok 71 - Public browsing stays read-only: GET /api/rooms/categories
      ---
      duration_ms: 3.646333
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms
    ok 72 - Public browsing stays read-only: GET /api/rooms
      ---
      duration_ms: 2.931063
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/available
    ok 73 - Public browsing stays read-only: GET /api/rooms/available
      ---
      duration_ms: 1.699274
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/7
    ok 74 - Public browsing stays read-only: GET /api/rooms/7
      ---
      duration_ms: 2.462454
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/map-markers
    ok 75 - Public browsing stays read-only: GET /api/map-markers
      ---
      duration_ms: 2.576368
      type: 'test'
      ...
    # Subtest: Admin token cannot bypass current Front Desk database role
    ok 76 - Admin token cannot bypass current Front Desk database role
      ---
      duration_ms: 11.519288
      type: 'test'
      ...
    # Subtest: Disabled Admin token cannot modify Map Editor data
    ok 77 - Disabled Admin token cannot modify Map Editor data
      ---
      duration_ms: 4.032417
      type: 'test'
      ...
    # Subtest: Unverified Admin token cannot change accommodation prices
    ok 78 - Unverified Admin token cannot change accommodation prices
      ---
      duration_ms: 2.987118
      type: 'test'
      ...
    # Subtest: Admin Accommodation UI sends bearer token on mutations
    ok 79 - Admin Accommodation UI sends bearer token on mutations
      ---
      duration_ms: 5.664295
      type: 'test'
      ...
    # Subtest: Admin Map Editor UI sends bearer token on mutations
    ok 80 - Admin Map Editor UI sends bearer token on mutations
      ---
      duration_ms: 1.195721
      type: 'test'
      ...
    # Subtest: Seed route permits only signed Admin with explicit test opt-in, never defaultdb
    ok 81 - Seed route permits only signed Admin with explicit test opt-in, never defaultdb
      ---
      duration_ms: 18.804089
      type: 'test'
      ...
    # Subtest: UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
    ok 82 - UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
      ---
      duration_ms: 3.499418
      type: 'test'
      ...
    # Subtest: UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
    ok 83 - UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
      ---
      duration_ms: 2.870189
      type: 'test'
      ...
    # Subtest: UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
    ok 84 - UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
      ---
      duration_ms: 1.349449
      type: 'test'
      ...
    # Subtest: UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
    ok 85 - UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
      ---
      duration_ms: 0.541655
      type: 'test'
      ...
    # Subtest: UI-134E all seven active Admin pages use scoped loading helper and valid scripts
    ok 86 - UI-134E all seven active Admin pages use scoped loading helper and valid scripts
      ---
      duration_ms: 6.964922
      type: 'test'
      ...
    # Subtest: map and marker layer use the same scrollable mobile viewport
    ok 87 - map and marker layer use the same scrollable mobile viewport
      ---
      duration_ms: 1.012347
      type: 'test'
      ...
    # Subtest: mobile screen scrolls enlarged map horizontally instead of shrinking markers
    ok 88 - mobile screen scrolls enlarged map horizontally instead of shrinking markers
      ---
      duration_ms: 0.310713
      type: 'test'
      ...
    # Subtest: existing percentage calculation remains correct when canvas scrolls
    ok 89 - existing percentage calculation remains correct when canvas scrolls
      ---
      duration_ms: 1.219545
      type: 'test'
      ...
    # Subtest: UI-148 Manage Map is collapsed by default, retains controls and visible status
    ok 90 - UI-148 Manage Map is collapsed by default, retains controls and visible status
      ---
      duration_ms: 1.687282
      type: 'test'
      ...
    # Subtest: UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
    ok 91 - UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
      ---
      duration_ms: 0.633377
      type: 'test'
      ...
    # Subtest: UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
    ok 92 - UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
      ---
      duration_ms: 2.178843
      type: 'test'
      ...
    # Subtest: UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
    ok 93 - UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
      ---
      duration_ms: 1.378804
      type: 'test'
      ...
    # Subtest: UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
    ok 94 - UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
      ---
      duration_ms: 0.299021
      type: 'test'
      ...
    # Subtest: UI-148C coordinate inputs and list labels are removed; movement remains available
    ok 95 - UI-148C coordinate inputs and list labels are removed; movement remains available
      ---
      duration_ms: 0.621093
      type: 'test'
      ...
    # Subtest: UI-148C marker movement clamps values, obeys locks and preserves non-position edits
    ok 96 - UI-148C marker movement clamps values, obeys locks and preserves non-position edits
      ---
      duration_ms: 1.662326
      type: 'test'
      ...
    # Subtest: QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
    ok 97 - QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
      ---
      duration_ms: 15.201218
      type: 'test'
      ...
    # Subtest: all Admin navbar pages load mobile navigation and a valid favicon path
    ok 98 - all Admin navbar pages load mobile navigation and a valid favicon path
      ---
      duration_ms: 3.696788
      type: 'test'
      ...
    # Subtest: responsive CSS makes the mobile toggle and open menu visible
    ok 99 - responsive CSS makes the mobile toggle and open menu visible
      ---
      duration_ms: 0.366937
      type: 'test'
      ...
    # Subtest: mobile menu supports open, Escape, link selection and desktop reset
    ok 100 - mobile menu supports open, Escape, link selection and desktop reset
      ---
      duration_ms: 2.184213
      type: 'test'
      ...
    # Subtest: Seven Admin-only pages load the same theme last and opt in via body class
    ok 101 - Seven Admin-only pages load the same theme last and opt in via body class
      ---
      duration_ms: 2.828361
      type: 'test'
      ...
    # Subtest: Shared Front Desk pages and Admin redirects are not visually modified
    ok 102 - Shared Front Desk pages and Admin redirects are not visually modified
      ---
      duration_ms: 2.034452
      type: 'test'
      ...
    # Subtest: Muted Admin palette uses Manager navy/teal colors and neutral cards
    ok 103 - Muted Admin palette uses Manager navy/teal colors and neutral cards
      ---
      duration_ms: 0.441758
      type: 'test'
      ...
    # Subtest: Screen-only, scoped stylesheet never changes printed reports or booking logic
    ok 104 - Screen-only, scoped stylesheet never changes printed reports or booking logic
      ---
      duration_ms: 0.534121
      type: 'test'
      ...
    # Subtest: Theme does not remove Admin operational and financial controls
    ok 105 - Theme does not remove Admin operational and financial controls
      ---
      duration_ms: 0.487023
      type: 'test'
      ...
    # Subtest: /api/bookings: missing token cannot cancel
    ok 106 - /api/bookings: missing token cannot cancel
      ---
      duration_ms: 106.323113
      type: 'test'
      ...
    # Subtest: /api/bookings: fake token cannot cancel
    ok 107 - /api/bookings: fake token cannot cancel
      ---
      duration_ms: 9.84518
      type: 'test'
      ...
    # Subtest: /api/bookings: Front Desk token cannot cancel
    ok 108 - /api/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 13.038304
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current frontdesk role
    ok 109 - /api/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 6.748297
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current staff role
    ok 110 - /api/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 5.344596
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current manager role
    ok 111 - /api/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 4.913618
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current owner role
    ok 112 - /api/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 7.642101
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current housekeeping role
    ok 113 - /api/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 3.462288
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current customer role
    ok 114 - /api/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 7.380251
      type: 'test'
      ...
    # Subtest: /api/bookings: disabled Admin is blocked
    ok 115 - /api/bookings: disabled Admin is blocked
      ---
      duration_ms: 5.574687
      type: 'test'
      ...
    # Subtest: /api/bookings: unverified Admin is blocked
    ok 116 - /api/bookings: unverified Admin is blocked
      ---
      duration_ms: 11.511162
      type: 'test'
      ...
    # Subtest: /api/bookings: direct completion is blocked before reading a reservation
    ok 117 - /api/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 5.041598
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to pending
    ok 118 - /api/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 11.620136
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to approved
    ok 119 - /api/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 19.305458
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to rejected
    ok 120 - /api/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 14.335886
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to cancelled
    ok 121 - /api/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 10.465012
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 103 cannot be reopened
    ok 122 - /api/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 13.138592
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 104 cannot be reopened
    ok 123 - /api/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 3.648267
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 105 cannot be reopened
    ok 124 - /api/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 3.826531
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 125 - /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 32.911357
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 126 - /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 5.021811
      type: 'test'
      ...
    # Subtest: /api/bookings: expired or missing cancellation schedule cannot change reservation
    ok 127 - /api/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 6.674779
      type: 'test'
      ...
    # Subtest: /api/bookings: retrying an unchanged pre-check-in status does not write
    ok 128 - /api/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 2.960156
      type: 'test'
      ...
    # Subtest: /api/bookings: invalid IDs and status are rejected without reservation writes
    ok 129 - /api/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 8.256092
      type: 'test'
      ...
    # Subtest: /api/bookings: missing reservation returns 404
    ok 130 - /api/bookings: missing reservation returns 404
      ---
      duration_ms: 3.387679
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent check-in cannot be overwritten
    ok 131 - /api/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 2.668581
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent completion cannot be overwritten
    ok 132 - /api/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 2.405137
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing token cannot cancel
    ok 133 - /api/admin/bookings: missing token cannot cancel
      ---
      duration_ms: 2.212236
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: fake token cannot cancel
    ok 134 - /api/admin/bookings: fake token cannot cancel
      ---
      duration_ms: 2.516426
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: Front Desk token cannot cancel
    ok 135 - /api/admin/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 2.091439
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current frontdesk role
    ok 136 - /api/admin/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 2.534269
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current staff role
    ok 137 - /api/admin/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 2.55609
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current manager role
    ok 138 - /api/admin/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 2.395089
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current owner role
    ok 139 - /api/admin/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 2.247622
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current housekeeping role
    ok 140 - /api/admin/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 2.705608
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current customer role
    ok 141 - /api/admin/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 2.587619
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: disabled Admin is blocked
    ok 142 - /api/admin/bookings: disabled Admin is blocked
      ---
      duration_ms: 2.029784
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: unverified Admin is blocked
    ok 143 - /api/admin/bookings: unverified Admin is blocked
      ---
      duration_ms: 1.805163
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: direct completion is blocked before reading a reservation
    ok 144 - /api/admin/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 2.041586
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to pending
    ok 145 - /api/admin/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 9.735947
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to approved
    ok 146 - /api/admin/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 3.34009
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to rejected
    ok 147 - /api/admin/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 3.419598
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to cancelled
    ok 148 - /api/admin/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 3.540225
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 103 cannot be reopened
    ok 149 - /api/admin/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 3.519826
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 104 cannot be reopened
    ok 150 - /api/admin/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 2.753761
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 105 cannot be reopened
    ok 151 - /api/admin/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 2.364603
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 152 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 2.174966
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 153 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 2.484915
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
    ok 154 - /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 4.260154
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: retrying an unchanged pre-check-in status does not write
    ok 155 - /api/admin/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 2.6467
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: invalid IDs and status are rejected without reservation writes
    ok 156 - /api/admin/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 10.262264
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing reservation returns 404
    ok 157 - /api/admin/bookings: missing reservation returns 404
      ---
      duration_ms: 2.713525
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent check-in cannot be overwritten
    ok 158 - /api/admin/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 2.966258
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent completion cannot be overwritten
    ok 159 - /api/admin/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 3.343135
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: missing caller cannot write payment state
    ok 160 - legacy payment 101/mark-paid: missing caller cannot write payment state
      ---
      duration_ms: 3.583956
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: fake caller cannot write payment state
    ok 161 - legacy payment 101/mark-paid: fake caller cannot write payment state
      ---
      duration_ms: 2.180987
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Front Desk caller cannot write payment state
    ok 162 - legacy payment 101/mark-paid: Front Desk caller cannot write payment state
      ---
      duration_ms: 2.421127
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Admin caller cannot write payment state
    ok 163 - legacy payment 101/mark-paid: Admin caller cannot write payment state
      ---
      duration_ms: 3.036901
      type: 'test'
      ...
    # Subtest: legacy payment 101: missing caller cannot write payment state
    ok 164 - legacy payment 101: missing caller cannot write payment state
      ---
      duration_ms: 3.129334
      type: 'test'
      ...
    # Subtest: legacy payment 101: fake caller cannot write payment state
    ok 165 - legacy payment 101: fake caller cannot write payment state
      ---
      duration_ms: 3.120438
      type: 'test'
      ...
    # Subtest: legacy payment 101: Front Desk caller cannot write payment state
    ok 166 - legacy payment 101: Front Desk caller cannot write payment state
      ---
      duration_ms: 2.922157
      type: 'test'
      ...
    # Subtest: legacy payment 101: Admin caller cannot write payment state
    ok 167 - legacy payment 101: Admin caller cannot write payment state
      ---
      duration_ms: 3.098636
      type: 'test'
      ...
    # Subtest: UI-77 six overview cards preserve every existing metric ID once
    ok 168 - UI-77 six overview cards preserve every existing metric ID once
      ---
      duration_ms: 1.423528
      type: 'test'
      ...
    # Subtest: UI-77 existing counters and revenue remain intact while daily sources combine
    ok 169 - UI-77 existing counters and revenue remain intact while daily sources combine
      ---
      duration_ms: 3.376157
      type: 'test'
      ...
    # Subtest: UI-77 dashboard responsive grid has three, two, and one columns
    ok 170 - UI-77 dashboard responsive grid has three, two, and one columns
      ---
      duration_ms: 0.322755
      type: 'test'
      ...
    # Subtest: UI-156B2 five status options group unsuccessful reservations without changing records
    ok 171 - UI-156B2 five status options group unsuccessful reservations without changing records
      ---
      duration_ms: 4.11383
      type: 'test'
      ...
    # Subtest: Admin password disclosure begins hidden and preserves signed password API
    ok 172 - Admin password disclosure begins hidden and preserves signed password API
      ---
      duration_ms: 1.53714
      type: 'test'
      ...
    # Subtest: Open, close, reset passwords and prevent collapse during submission
    ok 173 - Open, close, reset passwords and prevent collapse during submission
      ---
      duration_ms: 2.145811
      type: 'test'
      ...
    # Subtest: Admin receipt offers distinct thermal and A4 controls
    ok 174 - Admin receipt offers distinct thermal and A4 controls
      ---
      duration_ms: 1.464364
      type: 'test'
      ...
    # Subtest: A4 print stylesheet names A4 paper and retains thermal CSS
    ok 175 - A4 print stylesheet names A4 paper and retains thermal CSS
      ---
      duration_ms: 0.591549
      type: 'test'
      ...
    # Subtest: printer controls choose a mode and return to normal after preview
    ok 176 - printer controls choose a mode and return to normal after preview
      ---
      duration_ms: 2.134651
      type: 'test'
      ...
    # Subtest: Admin receipt HTML includes the preview container and stylesheet
    ok 177 - Admin receipt HTML includes the preview container and stylesheet
      ---
      duration_ms: 2.002833
      type: 'test'
      ...
    # Subtest: Admin CSS overrides legacy hidden \#thermalReceipt rule
    ok 178 - Admin CSS overrides legacy hidden \#thermalReceipt rule
      ---
      duration_ms: 0.369563
      type: 'test'
      ...
    # Subtest: Admin receipt retains 80mm preview and print layout
    ok 179 - Admin receipt retains 80mm preview and print layout
      ---
      duration_ms: 0.403827
      type: 'test'
      ...
    # Subtest: Admin receipt loader renders content or a visible error
    ok 180 - Admin receipt loader renders content or a visible error
      ---
      duration_ms: 0.357801
      type: 'test'
      ...
    # Subtest: Bar charts hide the misleading single-swatch legend
    ok 181 - Bar charts hide the misleading single-swatch legend
      ---
      duration_ms: 2.627204
      type: 'test'
      ...
    # Subtest: Most-booked accommodation displays whole-number count ticks
    ok 182 - Most-booked accommodation displays whole-number count ticks
      ---
      duration_ms: 1.454365
      type: 'test'
      ...
    # Subtest: UI-81 reports retain both paid-charge figures in one card, not the three removed cards
    ok 183 - UI-81 reports retain both paid-charge figures in one card, not the three removed cards
      ---
      duration_ms: 1.662746
      type: 'test'
      ...
    # Subtest: UI-34 reports retain paid charges, accurate caveat and balanced print layout
    ok 184 - UI-34 reports retain paid charges, accurate caveat and balanced print layout
      ---
      duration_ms: 0.52283
      type: 'test'
      ...
    # Subtest: UI-34 walk-in preview shows full accommodation payment and NO 50% card
    ok 185 - UI-34 walk-in preview shows full accommodation payment and NO 50% card
      ---
      duration_ms: 27.191999
      type: 'test'
      ...
    # Subtest: UI-34 Facebook manual reservation still previews a 50% minimum payment
    ok 186 - UI-34 Facebook manual reservation still previews a 50% minimum payment
      ---
      duration_ms: 1.868391
      type: 'test'
      ...
    # Subtest: UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
    ok 187 - UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
      ---
      duration_ms: 0.553447
      type: 'test'
      ...
    # Subtest: Invalid report dates rejected without any query
    ok 188 - Invalid report dates rejected without any query
      ---
      duration_ms: 2.377054
      type: 'test'
      ...
    # Subtest: Only paid charges are read, using bounded inclusive date range
    ok 189 - Only paid charges are read, using bounded inclusive date range
      ---
      duration_ms: 2.682048
      type: 'test'
      ...
    # Subtest: The report endpoint is signed Admin-only
    ok 190 - The report endpoint is signed Admin-only
      ---
      duration_ms: 0.205515
      type: 'test'
      ...
    # Subtest: October receipt reconciles to ₱5850 after extra-bed overlap
    ok 191 - October receipt reconciles to ₱5850 after extra-bed overlap
      ---
      duration_ms: 0.565269
      type: 'test'
      ...
    # Subtest: Extra-bed not in legacy window is NOT deducted
    ok 192 - Extra-bed not in legacy window is NOT deducted
      ---
      duration_ms: 0.246622
      type: 'test'
      ...
    # Subtest: Paid charges may occur even when booking is outside reservation list
    ok 193 - Paid charges may occur even when booking is outside reservation list
      ---
      duration_ms: 0.206607
      type: 'test'
      ...
    # Subtest: The report makes all financial sources visible as estimates
    ok 194 - The report makes all financial sources visible as estimates
      ---
      duration_ms: 0.451646
      type: 'test'
      ...
    # Subtest: Dated entrance refunds and corrections are returned without guest details
    ok 195 - Dated entrance refunds and corrections are returned without guest details
      ---
      duration_ms: 0.525274
      type: 'test'
      ...
    # Subtest: Separate displayed estimates preserve base and paid-charge overlap; dated refunds reconcile independently
    ok 196 - Separate displayed estimates preserve base and paid-charge overlap; dated refunds reconcile independently
      ---
      duration_ms: 2.270175
      type: 'test'
      ...
    # Subtest: Without verified refund totals the UI must not show net collections
    ok 197 - Without verified refund totals the UI must not show net collections
      ---
      duration_ms: 0.569928
      type: 'test'
      ...
    # Subtest: Global page decorations exist, but Admin Reports hides them when printing
    ok 198 - Global page decorations exist, but Admin Reports hides them when printing
      ---
      duration_ms: 1.852422
      type: 'test'
      ...
    # Subtest: A4 landscape print still displays reports and all nine charts
    ok 199 - A4 landscape print still displays reports and all nine charts
      ---
      duration_ms: 0.473468
      type: 'test'
      ...
    # Subtest: Print CSS section can be located after LF and CRLF checkout
    ok 200 - Print CSS section can be located after LF and CRLF checkout
      ---
      duration_ms: 2.188741
      type: 'test'
