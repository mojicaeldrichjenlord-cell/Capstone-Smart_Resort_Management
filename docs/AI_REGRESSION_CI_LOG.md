# Isolated System Regression — testing branch

Source commit: a4084e02677677080e6c7cd133c16e5cc19e0e75
Exit code: 0

Discovered ordinary test files: 163
Network isolated (loopback only); real database integration and standalone smoke tools excluded.

---
Summary:
      duration_ms: 0.690032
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
    # duration_ms 8532.969223

Failed subtests (if any):

First 1200 lines of TAP output (full output in workflow artifact):
    TAP version 13
    # Subtest: UI-134B canonical static paths resolve case and spelling on Vercel
    ok 1 - UI-134B canonical static paths resolve case and spelling on Vercel
      ---
      duration_ms: 3.472551
      type: 'test'
      ...
    # Subtest: UI-134B local frontend prefix, backend media and blob previews are preserved
    ok 2 - UI-134B local frontend prefix, backend media and blob previews are preserved
      ---
      duration_ms: 1.149076
      type: 'test'
      ...
    # Subtest: UI-134B spinner clears on load, error, timeout and cached image
    ok 3 - UI-134B spinner clears on load, error, timeout and cached image
      ---
      duration_ms: 2.854323
      type: 'test'
      ...
    # Subtest: UI-134B every manifest path exists with exact case
    ok 4 - UI-134B every manifest path exists with exact case
      ---
      duration_ms: 4.998476
      type: 'test'
      ...
    # Subtest: UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
    ok 5 - UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
      ---
      duration_ms: 1.739011
      type: 'test'
      ...
    # Subtest: accepts valid JPEG, PNG, WebP signatures
    ok 6 - accepts valid JPEG, PNG, WebP signatures
      ---
      duration_ms: 1.029371
      type: 'test'
      ...
    # Subtest: rejects scripts, renamed files and arbitrary bytes
    ok 7 - rejects scripts, renamed files and arbitrary bytes
      ---
      duration_ms: 0.164544
      type: 'test'
      ...
    # Subtest: prevents malformed media identifiers
    ok 8 - prevents malformed media identifiers
      ---
      duration_ms: 0.255496
      type: 'test'
      ...
    # Subtest: enforces bounded photo size
    ok 9 - enforces bounded photo size
      ---
      duration_ms: 0.111681
      type: 'test'
      ...
    # Subtest: UI-140B Admin staff and map actions use shared confirmation before write
    ok 10 - UI-140B Admin staff and map actions use shared confirmation before write
      ---
      duration_ms: 3.052279
      type: 'test'
      ...
    # Subtest: UI-140B confirmation executes callback once, locks controls, and does not replay failures
    ok 11 - UI-140B confirmation executes callback once, locks controls, and does not replay failures
      ---
      duration_ms: 5.760963
      type: 'test'
      ...
    # Subtest: UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
    ok 12 - UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
      ---
      duration_ms: 8.110102
      type: 'test'
      ...
    # Subtest: UI-140B3 active financial and housekeeping actions use the shared confirmation
    ok 13 - UI-140B3 active financial and housekeeping actions use the shared confirmation
      ---
      duration_ms: 11.037279
      type: 'test'
      ...
    # Subtest: UI156C3 removed seed UI while accommodation deletion still requires confirmation
    ok 14 - UI156C3 removed seed UI while accommodation deletion still requires confirmation
      ---
      duration_ms: 0.649444
      type: 'test'
      ...
    # Subtest: UI156C3 normal Admin UI exposes no seed button or browser write action
    ok 15 - UI156C3 normal Admin UI exposes no seed button or browser write action
      ---
      duration_ms: 1.932363
      type: 'test'
      ...
    # Subtest: UI156C3 seeding is denied by default and blocked on production even with opt-in
    ok 16 - UI156C3 seeding is denied by default and blocked on production even with opt-in
      ---
      duration_ms: 0.314862
      type: 'test'
      ...
    # Subtest: UI156C3 only explicitly enabled designated test schema can seed
    ok 17 - UI156C3 only explicitly enabled designated test schema can seed
      ---
      duration_ms: 0.16961
      type: 'test'
      ...
    # Subtest: allows approved future reservation to be cancelled by Admin
    ok 18 - allows approved future reservation to be cancelled by Admin
      ---
      duration_ms: 1.891928
      type: 'test'
      ...
    # Subtest: rejects cancellation after scheduled check-in time
    ok 19 - rejects cancellation after scheduled check-in time
      ---
      duration_ms: 0.532945
      type: 'test'
      ...
    # Subtest: rejects cancellation exactly at check-in start
    ok 20 - rejects cancellation exactly at check-in start
      ---
      duration_ms: 1.583373
      type: 'test'
      ...
    # Subtest: rejects cancellation of a previously checked-in stay
    ok 21 - rejects cancellation of a previously checked-in stay
      ---
      duration_ms: 0.275599
      type: 'test'
      ...
    # Subtest: rejects cancellation when any accommodation item has invalid schedule
    ok 22 - rejects cancellation when any accommodation item has invalid schedule
      ---
      duration_ms: 0.386942
      type: 'test'
      ...
    # Subtest: rejects cancellation for completed or No-Show records
    ok 23 - rejects cancellation for completed or No-Show records
      ---
      duration_ms: 0.301385
      type: 'test'
      ...
    # Subtest: Admin UI hides cancellation after first check-in and retains No-Show option
    ok 24 - Admin UI hides cancellation after first check-in and retains No-Show option
      ---
      duration_ms: 0.605618
      type: 'test'
      ...
    # Subtest: Booking availability gives different explanations for booked vs ended
    ok 25 - Booking availability gives different explanations for booked vs ended
      ---
      duration_ms: 0.880087
      type: 'test'
      ...
    # Subtest: UI-143B compact styling is scoped to five active Admin pages and screen only
    ok 26 - UI-143B compact styling is scoped to five active Admin pages and screen only
      ---
      duration_ms: 2.044523
      type: 'test'
      ...
    # Subtest: UI-143B retains form controls and existing access boundaries
    ok 27 - UI-143B retains form controls and existing access boundaries
      ---
      duration_ms: 2.20526
      type: 'test'
      ...
    # Subtest: UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
    ok 28 - UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
      ---
      duration_ms: 4.773883
      type: 'test'
      ...
    # Subtest: UI-145 shared donut totals, percentages, exact peso values and reduced motion
    ok 29 - UI-145 shared donut totals, percentages, exact peso values and reduced motion
      ---
      duration_ms: 39.338813
      type: 'test'
      ...
    # Subtest: UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
    ok 30 - UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
      ---
      duration_ms: 3.2269
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: no token denied before DB access
    ok 31 - POST /api/rooms/categories: no token denied before DB access
      ---
      duration_ms: 98.774071
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: fake Admin token denied
    ok 32 - POST /api/rooms/categories: fake Admin token denied
      ---
      duration_ms: 13.460335
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Front Desk token denied
    ok 33 - POST /api/rooms/categories: Front Desk token denied
      ---
      duration_ms: 6.745894
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Customer token denied
    ok 34 - POST /api/rooms/categories: Customer token denied
      ---
      duration_ms: 4.744265
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: valid Admin can reach handler
    ok 35 - POST /api/rooms/categories: valid Admin can reach handler
      ---
      duration_ms: 6.72416
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: no token denied before DB access
    ok 36 - POST /api/rooms/seed-defaults: no token denied before DB access
      ---
      duration_ms: 4.491346
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: fake Admin token denied
    ok 37 - POST /api/rooms/seed-defaults: fake Admin token denied
      ---
      duration_ms: 4.116113
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Front Desk token denied
    ok 38 - POST /api/rooms/seed-defaults: Front Desk token denied
      ---
      duration_ms: 10.119167
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Customer token denied
    ok 39 - POST /api/rooms/seed-defaults: Customer token denied
      ---
      duration_ms: 7.650146
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: valid Admin can reach handler
    ok 40 - POST /api/rooms/seed-defaults: valid Admin can reach handler
      ---
      duration_ms: 8.586894
      type: 'test'
      ...
    # Subtest: POST /api/rooms: no token denied before DB access
    ok 41 - POST /api/rooms: no token denied before DB access
      ---
      duration_ms: 4.465275
      type: 'test'
      ...
    # Subtest: POST /api/rooms: fake Admin token denied
    ok 42 - POST /api/rooms: fake Admin token denied
      ---
      duration_ms: 12.963385
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Front Desk token denied
    ok 43 - POST /api/rooms: Front Desk token denied
      ---
      duration_ms: 9.503053
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Customer token denied
    ok 44 - POST /api/rooms: Customer token denied
      ---
      duration_ms: 4.2803
      type: 'test'
      ...
    # Subtest: POST /api/rooms: valid Admin can reach handler
    ok 45 - POST /api/rooms: valid Admin can reach handler
      ---
      duration_ms: 10.116392
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: no token denied before DB access
    ok 46 - PUT /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 2.158879
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: fake Admin token denied
    ok 47 - PUT /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 6.247202
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Front Desk token denied
    ok 48 - PUT /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 2.680208
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Customer token denied
    ok 49 - PUT /api/rooms/7: Customer token denied
      ---
      duration_ms: 2.727196
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: valid Admin can reach handler
    ok 50 - PUT /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 4.953516
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: no token denied before DB access
    ok 51 - DELETE /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 6.130723
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: fake Admin token denied
    ok 52 - DELETE /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 5.198064
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Front Desk token denied
    ok 53 - DELETE /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 4.89698
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Customer token denied
    ok 54 - DELETE /api/rooms/7: Customer token denied
      ---
      duration_ms: 5.509289
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: valid Admin can reach handler
    ok 55 - DELETE /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 6.540245
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: no token denied before DB access
    ok 56 - POST /api/map-markers: no token denied before DB access
      ---
      duration_ms: 10.041141
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: fake Admin token denied
    ok 57 - POST /api/map-markers: fake Admin token denied
      ---
      duration_ms: 5.963064
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Front Desk token denied
    ok 58 - POST /api/map-markers: Front Desk token denied
      ---
      duration_ms: 8.778649
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Customer token denied
    ok 59 - POST /api/map-markers: Customer token denied
      ---
      duration_ms: 9.12667
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: valid Admin can reach handler
    ok 60 - POST /api/map-markers: valid Admin can reach handler
      ---
      duration_ms: 2.354822
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: no token denied before DB access
    ok 61 - PUT /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 2.265106
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: fake Admin token denied
    ok 62 - PUT /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 1.959332
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Front Desk token denied
    ok 63 - PUT /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 2.507817
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Customer token denied
    ok 64 - PUT /api/map-markers/7: Customer token denied
      ---
      duration_ms: 2.075377
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: valid Admin can reach handler
    ok 65 - PUT /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 2.055107
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: no token denied before DB access
    ok 66 - DELETE /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 2.207331
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: fake Admin token denied
    ok 67 - DELETE /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 2.437634
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Front Desk token denied
    ok 68 - DELETE /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 4.112206
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Customer token denied
    ok 69 - DELETE /api/map-markers/7: Customer token denied
      ---
      duration_ms: 4.543209
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: valid Admin can reach handler
    ok 70 - DELETE /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 3.703933
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/categories
    ok 71 - Public browsing stays read-only: GET /api/rooms/categories
      ---
      duration_ms: 2.728839
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms
    ok 72 - Public browsing stays read-only: GET /api/rooms
      ---
      duration_ms: 2.461963
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/available
    ok 73 - Public browsing stays read-only: GET /api/rooms/available
      ---
      duration_ms: 2.503977
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/7
    ok 74 - Public browsing stays read-only: GET /api/rooms/7
      ---
      duration_ms: 2.080311
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/map-markers
    ok 75 - Public browsing stays read-only: GET /api/map-markers
      ---
      duration_ms: 3.048671
      type: 'test'
      ...
    # Subtest: Admin token cannot bypass current Front Desk database role
    ok 76 - Admin token cannot bypass current Front Desk database role
      ---
      duration_ms: 3.528119
      type: 'test'
      ...
    # Subtest: Disabled Admin token cannot modify Map Editor data
    ok 77 - Disabled Admin token cannot modify Map Editor data
      ---
      duration_ms: 4.355169
      type: 'test'
      ...
    # Subtest: Unverified Admin token cannot change accommodation prices
    ok 78 - Unverified Admin token cannot change accommodation prices
      ---
      duration_ms: 3.163577
      type: 'test'
      ...
    # Subtest: Admin Accommodation UI sends bearer token on mutations
    ok 79 - Admin Accommodation UI sends bearer token on mutations
      ---
      duration_ms: 1.56133
      type: 'test'
      ...
    # Subtest: Admin Map Editor UI sends bearer token on mutations
    ok 80 - Admin Map Editor UI sends bearer token on mutations
      ---
      duration_ms: 1.112309
      type: 'test'
      ...
    # Subtest: Seed route permits only signed Admin with explicit test opt-in, never defaultdb
    ok 81 - Seed route permits only signed Admin with explicit test opt-in, never defaultdb
      ---
      duration_ms: 8.322349
      type: 'test'
      ...
    # Subtest: UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
    ok 82 - UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
      ---
      duration_ms: 3.052454
      type: 'test'
      ...
    # Subtest: UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
    ok 83 - UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
      ---
      duration_ms: 2.209388
      type: 'test'
      ...
    # Subtest: UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
    ok 84 - UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
      ---
      duration_ms: 1.736223
      type: 'test'
      ...
    # Subtest: UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
    ok 85 - UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
      ---
      duration_ms: 0.558894
      type: 'test'
      ...
    # Subtest: UI-134E all seven active Admin pages use scoped loading helper and valid scripts
    ok 86 - UI-134E all seven active Admin pages use scoped loading helper and valid scripts
      ---
      duration_ms: 9.86551
      type: 'test'
      ...
    # Subtest: map and marker layer use the same scrollable mobile viewport
    ok 87 - map and marker layer use the same scrollable mobile viewport
      ---
      duration_ms: 1.276441
      type: 'test'
      ...
    # Subtest: mobile screen scrolls enlarged map horizontally instead of shrinking markers
    ok 88 - mobile screen scrolls enlarged map horizontally instead of shrinking markers
      ---
      duration_ms: 0.433583
      type: 'test'
      ...
    # Subtest: existing percentage calculation remains correct when canvas scrolls
    ok 89 - existing percentage calculation remains correct when canvas scrolls
      ---
      duration_ms: 1.631727
      type: 'test'
      ...
    # Subtest: UI-148 Manage Map is collapsed by default, retains controls and visible status
    ok 90 - UI-148 Manage Map is collapsed by default, retains controls and visible status
      ---
      duration_ms: 2.234007
      type: 'test'
      ...
    # Subtest: UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
    ok 91 - UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
      ---
      duration_ms: 0.610912
      type: 'test'
      ...
    # Subtest: UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
    ok 92 - UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
      ---
      duration_ms: 2.111358
      type: 'test'
      ...
    # Subtest: UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
    ok 93 - UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
      ---
      duration_ms: 2.114396
      type: 'test'
      ...
    # Subtest: UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
    ok 94 - UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
      ---
      duration_ms: 0.291186
      type: 'test'
      ...
    # Subtest: UI-148C coordinate inputs and list labels are removed; movement remains available
    ok 95 - UI-148C coordinate inputs and list labels are removed; movement remains available
      ---
      duration_ms: 0.621062
      type: 'test'
      ...
    # Subtest: UI-148C marker movement clamps values, obeys locks and preserves non-position edits
    ok 96 - UI-148C marker movement clamps values, obeys locks and preserves non-position edits
      ---
      duration_ms: 3.115371
      type: 'test'
      ...
    # Subtest: QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
    ok 97 - QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
      ---
      duration_ms: 14.159993
      type: 'test'
      ...
    # Subtest: all Admin navbar pages load mobile navigation and a valid favicon path
    ok 98 - all Admin navbar pages load mobile navigation and a valid favicon path
      ---
      duration_ms: 5.622637
      type: 'test'
      ...
    # Subtest: responsive CSS makes the mobile toggle and open menu visible
    ok 99 - responsive CSS makes the mobile toggle and open menu visible
      ---
      duration_ms: 0.421458
      type: 'test'
      ...
    # Subtest: mobile menu supports open, Escape, link selection and desktop reset
    ok 100 - mobile menu supports open, Escape, link selection and desktop reset
      ---
      duration_ms: 2.218367
      type: 'test'
      ...
    # Subtest: Seven Admin-only pages load the same theme last and opt in via body class
    ok 101 - Seven Admin-only pages load the same theme last and opt in via body class
      ---
      duration_ms: 2.355885
      type: 'test'
      ...
    # Subtest: Shared Front Desk pages and Admin redirects are not visually modified
    ok 102 - Shared Front Desk pages and Admin redirects are not visually modified
      ---
      duration_ms: 1.653974
      type: 'test'
      ...
    # Subtest: Muted Admin palette uses Manager navy/teal colors and neutral cards
    ok 103 - Muted Admin palette uses Manager navy/teal colors and neutral cards
      ---
      duration_ms: 0.358931
      type: 'test'
      ...
    # Subtest: Screen-only, scoped stylesheet never changes printed reports or booking logic
    ok 104 - Screen-only, scoped stylesheet never changes printed reports or booking logic
      ---
      duration_ms: 0.451379
      type: 'test'
      ...
    # Subtest: Theme does not remove Admin operational and financial controls
    ok 105 - Theme does not remove Admin operational and financial controls
      ---
      duration_ms: 0.488781
      type: 'test'
      ...
    # Subtest: /api/bookings: missing token cannot cancel
    ok 106 - /api/bookings: missing token cannot cancel
      ---
      duration_ms: 115.562418
      type: 'test'
      ...
    # Subtest: /api/bookings: fake token cannot cancel
    ok 107 - /api/bookings: fake token cannot cancel
      ---
      duration_ms: 8.93711
      type: 'test'
      ...
    # Subtest: /api/bookings: Front Desk token cannot cancel
    ok 108 - /api/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 11.699254
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current frontdesk role
    ok 109 - /api/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 7.994715
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current staff role
    ok 110 - /api/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 9.448627
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current manager role
    ok 111 - /api/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 10.137375
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current owner role
    ok 112 - /api/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 12.434394
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current housekeeping role
    ok 113 - /api/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 7.472721
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current customer role
    ok 114 - /api/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 18.166224
      type: 'test'
      ...
    # Subtest: /api/bookings: disabled Admin is blocked
    ok 115 - /api/bookings: disabled Admin is blocked
      ---
      duration_ms: 7.505313
      type: 'test'
      ...
    # Subtest: /api/bookings: unverified Admin is blocked
    ok 116 - /api/bookings: unverified Admin is blocked
      ---
      duration_ms: 11.38604
      type: 'test'
      ...
    # Subtest: /api/bookings: direct completion is blocked before reading a reservation
    ok 117 - /api/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 14.819952
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to pending
    ok 118 - /api/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 5.713437
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to approved
    ok 119 - /api/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 8.201291
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to rejected
    ok 120 - /api/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 2.968608
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to cancelled
    ok 121 - /api/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 3.483811
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 103 cannot be reopened
    ok 122 - /api/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 3.716517
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 104 cannot be reopened
    ok 123 - /api/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 3.852014
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 105 cannot be reopened
    ok 124 - /api/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 2.948161
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 125 - /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 28.601248
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 126 - /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 3.692679
      type: 'test'
      ...
    # Subtest: /api/bookings: expired or missing cancellation schedule cannot change reservation
    ok 127 - /api/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 4.733208
      type: 'test'
      ...
    # Subtest: /api/bookings: retrying an unchanged pre-check-in status does not write
    ok 128 - /api/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 2.834163
      type: 'test'
      ...
    # Subtest: /api/bookings: invalid IDs and status are rejected without reservation writes
    ok 129 - /api/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 12.782209
      type: 'test'
      ...
    # Subtest: /api/bookings: missing reservation returns 404
    ok 130 - /api/bookings: missing reservation returns 404
      ---
      duration_ms: 5.366109
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent check-in cannot be overwritten
    ok 131 - /api/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 4.16567
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent completion cannot be overwritten
    ok 132 - /api/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 3.923514
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing token cannot cancel
    ok 133 - /api/admin/bookings: missing token cannot cancel
      ---
      duration_ms: 2.724634
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: fake token cannot cancel
    ok 134 - /api/admin/bookings: fake token cannot cancel
      ---
      duration_ms: 2.895823
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: Front Desk token cannot cancel
    ok 135 - /api/admin/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 2.475813
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current frontdesk role
    ok 136 - /api/admin/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 2.418228
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current staff role
    ok 137 - /api/admin/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 2.531982
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current manager role
    ok 138 - /api/admin/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 2.581369
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current owner role
    ok 139 - /api/admin/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 3.561145
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current housekeeping role
    ok 140 - /api/admin/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 2.89585
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current customer role
    ok 141 - /api/admin/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 2.641598
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: disabled Admin is blocked
    ok 142 - /api/admin/bookings: disabled Admin is blocked
      ---
      duration_ms: 2.800328
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: unverified Admin is blocked
    ok 143 - /api/admin/bookings: unverified Admin is blocked
      ---
      duration_ms: 2.508049
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: direct completion is blocked before reading a reservation
    ok 144 - /api/admin/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 2.888227
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to pending
    ok 145 - /api/admin/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 9.725162
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to approved
    ok 146 - /api/admin/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 3.074012
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to rejected
    ok 147 - /api/admin/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 3.493358
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to cancelled
    ok 148 - /api/admin/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 2.631544
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 103 cannot be reopened
    ok 149 - /api/admin/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 2.529195
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 104 cannot be reopened
    ok 150 - /api/admin/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 2.833221
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 105 cannot be reopened
    ok 151 - /api/admin/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 2.691616
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 152 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 2.542262
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 153 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 2.77657
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
    ok 154 - /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 5.406391
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: retrying an unchanged pre-check-in status does not write
    ok 155 - /api/admin/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 1.994404
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: invalid IDs and status are rejected without reservation writes
    ok 156 - /api/admin/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 10.902214
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing reservation returns 404
    ok 157 - /api/admin/bookings: missing reservation returns 404
      ---
      duration_ms: 3.313247
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent check-in cannot be overwritten
    ok 158 - /api/admin/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 2.831195
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent completion cannot be overwritten
    ok 159 - /api/admin/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 2.98181
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: missing caller cannot write payment state
    ok 160 - legacy payment 101/mark-paid: missing caller cannot write payment state
      ---
      duration_ms: 2.861933
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: fake caller cannot write payment state
    ok 161 - legacy payment 101/mark-paid: fake caller cannot write payment state
      ---
      duration_ms: 2.596709
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Front Desk caller cannot write payment state
    ok 162 - legacy payment 101/mark-paid: Front Desk caller cannot write payment state
      ---
      duration_ms: 4.848168
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Admin caller cannot write payment state
    ok 163 - legacy payment 101/mark-paid: Admin caller cannot write payment state
      ---
      duration_ms: 4.697542
      type: 'test'
      ...
    # Subtest: legacy payment 101: missing caller cannot write payment state
    ok 164 - legacy payment 101: missing caller cannot write payment state
      ---
      duration_ms: 5.841441
      type: 'test'
      ...
    # Subtest: legacy payment 101: fake caller cannot write payment state
    ok 165 - legacy payment 101: fake caller cannot write payment state
      ---
      duration_ms: 3.901517
      type: 'test'
      ...
    # Subtest: legacy payment 101: Front Desk caller cannot write payment state
    ok 166 - legacy payment 101: Front Desk caller cannot write payment state
      ---
      duration_ms: 2.778349
      type: 'test'
      ...
    # Subtest: legacy payment 101: Admin caller cannot write payment state
    ok 167 - legacy payment 101: Admin caller cannot write payment state
      ---
      duration_ms: 2.914793
      type: 'test'
      ...
    # Subtest: UI-77 six overview cards preserve every existing metric ID once
    ok 168 - UI-77 six overview cards preserve every existing metric ID once
      ---
      duration_ms: 1.530238
      type: 'test'
      ...
    # Subtest: UI-77 existing counters and revenue remain intact while daily sources combine
    ok 169 - UI-77 existing counters and revenue remain intact while daily sources combine
      ---
      duration_ms: 6.554911
      type: 'test'
      ...
    # Subtest: UI-77 dashboard responsive grid has three, two, and one columns
    ok 170 - UI-77 dashboard responsive grid has three, two, and one columns
      ---
      duration_ms: 0.370644
      type: 'test'
      ...
    # Subtest: UI-156B2 five status options group unsuccessful reservations without changing records
    ok 171 - UI-156B2 five status options group unsuccessful reservations without changing records
      ---
      duration_ms: 4.291934
      type: 'test'
      ...
    # Subtest: Admin password disclosure begins hidden and preserves signed password API
    ok 172 - Admin password disclosure begins hidden and preserves signed password API
      ---
      duration_ms: 1.538923
      type: 'test'
      ...
    # Subtest: Open, close, reset passwords and prevent collapse during submission
    ok 173 - Open, close, reset passwords and prevent collapse during submission
      ---
      duration_ms: 2.077289
      type: 'test'
      ...
    # Subtest: Admin receipt offers distinct thermal and A4 controls
    ok 174 - Admin receipt offers distinct thermal and A4 controls
      ---
      duration_ms: 2.976806
      type: 'test'
      ...
    # Subtest: A4 print stylesheet names A4 paper and retains thermal CSS
    ok 175 - A4 print stylesheet names A4 paper and retains thermal CSS
      ---
      duration_ms: 0.418262
      type: 'test'
      ...
    # Subtest: printer controls choose a mode and return to normal after preview
    ok 176 - printer controls choose a mode and return to normal after preview
      ---
      duration_ms: 3.336153
      type: 'test'
      ...
    # Subtest: Admin receipt HTML includes the preview container and stylesheet
    ok 177 - Admin receipt HTML includes the preview container and stylesheet
      ---
      duration_ms: 1.44356
      type: 'test'
      ...
    # Subtest: Admin CSS overrides legacy hidden \#thermalReceipt rule
    ok 178 - Admin CSS overrides legacy hidden \#thermalReceipt rule
      ---
      duration_ms: 0.331326
      type: 'test'
      ...
    # Subtest: Admin receipt retains 80mm preview and print layout
    ok 179 - Admin receipt retains 80mm preview and print layout
      ---
      duration_ms: 0.367752
      type: 'test'
      ...
    # Subtest: Admin receipt loader renders content or a visible error
    ok 180 - Admin receipt loader renders content or a visible error
      ---
      duration_ms: 0.256676
      type: 'test'
      ...
    # Subtest: Bar charts hide the misleading single-swatch legend
    ok 181 - Bar charts hide the misleading single-swatch legend
      ---
      duration_ms: 2.556521
      type: 'test'
      ...
    # Subtest: Most-booked accommodation displays whole-number count ticks
    ok 182 - Most-booked accommodation displays whole-number count ticks
      ---
      duration_ms: 1.490723
      type: 'test'
      ...
    # Subtest: UI-81 reports retain both paid-charge figures in one card, not the three removed cards
    ok 183 - UI-81 reports retain both paid-charge figures in one card, not the three removed cards
      ---
      duration_ms: 1.369143
      type: 'test'
      ...
    # Subtest: UI-34 reports retain paid charges, accurate caveat and balanced print layout
    ok 184 - UI-34 reports retain paid charges, accurate caveat and balanced print layout
      ---
      duration_ms: 0.493125
      type: 'test'
      ...
    # Subtest: UI-34 walk-in preview shows full accommodation payment and NO 50% card
    ok 185 - UI-34 walk-in preview shows full accommodation payment and NO 50% card
      ---
      duration_ms: 25.667523
      type: 'test'
      ...
    # Subtest: UI-34 Facebook manual reservation still previews a 50% minimum payment
    ok 186 - UI-34 Facebook manual reservation still previews a 50% minimum payment
      ---
      duration_ms: 1.909083
      type: 'test'
      ...
    # Subtest: UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
    ok 187 - UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
      ---
      duration_ms: 0.526396
      type: 'test'
      ...
    # Subtest: Invalid report dates rejected without any query
    ok 188 - Invalid report dates rejected without any query
      ---
      duration_ms: 2.00916
      type: 'test'
      ...
    # Subtest: Only paid charges are read, using bounded inclusive date range
    ok 189 - Only paid charges are read, using bounded inclusive date range
      ---
      duration_ms: 1.763097
      type: 'test'
      ...
    # Subtest: The report endpoint is signed Admin-only
    ok 190 - The report endpoint is signed Admin-only
      ---
      duration_ms: 0.172049
      type: 'test'
      ...
    # Subtest: October receipt reconciles to ₱5850 after extra-bed overlap
    ok 191 - October receipt reconciles to ₱5850 after extra-bed overlap
      ---
      duration_ms: 0.511663
      type: 'test'
      ...
    # Subtest: Extra-bed not in legacy window is NOT deducted
    ok 192 - Extra-bed not in legacy window is NOT deducted
      ---
      duration_ms: 0.230897
      type: 'test'
      ...
    # Subtest: Paid charges may occur even when booking is outside reservation list
    ok 193 - Paid charges may occur even when booking is outside reservation list
      ---
      duration_ms: 0.181918
      type: 'test'
      ...
    # Subtest: The report makes all financial sources visible as estimates
    ok 194 - The report makes all financial sources visible as estimates
      ---
      duration_ms: 0.415939
      type: 'test'
      ...
    # Subtest: Dated entrance refunds and corrections are returned without guest details
    ok 195 - Dated entrance refunds and corrections are returned without guest details
      ---
      duration_ms: 0.452878
      type: 'test'
      ...
    # Subtest: Separate displayed estimates preserve base and paid-charge overlap; dated refunds reconcile independently
    ok 196 - Separate displayed estimates preserve base and paid-charge overlap; dated refunds reconcile independently
      ---
      duration_ms: 2.564858
      type: 'test'
      ...
    # Subtest: Without verified refund totals the UI must not show net collections
    ok 197 - Without verified refund totals the UI must not show net collections
      ---
      duration_ms: 0.595495
      type: 'test'
      ...
    # Subtest: Global page decorations exist, but Admin Reports hides them when printing
    ok 198 - Global page decorations exist, but Admin Reports hides them when printing
      ---
      duration_ms: 1.704355
      type: 'test'
      ...
    # Subtest: A4 landscape print still displays reports and all nine charts
    ok 199 - A4 landscape print still displays reports and all nine charts
      ---
      duration_ms: 0.393179
      type: 'test'
      ...
    # Subtest: Print CSS section can be located after LF and CRLF checkout
    ok 200 - Print CSS section can be located after LF and CRLF checkout
      ---
      duration_ms: 1.626564
      type: 'test'
