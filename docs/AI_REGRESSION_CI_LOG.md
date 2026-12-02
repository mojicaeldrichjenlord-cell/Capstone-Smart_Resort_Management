# Isolated System Regression — testing branch

Source commit: 4483e6069475c84b7b54394010ba05ae199bb148
Exit code: 1

Discovered ordinary test files: 159
Network isolated (loopback only); real database integration and standalone smoke tools excluded.

---
Summary:
      duration_ms: 0.588925
      type: 'test'
      ...
    1..1587
    # tests 1587
    # suites 0
    # pass 1586
    # fail 1
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 6463.530483

Failed subtests (if any):
    not ok 882 - DM-06 Customer AI Dark CSS follows the base dark and mobile layers
      ---
      duration_ms: 2.203303
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/customer-ai-dark-contrast-dm06.test.js:14:1'
      failureType: 'testCodeFailure'
      error: |-
        booking.html dark layer order changed
        + actual - expected
        
          [
            'ai-concierge-dm07.css',
            'reservation-preview.css',
            'customer-compact-ui143e.css',
        +   'booking-layout-ui149f.css'
          ]
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected:
        0: 'ai-concierge-dm07.css'
        1: 'reservation-preview.css'
        2: 'customer-compact-ui143e.css'

First 1200 lines of TAP output (full output in workflow artifact):
    TAP version 13
    # Subtest: UI-134B canonical static paths resolve case and spelling on Vercel
    ok 1 - UI-134B canonical static paths resolve case and spelling on Vercel
      ---
      duration_ms: 2.747082
      type: 'test'
      ...
    # Subtest: UI-134B local frontend prefix, backend media and blob previews are preserved
    ok 2 - UI-134B local frontend prefix, backend media and blob previews are preserved
      ---
      duration_ms: 0.983761
      type: 'test'
      ...
    # Subtest: UI-134B spinner clears on load, error, timeout and cached image
    ok 3 - UI-134B spinner clears on load, error, timeout and cached image
      ---
      duration_ms: 2.108082
      type: 'test'
      ...
    # Subtest: UI-134B every manifest path exists with exact case
    ok 4 - UI-134B every manifest path exists with exact case
      ---
      duration_ms: 4.486366
      type: 'test'
      ...
    # Subtest: UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
    ok 5 - UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
      ---
      duration_ms: 0.825196
      type: 'test'
      ...
    # Subtest: accepts valid JPEG, PNG, WebP signatures
    ok 6 - accepts valid JPEG, PNG, WebP signatures
      ---
      duration_ms: 0.995259
      type: 'test'
      ...
    # Subtest: rejects scripts, renamed files and arbitrary bytes
    ok 7 - rejects scripts, renamed files and arbitrary bytes
      ---
      duration_ms: 0.138556
      type: 'test'
      ...
    # Subtest: prevents malformed media identifiers
    ok 8 - prevents malformed media identifiers
      ---
      duration_ms: 0.203562
      type: 'test'
      ...
    # Subtest: enforces bounded photo size
    ok 9 - enforces bounded photo size
      ---
      duration_ms: 0.09445
      type: 'test'
      ...
    # Subtest: UI-140B Admin staff and map actions use shared confirmation before write
    ok 10 - UI-140B Admin staff and map actions use shared confirmation before write
      ---
      duration_ms: 2.643938
      type: 'test'
      ...
    # Subtest: UI-140B confirmation executes callback once, locks controls, and does not replay failures
    ok 11 - UI-140B confirmation executes callback once, locks controls, and does not replay failures
      ---
      duration_ms: 2.984404
      type: 'test'
      ...
    # Subtest: UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
    ok 12 - UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
      ---
      duration_ms: 6.375863
      type: 'test'
      ...
    # Subtest: UI-140B3 active financial and housekeeping actions use the shared confirmation
    ok 13 - UI-140B3 active financial and housekeeping actions use the shared confirmation
      ---
      duration_ms: 10.535914
      type: 'test'
      ...
    # Subtest: Cancel seed confirmation never sends a database-writing request
    ok 14 - Cancel seed confirmation never sends a database-writing request
      ---
      duration_ms: 2.358765
      type: 'test'
      ...
    # Subtest: Confirmed seed makes one request and refreshes inventory
    ok 15 - Confirmed seed makes one request and refreshes inventory
      ---
      duration_ms: 1.58855
      type: 'test'
      ...
    # Subtest: Busy inventory blocks seeding before confirmation or request
    ok 16 - Busy inventory blocks seeding before confirmation or request
      ---
      duration_ms: 0.776143
      type: 'test'
      ...
    # Subtest: allows approved future reservation to be cancelled by Admin
    ok 17 - allows approved future reservation to be cancelled by Admin
      ---
      duration_ms: 1.566367
      type: 'test'
      ...
    # Subtest: rejects cancellation after scheduled check-in time
    ok 18 - rejects cancellation after scheduled check-in time
      ---
      duration_ms: 0.447565
      type: 'test'
      ...
    # Subtest: rejects cancellation exactly at check-in start
    ok 19 - rejects cancellation exactly at check-in start
      ---
      duration_ms: 2.220229
      type: 'test'
      ...
    # Subtest: rejects cancellation of a previously checked-in stay
    ok 20 - rejects cancellation of a previously checked-in stay
      ---
      duration_ms: 0.254758
      type: 'test'
      ...
    # Subtest: rejects cancellation when any accommodation item has invalid schedule
    ok 21 - rejects cancellation when any accommodation item has invalid schedule
      ---
      duration_ms: 0.376079
      type: 'test'
      ...
    # Subtest: rejects cancellation for completed or No-Show records
    ok 22 - rejects cancellation for completed or No-Show records
      ---
      duration_ms: 0.29617
      type: 'test'
      ...
    # Subtest: Admin UI hides cancellation after first check-in and retains No-Show option
    ok 23 - Admin UI hides cancellation after first check-in and retains No-Show option
      ---
      duration_ms: 0.53859
      type: 'test'
      ...
    # Subtest: Booking availability gives different explanations for booked vs ended
    ok 24 - Booking availability gives different explanations for booked vs ended
      ---
      duration_ms: 0.788141
      type: 'test'
      ...
    # Subtest: UI-143B compact styling is scoped to five active Admin pages and screen only
    ok 25 - UI-143B compact styling is scoped to five active Admin pages and screen only
      ---
      duration_ms: 4.392025
      type: 'test'
      ...
    # Subtest: UI-143B retains form controls and existing access boundaries
    ok 26 - UI-143B retains form controls and existing access boundaries
      ---
      duration_ms: 2.017618
      type: 'test'
      ...
    # Subtest: UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
    ok 27 - UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
      ---
      duration_ms: 3.750573
      type: 'test'
      ...
    # Subtest: UI-145 shared donut totals, percentages, exact peso values and reduced motion
    ok 28 - UI-145 shared donut totals, percentages, exact peso values and reduced motion
      ---
      duration_ms: 32.701807
      type: 'test'
      ...
    # Subtest: UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
    ok 29 - UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
      ---
      duration_ms: 2.848652
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: no token denied before DB access
    ok 30 - POST /api/rooms/categories: no token denied before DB access
      ---
      duration_ms: 69.230951
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: fake Admin token denied
    ok 31 - POST /api/rooms/categories: fake Admin token denied
      ---
      duration_ms: 19.454715
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Front Desk token denied
    ok 32 - POST /api/rooms/categories: Front Desk token denied
      ---
      duration_ms: 17.560802
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Customer token denied
    ok 33 - POST /api/rooms/categories: Customer token denied
      ---
      duration_ms: 7.115001
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: valid Admin can reach handler
    ok 34 - POST /api/rooms/categories: valid Admin can reach handler
      ---
      duration_ms: 7.220829
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: no token denied before DB access
    ok 35 - POST /api/rooms/seed-defaults: no token denied before DB access
      ---
      duration_ms: 4.016707
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: fake Admin token denied
    ok 36 - POST /api/rooms/seed-defaults: fake Admin token denied
      ---
      duration_ms: 2.900119
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Front Desk token denied
    ok 37 - POST /api/rooms/seed-defaults: Front Desk token denied
      ---
      duration_ms: 9.931106
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Customer token denied
    ok 38 - POST /api/rooms/seed-defaults: Customer token denied
      ---
      duration_ms: 6.672944
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: valid Admin can reach handler
    ok 39 - POST /api/rooms/seed-defaults: valid Admin can reach handler
      ---
      duration_ms: 4.325467
      type: 'test'
      ...
    # Subtest: POST /api/rooms: no token denied before DB access
    ok 40 - POST /api/rooms: no token denied before DB access
      ---
      duration_ms: 3.734108
      type: 'test'
      ...
    # Subtest: POST /api/rooms: fake Admin token denied
    ok 41 - POST /api/rooms: fake Admin token denied
      ---
      duration_ms: 14.112909
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Front Desk token denied
    ok 42 - POST /api/rooms: Front Desk token denied
      ---
      duration_ms: 9.127972
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Customer token denied
    ok 43 - POST /api/rooms: Customer token denied
      ---
      duration_ms: 2.813741
      type: 'test'
      ...
    # Subtest: POST /api/rooms: valid Admin can reach handler
    ok 44 - POST /api/rooms: valid Admin can reach handler
      ---
      duration_ms: 2.486995
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: no token denied before DB access
    ok 45 - PUT /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 5.971142
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: fake Admin token denied
    ok 46 - PUT /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 7.237884
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Front Desk token denied
    ok 47 - PUT /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 3.956389
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Customer token denied
    ok 48 - PUT /api/rooms/7: Customer token denied
      ---
      duration_ms: 2.902433
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: valid Admin can reach handler
    ok 49 - PUT /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 4.429431
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: no token denied before DB access
    ok 50 - DELETE /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 5.071986
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: fake Admin token denied
    ok 51 - DELETE /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 4.656388
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Front Desk token denied
    ok 52 - DELETE /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 3.811714
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Customer token denied
    ok 53 - DELETE /api/rooms/7: Customer token denied
      ---
      duration_ms: 3.88345
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: valid Admin can reach handler
    ok 54 - DELETE /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 3.341635
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: no token denied before DB access
    ok 55 - POST /api/map-markers: no token denied before DB access
      ---
      duration_ms: 4.537872
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: fake Admin token denied
    ok 56 - POST /api/map-markers: fake Admin token denied
      ---
      duration_ms: 2.283673
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Front Desk token denied
    ok 57 - POST /api/map-markers: Front Desk token denied
      ---
      duration_ms: 1.910078
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Customer token denied
    ok 58 - POST /api/map-markers: Customer token denied
      ---
      duration_ms: 4.228292
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: valid Admin can reach handler
    ok 59 - POST /api/map-markers: valid Admin can reach handler
      ---
      duration_ms: 2.22764
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: no token denied before DB access
    ok 60 - PUT /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 2.278626
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: fake Admin token denied
    ok 61 - PUT /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 2.544991
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Front Desk token denied
    ok 62 - PUT /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 2.239658
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Customer token denied
    ok 63 - PUT /api/map-markers/7: Customer token denied
      ---
      duration_ms: 2.084187
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: valid Admin can reach handler
    ok 64 - PUT /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 2.482147
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: no token denied before DB access
    ok 65 - DELETE /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 2.588716
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: fake Admin token denied
    ok 66 - DELETE /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 2.589477
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Front Desk token denied
    ok 67 - DELETE /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 3.067087
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Customer token denied
    ok 68 - DELETE /api/map-markers/7: Customer token denied
      ---
      duration_ms: 5.220577
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: valid Admin can reach handler
    ok 69 - DELETE /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 4.187512
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/categories
    ok 70 - Public browsing stays read-only: GET /api/rooms/categories
      ---
      duration_ms: 3.347113
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms
    ok 71 - Public browsing stays read-only: GET /api/rooms
      ---
      duration_ms: 2.370422
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/available
    ok 72 - Public browsing stays read-only: GET /api/rooms/available
      ---
      duration_ms: 2.069585
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/7
    ok 73 - Public browsing stays read-only: GET /api/rooms/7
      ---
      duration_ms: 2.203043
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/map-markers
    ok 74 - Public browsing stays read-only: GET /api/map-markers
      ---
      duration_ms: 1.845192
      type: 'test'
      ...
    # Subtest: Admin token cannot bypass current Front Desk database role
    ok 75 - Admin token cannot bypass current Front Desk database role
      ---
      duration_ms: 1.994764
      type: 'test'
      ...
    # Subtest: Disabled Admin token cannot modify Map Editor data
    ok 76 - Disabled Admin token cannot modify Map Editor data
      ---
      duration_ms: 2.579944
      type: 'test'
      ...
    # Subtest: Unverified Admin token cannot change accommodation prices
    ok 77 - Unverified Admin token cannot change accommodation prices
      ---
      duration_ms: 9.876414
      type: 'test'
      ...
    # Subtest: Admin Accommodation UI sends bearer token on mutations
    ok 78 - Admin Accommodation UI sends bearer token on mutations
      ---
      duration_ms: 1.48755
      type: 'test'
      ...
    # Subtest: Admin Map Editor UI sends bearer token on mutations
    ok 79 - Admin Map Editor UI sends bearer token on mutations
      ---
      duration_ms: 0.808882
      type: 'test'
      ...
    # Subtest: UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
    ok 80 - UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
      ---
      duration_ms: 2.298866
      type: 'test'
      ...
    # Subtest: UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
    ok 81 - UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
      ---
      duration_ms: 1.82379
      type: 'test'
      ...
    # Subtest: UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
    ok 82 - UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
      ---
      duration_ms: 1.224539
      type: 'test'
      ...
    # Subtest: UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
    ok 83 - UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
      ---
      duration_ms: 0.448206
      type: 'test'
      ...
    # Subtest: UI-134E all seven active Admin pages use scoped loading helper and valid scripts
    ok 84 - UI-134E all seven active Admin pages use scoped loading helper and valid scripts
      ---
      duration_ms: 5.391911
      type: 'test'
      ...
    # Subtest: map and marker layer use the same scrollable mobile viewport
    ok 85 - map and marker layer use the same scrollable mobile viewport
      ---
      duration_ms: 0.757034
      type: 'test'
      ...
    # Subtest: mobile screen scrolls enlarged map horizontally instead of shrinking markers
    ok 86 - mobile screen scrolls enlarged map horizontally instead of shrinking markers
      ---
      duration_ms: 0.234258
      type: 'test'
      ...
    # Subtest: existing percentage calculation remains correct when canvas scrolls
    ok 87 - existing percentage calculation remains correct when canvas scrolls
      ---
      duration_ms: 0.958023
      type: 'test'
      ...
    # Subtest: UI-148 Manage Map is collapsed by default, retains controls and visible status
    ok 88 - UI-148 Manage Map is collapsed by default, retains controls and visible status
      ---
      duration_ms: 1.258209
      type: 'test'
      ...
    # Subtest: UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
    ok 89 - UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
      ---
      duration_ms: 0.509537
      type: 'test'
      ...
    # Subtest: UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
    ok 90 - UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
      ---
      duration_ms: 1.490865
      type: 'test'
      ...
    # Subtest: UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
    ok 91 - UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
      ---
      duration_ms: 1.135337
      type: 'test'
      ...
    # Subtest: UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
    ok 92 - UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
      ---
      duration_ms: 0.226257
      type: 'test'
      ...
    # Subtest: UI-148C coordinate inputs and list labels are removed; movement remains available
    ok 93 - UI-148C coordinate inputs and list labels are removed; movement remains available
      ---
      duration_ms: 0.474295
      type: 'test'
      ...
    # Subtest: UI-148C marker movement clamps values, obeys locks and preserves non-position edits
    ok 94 - UI-148C marker movement clamps values, obeys locks and preserves non-position edits
      ---
      duration_ms: 1.163138
      type: 'test'
      ...
    # Subtest: all Admin navbar pages load mobile navigation and a valid favicon path
    ok 95 - all Admin navbar pages load mobile navigation and a valid favicon path
      ---
      duration_ms: 1.360541
      type: 'test'
      ...
    # Subtest: responsive CSS makes the mobile toggle and open menu visible
    ok 96 - responsive CSS makes the mobile toggle and open menu visible
      ---
      duration_ms: 0.211795
      type: 'test'
      ...
    # Subtest: mobile menu supports open, Escape, link selection and desktop reset
    ok 97 - mobile menu supports open, Escape, link selection and desktop reset
      ---
      duration_ms: 1.215055
      type: 'test'
      ...
    # Subtest: Seven Admin-only pages load the same theme last and opt in via body class
    ok 98 - Seven Admin-only pages load the same theme last and opt in via body class
      ---
      duration_ms: 1.980903
      type: 'test'
      ...
    # Subtest: Shared Front Desk pages and Admin redirects are not visually modified
    ok 99 - Shared Front Desk pages and Admin redirects are not visually modified
      ---
      duration_ms: 1.233102
      type: 'test'
      ...
    # Subtest: Muted Admin palette uses Manager navy/teal colors and neutral cards
    ok 100 - Muted Admin palette uses Manager navy/teal colors and neutral cards
      ---
      duration_ms: 0.330501
      type: 'test'
      ...
    # Subtest: Screen-only, scoped stylesheet never changes printed reports or booking logic
    ok 101 - Screen-only, scoped stylesheet never changes printed reports or booking logic
      ---
      duration_ms: 0.372694
      type: 'test'
      ...
    # Subtest: Theme does not remove Admin operational and financial controls
    ok 102 - Theme does not remove Admin operational and financial controls
      ---
      duration_ms: 0.392383
      type: 'test'
      ...
    # Subtest: /api/bookings: missing token cannot cancel
    ok 103 - /api/bookings: missing token cannot cancel
      ---
      duration_ms: 85.243081
      type: 'test'
      ...
    # Subtest: /api/bookings: fake token cannot cancel
    ok 104 - /api/bookings: fake token cannot cancel
      ---
      duration_ms: 13.791801
      type: 'test'
      ...
    # Subtest: /api/bookings: Front Desk token cannot cancel
    ok 105 - /api/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 6.801415
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current frontdesk role
    ok 106 - /api/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 4.490141
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current staff role
    ok 107 - /api/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 4.572253
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current manager role
    ok 108 - /api/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 4.882253
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current owner role
    ok 109 - /api/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 3.895167
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current housekeeping role
    ok 110 - /api/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 2.571401
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current customer role
    ok 111 - /api/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 5.845075
      type: 'test'
      ...
    # Subtest: /api/bookings: disabled Admin is blocked
    ok 112 - /api/bookings: disabled Admin is blocked
      ---
      duration_ms: 3.481352
      type: 'test'
      ...
    # Subtest: /api/bookings: unverified Admin is blocked
    ok 113 - /api/bookings: unverified Admin is blocked
      ---
      duration_ms: 10.585037
      type: 'test'
      ...
    # Subtest: /api/bookings: direct completion is blocked before reading a reservation
    ok 114 - /api/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 17.140917
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to pending
    ok 115 - /api/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 7.190604
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to approved
    ok 116 - /api/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 6.844549
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to rejected
    ok 117 - /api/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 18.463192
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to cancelled
    ok 118 - /api/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 5.554152
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 103 cannot be reopened
    ok 119 - /api/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 3.259783
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 104 cannot be reopened
    ok 120 - /api/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 2.068694
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 105 cannot be reopened
    ok 121 - /api/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 1.842758
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 122 - /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 23.151457
      type: 'test'
      ...
    # Subtest: /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 123 - /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 4.317965
      type: 'test'
      ...
    # Subtest: /api/bookings: expired or missing cancellation schedule cannot change reservation
    ok 124 - /api/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 4.800362
      type: 'test'
      ...
    # Subtest: /api/bookings: retrying an unchanged pre-check-in status does not write
    ok 125 - /api/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 2.035514
      type: 'test'
      ...
    # Subtest: /api/bookings: invalid IDs and status are rejected without reservation writes
    ok 126 - /api/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 10.60721
      type: 'test'
      ...
    # Subtest: /api/bookings: missing reservation returns 404
    ok 127 - /api/bookings: missing reservation returns 404
      ---
      duration_ms: 2.196703
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent check-in cannot be overwritten
    ok 128 - /api/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 2.632851
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent completion cannot be overwritten
    ok 129 - /api/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 2.166178
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing token cannot cancel
    ok 130 - /api/admin/bookings: missing token cannot cancel
      ---
      duration_ms: 1.929377
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: fake token cannot cancel
    ok 131 - /api/admin/bookings: fake token cannot cancel
      ---
      duration_ms: 2.470961
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: Front Desk token cannot cancel
    ok 132 - /api/admin/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 1.68967
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current frontdesk role
    ok 133 - /api/admin/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 2.581406
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current staff role
    ok 134 - /api/admin/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 1.720827
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current manager role
    ok 135 - /api/admin/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 1.537164
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current owner role
    ok 136 - /api/admin/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 1.784711
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current housekeeping role
    ok 137 - /api/admin/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 1.963918
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current customer role
    ok 138 - /api/admin/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 1.557354
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: disabled Admin is blocked
    ok 139 - /api/admin/bookings: disabled Admin is blocked
      ---
      duration_ms: 1.405007
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: unverified Admin is blocked
    ok 140 - /api/admin/bookings: unverified Admin is blocked
      ---
      duration_ms: 1.601419
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: direct completion is blocked before reading a reservation
    ok 141 - /api/admin/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 1.633327
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to pending
    ok 142 - /api/admin/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 1.606236
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to approved
    ok 143 - /api/admin/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 5.84859
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to rejected
    ok 144 - /api/admin/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 3.656723
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to cancelled
    ok 145 - /api/admin/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 1.601961
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 103 cannot be reopened
    ok 146 - /api/admin/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 1.523393
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 104 cannot be reopened
    ok 147 - /api/admin/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 1.513349
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 105 cannot be reopened
    ok 148 - /api/admin/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 1.487931
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
    ok 149 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 2.135893
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
    ok 150 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 1.990918
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
    ok 151 - /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 3.354805
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: retrying an unchanged pre-check-in status does not write
    ok 152 - /api/admin/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 1.675249
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: invalid IDs and status are rejected without reservation writes
    ok 153 - /api/admin/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 8.817722
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing reservation returns 404
    ok 154 - /api/admin/bookings: missing reservation returns 404
      ---
      duration_ms: 2.47679
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent check-in cannot be overwritten
    ok 155 - /api/admin/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 2.890995
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent completion cannot be overwritten
    ok 156 - /api/admin/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 2.282331
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: missing caller cannot write payment state
    ok 157 - legacy payment 101/mark-paid: missing caller cannot write payment state
      ---
      duration_ms: 2.11363
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: fake caller cannot write payment state
    ok 158 - legacy payment 101/mark-paid: fake caller cannot write payment state
      ---
      duration_ms: 2.348079
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Front Desk caller cannot write payment state
    ok 159 - legacy payment 101/mark-paid: Front Desk caller cannot write payment state
      ---
      duration_ms: 1.855296
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Admin caller cannot write payment state
    ok 160 - legacy payment 101/mark-paid: Admin caller cannot write payment state
      ---
      duration_ms: 3.104993
      type: 'test'
      ...
    # Subtest: legacy payment 101: missing caller cannot write payment state
    ok 161 - legacy payment 101: missing caller cannot write payment state
      ---
      duration_ms: 1.786284
      type: 'test'
      ...
    # Subtest: legacy payment 101: fake caller cannot write payment state
    ok 162 - legacy payment 101: fake caller cannot write payment state
      ---
      duration_ms: 1.621098
      type: 'test'
      ...
    # Subtest: legacy payment 101: Front Desk caller cannot write payment state
    ok 163 - legacy payment 101: Front Desk caller cannot write payment state
      ---
      duration_ms: 1.51459
      type: 'test'
      ...
    # Subtest: legacy payment 101: Admin caller cannot write payment state
    ok 164 - legacy payment 101: Admin caller cannot write payment state
      ---
      duration_ms: 1.47372
      type: 'test'
      ...
    # Subtest: UI-77 six overview cards preserve every existing metric ID once
    ok 165 - UI-77 six overview cards preserve every existing metric ID once
      ---
      duration_ms: 1.281834
      type: 'test'
      ...
    # Subtest: UI-77 existing counters and revenue remain intact while daily sources combine
    ok 166 - UI-77 existing counters and revenue remain intact while daily sources combine
      ---
      duration_ms: 3.298711
      type: 'test'
      ...
    # Subtest: UI-77 dashboard responsive grid has three, two, and one columns
    ok 167 - UI-77 dashboard responsive grid has three, two, and one columns
      ---
      duration_ms: 0.37025
      type: 'test'
      ...
    # Subtest: Admin password disclosure begins hidden and preserves signed password API
    ok 168 - Admin password disclosure begins hidden and preserves signed password API
      ---
      duration_ms: 1.247424
      type: 'test'
      ...
    # Subtest: Open, close, reset passwords and prevent collapse during submission
    ok 169 - Open, close, reset passwords and prevent collapse during submission
      ---
      duration_ms: 1.703992
      type: 'test'
      ...
    # Subtest: Admin receipt offers distinct thermal and A4 controls
    ok 170 - Admin receipt offers distinct thermal and A4 controls
      ---
      duration_ms: 1.064471
      type: 'test'
      ...
    # Subtest: A4 print stylesheet names A4 paper and retains thermal CSS
    ok 171 - A4 print stylesheet names A4 paper and retains thermal CSS
      ---
      duration_ms: 0.370721
      type: 'test'
      ...
    # Subtest: printer controls choose a mode and return to normal after preview
    ok 172 - printer controls choose a mode and return to normal after preview
      ---
      duration_ms: 1.611554
      type: 'test'
      ...
    # Subtest: Admin receipt HTML includes the preview container and stylesheet
    ok 173 - Admin receipt HTML includes the preview container and stylesheet
      ---
      duration_ms: 1.377947
      type: 'test'
      ...
    # Subtest: Admin CSS overrides legacy hidden \#thermalReceipt rule
    ok 174 - Admin CSS overrides legacy hidden \#thermalReceipt rule
      ---
      duration_ms: 0.290611
      type: 'test'
      ...
    # Subtest: Admin receipt retains 80mm preview and print layout
    ok 175 - Admin receipt retains 80mm preview and print layout
      ---
      duration_ms: 0.306185
      type: 'test'
      ...
    # Subtest: Admin receipt loader renders content or a visible error
    ok 176 - Admin receipt loader renders content or a visible error
      ---
      duration_ms: 0.220117
      type: 'test'
      ...
    # Subtest: Bar charts hide the misleading single-swatch legend
    ok 177 - Bar charts hide the misleading single-swatch legend
      ---
      duration_ms: 2.249813
      type: 'test'
      ...
    # Subtest: Most-booked accommodation displays whole-number count ticks
    ok 178 - Most-booked accommodation displays whole-number count ticks
      ---
      duration_ms: 1.217589
      type: 'test'
      ...
    # Subtest: UI-81 reports retain both paid-charge figures in one card, not the three removed cards
    ok 179 - UI-81 reports retain both paid-charge figures in one card, not the three removed cards
      ---
      duration_ms: 1.160274
      type: 'test'
      ...
    # Subtest: UI-34 reports retain paid charges, accurate caveat and balanced print layout
    ok 180 - UI-34 reports retain paid charges, accurate caveat and balanced print layout
      ---
      duration_ms: 0.37021
      type: 'test'
      ...
    # Subtest: UI-34 walk-in preview shows full accommodation payment and NO 50% card
    ok 181 - UI-34 walk-in preview shows full accommodation payment and NO 50% card
      ---
      duration_ms: 17.416047
      type: 'test'
      ...
    # Subtest: UI-34 Facebook manual reservation still previews a 50% minimum payment
    ok 182 - UI-34 Facebook manual reservation still previews a 50% minimum payment
      ---
      duration_ms: 1.412809
      type: 'test'
      ...
    # Subtest: UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
    ok 183 - UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
      ---
      duration_ms: 0.398572
      type: 'test'
      ...
    # Subtest: Invalid report dates rejected without any query
    ok 184 - Invalid report dates rejected without any query
      ---
      duration_ms: 1.872472
      type: 'test'
      ...
    # Subtest: Only paid charges are read, using bounded inclusive date range
    ok 185 - Only paid charges are read, using bounded inclusive date range
      ---
      duration_ms: 1.411247
      type: 'test'
      ...
    # Subtest: The report endpoint is signed Admin-only
    ok 186 - The report endpoint is signed Admin-only
      ---
      duration_ms: 0.160509
      type: 'test'
      ...
    # Subtest: October receipt reconciles to ₱5850 after extra-bed overlap
    ok 187 - October receipt reconciles to ₱5850 after extra-bed overlap
      ---
      duration_ms: 0.482086
      type: 'test'
      ...
    # Subtest: Extra-bed not in legacy window is NOT deducted
    ok 188 - Extra-bed not in legacy window is NOT deducted
      ---
      duration_ms: 0.20162
      type: 'test'
      ...
    # Subtest: Paid charges may occur even when booking is outside reservation list
    ok 189 - Paid charges may occur even when booking is outside reservation list
      ---
      duration_ms: 0.172757
      type: 'test'
      ...
    # Subtest: The report makes all financial sources visible as estimates
    ok 190 - The report makes all financial sources visible as estimates
      ---
      duration_ms: 0.354888
      type: 'test'
      ...
    # Subtest: Dated entrance refunds and corrections are returned without guest details
    ok 191 - Dated entrance refunds and corrections are returned without guest details
      ---
      duration_ms: 0.440003
      type: 'test'
      ...
    # Subtest: Separate displayed estimates preserve base and paid-charge overlap; dated refunds reconcile independently
    ok 192 - Separate displayed estimates preserve base and paid-charge overlap; dated refunds reconcile independently
      ---
      duration_ms: 1.880193
      type: 'test'
      ...
    # Subtest: Without verified refund totals the UI must not show net collections
    ok 193 - Without verified refund totals the UI must not show net collections
      ---
      duration_ms: 0.497209
      type: 'test'
      ...
    # Subtest: Global page decorations exist, but Admin Reports hides them when printing
    ok 194 - Global page decorations exist, but Admin Reports hides them when printing
      ---
      duration_ms: 1.164371
      type: 'test'
      ...
    # Subtest: A4 landscape print still displays reports and all nine charts
    ok 195 - A4 landscape print still displays reports and all nine charts
      ---
      duration_ms: 0.275179
      type: 'test'
      ...
    # Subtest: Print CSS section can be located after LF and CRLF checkout
    ok 196 - Print CSS section can be located after LF and CRLF checkout
      ---
      duration_ms: 1.096329
      type: 'test'
      ...
    # Subtest: Report makes estimated collection semantics explicit on screen and print
    ok 197 - Report makes estimated collection semantics explicit on screen and print
      ---
      duration_ms: 1.255476
      type: 'test'
      ...
    # Subtest: Unpaid downpayment is not counted as collected cash
    ok 198 - Unpaid downpayment is not counted as collected cash
      ---
      duration_ms: 2.222211
      type: 'test'
      ...
    # Subtest: Unpaid accommodation price is not counted at check-in
    ok 199 - Unpaid accommodation price is not counted at check-in
      ---
      duration_ms: 0.819988
      type: 'test'
      ...
    # Subtest: Paid accommodation, entrance and separately paid legacy bed are estimates only
    ok 200 - Paid accommodation, entrance and separately paid legacy bed are estimates only
      ---
      duration_ms: 0.729154
      type: 'test'
