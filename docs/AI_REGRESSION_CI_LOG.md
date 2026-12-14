# Isolated System Regression — testing branch

Source commit: 81b428a8c23588f94fe96fa1e882263398b5373f
Exit code: 0

Discovered ordinary test files: 201
Network isolated (loopback only); real database integration and standalone smoke tools excluded.

---
Summary:
      duration_ms: 0.685326
      type: 'test'
      ...
    1..1929
    # tests 1929
    # suites 0
    # pass 1929
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 6548.275928

Failed subtests (if any):

First 1200 lines of TAP output (full output in workflow artifact):
    TAP version 13
    # Subtest: UI-134B canonical static paths resolve case and spelling on Vercel
    ok 1 - UI-134B canonical static paths resolve case and spelling on Vercel
      ---
      duration_ms: 2.684172
      type: 'test'
      ...
    # Subtest: UI-134B local frontend prefix, backend media and blob previews are preserved
    ok 2 - UI-134B local frontend prefix, backend media and blob previews are preserved
      ---
      duration_ms: 0.899089
      type: 'test'
      ...
    # Subtest: UI-134B spinner clears on load, error, timeout and cached image
    ok 3 - UI-134B spinner clears on load, error, timeout and cached image
      ---
      duration_ms: 2.27404
      type: 'test'
      ...
    # Subtest: UI-134B every manifest path exists with exact case
    ok 4 - UI-134B every manifest path exists with exact case
      ---
      duration_ms: 2.405841
      type: 'test'
      ...
    # Subtest: UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
    ok 5 - UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
      ---
      duration_ms: 0.768704
      type: 'test'
      ...
    # Subtest: accepts valid JPEG, PNG, WebP signatures
    ok 6 - accepts valid JPEG, PNG, WebP signatures
      ---
      duration_ms: 1.026447
      type: 'test'
      ...
    # Subtest: rejects scripts, renamed files and arbitrary bytes
    ok 7 - rejects scripts, renamed files and arbitrary bytes
      ---
      duration_ms: 0.221341
      type: 'test'
      ...
    # Subtest: prevents malformed media identifiers
    ok 8 - prevents malformed media identifiers
      ---
      duration_ms: 0.22404
      type: 'test'
      ...
    # Subtest: enforces bounded photo size
    ok 9 - enforces bounded photo size
      ---
      duration_ms: 0.108744
      type: 'test'
      ...
    # Subtest: UI-140B Admin staff and map actions use shared confirmation before write
    ok 10 - UI-140B Admin staff and map actions use shared confirmation before write
      ---
      duration_ms: 1.493873
      type: 'test'
      ...
    # Subtest: UI-140B confirmation executes callback once, locks controls, and does not replay failures
    ok 11 - UI-140B confirmation executes callback once, locks controls, and does not replay failures
      ---
      duration_ms: 2.003833
      type: 'test'
      ...
    # Subtest: UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
    ok 12 - UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
      ---
      duration_ms: 3.779992
      type: 'test'
      ...
    # Subtest: UI-140B3 active financial and housekeeping actions use the shared confirmation
    ok 13 - UI-140B3 active financial and housekeeping actions use the shared confirmation
      ---
      duration_ms: 7.121829
      type: 'test'
      ...
    # Subtest: UI156C3 removed seed UI while accommodation deletion still requires confirmation
    ok 14 - UI156C3 removed seed UI while accommodation deletion still requires confirmation
      ---
      duration_ms: 0.340316
      type: 'test'
      ...
    # Subtest: UI156C3 normal Admin UI exposes no seed button or browser write action
    ok 15 - UI156C3 normal Admin UI exposes no seed button or browser write action
      ---
      duration_ms: 1.334831
      type: 'test'
      ...
    # Subtest: UI156C3 seeding is denied by default and blocked on production even with opt-in
    ok 16 - UI156C3 seeding is denied by default and blocked on production even with opt-in
      ---
      duration_ms: 0.202446
      type: 'test'
      ...
    # Subtest: UI156C3 only explicitly enabled designated test schema can seed
    ok 17 - UI156C3 only explicitly enabled designated test schema can seed
      ---
      duration_ms: 0.126474
      type: 'test'
      ...
    # Subtest: Legacy status endpoint rejects cancellation regardless of schedule without writes
    ok 18 - Legacy status endpoint rejects cancellation regardless of schedule without writes
      ---
      duration_ms: 1.102272
      type: 'test'
      ...
    # Subtest: Unified Admin cancellation allows a confirmed operational reason before check-in
    ok 19 - Unified Admin cancellation allows a confirmed operational reason before check-in
      ---
      duration_ms: 1.764645
      type: 'test'
      ...
    # Subtest: Unified Admin No-Show rejects future check-in
    ok 20 - Unified Admin No-Show rejects future check-in
      ---
      duration_ms: 0.21896
      type: 'test'
      ...
    # Subtest: Confirmed No-Show is available exactly at scheduled check-in
    ok 21 - Confirmed No-Show is available exactly at scheduled check-in
      ---
      duration_ms: 0.170728
      type: 'test'
      ...
    # Subtest: Past unresolved approved reservations can be cancelled for an operational reason
    ok 22 - Past unresolved approved reservations can be cancelled for an operational reason
      ---
      duration_ms: 0.208262
      type: 'test'
      ...
    # Subtest: Unified cancellation rejects checked-in, terminal and invalid schedules
    ok 23 - Unified cancellation rejects checked-in, terminal and invalid schedules
      ---
      duration_ms: 0.453363
      type: 'test'
      ...
    # Subtest: Unified cancellation requires explicit confirmation and a reason
    ok 24 - Unified cancellation requires explicit confirmation and a reason
      ---
      duration_ms: 0.097445
      type: 'test'
      ...
    # Subtest: Admin renders unified staff cancellation action
    ok 25 - Admin renders unified staff cancellation action
      ---
      duration_ms: 0.352969
      type: 'test'
      ...
    # Subtest: Booking availability gives different explanations for booked vs ended
    ok 26 - Booking availability gives different explanations for booked vs ended
      ---
      duration_ms: 0.53216
      type: 'test'
      ...
    # Subtest: UI-143B compact styling is scoped to five active Admin pages and screen only
    ok 27 - UI-143B compact styling is scoped to five active Admin pages and screen only
      ---
      duration_ms: 1.052514
      type: 'test'
      ...
    # Subtest: UI-143B retains form controls and existing access boundaries
    ok 28 - UI-143B retains form controls and existing access boundaries
      ---
      duration_ms: 1.215318
      type: 'test'
      ...
    # Subtest: Admin dashboard navigation uses the approved Dashboard label without changing routes or access attributes
    ok 29 - Admin dashboard navigation uses the approved Dashboard label without changing routes or access attributes
      ---
      duration_ms: 1.757528
      type: 'test'
      ...
    # Subtest: default Manila month-to-date counts only reservations created in selected period
    ok 30 - default Manila month-to-date counts only reservations created in selected period
      ---
      duration_ms: 323.653839
      type: 'test'
      ...
    # Subtest: custom range and reset preserve live counters and all reservation records
    ok 31 - custom range and reset preserve live counters and all reservation records
      ---
      duration_ms: 4.0756
      type: 'test'
      ...
    # Subtest: period controls and overview donut alignment are scoped without affecting print
    ok 32 - period controls and overview donut alignment are scoped without affecting print
      ---
      duration_ms: 0.26941
      type: 'test'
      ...
    # Subtest: dashboard date range starts collapsed, opens on demand and closes after valid apply/reset
    ok 33 - dashboard date range starts collapsed, opens on demand and closes after valid apply/reset
      ---
      duration_ms: 4.437703
      type: 'test'
      ...
    # Subtest: UI-145 report categorical counts stay donuts; net collections support signed bars and trends stay bar/line
    ok 34 - UI-145 report categorical counts stay donuts; net collections support signed bars and trends stay bar/line
      ---
      duration_ms: 3.170801
      type: 'test'
      ...
    # Subtest: UI-145 shared donut totals, percentages, exact peso values and reduced motion
    ok 35 - UI-145 shared donut totals, percentages, exact peso values and reduced motion
      ---
      duration_ms: 319.141087
      type: 'test'
      ...
    # Subtest: UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
    ok 36 - UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
      ---
      duration_ms: 2.410924
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: no token denied before DB access
    ok 37 - POST /api/rooms/categories: no token denied before DB access
      ---
      duration_ms: 54.333819
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: fake Admin token denied
    ok 38 - POST /api/rooms/categories: fake Admin token denied
      ---
      duration_ms: 6.069703
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Front Desk token denied
    ok 39 - POST /api/rooms/categories: Front Desk token denied
      ---
      duration_ms: 2.515084
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Customer token denied
    ok 40 - POST /api/rooms/categories: Customer token denied
      ---
      duration_ms: 2.096524
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: valid Admin can reach handler
    ok 41 - POST /api/rooms/categories: valid Admin can reach handler
      ---
      duration_ms: 4.289057
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: no token denied before DB access
    ok 42 - POST /api/rooms/seed-defaults: no token denied before DB access
      ---
      duration_ms: 2.712396
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: fake Admin token denied
    ok 43 - POST /api/rooms/seed-defaults: fake Admin token denied
      ---
      duration_ms: 2.135792
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Front Desk token denied
    ok 44 - POST /api/rooms/seed-defaults: Front Desk token denied
      ---
      duration_ms: 2.610607
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Customer token denied
    ok 45 - POST /api/rooms/seed-defaults: Customer token denied
      ---
      duration_ms: 4.639927
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: valid Admin can reach handler
    ok 46 - POST /api/rooms/seed-defaults: valid Admin can reach handler
      ---
      duration_ms: 3.512466
      type: 'test'
      ...
    # Subtest: POST /api/rooms: no token denied before DB access
    ok 47 - POST /api/rooms: no token denied before DB access
      ---
      duration_ms: 2.38098
      type: 'test'
      ...
    # Subtest: POST /api/rooms: fake Admin token denied
    ok 48 - POST /api/rooms: fake Admin token denied
      ---
      duration_ms: 2.472139
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Front Desk token denied
    ok 49 - POST /api/rooms: Front Desk token denied
      ---
      duration_ms: 2.265081
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Customer token denied
    ok 50 - POST /api/rooms: Customer token denied
      ---
      duration_ms: 2.163463
      type: 'test'
      ...
    # Subtest: POST /api/rooms: valid Admin can reach handler
    ok 51 - POST /api/rooms: valid Admin can reach handler
      ---
      duration_ms: 4.968115
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: no token denied before DB access
    ok 52 - PUT /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 2.027976
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: fake Admin token denied
    ok 53 - PUT /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 2.171683
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Front Desk token denied
    ok 54 - PUT /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 2.270876
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Customer token denied
    ok 55 - PUT /api/rooms/7: Customer token denied
      ---
      duration_ms: 1.399456
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: valid Admin can reach handler
    ok 56 - PUT /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 1.557897
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: no token denied before DB access
    ok 57 - DELETE /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 4.327909
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: fake Admin token denied
    ok 58 - DELETE /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 3.200981
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Front Desk token denied
    ok 59 - DELETE /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 2.806574
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Customer token denied
    ok 60 - DELETE /api/rooms/7: Customer token denied
      ---
      duration_ms: 2.684876
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: valid Admin can reach handler
    ok 61 - DELETE /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 2.355766
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: no token denied before DB access
    ok 62 - POST /api/map-markers: no token denied before DB access
      ---
      duration_ms: 2.180891
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: fake Admin token denied
    ok 63 - POST /api/map-markers: fake Admin token denied
      ---
      duration_ms: 1.743556
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Front Desk token denied
    ok 64 - POST /api/map-markers: Front Desk token denied
      ---
      duration_ms: 1.38338
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Customer token denied
    ok 65 - POST /api/map-markers: Customer token denied
      ---
      duration_ms: 1.609945
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: valid Admin can reach handler
    ok 66 - POST /api/map-markers: valid Admin can reach handler
      ---
      duration_ms: 1.668126
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: no token denied before DB access
    ok 67 - PUT /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 1.227289
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: fake Admin token denied
    ok 68 - PUT /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 1.340548
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Front Desk token denied
    ok 69 - PUT /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 1.232542
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Customer token denied
    ok 70 - PUT /api/map-markers/7: Customer token denied
      ---
      duration_ms: 1.146415
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: valid Admin can reach handler
    ok 71 - PUT /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 1.486257
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: no token denied before DB access
    ok 72 - DELETE /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 1.500314
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: fake Admin token denied
    ok 73 - DELETE /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 1.441362
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Front Desk token denied
    ok 74 - DELETE /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 1.782973
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Customer token denied
    ok 75 - DELETE /api/map-markers/7: Customer token denied
      ---
      duration_ms: 1.911671
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: valid Admin can reach handler
    ok 76 - DELETE /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 1.985407
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/categories
    ok 77 - Public browsing stays read-only: GET /api/rooms/categories
      ---
      duration_ms: 1.615368
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms
    ok 78 - Public browsing stays read-only: GET /api/rooms
      ---
      duration_ms: 1.149663
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/available
    ok 79 - Public browsing stays read-only: GET /api/rooms/available
      ---
      duration_ms: 0.959517
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/7
    ok 80 - Public browsing stays read-only: GET /api/rooms/7
      ---
      duration_ms: 0.988007
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/map-markers
    ok 81 - Public browsing stays read-only: GET /api/map-markers
      ---
      duration_ms: 0.952713
      type: 'test'
      ...
    # Subtest: Admin token cannot bypass current Front Desk database role
    ok 82 - Admin token cannot bypass current Front Desk database role
      ---
      duration_ms: 4.270054
      type: 'test'
      ...
    # Subtest: Disabled Admin token cannot modify Map Editor data
    ok 83 - Disabled Admin token cannot modify Map Editor data
      ---
      duration_ms: 1.700213
      type: 'test'
      ...
    # Subtest: Unverified Admin token cannot change accommodation prices
    ok 84 - Unverified Admin token cannot change accommodation prices
      ---
      duration_ms: 1.451606
      type: 'test'
      ...
    # Subtest: Admin Accommodation UI sends bearer token on mutations
    ok 85 - Admin Accommodation UI sends bearer token on mutations
      ---
      duration_ms: 0.958717
      type: 'test'
      ...
    # Subtest: Admin Map Editor UI sends bearer token on mutations
    ok 86 - Admin Map Editor UI sends bearer token on mutations
      ---
      duration_ms: 0.552411
      type: 'test'
      ...
    # Subtest: Seed route permits only signed Admin with explicit test opt-in, never defaultdb
    ok 87 - Seed route permits only signed Admin with explicit test opt-in, never defaultdb
      ---
      duration_ms: 3.877228
      type: 'test'
      ...
    # Subtest: UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
    ok 88 - UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
      ---
      duration_ms: 1.607035
      type: 'test'
      ...
    # Subtest: UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
    ok 89 - UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
      ---
      duration_ms: 1.282556
      type: 'test'
      ...
    # Subtest: UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
    ok 90 - UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
      ---
      duration_ms: 0.950656
      type: 'test'
      ...
    # Subtest: UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
    ok 91 - UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
      ---
      duration_ms: 0.332708
      type: 'test'
      ...
    # Subtest: UI-134E all seven active Admin pages use scoped loading helper and valid scripts
    ok 92 - UI-134E all seven active Admin pages use scoped loading helper and valid scripts
      ---
      duration_ms: 5.044581
      type: 'test'
      ...
    # Subtest: map and marker layer use the same scrollable mobile viewport
    ok 93 - map and marker layer use the same scrollable mobile viewport
      ---
      duration_ms: 0.84455
      type: 'test'
      ...
    # Subtest: mobile screen scrolls enlarged map horizontally instead of shrinking markers
    ok 94 - mobile screen scrolls enlarged map horizontally instead of shrinking markers
      ---
      duration_ms: 0.293905
      type: 'test'
      ...
    # Subtest: existing percentage calculation remains correct when canvas scrolls
    ok 95 - existing percentage calculation remains correct when canvas scrolls
      ---
      duration_ms: 1.182109
      type: 'test'
      ...
    # Subtest: UI-148 Manage Map is collapsed by default, retains controls and visible status
    ok 96 - UI-148 Manage Map is collapsed by default, retains controls and visible status
      ---
      duration_ms: 0.769641
      type: 'test'
      ...
    # Subtest: UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
    ok 97 - UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
      ---
      duration_ms: 0.306905
      type: 'test'
      ...
    # Subtest: UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
    ok 98 - UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
      ---
      duration_ms: 0.994662
      type: 'test'
      ...
    # Subtest: UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
    ok 99 - UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
      ---
      duration_ms: 0.786719
      type: 'test'
      ...
    # Subtest: UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
    ok 100 - UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
      ---
      duration_ms: 0.146195
      type: 'test'
      ...
    # Subtest: UI-148C coordinate inputs and list labels are removed; movement remains available
    ok 101 - UI-148C coordinate inputs and list labels are removed; movement remains available
      ---
      duration_ms: 0.319126
      type: 'test'
      ...
    # Subtest: UI-148C marker movement clamps values, obeys locks and preserves non-position edits
    ok 102 - UI-148C marker movement clamps values, obeys locks and preserves non-position edits
      ---
      duration_ms: 0.782433
      type: 'test'
      ...
    # Subtest: QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
    ok 103 - QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
      ---
      duration_ms: 7.816441
      type: 'test'
      ...
    # Subtest: all Admin navbar pages load mobile navigation and a valid favicon path
    ok 104 - all Admin navbar pages load mobile navigation and a valid favicon path
      ---
      duration_ms: 2.286302
      type: 'test'
      ...
    # Subtest: responsive CSS makes the mobile toggle and open menu visible
    ok 105 - responsive CSS makes the mobile toggle and open menu visible
      ---
      duration_ms: 0.261333
      type: 'test'
      ...
    # Subtest: mobile menu supports open, Escape, link selection and desktop reset
    ok 106 - mobile menu supports open, Escape, link selection and desktop reset
      ---
      duration_ms: 1.510473
      type: 'test'
      ...
    # Subtest: Seven Admin-only pages load the same theme last and opt in via body class
    ok 107 - Seven Admin-only pages load the same theme last and opt in via body class
      ---
      duration_ms: 1.653456
      type: 'test'
      ...
    # Subtest: Shared Front Desk pages and Admin redirects are not visually modified
    ok 108 - Shared Front Desk pages and Admin redirects are not visually modified
      ---
      duration_ms: 1.423977
      type: 'test'
      ...
    # Subtest: Muted Admin palette uses Manager navy/teal colors and neutral cards
    ok 109 - Muted Admin palette uses Manager navy/teal colors and neutral cards
      ---
      duration_ms: 0.280081
      type: 'test'
      ...
    # Subtest: Screen-only, scoped stylesheet never changes printed reports or booking logic
    ok 110 - Screen-only, scoped stylesheet never changes printed reports or booking logic
      ---
      duration_ms: 0.373425
      type: 'test'
      ...
    # Subtest: Theme does not remove Admin operational and financial controls
    ok 111 - Theme does not remove Admin operational and financial controls
      ---
      duration_ms: 0.353572
      type: 'test'
      ...
    # Subtest: /api/bookings: missing token cannot cancel
    ok 112 - /api/bookings: missing token cannot cancel
      ---
      duration_ms: 60.350012
      type: 'test'
      ...
    # Subtest: /api/bookings: fake token cannot cancel
    ok 113 - /api/bookings: fake token cannot cancel
      ---
      duration_ms: 7.302905
      type: 'test'
      ...
    # Subtest: /api/bookings: Front Desk token cannot cancel
    ok 114 - /api/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 8.794152
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current frontdesk role
    ok 115 - /api/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 3.89128
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current staff role
    ok 116 - /api/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 4.025808
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current manager role
    ok 117 - /api/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 3.483903
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current owner role
    ok 118 - /api/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 8.958717
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current housekeeping role
    ok 119 - /api/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 3.669348
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current customer role
    ok 120 - /api/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 5.284921
      type: 'test'
      ...
    # Subtest: /api/bookings: disabled Admin is blocked
    ok 121 - /api/bookings: disabled Admin is blocked
      ---
      duration_ms: 3.048441
      type: 'test'
      ...
    # Subtest: /api/bookings: unverified Admin is blocked
    ok 122 - /api/bookings: unverified Admin is blocked
      ---
      duration_ms: 11.199441
      type: 'test'
      ...
    # Subtest: /api/bookings: direct completion is blocked before reading a reservation
    ok 123 - /api/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 4.89411
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to pending
    ok 124 - /api/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 2.825177
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to approved
    ok 125 - /api/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 7.110215
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to rejected
    ok 126 - /api/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 3.582476
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to cancelled
    ok 127 - /api/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 5.833322
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 103 cannot be reopened
    ok 128 - /api/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 2.469237
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 104 cannot be reopened
    ok 129 - /api/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 2.508017
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 105 cannot be reopened
    ok 130 - /api/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 2.549924
      type: 'test'
      ...
    # Subtest: /api/bookings: legacy pre-check-in cancellation cannot bypass staff audit (101)
    ok 131 - /api/bookings: legacy pre-check-in cancellation cannot bypass staff audit (101)
      ---
      duration_ms: 5.052843
      type: 'test'
      ...
    # Subtest: /api/bookings: legacy pre-check-in cancellation cannot bypass staff audit (106)
    ok 132 - /api/bookings: legacy pre-check-in cancellation cannot bypass staff audit (106)
      ---
      duration_ms: 2.632221
      type: 'test'
      ...
    # Subtest: /api/bookings: expired or missing cancellation schedule cannot change reservation
    ok 133 - /api/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 4.697445
      type: 'test'
      ...
    # Subtest: /api/bookings: retrying an unchanged pre-check-in status does not write
    ok 134 - /api/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 1.702915
      type: 'test'
      ...
    # Subtest: /api/bookings: invalid IDs and status are rejected without reservation writes
    ok 135 - /api/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 6.90659
      type: 'test'
      ...
    # Subtest: /api/bookings: missing reservation returns 404
    ok 136 - /api/bookings: missing reservation returns 404
      ---
      duration_ms: 4.264128
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent check-in cannot be overwritten
    ok 137 - /api/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 2.477253
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent completion cannot be overwritten
    ok 138 - /api/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 2.007976
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing token cannot cancel
    ok 139 - /api/admin/bookings: missing token cannot cancel
      ---
      duration_ms: 2.199003
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: fake token cannot cancel
    ok 140 - /api/admin/bookings: fake token cannot cancel
      ---
      duration_ms: 2.156813
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: Front Desk token cannot cancel
    ok 141 - /api/admin/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 2.183014
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current frontdesk role
    ok 142 - /api/admin/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 2.29767
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current staff role
    ok 143 - /api/admin/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 2.294324
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current manager role
    ok 144 - /api/admin/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 2.243873
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current owner role
    ok 145 - /api/admin/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 2.272297
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current housekeeping role
    ok 146 - /api/admin/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 2.553396
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current customer role
    ok 147 - /api/admin/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 2.266579
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: disabled Admin is blocked
    ok 148 - /api/admin/bookings: disabled Admin is blocked
      ---
      duration_ms: 3.432696
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: unverified Admin is blocked
    ok 149 - /api/admin/bookings: unverified Admin is blocked
      ---
      duration_ms: 1.791869
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: direct completion is blocked before reading a reservation
    ok 150 - /api/admin/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 1.761683
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to pending
    ok 151 - /api/admin/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 1.663436
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to approved
    ok 152 - /api/admin/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 8.008512
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to rejected
    ok 153 - /api/admin/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 2.084409
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to cancelled
    ok 154 - /api/admin/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 1.556862
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 103 cannot be reopened
    ok 155 - /api/admin/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 1.552101
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 104 cannot be reopened
    ok 156 - /api/admin/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 1.644573
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 105 cannot be reopened
    ok 157 - /api/admin/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 1.832946
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: legacy pre-check-in cancellation cannot bypass staff audit (101)
    ok 158 - /api/admin/bookings: legacy pre-check-in cancellation cannot bypass staff audit (101)
      ---
      duration_ms: 1.758041
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: legacy pre-check-in cancellation cannot bypass staff audit (106)
    ok 159 - /api/admin/bookings: legacy pre-check-in cancellation cannot bypass staff audit (106)
      ---
      duration_ms: 4.174408
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
    ok 160 - /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 2.784175
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: retrying an unchanged pre-check-in status does not write
    ok 161 - /api/admin/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 1.381055
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: invalid IDs and status are rejected without reservation writes
    ok 162 - /api/admin/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 7.387263
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing reservation returns 404
    ok 163 - /api/admin/bookings: missing reservation returns 404
      ---
      duration_ms: 1.588785
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent check-in cannot be overwritten
    ok 164 - /api/admin/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 1.661378
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent completion cannot be overwritten
    ok 165 - /api/admin/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 2.302803
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: missing caller cannot write payment state
    ok 166 - legacy payment 101/mark-paid: missing caller cannot write payment state
      ---
      duration_ms: 2.246149
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: fake caller cannot write payment state
    ok 167 - legacy payment 101/mark-paid: fake caller cannot write payment state
      ---
      duration_ms: 2.330224
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Front Desk caller cannot write payment state
    ok 168 - legacy payment 101/mark-paid: Front Desk caller cannot write payment state
      ---
      duration_ms: 3.233723
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Admin caller cannot write payment state
    ok 169 - legacy payment 101/mark-paid: Admin caller cannot write payment state
      ---
      duration_ms: 4.936822
      type: 'test'
      ...
    # Subtest: legacy payment 101: missing caller cannot write payment state
    ok 170 - legacy payment 101: missing caller cannot write payment state
      ---
      duration_ms: 1.869037
      type: 'test'
      ...
    # Subtest: legacy payment 101: fake caller cannot write payment state
    ok 171 - legacy payment 101: fake caller cannot write payment state
      ---
      duration_ms: 1.716115
      type: 'test'
      ...
    # Subtest: legacy payment 101: Front Desk caller cannot write payment state
    ok 172 - legacy payment 101: Front Desk caller cannot write payment state
      ---
      duration_ms: 1.867624
      type: 'test'
      ...
    # Subtest: legacy payment 101: Admin caller cannot write payment state
    ok 173 - legacy payment 101: Admin caller cannot write payment state
      ---
      duration_ms: 1.756754
      type: 'test'
      ...
    # Subtest: UI-77 six overview cards preserve every existing metric ID once
    ok 174 - UI-77 six overview cards preserve every existing metric ID once
      ---
      duration_ms: 1.044791
      type: 'test'
      ...
    # Subtest: UI-77 existing counters and revenue remain intact while daily sources combine
    ok 175 - UI-77 existing counters and revenue remain intact while daily sources combine
      ---
      duration_ms: 2.021285
      type: 'test'
      ...
    # Subtest: UI-77 dashboard responsive grid has three, two, and one columns
    ok 176 - UI-77 dashboard responsive grid has three, two, and one columns
      ---
      duration_ms: 0.241503
      type: 'test'
      ...
    # Subtest: UI-156B2 five status options group unsuccessful reservations without changing records
    ok 177 - UI-156B2 five status options group unsuccessful reservations without changing records
      ---
      duration_ms: 2.875001
      type: 'test'
      ...
    # Subtest: Admin password disclosure begins hidden and preserves signed password API
    ok 178 - Admin password disclosure begins hidden and preserves signed password API
      ---
      duration_ms: 1.051534
      type: 'test'
      ...
    # Subtest: Open, close, reset passwords and prevent collapse during submission
    ok 179 - Open, close, reset passwords and prevent collapse during submission
      ---
      duration_ms: 1.423269
      type: 'test'
      ...
    # Subtest: Admin receipt offers distinct thermal and A4 controls
    ok 180 - Admin receipt offers distinct thermal and A4 controls
      ---
      duration_ms: 0.940127
      type: 'test'
      ...
    # Subtest: A4 print stylesheet names A4 paper and retains thermal CSS
    ok 181 - A4 print stylesheet names A4 paper and retains thermal CSS
      ---
      duration_ms: 0.314804
      type: 'test'
      ...
    # Subtest: printer controls choose a mode and return to normal after preview
    ok 182 - printer controls choose a mode and return to normal after preview
      ---
      duration_ms: 1.34783
      type: 'test'
      ...
    # Subtest: Admin receipt HTML includes the preview container and stylesheet
    ok 183 - Admin receipt HTML includes the preview container and stylesheet
      ---
      duration_ms: 1.156779
      type: 'test'
      ...
    # Subtest: Admin CSS overrides legacy hidden \#thermalReceipt rule
    ok 184 - Admin CSS overrides legacy hidden \#thermalReceipt rule
      ---
      duration_ms: 0.322856
      type: 'test'
      ...
    # Subtest: Admin receipt retains 80mm preview and print layout
    ok 185 - Admin receipt retains 80mm preview and print layout
      ---
      duration_ms: 0.291574
      type: 'test'
      ...
    # Subtest: Admin receipt loader renders content or a visible error
    ok 186 - Admin receipt loader renders content or a visible error
      ---
      duration_ms: 0.223074
      type: 'test'
      ...
    # Subtest: Bar charts hide the misleading single-swatch legend
    ok 187 - Bar charts hide the misleading single-swatch legend
      ---
      duration_ms: 1.368192
      type: 'test'
      ...
    # Subtest: Most-booked accommodation displays whole-number count ticks
    ok 188 - Most-booked accommodation displays whole-number count ticks
      ---
      duration_ms: 0.754457
      type: 'test'
      ...
    # Subtest: Only signed Admin can read independent financial report
    ok 189 - Only signed Admin can read independent financial report
      ---
      duration_ms: 1.007414
      type: 'test'
      ...
    # Subtest: Invalid dates rejected without database queries
    ok 190 - Invalid dates rejected without database queries
      ---
      duration_ms: 0.7735
      type: 'test'
      ...
    # Subtest: Dated verified PHP receipts counted before check-in, independently of reservation date/status
    ok 191 - Dated verified PHP receipts counted before check-in, independently of reservation date/status
      ---
      duration_ms: 0.917408
      type: 'test'
      ...
    # Subtest: Manual snapshot residual, entrance and bed amounts added once
    ok 192 - Manual snapshot residual, entrance and bed amounts added once
      ---
      duration_ms: 0.333535
      type: 'test'
      ...
    # Subtest: Admin card reads financial rows independent of filtered bookings and fails closed
    ok 193 - Admin card reads financial rows independent of filtered bookings and fails closed
      ---
      duration_ms: 1.744766
      type: 'test'
      ...
    # Subtest: REV-13: pending refunds remain collected and queue includes all dates
    ok 194 - REV-13: pending refunds remain collected and queue includes all dates
      ---
      duration_ms: 0.254637
      type: 'test'
      ...
    # Subtest: REV-13: same-period completed refund deducts exactly once
    ok 195 - REV-13: same-period completed refund deducts exactly once
      ---
      duration_ms: 0.309471
      type: 'test'
      ...
    # Subtest: REV-13: cross-month refund alone produces negative net and correct UTC boundaries
    ok 196 - REV-13: cross-month refund alone produces negative net and correct UTC boundaries
      ---
      duration_ms: 0.246467
      type: 'test'
      ...
    # Subtest: REV-13: zero payments and refunds return verified zero summary
    ok 197 - REV-13: zero payments and refunds return verified zero summary
      ---
      duration_ms: 0.388036
      type: 'test'
      ...
    # Subtest: REV-13: Admin chart supports signed amounts and refund recording requires explicit confirmation
    ok 198 - REV-13: Admin chart supports signed amounts and refund recording requires explicit confirmation
      ---
      duration_ms: 0.801602
      type: 'test'
      ...
    # Subtest: UI-81 reports retain both paid-charge figures in one card, not the three removed cards
    ok 199 - UI-81 reports retain both paid-charge figures in one card, not the three removed cards
      ---
      duration_ms: 2.682797
      type: 'test'
      ...
    # Subtest: UI-34 reports retain paid charges, accurate caveat and balanced print layout
    ok 200 - UI-34 reports retain paid charges, accurate caveat and balanced print layout
      ---
      duration_ms: 0.415904
      type: 'test'
