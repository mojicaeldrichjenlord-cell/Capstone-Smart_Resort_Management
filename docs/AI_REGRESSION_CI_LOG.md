# Isolated System Regression — testing branch

Source commit: 9861f2837351426a48a3738d61ad99e90dfb0f78
Exit code: 0

Discovered ordinary test files: 220
Network isolated (loopback only); real database integration and standalone smoke tools excluded.

---
Summary:
      duration_ms: 0.862141
      type: 'test'
      ...
    1..2006
    # tests 2006
    # suites 0
    # pass 2006
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 7882.284125

Failed subtests (if any):

First 1200 lines of TAP output (full output in workflow artifact):
    TAP version 13
    # Subtest: UI-134B canonical static paths resolve case and spelling on Vercel
    ok 1 - UI-134B canonical static paths resolve case and spelling on Vercel
      ---
      duration_ms: 2.686452
      type: 'test'
      ...
    # Subtest: UI-134B local frontend prefix, backend media and blob previews are preserved
    ok 2 - UI-134B local frontend prefix, backend media and blob previews are preserved
      ---
      duration_ms: 0.907498
      type: 'test'
      ...
    # Subtest: UI-134B spinner clears on load, error, timeout and cached image
    ok 3 - UI-134B spinner clears on load, error, timeout and cached image
      ---
      duration_ms: 2.429277
      type: 'test'
      ...
    # Subtest: UI-134B every manifest path exists with exact case
    ok 4 - UI-134B every manifest path exists with exact case
      ---
      duration_ms: 2.995193
      type: 'test'
      ...
    # Subtest: UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
    ok 5 - UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
      ---
      duration_ms: 0.789832
      type: 'test'
      ...
    # Subtest: accepts valid JPEG, PNG, WebP signatures
    ok 6 - accepts valid JPEG, PNG, WebP signatures
      ---
      duration_ms: 0.863282
      type: 'test'
      ...
    # Subtest: rejects scripts, renamed files and arbitrary bytes
    ok 7 - rejects scripts, renamed files and arbitrary bytes
      ---
      duration_ms: 0.138888
      type: 'test'
      ...
    # Subtest: prevents malformed media identifiers
    ok 8 - prevents malformed media identifiers
      ---
      duration_ms: 0.193269
      type: 'test'
      ...
    # Subtest: enforces bounded photo size
    ok 9 - enforces bounded photo size
      ---
      duration_ms: 0.121402
      type: 'test'
      ...
    # Subtest: UI-140B Admin staff and map actions use shared confirmation before write
    ok 10 - UI-140B Admin staff and map actions use shared confirmation before write
      ---
      duration_ms: 2.168616
      type: 'test'
      ...
    # Subtest: UI-140B confirmation executes callback once, locks controls, and does not replay failures
    ok 11 - UI-140B confirmation executes callback once, locks controls, and does not replay failures
      ---
      duration_ms: 3.158879
      type: 'test'
      ...
    # Subtest: UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
    ok 12 - UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
      ---
      duration_ms: 5.634905
      type: 'test'
      ...
    # Subtest: UI-140B3 active financial and housekeeping actions use the shared confirmation
    ok 13 - UI-140B3 active financial and housekeeping actions use the shared confirmation
      ---
      duration_ms: 6.351882
      type: 'test'
      ...
    # Subtest: UI156C3 removed seed UI while accommodation deletion still requires confirmation
    ok 14 - UI156C3 removed seed UI while accommodation deletion still requires confirmation
      ---
      duration_ms: 0.703423
      type: 'test'
      ...
    # Subtest: UI156C3 normal Admin UI exposes no seed button or browser write action
    ok 15 - UI156C3 normal Admin UI exposes no seed button or browser write action
      ---
      duration_ms: 1.502579
      type: 'test'
      ...
    # Subtest: UI156C3 seeding is denied by default and blocked on production even with opt-in
    ok 16 - UI156C3 seeding is denied by default and blocked on production even with opt-in
      ---
      duration_ms: 0.219248
      type: 'test'
      ...
    # Subtest: UI156C3 only explicitly enabled designated test schema can seed
    ok 17 - UI156C3 only explicitly enabled designated test schema can seed
      ---
      duration_ms: 0.127111
      type: 'test'
      ...
    # Subtest: Legacy status endpoint rejects cancellation regardless of schedule without writes
    ok 18 - Legacy status endpoint rejects cancellation regardless of schedule without writes
      ---
      duration_ms: 2.65227
      type: 'test'
      ...
    # Subtest: Unified Admin cancellation allows a confirmed operational reason before check-in
    ok 19 - Unified Admin cancellation allows a confirmed operational reason before check-in
      ---
      duration_ms: 1.119856
      type: 'test'
      ...
    # Subtest: Unified Admin No-Show rejects future check-in
    ok 20 - Unified Admin No-Show rejects future check-in
      ---
      duration_ms: 0.333779
      type: 'test'
      ...
    # Subtest: Confirmed No-Show is available exactly at scheduled check-in
    ok 21 - Confirmed No-Show is available exactly at scheduled check-in
      ---
      duration_ms: 0.251987
      type: 'test'
      ...
    # Subtest: Past unresolved approved reservations can be cancelled for an operational reason
    ok 22 - Past unresolved approved reservations can be cancelled for an operational reason
      ---
      duration_ms: 0.417455
      type: 'test'
      ...
    # Subtest: Unified cancellation rejects checked-in, terminal and invalid schedules
    ok 23 - Unified cancellation rejects checked-in, terminal and invalid schedules
      ---
      duration_ms: 0.844374
      type: 'test'
      ...
    # Subtest: Unified cancellation requires explicit confirmation and a reason
    ok 24 - Unified cancellation requires explicit confirmation and a reason
      ---
      duration_ms: 0.192759
      type: 'test'
      ...
    # Subtest: Admin renders unified staff cancellation action
    ok 25 - Admin renders unified staff cancellation action
      ---
      duration_ms: 0.527179
      type: 'test'
      ...
    # Subtest: Booking availability gives different explanations for booked vs ended
    ok 26 - Booking availability gives different explanations for booked vs ended
      ---
      duration_ms: 0.98851
      type: 'test'
      ...
    # Subtest: UI-143B compact styling is scoped to five active Admin pages and screen only
    ok 27 - UI-143B compact styling is scoped to five active Admin pages and screen only
      ---
      duration_ms: 1.568538
      type: 'test'
      ...
    # Subtest: UI-143B retains form controls and existing access boundaries
    ok 28 - UI-143B retains form controls and existing access boundaries
      ---
      duration_ms: 1.955677
      type: 'test'
      ...
    # Subtest: Admin dashboard navigation uses the approved Dashboard label without changing routes or access attributes
    ok 29 - Admin dashboard navigation uses the approved Dashboard label without changing routes or access attributes
      ---
      duration_ms: 1.539925
      type: 'test'
      ...
    # Subtest: default Manila month-to-date counts only reservations created in selected period
    ok 30 - default Manila month-to-date counts only reservations created in selected period
      ---
      duration_ms: 32.723703
      type: 'test'
      ...
    # Subtest: custom range and reset preserve live counters and all reservation records
    ok 31 - custom range and reset preserve live counters and all reservation records
      ---
      duration_ms: 5.567304
      type: 'test'
      ...
    # Subtest: period controls and overview donut alignment are scoped without affecting print
    ok 32 - period controls and overview donut alignment are scoped without affecting print
      ---
      duration_ms: 0.260389
      type: 'test'
      ...
    # Subtest: dashboard date range starts collapsed, opens on demand and closes after valid apply/reset
    ok 33 - dashboard date range starts collapsed, opens on demand and closes after valid apply/reset
      ---
      duration_ms: 5.116819
      type: 'test'
      ...
    # Subtest: UI-145 report categorical counts stay donuts; net collections support signed bars and trends stay bar/line
    ok 34 - UI-145 report categorical counts stay donuts; net collections support signed bars and trends stay bar/line
      ---
      duration_ms: 5.295036
      type: 'test'
      ...
    # Subtest: UI-145 shared donut totals, percentages, exact peso values and reduced motion
    ok 35 - UI-145 shared donut totals, percentages, exact peso values and reduced motion
      ---
      duration_ms: 20.037914
      type: 'test'
      ...
    # Subtest: UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
    ok 36 - UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
      ---
      duration_ms: 2.846952
      type: 'test'
      ...
    # Subtest: FDA-05 paid charges and entrance reconciliation use identical Manila day boundaries
    ok 37 - FDA-05 paid charges and entrance reconciliation use identical Manila day boundaries
      ---
      duration_ms: 2.747292
      type: 'test'
      ...
    # Subtest: FDA-05 invalid paid charge aggregates fail rather than display zero
    ok 38 - FDA-05 invalid paid charge aggregates fail rather than display zero
      ---
      duration_ms: 1.029942
      type: 'test'
      ...
    # Subtest: FDA-05 demo report uses one read-only consistent snapshot and releases it
    ok 39 - FDA-05 demo report uses one read-only consistent snapshot and releases it
      ---
      duration_ms: 3.825767
      type: 'test'
      ...
    # Subtest: FDA-05 incomplete financial data blocks report print and labels browser print
    ok 40 - FDA-05 incomplete financial data blocks report print and labels browser print
      ---
      duration_ms: 1.41632
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: no token denied before DB access
    ok 41 - POST /api/rooms/categories: no token denied before DB access
      ---
      duration_ms: 67.21115
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: fake Admin token denied
    ok 42 - POST /api/rooms/categories: fake Admin token denied
      ---
      duration_ms: 17.674796
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Front Desk token denied
    ok 43 - POST /api/rooms/categories: Front Desk token denied
      ---
      duration_ms: 10.476982
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Customer token denied
    ok 44 - POST /api/rooms/categories: Customer token denied
      ---
      duration_ms: 6.070442
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: valid Admin can reach handler
    ok 45 - POST /api/rooms/categories: valid Admin can reach handler
      ---
      duration_ms: 5.239643
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: no token denied before DB access
    ok 46 - POST /api/rooms/seed-defaults: no token denied before DB access
      ---
      duration_ms: 3.484696
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: fake Admin token denied
    ok 47 - POST /api/rooms/seed-defaults: fake Admin token denied
      ---
      duration_ms: 3.354942
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Front Desk token denied
    ok 48 - POST /api/rooms/seed-defaults: Front Desk token denied
      ---
      duration_ms: 3.335773
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Customer token denied
    ok 49 - POST /api/rooms/seed-defaults: Customer token denied
      ---
      duration_ms: 10.834818
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: valid Admin can reach handler
    ok 50 - POST /api/rooms/seed-defaults: valid Admin can reach handler
      ---
      duration_ms: 9.15966
      type: 'test'
      ...
    # Subtest: POST /api/rooms: no token denied before DB access
    ok 51 - POST /api/rooms: no token denied before DB access
      ---
      duration_ms: 2.300013
      type: 'test'
      ...
    # Subtest: POST /api/rooms: fake Admin token denied
    ok 52 - POST /api/rooms: fake Admin token denied
      ---
      duration_ms: 5.131121
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Front Desk token denied
    ok 53 - POST /api/rooms: Front Desk token denied
      ---
      duration_ms: 7.490998
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Customer token denied
    ok 54 - POST /api/rooms: Customer token denied
      ---
      duration_ms: 1.891241
      type: 'test'
      ...
    # Subtest: POST /api/rooms: valid Admin can reach handler
    ok 55 - POST /api/rooms: valid Admin can reach handler
      ---
      duration_ms: 4.017042
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: no token denied before DB access
    ok 56 - PUT /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 10.991043
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: fake Admin token denied
    ok 57 - PUT /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 4.675679
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Front Desk token denied
    ok 58 - PUT /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 3.064217
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Customer token denied
    ok 59 - PUT /api/rooms/7: Customer token denied
      ---
      duration_ms: 2.647673
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: valid Admin can reach handler
    ok 60 - PUT /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 3.003636
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: no token denied before DB access
    ok 61 - DELETE /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 7.066227
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: fake Admin token denied
    ok 62 - DELETE /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 3.89485
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Front Desk token denied
    ok 63 - DELETE /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 4.774097
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Customer token denied
    ok 64 - DELETE /api/rooms/7: Customer token denied
      ---
      duration_ms: 3.477926
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: valid Admin can reach handler
    ok 65 - DELETE /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 4.93691
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: no token denied before DB access
    ok 66 - POST /api/map-markers: no token denied before DB access
      ---
      duration_ms: 4.631152
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: fake Admin token denied
    ok 67 - POST /api/map-markers: fake Admin token denied
      ---
      duration_ms: 2.749195
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Front Desk token denied
    ok 68 - POST /api/map-markers: Front Desk token denied
      ---
      duration_ms: 3.337796
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Customer token denied
    ok 69 - POST /api/map-markers: Customer token denied
      ---
      duration_ms: 4.174819
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: valid Admin can reach handler
    ok 70 - POST /api/map-markers: valid Admin can reach handler
      ---
      duration_ms: 2.000089
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: no token denied before DB access
    ok 71 - PUT /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 1.451342
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: fake Admin token denied
    ok 72 - PUT /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 1.49628
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Front Desk token denied
    ok 73 - PUT /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 1.469559
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Customer token denied
    ok 74 - PUT /api/map-markers/7: Customer token denied
      ---
      duration_ms: 1.405173
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: valid Admin can reach handler
    ok 75 - PUT /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 1.506826
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: no token denied before DB access
    ok 76 - DELETE /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 1.925402
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: fake Admin token denied
    ok 77 - DELETE /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 1.855838
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Front Desk token denied
    ok 78 - DELETE /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 2.348675
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Customer token denied
    ok 79 - DELETE /api/map-markers/7: Customer token denied
      ---
      duration_ms: 3.117967
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: valid Admin can reach handler
    ok 80 - DELETE /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 2.622005
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/categories
    ok 81 - Public browsing stays read-only: GET /api/rooms/categories
      ---
      duration_ms: 2.136007
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms
    ok 82 - Public browsing stays read-only: GET /api/rooms
      ---
      duration_ms: 3.114422
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/available
    ok 83 - Public browsing stays read-only: GET /api/rooms/available
      ---
      duration_ms: 1.314047
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/7
    ok 84 - Public browsing stays read-only: GET /api/rooms/7
      ---
      duration_ms: 2.202287
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/map-markers
    ok 85 - Public browsing stays read-only: GET /api/map-markers
      ---
      duration_ms: 2.013123
      type: 'test'
      ...
    # Subtest: Admin token cannot bypass current Front Desk database role
    ok 86 - Admin token cannot bypass current Front Desk database role
      ---
      duration_ms: 2.134315
      type: 'test'
      ...
    # Subtest: Disabled Admin token cannot modify Map Editor data
    ok 87 - Disabled Admin token cannot modify Map Editor data
      ---
      duration_ms: 2.538079
      type: 'test'
      ...
    # Subtest: Unverified Admin token cannot change accommodation prices
    ok 88 - Unverified Admin token cannot change accommodation prices
      ---
      duration_ms: 9.112279
      type: 'test'
      ...
    # Subtest: Admin Accommodation UI sends bearer token on mutations
    ok 89 - Admin Accommodation UI sends bearer token on mutations
      ---
      duration_ms: 1.137693
      type: 'test'
      ...
    # Subtest: Admin Map Editor UI sends bearer token on mutations
    ok 90 - Admin Map Editor UI sends bearer token on mutations
      ---
      duration_ms: 0.76817
      type: 'test'
      ...
    # Subtest: Seed route permits only signed Admin with explicit test opt-in, never defaultdb
    ok 91 - Seed route permits only signed Admin with explicit test opt-in, never defaultdb
      ---
      duration_ms: 6.666388
      type: 'test'
      ...
    # Subtest: UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
    ok 92 - UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
      ---
      duration_ms: 2.233533
      type: 'test'
      ...
    # Subtest: UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
    ok 93 - UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
      ---
      duration_ms: 1.85086
      type: 'test'
      ...
    # Subtest: UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
    ok 94 - UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
      ---
      duration_ms: 1.608477
      type: 'test'
      ...
    # Subtest: UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
    ok 95 - UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
      ---
      duration_ms: 0.438126
      type: 'test'
      ...
    # Subtest: UI-134E all seven active Admin pages use scoped loading helper and valid scripts
    ok 96 - UI-134E all seven active Admin pages use scoped loading helper and valid scripts
      ---
      duration_ms: 6.372679
      type: 'test'
      ...
    # Subtest: map and marker layer use the same scrollable mobile viewport
    ok 97 - map and marker layer use the same scrollable mobile viewport
      ---
      duration_ms: 1.126877
      type: 'test'
      ...
    # Subtest: mobile screen scrolls enlarged map horizontally instead of shrinking markers
    ok 98 - mobile screen scrolls enlarged map horizontally instead of shrinking markers
      ---
      duration_ms: 0.345787
      type: 'test'
      ...
    # Subtest: existing percentage calculation remains correct when canvas scrolls
    ok 99 - existing percentage calculation remains correct when canvas scrolls
      ---
      duration_ms: 1.281408
      type: 'test'
      ...
    # Subtest: UI-148 Manage Map is collapsed by default, retains controls and visible status
    ok 100 - UI-148 Manage Map is collapsed by default, retains controls and visible status
      ---
      duration_ms: 0.855771
      type: 'test'
      ...
    # Subtest: UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
    ok 101 - UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
      ---
      duration_ms: 0.338947
      type: 'test'
      ...
    # Subtest: UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
    ok 102 - UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
      ---
      duration_ms: 1.089391
      type: 'test'
      ...
    # Subtest: UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
    ok 103 - UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
      ---
      duration_ms: 1.054258
      type: 'test'
      ...
    # Subtest: UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
    ok 104 - UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
      ---
      duration_ms: 0.152798
      type: 'test'
      ...
    # Subtest: UI-148C coordinate inputs and list labels are removed; movement remains available
    ok 105 - UI-148C coordinate inputs and list labels are removed; movement remains available
      ---
      duration_ms: 0.312457
      type: 'test'
      ...
    # Subtest: UI-148C marker movement clamps values, obeys locks and preserves non-position edits
    ok 106 - UI-148C marker movement clamps values, obeys locks and preserves non-position edits
      ---
      duration_ms: 0.849802
      type: 'test'
      ...
    # Subtest: QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
    ok 107 - QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
      ---
      duration_ms: 8.107636
      type: 'test'
      ...
    # Subtest: all Admin navbar pages load mobile navigation and a valid favicon path
    ok 108 - all Admin navbar pages load mobile navigation and a valid favicon path
      ---
      duration_ms: 3.127822
      type: 'test'
      ...
    # Subtest: responsive CSS makes the mobile toggle and open menu visible
    ok 109 - responsive CSS makes the mobile toggle and open menu visible
      ---
      duration_ms: 0.291096
      type: 'test'
      ...
    # Subtest: mobile menu supports open, Escape, link selection and desktop reset
    ok 110 - mobile menu supports open, Escape, link selection and desktop reset
      ---
      duration_ms: 1.723519
      type: 'test'
      ...
    # Subtest: Seven Admin-only pages load the same theme last and opt in via body class
    ok 111 - Seven Admin-only pages load the same theme last and opt in via body class
      ---
      duration_ms: 1.375599
      type: 'test'
      ...
    # Subtest: Shared Front Desk pages and Admin redirects are not visually modified
    ok 112 - Shared Front Desk pages and Admin redirects are not visually modified
      ---
      duration_ms: 1.017213
      type: 'test'
      ...
    # Subtest: Muted Admin palette uses Manager navy/teal colors and neutral cards
    ok 113 - Muted Admin palette uses Manager navy/teal colors and neutral cards
      ---
      duration_ms: 0.261231
      type: 'test'
      ...
    # Subtest: Screen-only, scoped stylesheet never changes printed reports or booking logic
    ok 114 - Screen-only, scoped stylesheet never changes printed reports or booking logic
      ---
      duration_ms: 0.290495
      type: 'test'
      ...
    # Subtest: Theme does not remove Admin operational and financial controls
    ok 115 - Theme does not remove Admin operational and financial controls
      ---
      duration_ms: 0.325857
      type: 'test'
      ...
    # Subtest: /api/bookings: missing token cannot cancel
    ok 116 - /api/bookings: missing token cannot cancel
      ---
      duration_ms: 78.632011
      type: 'test'
      ...
    # Subtest: /api/bookings: fake token cannot cancel
    ok 117 - /api/bookings: fake token cannot cancel
      ---
      duration_ms: 15.116568
      type: 'test'
      ...
    # Subtest: /api/bookings: Front Desk token cannot cancel
    ok 118 - /api/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 7.294158
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current frontdesk role
    ok 119 - /api/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 7.81637
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current staff role
    ok 120 - /api/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 9.571257
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current manager role
    ok 121 - /api/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 3.783794
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current owner role
    ok 122 - /api/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 6.296646
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current housekeeping role
    ok 123 - /api/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 2.855264
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current customer role
    ok 124 - /api/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 9.547582
      type: 'test'
      ...
    # Subtest: /api/bookings: disabled Admin is blocked
    ok 125 - /api/bookings: disabled Admin is blocked
      ---
      duration_ms: 3.527601
      type: 'test'
      ...
    # Subtest: /api/bookings: unverified Admin is blocked
    ok 126 - /api/bookings: unverified Admin is blocked
      ---
      duration_ms: 5.681174
      type: 'test'
      ...
    # Subtest: /api/bookings: direct completion is blocked before reading a reservation
    ok 127 - /api/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 9.368143
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to pending
    ok 128 - /api/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 4.19546
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to approved
    ok 129 - /api/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 3.296104
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to rejected
    ok 130 - /api/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 9.525704
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to cancelled
    ok 131 - /api/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 3.740389
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 103 cannot be reopened
    ok 132 - /api/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 2.553272
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 104 cannot be reopened
    ok 133 - /api/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 2.208866
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 105 cannot be reopened
    ok 134 - /api/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 2.876436
      type: 'test'
      ...
    # Subtest: /api/bookings: legacy pre-check-in cancellation cannot bypass staff audit (101)
    ok 135 - /api/bookings: legacy pre-check-in cancellation cannot bypass staff audit (101)
      ---
      duration_ms: 10.453568
      type: 'test'
      ...
    # Subtest: /api/bookings: legacy pre-check-in cancellation cannot bypass staff audit (106)
    ok 136 - /api/bookings: legacy pre-check-in cancellation cannot bypass staff audit (106)
      ---
      duration_ms: 6.541452
      type: 'test'
      ...
    # Subtest: /api/bookings: expired or missing cancellation schedule cannot change reservation
    ok 137 - /api/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 4.999022
      type: 'test'
      ...
    # Subtest: /api/bookings: retrying an unchanged pre-check-in status does not write
    ok 138 - /api/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 2.701474
      type: 'test'
      ...
    # Subtest: /api/bookings: invalid IDs and status are rejected without reservation writes
    ok 139 - /api/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 12.827511
      type: 'test'
      ...
    # Subtest: /api/bookings: missing reservation returns 404
    ok 140 - /api/bookings: missing reservation returns 404
      ---
      duration_ms: 4.1588
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent check-in cannot be overwritten
    ok 141 - /api/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 2.073274
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent completion cannot be overwritten
    ok 142 - /api/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 1.923669
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing token cannot cancel
    ok 143 - /api/admin/bookings: missing token cannot cancel
      ---
      duration_ms: 1.654556
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: fake token cannot cancel
    ok 144 - /api/admin/bookings: fake token cannot cancel
      ---
      duration_ms: 1.807506
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: Front Desk token cannot cancel
    ok 145 - /api/admin/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 1.784401
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current frontdesk role
    ok 146 - /api/admin/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 1.76392
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current staff role
    ok 147 - /api/admin/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 2.625399
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current manager role
    ok 148 - /api/admin/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 2.070839
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current owner role
    ok 149 - /api/admin/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 1.740115
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current housekeeping role
    ok 150 - /api/admin/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 2.301204
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current customer role
    ok 151 - /api/admin/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 3.283555
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: disabled Admin is blocked
    ok 152 - /api/admin/bookings: disabled Admin is blocked
      ---
      duration_ms: 2.5054
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: unverified Admin is blocked
    ok 153 - /api/admin/bookings: unverified Admin is blocked
      ---
      duration_ms: 1.921737
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: direct completion is blocked before reading a reservation
    ok 154 - /api/admin/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 2.121606
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to pending
    ok 155 - /api/admin/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 2.583877
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to approved
    ok 156 - /api/admin/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 2.024951
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to rejected
    ok 157 - /api/admin/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 6.917825
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to cancelled
    ok 158 - /api/admin/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 1.733725
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 103 cannot be reopened
    ok 159 - /api/admin/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 1.700074
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 104 cannot be reopened
    ok 160 - /api/admin/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 1.702658
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 105 cannot be reopened
    ok 161 - /api/admin/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 1.682338
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: legacy pre-check-in cancellation cannot bypass staff audit (101)
    ok 162 - /api/admin/bookings: legacy pre-check-in cancellation cannot bypass staff audit (101)
      ---
      duration_ms: 1.719494
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: legacy pre-check-in cancellation cannot bypass staff audit (106)
    ok 163 - /api/admin/bookings: legacy pre-check-in cancellation cannot bypass staff audit (106)
      ---
      duration_ms: 1.428689
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
    ok 164 - /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 2.857157
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: retrying an unchanged pre-check-in status does not write
    ok 165 - /api/admin/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 1.435889
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: invalid IDs and status are rejected without reservation writes
    ok 166 - /api/admin/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 6.531131
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing reservation returns 404
    ok 167 - /api/admin/bookings: missing reservation returns 404
      ---
      duration_ms: 1.768402
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent check-in cannot be overwritten
    ok 168 - /api/admin/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 2.251836
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent completion cannot be overwritten
    ok 169 - /api/admin/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 1.713846
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: missing caller cannot write payment state
    ok 170 - legacy payment 101/mark-paid: missing caller cannot write payment state
      ---
      duration_ms: 1.861696
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: fake caller cannot write payment state
    ok 171 - legacy payment 101/mark-paid: fake caller cannot write payment state
      ---
      duration_ms: 1.696289
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Front Desk caller cannot write payment state
    ok 172 - legacy payment 101/mark-paid: Front Desk caller cannot write payment state
      ---
      duration_ms: 1.829949
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Admin caller cannot write payment state
    ok 173 - legacy payment 101/mark-paid: Admin caller cannot write payment state
      ---
      duration_ms: 1.806354
      type: 'test'
      ...
    # Subtest: legacy payment 101: missing caller cannot write payment state
    ok 174 - legacy payment 101: missing caller cannot write payment state
      ---
      duration_ms: 2.159944
      type: 'test'
      ...
    # Subtest: legacy payment 101: fake caller cannot write payment state
    ok 175 - legacy payment 101: fake caller cannot write payment state
      ---
      duration_ms: 1.989197
      type: 'test'
      ...
    # Subtest: legacy payment 101: Front Desk caller cannot write payment state
    ok 176 - legacy payment 101: Front Desk caller cannot write payment state
      ---
      duration_ms: 2.059172
      type: 'test'
      ...
    # Subtest: legacy payment 101: Admin caller cannot write payment state
    ok 177 - legacy payment 101: Admin caller cannot write payment state
      ---
      duration_ms: 2.109818
      type: 'test'
      ...
    # Subtest: UI-77 six overview cards preserve every existing metric ID once
    ok 178 - UI-77 six overview cards preserve every existing metric ID once
      ---
      duration_ms: 1.180928
      type: 'test'
      ...
    # Subtest: UI-77 existing counters and revenue remain intact while daily sources combine
    ok 179 - UI-77 existing counters and revenue remain intact while daily sources combine
      ---
      duration_ms: 3.210776
      type: 'test'
      ...
    # Subtest: UI-77 dashboard responsive grid has three, two, and one columns
    ok 180 - UI-77 dashboard responsive grid has three, two, and one columns
      ---
      duration_ms: 0.28066
      type: 'test'
      ...
    # Subtest: UI-156B2 five status options group unsuccessful reservations without changing records
    ok 181 - UI-156B2 five status options group unsuccessful reservations without changing records
      ---
      duration_ms: 3.276926
      type: 'test'
      ...
    # Subtest: Admin password disclosure begins hidden and preserves signed password API
    ok 182 - Admin password disclosure begins hidden and preserves signed password API
      ---
      duration_ms: 1.176721
      type: 'test'
      ...
    # Subtest: Open, close, reset passwords and prevent collapse during submission
    ok 183 - Open, close, reset passwords and prevent collapse during submission
      ---
      duration_ms: 1.548729
      type: 'test'
      ...
    # Subtest: Admin receipt offers distinct thermal and A4 controls
    ok 184 - Admin receipt offers distinct thermal and A4 controls
      ---
      duration_ms: 1.00239
      type: 'test'
      ...
    # Subtest: A4 print stylesheet names A4 paper and retains thermal CSS
    ok 185 - A4 print stylesheet names A4 paper and retains thermal CSS
      ---
      duration_ms: 0.375211
      type: 'test'
      ...
    # Subtest: printer controls choose a mode and return to normal after preview
    ok 186 - printer controls choose a mode and return to normal after preview
      ---
      duration_ms: 1.444392
      type: 'test'
      ...
    # Subtest: Admin receipt HTML includes the preview container and stylesheet
    ok 187 - Admin receipt HTML includes the preview container and stylesheet
      ---
      duration_ms: 1.367036
      type: 'test'
      ...
    # Subtest: Admin CSS overrides legacy hidden \#thermalReceipt rule
    ok 188 - Admin CSS overrides legacy hidden \#thermalReceipt rule
      ---
      duration_ms: 0.309603
      type: 'test'
      ...
    # Subtest: Admin receipt retains 80mm preview and print layout
    ok 189 - Admin receipt retains 80mm preview and print layout
      ---
      duration_ms: 0.29408
      type: 'test'
      ...
    # Subtest: Admin receipt loader renders content or a visible error
    ok 190 - Admin receipt loader renders content or a visible error
      ---
      duration_ms: 0.223505
      type: 'test'
      ...
    # Subtest: Bar charts hide the misleading single-swatch legend
    ok 191 - Bar charts hide the misleading single-swatch legend
      ---
      duration_ms: 1.911351
      type: 'test'
      ...
    # Subtest: Most-booked accommodation displays whole-number count ticks
    ok 192 - Most-booked accommodation displays whole-number count ticks
      ---
      duration_ms: 1.099035
      type: 'test'
      ...
    # Subtest: Only signed Admin can read independent financial report
    ok 193 - Only signed Admin can read independent financial report
      ---
      duration_ms: 1.6097
      type: 'test'
      ...
    # Subtest: Invalid dates rejected without database queries
    ok 194 - Invalid dates rejected without database queries
      ---
      duration_ms: 0.870373
      type: 'test'
      ...
    # Subtest: Dated verified PHP receipts counted before check-in, independently of reservation date/status
    ok 195 - Dated verified PHP receipts counted before check-in, independently of reservation date/status
      ---
      duration_ms: 2.0675
      type: 'test'
      ...
    # Subtest: Manual snapshot residual, entrance and bed amounts added once
    ok 196 - Manual snapshot residual, entrance and bed amounts added once
      ---
      duration_ms: 0.294351
      type: 'test'
      ...
    # Subtest: Admin card reads financial rows independent of filtered bookings and fails closed
    ok 197 - Admin card reads financial rows independent of filtered bookings and fails closed
      ---
      duration_ms: 1.802939
      type: 'test'
      ...
    # Subtest: REV-13: pending refunds remain collected and queue includes all dates
    ok 198 - REV-13: pending refunds remain collected and queue includes all dates
      ---
      duration_ms: 0.346899
      type: 'test'
      ...
    # Subtest: REV-13: same-period completed refund deducts exactly once
    ok 199 - REV-13: same-period completed refund deducts exactly once
      ---
      duration_ms: 0.232788
      type: 'test'
      ...
    # Subtest: REV-13: cross-month refund alone produces negative net and correct UTC boundaries
    ok 200 - REV-13: cross-month refund alone produces negative net and correct UTC boundaries
      ---
      duration_ms: 0.308282
      type: 'test'
