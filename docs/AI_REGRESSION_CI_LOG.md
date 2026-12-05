# Isolated System Regression — testing branch

Source commit: 35ab52e082961c7a30d1292e3a07f9d63c8cb061
Exit code: 0

Discovered ordinary test files: 163
Network isolated (loopback only); real database integration and standalone smoke tools excluded.

---
Summary:
      duration_ms: 0.975274
      type: 'test'
      ...
    1..1617
    # tests 1617
    # suites 0
    # pass 1617
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 8285.639432

Failed subtests (if any):

First 1200 lines of TAP output (full output in workflow artifact):
    TAP version 13
    # Subtest: UI-134B canonical static paths resolve case and spelling on Vercel
    ok 1 - UI-134B canonical static paths resolve case and spelling on Vercel
      ---
      duration_ms: 4.050767
      type: 'test'
      ...
    # Subtest: UI-134B local frontend prefix, backend media and blob previews are preserved
    ok 2 - UI-134B local frontend prefix, backend media and blob previews are preserved
      ---
      duration_ms: 1.210436
      type: 'test'
      ...
    # Subtest: UI-134B spinner clears on load, error, timeout and cached image
    ok 3 - UI-134B spinner clears on load, error, timeout and cached image
      ---
      duration_ms: 2.683697
      type: 'test'
      ...
    # Subtest: UI-134B every manifest path exists with exact case
    ok 4 - UI-134B every manifest path exists with exact case
      ---
      duration_ms: 5.570885
      type: 'test'
      ...
    # Subtest: UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
    ok 5 - UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
      ---
      duration_ms: 1.141006
      type: 'test'
      ...
    # Subtest: accepts valid JPEG, PNG, WebP signatures
    ok 6 - accepts valid JPEG, PNG, WebP signatures
      ---
      duration_ms: 1.243077
      type: 'test'
      ...
    # Subtest: rejects scripts, renamed files and arbitrary bytes
    ok 7 - rejects scripts, renamed files and arbitrary bytes
      ---
      duration_ms: 0.187392
      type: 'test'
      ...
    # Subtest: prevents malformed media identifiers
    ok 8 - prevents malformed media identifiers
      ---
      duration_ms: 0.30844
      type: 'test'
      ...
    # Subtest: enforces bounded photo size
    ok 9 - enforces bounded photo size
      ---
      duration_ms: 0.147076
      type: 'test'
      ...
    # Subtest: UI-140B Admin staff and map actions use shared confirmation before write
    ok 10 - UI-140B Admin staff and map actions use shared confirmation before write
      ---
      duration_ms: 3.023315
      type: 'test'
      ...
    # Subtest: UI-140B confirmation executes callback once, locks controls, and does not replay failures
    ok 11 - UI-140B confirmation executes callback once, locks controls, and does not replay failures
      ---
      duration_ms: 2.890175
      type: 'test'
      ...
    # Subtest: UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
    ok 12 - UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
      ---
      duration_ms: 9.587519
      type: 'test'
      ...
    # Subtest: UI-140B3 active financial and housekeeping actions use the shared confirmation
    ok 13 - UI-140B3 active financial and housekeeping actions use the shared confirmation
      ---
      duration_ms: 11.17798
      type: 'test'
      ...
    # Subtest: Cancel seed confirmation never sends a database-writing request
    ok 14 - Cancel seed confirmation never sends a database-writing request
      ---
      duration_ms: 3.205197
      type: 'test'
      ...
    # Subtest: Confirmed seed makes one request and refreshes inventory
    ok 15 - Confirmed seed makes one request and refreshes inventory
      ---
      duration_ms: 2.290006
      type: 'test'
      ...
    # Subtest: Busy inventory blocks seeding before confirmation or request
    ok 16 - Busy inventory blocks seeding before confirmation or request
      ---
      duration_ms: 0.984201
      type: 'test'
      ...
    # Subtest: allows approved future reservation to be cancelled by Admin
    ok 17 - allows approved future reservation to be cancelled by Admin
      ---
      duration_ms: 2.131849
      type: 'test'
      ...
    # Subtest: rejects cancellation after scheduled check-in time
    ok 18 - rejects cancellation after scheduled check-in time
      ---
      duration_ms: 0.546638
      type: 'test'
      ...
    # Subtest: rejects cancellation exactly at check-in start
    ok 19 - rejects cancellation exactly at check-in start
      ---
      duration_ms: 1.130846
      type: 'test'
      ...
    # Subtest: rejects cancellation of a previously checked-in stay
    ok 20 - rejects cancellation of a previously checked-in stay
      ---
      duration_ms: 0.279405
      type: 'test'
      ...
    # Subtest: rejects cancellation when any accommodation item has invalid schedule
    ok 21 - rejects cancellation when any accommodation item has invalid schedule
      ---
      duration_ms: 0.429467
      type: 'test'
      ...
    # Subtest: rejects cancellation for completed or No-Show records
    ok 22 - rejects cancellation for completed or No-Show records
      ---
      duration_ms: 0.359586
      type: 'test'
      ...
    # Subtest: Admin UI hides cancellation after first check-in and retains No-Show option
    ok 23 - Admin UI hides cancellation after first check-in and retains No-Show option
      ---
      duration_ms: 0.685529
      type: 'test'
      ...
    # Subtest: Booking availability gives different explanations for booked vs ended
    ok 24 - Booking availability gives different explanations for booked vs ended
      ---
      duration_ms: 0.910002
      type: 'test'
      ...
    # Subtest: UI-143B compact styling is scoped to five active Admin pages and screen only
    ok 25 - UI-143B compact styling is scoped to five active Admin pages and screen only
      ---
      duration_ms: 2.386468
      type: 'test'
      ...
    # Subtest: UI-143B retains form controls and existing access boundaries
    ok 26 - UI-143B retains form controls and existing access boundaries
      ---
      duration_ms: 2.205878
      type: 'test'
      ...
    # Subtest: UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
    ok 27 - UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
      ---
      duration_ms: 5.484594
      type: 'test'
      ...
    # Subtest: UI-145 shared donut totals, percentages, exact peso values and reduced motion
    ok 28 - UI-145 shared donut totals, percentages, exact peso values and reduced motion
      ---
      duration_ms: 40.572935
      type: 'test'
      ...
    # Subtest: UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
    ok 29 - UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
      ---
      duration_ms: 3.363685
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: no token denied before DB access
    ok 30 - POST /api/rooms/categories: no token denied before DB access
      ---
      duration_ms: 98.995925
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: fake Admin token denied
    ok 31 - POST /api/rooms/categories: fake Admin token denied
      ---
      duration_ms: 27.153581
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Front Desk token denied
    ok 32 - POST /api/rooms/categories: Front Desk token denied
      ---
      duration_ms: 11.996127
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Customer token denied
    ok 33 - POST /api/rooms/categories: Customer token denied
      ---
      duration_ms: 5.203815
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: valid Admin can reach handler
    ok 34 - POST /api/rooms/categories: valid Admin can reach handler
      ---
      duration_ms: 7.560407
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: no token denied before DB access
    ok 35 - POST /api/rooms/seed-defaults: no token denied before DB access
      ---
      duration_ms: 4.5785
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: fake Admin token denied
    ok 36 - POST /api/rooms/seed-defaults: fake Admin token denied
      ---
      duration_ms: 4.561507
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Front Desk token denied
    ok 37 - POST /api/rooms/seed-defaults: Front Desk token denied
      ---
      duration_ms: 10.945161
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Customer token denied
    ok 38 - POST /api/rooms/seed-defaults: Customer token denied
      ---
      duration_ms: 9.505414
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: valid Admin can reach handler
    ok 39 - POST /api/rooms/seed-defaults: valid Admin can reach handler
      ---
      duration_ms: 6.14757
      type: 'test'
      ...
    # Subtest: POST /api/rooms: no token denied before DB access
    ok 40 - POST /api/rooms: no token denied before DB access
      ---
      duration_ms: 4.206409
      type: 'test'
      ...
    # Subtest: POST /api/rooms: fake Admin token denied
    ok 41 - POST /api/rooms: fake Admin token denied
      ---
      duration_ms: 11.057893
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Front Desk token denied
    ok 42 - POST /api/rooms: Front Desk token denied
      ---
      duration_ms: 15.521481
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Customer token denied
    ok 43 - POST /api/rooms: Customer token denied
      ---
      duration_ms: 7.495034
      type: 'test'
      ...
    # Subtest: POST /api/rooms: valid Admin can reach handler
    ok 44 - POST /api/rooms: valid Admin can reach handler
      ---
      duration_ms: 3.198254
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: no token denied before DB access
    ok 45 - PUT /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 8.939661
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: fake Admin token denied
    ok 46 - PUT /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 8.967152
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Front Desk token denied
    ok 47 - PUT /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 5.34422
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Customer token denied
    ok 48 - PUT /api/rooms/7: Customer token denied
      ---
      duration_ms: 5.053102
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: valid Admin can reach handler
    ok 49 - PUT /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 4.233301
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: no token denied before DB access
    ok 50 - DELETE /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 6.770491
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: fake Admin token denied
    ok 51 - DELETE /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 6.023387
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Front Desk token denied
    ok 52 - DELETE /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 5.503428
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Customer token denied
    ok 53 - DELETE /api/rooms/7: Customer token denied
      ---
      duration_ms: 7.670584
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: valid Admin can reach handler
    ok 54 - DELETE /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 13.562273
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: no token denied before DB access
    ok 55 - POST /api/map-markers: no token denied before DB access
      ---
      duration_ms: 5.941663
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: fake Admin token denied
    ok 56 - POST /api/map-markers: fake Admin token denied
      ---
      duration_ms: 4.103436
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Front Desk token denied
    ok 57 - POST /api/map-markers: Front Desk token denied
      ---
      duration_ms: 3.253208
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Customer token denied
    ok 58 - POST /api/map-markers: Customer token denied
      ---
      duration_ms: 7.076928
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: valid Admin can reach handler
    ok 59 - POST /api/map-markers: valid Admin can reach handler
      ---
      duration_ms: 2.948922
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: no token denied before DB access
    ok 60 - PUT /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 2.745923
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: fake Admin token denied
    ok 61 - PUT /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 3.631799
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Front Desk token denied
    ok 62 - PUT /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 3.46209
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Customer token denied
    ok 63 - PUT /api/map-markers/7: Customer token denied
      ---
      duration_ms: 3.219074
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: valid Admin can reach handler
    ok 64 - PUT /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 3.860559
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: no token denied before DB access
    ok 65 - DELETE /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 4.089981
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: fake Admin token denied
    ok 66 - DELETE /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 3.761753
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Front Desk token denied
    ok 67 - DELETE /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 4.558272
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Customer token denied
    ok 68 - DELETE /api/map-markers/7: Customer token denied
      ---
      duration_ms: 5.273707
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: valid Admin can reach handler
    ok 69 - DELETE /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 4.95655
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/categories
    ok 70 - Public browsing stays read-only: GET /api/rooms/categories
      ---
      duration_ms: 4.116722
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms
    ok 71 - Public browsing stays read-only: GET /api/rooms
      ---
      duration_ms: 3.766242
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/available
    ok 72 - Public browsing stays read-only: GET /api/rooms/available
      ---
      duration_ms: 2.522243
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/7
    ok 73 - Public browsing stays read-only: GET /api/rooms/7
      ---
      duration_ms: 3.688045
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/map-markers
    ok 74 - Public browsing stays read-only: GET /api/map-markers
      ---
      duration_ms: 2.403068
      type: 'test'
      ...
    # Subtest: Admin token cannot bypass current Front Desk database role
    ok 75 - Admin token cannot bypass current Front Desk database role
      ---
      duration_ms: 2.674258
      type: 'test'
      ...
    # Subtest: Disabled Admin token cannot modify Map Editor data
    ok 76 - Disabled Admin token cannot modify Map Editor data
      ---
      duration_ms: 3.683887
      type: 'test'
      ...
    # Subtest: Unverified Admin token cannot change accommodation prices
    ok 77 - Unverified Admin token cannot change accommodation prices
      ---
      duration_ms: 9.552132
      type: 'test'
      ...
    # Subtest: Admin Accommodation UI sends bearer token on mutations
    ok 78 - Admin Accommodation UI sends bearer token on mutations
      ---
      duration_ms: 1.455897
      type: 'test'
      ...
    # Subtest: Admin Map Editor UI sends bearer token on mutations
    ok 79 - Admin Map Editor UI sends bearer token on mutations
      ---
      duration_ms: 1.091633
      type: 'test'
      ...
    # Subtest: UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
    ok 80 - UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
      ---
      duration_ms: 2.948615
      type: 'test'
      ...
    # Subtest: UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
    ok 81 - UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
      ---
      duration_ms: 2.549695
      type: 'test'
      ...
    # Subtest: UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
    ok 82 - UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
      ---
      duration_ms: 1.884864
      type: 'test'
      ...
    # Subtest: UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
    ok 83 - UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
      ---
      duration_ms: 0.566526
      type: 'test'
      ...
    # Subtest: UI-134E all seven active Admin pages use scoped loading helper and valid scripts
    ok 84 - UI-134E all seven active Admin pages use scoped loading helper and valid scripts
      ---
      duration_ms: 7.215317
      type: 'test'
      ...
    # Subtest: map and marker layer use the same scrollable mobile viewport
    ok 85 - map and marker layer use the same scrollable mobile viewport
      ---
      duration_ms: 1.065393
      type: 'test'
      ...
    # Subtest: mobile screen scrolls enlarged map horizontally instead of shrinking markers
    ok 86 - mobile screen scrolls enlarged map horizontally instead of shrinking markers
      ---
      duration_ms: 0.305265
      type: 'test'
      ...
    # Subtest: existing percentage calculation remains correct when canvas scrolls
    ok 87 - existing percentage calculation remains correct when canvas scrolls
      ---
      duration_ms: 1.265469
      type: 'test'
      ...
    # Subtest: UI-148 Manage Map is collapsed by default, retains controls and visible status
    ok 88 - UI-148 Manage Map is collapsed by default, retains controls and visible status
      ---
      duration_ms: 1.908328
      type: 'test'
      ...
    # Subtest: UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
    ok 89 - UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
      ---
      duration_ms: 0.685288
      type: 'test'
      ...
    # Subtest: UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
    ok 90 - UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
      ---
      duration_ms: 2.072217
      type: 'test'
      ...
    # Subtest: UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
    ok 91 - UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
      ---
      duration_ms: 1.390525
      type: 'test'
      ...
    # Subtest: UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
    ok 92 - UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
      ---
      duration_ms: 0.307949
      type: 'test'
      ...
    # Subtest: UI-148C coordinate inputs and list labels are removed; movement remains available
    ok 93 - UI-148C coordinate inputs and list labels are removed; movement remains available
      ---
      duration_ms: 0.644743
      type: 'test'
      ...
    # Subtest: UI-148C marker movement clamps values, obeys locks and preserves non-position edits
    ok 94 - UI-148C marker movement clamps values, obeys locks and preserves non-position edits
      ---
      duration_ms: 1.53677
      type: 'test'
      ...
    # Subtest: QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
    ok 95 - QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
      ---
      duration_ms: 16.132865
      type: 'test'
      ...
    # Subtest: all Admin navbar pages load mobile navigation and a valid favicon path
    ok 96 - all Admin navbar pages load mobile navigation and a valid favicon path
      ---
      duration_ms: 3.893131
      type: 'test'
      ...
    # Subtest: responsive CSS makes the mobile toggle and open menu visible
    ok 97 - responsive CSS makes the mobile toggle and open menu visible
      ---
      duration_ms: 0.39393
      type: 'test'
      ...
    # Subtest: mobile menu supports open, Escape, link selection and desktop reset
    ok 98 - mobile menu supports open, Escape, link selection and desktop reset
      ---
      duration_ms: 2.239091
      type: 'test'
      ...
    # Subtest: Seven Admin-only pages load the same theme last and opt in via body class
    ok 99 - Seven Admin-only pages load the same theme last and opt in via body class
      ---
      duration_ms: 1.910964
      type: 'test'
      ...
    # Subtest: Shared Front Desk pages and Admin redirects are not visually modified
    ok 100 - Shared Front Desk pages and Admin redirects are not visually modified
      ---
      duration_ms: 1.263175
      type: 'test'
      ...
    # Subtest: Muted Admin palette uses Manager navy/teal colors and neutral cards
    ok 101 - Muted Admin palette uses Manager navy/teal colors and neutral cards
      ---
      duration_ms: 0.32457
      type: 'test'
      ...
    # Subtest: Screen-only, scoped stylesheet never changes printed reports or booking logic
    ok 102 - Screen-only, scoped stylesheet never changes printed reports or booking logic
      ---
      duration_ms: 0.428907
      type: 'test'
      ...
    # Subtest: Theme does not remove Admin operational and financial controls
    ok 103 - Theme does not remove Admin operational and financial controls
      ---
      duration_ms: 0.483008
      type: 'test'
      ...
    # Subtest: /api/bookings: missing token cannot cancel
    ok 104 - /api/bookings: missing token cannot cancel
      ---
      duration_ms: 124.096566
      type: 'test'
      ...
    # Subtest: /api/bookings: fake token cannot cancel
    ok 105 - /api/bookings: fake token cannot cancel
      ---
      duration_ms: 17.755258
      type: 'test'
      ...
    # Subtest: /api/bookings: Front Desk token cannot cancel
    ok 106 - /api/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 12.184292
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current frontdesk role
    ok 107 - /api/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 8.634174
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current staff role
    ok 108 - /api/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 5.095962
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current manager role
    ok 109 - /api/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 11.847448
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current owner role
    ok 110 - /api/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 6.931925
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current housekeeping role
    ok 111 - /api/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 9.627845
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current customer role
    ok 112 - /api/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 13.283679
      type: 'test'
      ...
    # Subtest: /api/bookings: disabled Admin is blocked
    ok 113 - /api/bookings: disabled Admin is blocked
      ---
      duration_ms: 13.142975
      type: 'test'
      ...
    # Subtest: /api/bookings: unverified Admin is blocked
    ok 114 - /api/bookings: unverified Admin is blocked
      ---
      duration_ms: 11.682407
      type: 'test'
      ...
    # Subtest: /api/bookings: direct completion is blocked before reading a reservation
    ok 115 - /api/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 11.719057
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to pending
    ok 116 - /api/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 3.88215
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to approved
    ok 117 - /api/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 3.21175
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to rejected
    ok 118 - /api/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 7.603648
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to cancelled
    ok 119 - /api/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 4.805266
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 103 cannot be reopened
    ok 120 - /api/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 3.243549
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 104 cannot be reopened
    ok 121 - /api/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 3.441031
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 105 cannot be reopened
    ok 122 - /api/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 3.571305
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 123 - /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 32.398823
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 124 - /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 3.443117
      type: 'test'
      ...
    # Subtest: /api/bookings: expired or missing cancellation schedule cannot change reservation
    ok 125 - /api/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 4.808853
      type: 'test'
      ...
    # Subtest: /api/bookings: retrying an unchanged pre-check-in status does not write
    ok 126 - /api/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 2.841463
      type: 'test'
      ...
    # Subtest: /api/bookings: invalid IDs and status are rejected without reservation writes
    ok 127 - /api/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 9.66313
      type: 'test'
      ...
    # Subtest: /api/bookings: missing reservation returns 404
    ok 128 - /api/bookings: missing reservation returns 404
      ---
      duration_ms: 2.501183
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent check-in cannot be overwritten
    ok 129 - /api/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 2.965397
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent completion cannot be overwritten
    ok 130 - /api/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 2.841664
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing token cannot cancel
    ok 131 - /api/admin/bookings: missing token cannot cancel
      ---
      duration_ms: 4.29766
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: fake token cannot cancel
    ok 132 - /api/admin/bookings: fake token cannot cancel
      ---
      duration_ms: 2.410523
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: Front Desk token cannot cancel
    ok 133 - /api/admin/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 2.170181
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current frontdesk role
    ok 134 - /api/admin/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 2.070914
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current staff role
    ok 135 - /api/admin/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 2.285427
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current manager role
    ok 136 - /api/admin/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 1.988419
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current owner role
    ok 137 - /api/admin/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 2.58473
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current housekeeping role
    ok 138 - /api/admin/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 2.30796
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current customer role
    ok 139 - /api/admin/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 2.008437
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: disabled Admin is blocked
    ok 140 - /api/admin/bookings: disabled Admin is blocked
      ---
      duration_ms: 1.90931
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: unverified Admin is blocked
    ok 141 - /api/admin/bookings: unverified Admin is blocked
      ---
      duration_ms: 1.990323
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: direct completion is blocked before reading a reservation
    ok 142 - /api/admin/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 1.94628
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to pending
    ok 143 - /api/admin/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 1.988399
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to approved
    ok 144 - /api/admin/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 4.861912
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to rejected
    ok 145 - /api/admin/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 2.929636
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to cancelled
    ok 146 - /api/admin/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 1.806948
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 103 cannot be reopened
    ok 147 - /api/admin/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 1.7604
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 104 cannot be reopened
    ok 148 - /api/admin/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 1.812688
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 105 cannot be reopened
    ok 149 - /api/admin/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 1.994371
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 150 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 2.308611
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 151 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 2.480184
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
    ok 152 - /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 3.656956
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: retrying an unchanged pre-check-in status does not write
    ok 153 - /api/admin/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 1.875457
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: invalid IDs and status are rejected without reservation writes
    ok 154 - /api/admin/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 7.983884
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing reservation returns 404
    ok 155 - /api/admin/bookings: missing reservation returns 404
      ---
      duration_ms: 2.313841
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent check-in cannot be overwritten
    ok 156 - /api/admin/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 2.691091
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent completion cannot be overwritten
    ok 157 - /api/admin/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 2.922446
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: missing caller cannot write payment state
    ok 158 - legacy payment 101/mark-paid: missing caller cannot write payment state
      ---
      duration_ms: 3.661828
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: fake caller cannot write payment state
    ok 159 - legacy payment 101/mark-paid: fake caller cannot write payment state
      ---
      duration_ms: 2.37745
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Front Desk caller cannot write payment state
    ok 160 - legacy payment 101/mark-paid: Front Desk caller cannot write payment state
      ---
      duration_ms: 2.146156
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Admin caller cannot write payment state
    ok 161 - legacy payment 101/mark-paid: Admin caller cannot write payment state
      ---
      duration_ms: 3.515133
      type: 'test'
      ...
    # Subtest: legacy payment 101: missing caller cannot write payment state
    ok 162 - legacy payment 101: missing caller cannot write payment state
      ---
      duration_ms: 2.718933
      type: 'test'
      ...
    # Subtest: legacy payment 101: fake caller cannot write payment state
    ok 163 - legacy payment 101: fake caller cannot write payment state
      ---
      duration_ms: 2.848967
      type: 'test'
      ...
    # Subtest: legacy payment 101: Front Desk caller cannot write payment state
    ok 164 - legacy payment 101: Front Desk caller cannot write payment state
      ---
      duration_ms: 1.925992
      type: 'test'
      ...
    # Subtest: legacy payment 101: Admin caller cannot write payment state
    ok 165 - legacy payment 101: Admin caller cannot write payment state
      ---
      duration_ms: 1.973451
      type: 'test'
      ...
    # Subtest: UI-77 six overview cards preserve every existing metric ID once
    ok 166 - UI-77 six overview cards preserve every existing metric ID once
      ---
      duration_ms: 1.627029
      type: 'test'
      ...
    # Subtest: UI-77 existing counters and revenue remain intact while daily sources combine
    ok 167 - UI-77 existing counters and revenue remain intact while daily sources combine
      ---
      duration_ms: 3.595771
      type: 'test'
      ...
    # Subtest: UI-77 dashboard responsive grid has three, two, and one columns
    ok 168 - UI-77 dashboard responsive grid has three, two, and one columns
      ---
      duration_ms: 0.36658
      type: 'test'
      ...
    # Subtest: UI-156B2 five status options group unsuccessful reservations without changing records
    ok 169 - UI-156B2 five status options group unsuccessful reservations without changing records
      ---
      duration_ms: 4.465948
      type: 'test'
      ...
    # Subtest: Admin password disclosure begins hidden and preserves signed password API
    ok 170 - Admin password disclosure begins hidden and preserves signed password API
      ---
      duration_ms: 1.880266
      type: 'test'
      ...
    # Subtest: Open, close, reset passwords and prevent collapse during submission
    ok 171 - Open, close, reset passwords and prevent collapse during submission
      ---
      duration_ms: 4.427265
      type: 'test'
      ...
    # Subtest: Admin receipt offers distinct thermal and A4 controls
    ok 172 - Admin receipt offers distinct thermal and A4 controls
      ---
      duration_ms: 1.680721
      type: 'test'
      ...
    # Subtest: A4 print stylesheet names A4 paper and retains thermal CSS
    ok 173 - A4 print stylesheet names A4 paper and retains thermal CSS
      ---
      duration_ms: 0.51607
      type: 'test'
      ...
    # Subtest: printer controls choose a mode and return to normal after preview
    ok 174 - printer controls choose a mode and return to normal after preview
      ---
      duration_ms: 2.184167
      type: 'test'
      ...
    # Subtest: Admin receipt HTML includes the preview container and stylesheet
    ok 175 - Admin receipt HTML includes the preview container and stylesheet
      ---
      duration_ms: 1.591152
      type: 'test'
      ...
    # Subtest: Admin CSS overrides legacy hidden \#thermalReceipt rule
    ok 176 - Admin CSS overrides legacy hidden \#thermalReceipt rule
      ---
      duration_ms: 0.348225
      type: 'test'
      ...
    # Subtest: Admin receipt retains 80mm preview and print layout
    ok 177 - Admin receipt retains 80mm preview and print layout
      ---
      duration_ms: 0.397156
      type: 'test'
      ...
    # Subtest: Admin receipt loader renders content or a visible error
    ok 178 - Admin receipt loader renders content or a visible error
      ---
      duration_ms: 0.287942
      type: 'test'
      ...
    # Subtest: Bar charts hide the misleading single-swatch legend
    ok 179 - Bar charts hide the misleading single-swatch legend
      ---
      duration_ms: 2.79231
      type: 'test'
      ...
    # Subtest: Most-booked accommodation displays whole-number count ticks
    ok 180 - Most-booked accommodation displays whole-number count ticks
      ---
      duration_ms: 1.458402
      type: 'test'
      ...
    # Subtest: UI-81 reports retain both paid-charge figures in one card, not the three removed cards
    ok 181 - UI-81 reports retain both paid-charge figures in one card, not the three removed cards
      ---
      duration_ms: 1.779797
      type: 'test'
      ...
    # Subtest: UI-34 reports retain paid charges, accurate caveat and balanced print layout
    ok 182 - UI-34 reports retain paid charges, accurate caveat and balanced print layout
      ---
      duration_ms: 0.485082
      type: 'test'
      ...
    # Subtest: UI-34 walk-in preview shows full accommodation payment and NO 50% card
    ok 183 - UI-34 walk-in preview shows full accommodation payment and NO 50% card
      ---
      duration_ms: 26.611502
      type: 'test'
      ...
    # Subtest: UI-34 Facebook manual reservation still previews a 50% minimum payment
    ok 184 - UI-34 Facebook manual reservation still previews a 50% minimum payment
      ---
      duration_ms: 2.136497
      type: 'test'
      ...
    # Subtest: UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
    ok 185 - UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
      ---
      duration_ms: 0.603936
      type: 'test'
      ...
    # Subtest: Invalid report dates rejected without any query
    ok 186 - Invalid report dates rejected without any query
      ---
      duration_ms: 2.370759
      type: 'test'
      ...
    # Subtest: Only paid charges are read, using bounded inclusive date range
    ok 187 - Only paid charges are read, using bounded inclusive date range
      ---
      duration_ms: 1.792411
      type: 'test'
      ...
    # Subtest: The report endpoint is signed Admin-only
    ok 188 - The report endpoint is signed Admin-only
      ---
      duration_ms: 0.245632
      type: 'test'
      ...
    # Subtest: October receipt reconciles to ₱5850 after extra-bed overlap
    ok 189 - October receipt reconciles to ₱5850 after extra-bed overlap
      ---
      duration_ms: 0.610558
      type: 'test'
      ...
    # Subtest: Extra-bed not in legacy window is NOT deducted
    ok 190 - Extra-bed not in legacy window is NOT deducted
      ---
      duration_ms: 0.364886
      type: 'test'
      ...
    # Subtest: Paid charges may occur even when booking is outside reservation list
    ok 191 - Paid charges may occur even when booking is outside reservation list
      ---
      duration_ms: 0.235843
      type: 'test'
      ...
    # Subtest: The report makes all financial sources visible as estimates
    ok 192 - The report makes all financial sources visible as estimates
      ---
      duration_ms: 0.548491
      type: 'test'
      ...
    # Subtest: Dated entrance refunds and corrections are returned without guest details
    ok 193 - Dated entrance refunds and corrections are returned without guest details
      ---
      duration_ms: 0.635846
      type: 'test'
      ...
    # Subtest: Separate displayed estimates preserve base and paid-charge overlap; dated refunds reconcile independently
    ok 194 - Separate displayed estimates preserve base and paid-charge overlap; dated refunds reconcile independently
      ---
      duration_ms: 2.670191
      type: 'test'
      ...
    # Subtest: Without verified refund totals the UI must not show net collections
    ok 195 - Without verified refund totals the UI must not show net collections
      ---
      duration_ms: 0.743469
      type: 'test'
      ...
    # Subtest: Global page decorations exist, but Admin Reports hides them when printing
    ok 196 - Global page decorations exist, but Admin Reports hides them when printing
      ---
      duration_ms: 1.819121
      type: 'test'
      ...
    # Subtest: A4 landscape print still displays reports and all nine charts
    ok 197 - A4 landscape print still displays reports and all nine charts
      ---
      duration_ms: 0.428455
      type: 'test'
      ...
    # Subtest: Print CSS section can be located after LF and CRLF checkout
    ok 198 - Print CSS section can be located after LF and CRLF checkout
      ---
      duration_ms: 1.614616
      type: 'test'
      ...
    # Subtest: Report makes estimated collection semantics explicit on screen and print
    ok 199 - Report makes estimated collection semantics explicit on screen and print
      ---
      duration_ms: 1.554533
      type: 'test'
      ...
    # Subtest: Unpaid downpayment is not counted as collected cash
    ok 200 - Unpaid downpayment is not counted as collected cash
      ---
      duration_ms: 3.237949
      type: 'test'
