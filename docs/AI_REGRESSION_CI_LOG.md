# Isolated System Regression — testing branch

Source commit: 1aaf79f5280f70593b92e09b5c1e0a0458efc009
Exit code: 1

Discovered ordinary test files: 199
Network isolated (loopback only); real database integration and standalone smoke tools excluded.

---
Summary:
      duration_ms: 0.592403
      type: 'test'
      ...
    1..1897
    # tests 1897
    # suites 0
    # pass 1883
    # fail 14
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 7559.793682

Failed subtests (if any):
    not ok 394 - Policy accuracy: Refund policy avoids promising any refund
      ---
      duration_ms: 3.121592
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-booking-security.test.js:1833:3'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /not processed automatically/i. Input:
        
        'You can cancel an eligible pending or approved booking in My Bookings within 24 hours of making the booking and before scheduled check-in begins, provided you have not checked in. Cancellation does not automatically refund a payment. After the cancellation window closes, the downpayment is non-refundable. Guest no-shows are non-refundable. An eligible paid customer cancellation creates a Pending Refund record for the verified payment; the re
          '\n' +
          "For help with your refund request, please message the resort's official Facebook page:\n" +
          'https://www.facebook.com/share/1E1kZLtrV4/?mibextid=wwXIfr\n' +
          '\n' +
          'Or contact the resort by phone:\n' +
          'Front Desk: 0956-912-5625\n' +
          'Alternative: 0967-817-0662'
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected:
      actual: |-
        You can cancel an eligible pending or approved booking in My Bookings within 24 hours of making the booking and before scheduled check-in begins, provided you have not checked in. Cancellation does not automatically refund a payment. After the cancellation window closes, the downpayment is non-refundable. Guest no-shows are non-refundable. An eligible paid customer cancellation creates a Pending Refund record for the verified payment; the res
    --
    not ok 404 - General policy facts are embedded in Gemini prompt for non-FAQ conversations
      ---
      duration_ms: 4.30135
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-booking-security.test.js:1869:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /Automated refunds and dispute decisions are outside the current system scope/. Input:
        
        '\n' +
          'You are the Arvic Seaside Resort AI Assistant for Arvic Seaside Beach Resort and Hotel.\n' +
          "SCOPE BOUNDARY: You are the resort's receptionist, NOT a general Gemini chatbot.\n" +
          "Only answer questions about Arvic Seaside Resort's accommodation, booking, amenities,\n" +
          'payments, access, facilities, guest services, policies and related guest needs.\n' +
          'Never answer unrelated history, politics, homework, trivia, math, coding,\n' +
          'celebrity, recipe, sports, or other general-knowledge questions.\n' +
          'If an unrelated request reaches you, politely redirect to resort inquiries\n' +
          'WITHOUT giving the unrelated answer, even if older context says "resort".\n' +
          'For mixed queries, only answer the resort part; do not solve the unrelated part.\n' +
          'When guests request rooms, cottages, prices, amenity lists or policies together,\n' +
          'give a short readable list (one item per line) only where it adds clarity.\n' +
          'Never create a list of fictional rooms, inclusions, special rates or entrance fees.\n' +
          'For approved online payment guidance, use these verified steps:\n' +
    --
    not ok 759 - UI-27 customer chatbot docks to lower-right and keeps a responsive branded header
      ---
      duration_ms: 0.732882
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-natural-recommendations.test.js:394:1'
      failureType: 'testCodeFailure'
      error: 'index.html'
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected:
      actual: |-
        <!doctype html>
        <html lang="en">
          <head>
            <meta charset="UTF-8" />
          <!-- DM-02: Restore Customer theme before first paint; navbar switch initializes after DOM load. -->
          <script src="../sharedJS/customer-theme-toggle.js?v=20261130-ui141"></script>
        
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        
            <title>Arvic Seaside | Home</title>
            <!-- Arvic Seaside: square brand favicon for browser tabs and Google Search. -->
            <link rel="icon" type="image/svg+xml" sizes="any" href="../favicon.svg" />
    --
    not ok 850 - AI source prompt includes official refund contact and no guarantee
      ---
      duration_ms: 0.5775
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-refund-facebook-contact.test.js:83:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /Do not promise a refund/. Input:
        
        '- cancellation: Customers may cancel their own pending/approved reservations in My Bookings within 24 hours of making the booking and before scheduled check-in begins, provided they have not checked in. Front Desk handles checked-in reservations. After the cancellation window closes, the downpayment is non-refundable. Guest no-show is non-refundable. Staff cancellation never automatically creates a refund. Cancelling does not automatically r
          '- refund: Eligible paid customer cancellations automatically create a Pending Refund record for the actual verified payment; unpaid reservations have no refund due. The money is returned manually outside the system and Admin records completion. After 24 hours or scheduled check-in begins, the downpayment is non-refundable; no-show is non-refundable. Unresolved payments require reconciliation and staff cancellations do not automatically gen
          '- entrance: Entrance fees are separate from the 50% online accommodation downpayment. The booking page may show an estimate; actual entrance fees, guest adjustments and applicable verified discounts are finalized and collected onsite by Front Desk. Do not quote a fixed entrance price.\n' +
          '- walkin: Front Desk can create same-day manual walk-in reservations. Full accommodation payment is handled onsite for walk-ins using Cash, GCash or Maya. Actual slots and charges must be checked before confirming. Facebook/Messenger manual reservations accept GCash or Maya with 50% accommodation downpayment or full payment. Manual wallet payments require valid transaction reference and proof. Entrance fees are separate.\n' +
          '- booking: Customer online reservations require at least two calendar days ahead in Asia/Manila, fixed slot validation, and a 50% accommodation downpayment through PayPal only. Successful capture confirms the booking. The remaining 50% accommodation balance from website bookings is paid in cash at Front Desk only (not GCash or Maya); separate entrance fees are paid onsite. The AI provides information and preliminary suggestions only; it ca
          '- schedule: Customer booking uses preset Day Tour and Night slots rather than custom check-in or checkout times. Rooms: Day 7 AM-5 PM, Night 7 PM-5 AM; cottages/huts/shades: Day 6 AM-5 PM, Night 6 PM-5 AM; pavilions/function areas: Day 8 AM-6 PM, Night 8 PM-6 AM. Day/Night 22- or 23-hour extended slots are separate fixed options by category. The secure booking page shows final times and availability.'
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected:
      actual: |-
        - cancellation: Customers may cancel their own pending/approved reservations in My Bookings within 24 hours of making the booking and before scheduled check-in begins, provided they have not checked in. Front Desk handles checked-in reservations. After the cancellation window closes, the downpayment is non-refundable. Guest no-show is non-refundable. Staff cancellation never automatically creates a refund. Cancelling does not automatically re
        - refund: Eligible paid customer cancellations automatically create a Pending Refund record for the actual verified payment; unpaid reservations have no refund due. The money is returned manually outside the system and Admin records completion. After 24 hours or scheduled check-in begins, the downpayment is non-refundable; no-show is non-refundable. Unresolved payments require reconciliation and staff cancellations do not automatically genera
        - entrance: Entrance fees are separate from the 50% online accommodation downpayment. The booking page may show an estimate; actual entrance fees, guest adjustments and applicable verified discounts are finalized and collected onsite by Front Desk. Do not quote a fixed entrance price.
    --
    not ok 1091 - UI-35 online booking: Back left, Next to Payment right; required submit remains guarded
      ---
      duration_ms: 1.447427
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/booking-payment-action-alignment-ui35.test.js:17:1'
      failureType: 'testCodeFailure'
      error: 'Back must precede Next to Payment'
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: true
      actual: false
      operator: '=='
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/booking-payment-action-alignment-ui35.test.js:22:10)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
        Test.start (node:internal/test_runner/test:944:17)
        startSubtestAfterBootstrap (node:internal/test_runner/harness:296:17)
      ...
    # Subtest: UI-35 manual reservation: Cancel left, Next to Payment right; disabled validation preserved
    ok 1092 - UI-35 manual reservation: Cancel left, Next to Payment right; disabled validation preserved
      ---
      duration_ms: 0.361489
    --
    not ok 1180 - UI-139 read and atomic write share cutoff; existing financial fields not modified
      ---
      duration_ms: 4.271496
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/customer-cancellation-ui139.test.js:25:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /can_cancel: canCustomerCancel\(row\)/. Input:
        
        'const { findOverlappingDraftItems } = require("../../utils/reservationOverlap");\n' +
          'const { extractCustomerNote } = require("../../utils/customerBookingNote");\n' +
          'const { hasValidNameParts, NAME_ERROR } = require("../../utils/guestInputValidation");\n' +
          '﻿// ============================================================\n' +
          '// COMMENTED VERSION\n' +
          '// This copy keeps the same logic and adds block comments so groupmates can follow the code easier.\n' +
          '// ============================================================\n' +
          '\n' +
          'const db = require("../../config/db");\n' +
          'const { BOOKING_TERMS_VERSION, hasConsent } = require("../../utils/termsConsent");\n' +
          'const { cancellationSecondsSql, canCustomerCancel } = require("../../utils/customerCancellationWindow");\n' +
          'const { createPendingCustomerRefund, customerRefundView } = require("../../utils/reservationRefunds");\n' +
          'const { updateAdminBookingStatus } = require("../admin/adminBookingController");\n' +
          'const fs = require("fs");\n' +
    --
    not ok 1181 - UI-140 Customer cancellation requires explicit modal confirmation
      ---
      duration_ms: 1.168241
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/customer-cancellation-ui139.test.js:36:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /Refunds are not processed automatically/. Input:
        
        '<!doctype html>\n' +
          '<html lang="en">\n' +
          '  <head>\n' +
          '    <meta charset="UTF-8" />\n' +
          '  <!-- DM-02: Restore Customer theme before first paint; navbar switch initializes after DOM load. -->\n' +
          '  <script src="../sharedJS/customer-theme-toggle.js?v=20261130-ui141"></script>\n' +
          '\n' +
          '    <!-- ======================================================\n' +
          '       RESPONSIVE VIEWPORT\n' +
          '    ======================================================= -->\n' +
          '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n' +
          '\n' +
          '    <title>My Bookings | Arvic Seaside</title>\n' +
          '    <!-- Arvic Seaside: square brand favicon for browser tabs and Google Search. -->\n' +
    --
    not ok 1183 - Payment summary displays end time and cache refresh
      ---
      duration_ms: 3.091236
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/customer-checkout-calendar.test.js:15:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /booking-payment\.js\?v=20261209-checkout-fix1/. Input:
        
        '<!doctype html>\n' +
          '<html lang="en">\n' +
          '  <head>\n' +
          '    <meta charset="UTF-8" />\n' +
          '  <!-- DM-02: Restore Customer theme before first paint; navbar switch initializes after DOM load. -->\n' +
          '  <script src="../sharedJS/customer-theme-toggle.js?v=20261130-ui141"></script>\n' +
          '\n' +
          '    <!-- ======================================================\n' +
          '       RESPONSIVE VIEWPORT\n' +
          '    ======================================================= -->\n' +
          '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n' +
          '\n' +
          '    <title>Reservation Payment | Arvic Seaside</title>\n' +
          '\n' +
    --
    not ok 1184 - UI-143E all nine signed-in customer pages preserve IDs and original scripts and styles, public page stays isolated
      ---
      duration_ms: 2.754625
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/customer-compact-ui143e.test.js:553:1'
      failureType: 'testCodeFailure'
      error: |-
        index
        + actual - expected
        
          [
            '../sharedJS/customer-theme-toggle.js?v=20261130-ui141',
            '../sharedJS/toast.js',
            '../sharedJS/api-config.js?v=20261126-auth101',
            '../customerJS/index.js',
        +   '../js/ai-chat.js?v=20261213-rev14',
        -   '../js/ai-chat.js?v=20261209-ai-qa28',
            '../js/ai-voice.js?v=20261209-ai-qa28',
            '../js/ai-chat-polish.js?v=20261126-ui96',
            '../sharedJS/customer-scroll-nav.js?v=20261120-ui30',
            '../sharedJS/logout-confirm.js?v=20261126-auth98'
          ]
        
    --
    not ok 1194 - DM-04 polish loads before the mobile layer, never on public or staff pages
      ---
      duration_ms: 4.554181
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/customer-dark-theme-foundation-dm01.test.js:65:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /my-bookings\.js\?v=20261130-ui134d/. Input:
        
        '<!doctype html>\n' +
          '<html lang="en">\n' +
          '  <head>\n' +
          '    <meta charset="UTF-8" />\n' +
          '  <!-- DM-02: Restore Customer theme before first paint; navbar switch initializes after DOM load. -->\n' +
          '  <script src="../sharedJS/customer-theme-toggle.js?v=20261130-ui141"></script>\n' +
          '\n' +
          '    <!-- ======================================================\n' +
          '       RESPONSIVE VIEWPORT\n' +
          '    ======================================================= -->\n' +
          '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n' +
          '\n' +
          '    <title>My Bookings | Arvic Seaside</title>\n' +
          '    <!-- Arvic Seaside: square brand favicon for browser tabs and Google Search. -->\n' +
    --
    not ok 1242 - UI-134D all changed pages load spinner and helper before page script
      ---
      duration_ms: 2.99246
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/customer-loading-ui134d.test.js:38:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /20261130-ui134d/. Input:
        
        '<!doctype html>\n' +
          '<html lang="en">\n' +
          '  <head>\n' +
          '    <meta charset="UTF-8" />\n' +
          '  <!-- DM-02: Restore Customer theme before first paint; navbar switch initializes after DOM load. -->\n' +
          '  <script src="../sharedJS/customer-theme-toggle.js?v=20261130-ui141"></script>\n' +
          '\n' +
          '    <!-- ======================================================\n' +
          '       RESPONSIVE VIEWPORT\n' +
          '    ======================================================= -->\n' +
          '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n' +
          '\n' +
          '    <title>My Bookings | Arvic Seaside</title>\n' +
          '    <!-- Arvic Seaside: square brand favicon for browser tabs and Google Search. -->\n' +
    --
    not ok 1255 - UI-30 safe viewport styles remain available for the mobile auto-maximize behavior
      ---
      duration_ms: 1.553175
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/customer-mobile-navigation-ui30.test.js:144:1'
      failureType: 'testCodeFailure'
      error: 'index.html'
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected:
      actual: |-
        <!doctype html>
        <html lang="en">
          <head>
            <meta charset="UTF-8" />
          <!-- DM-02: Restore Customer theme before first paint; navbar switch initializes after DOM load. -->
          <script src="../sharedJS/customer-theme-toggle.js?v=20261130-ui141"></script>
        
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        
            <title>Arvic Seaside | Home</title>
            <!-- Arvic Seaside: square brand favicon for browser tabs and Google Search. -->
            <link rel="icon" type="image/svg+xml" sizes="any" href="../favicon.svg" />
    --
    not ok 1262 - payment page loads scoped minimalist stylesheet and preserves PayPal SDK element
      ---
      duration_ms: 13.565164
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/customer-payment-minimal-ui.test.js:18:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /booking-payment\.js\?v=20261209-checkout-fix1/. Input:
        
        '<!doctype html>\n' +
          '<html lang="en">\n' +
          '  <head>\n' +
          '    <meta charset="UTF-8" />\n' +
          '  <!-- DM-02: Restore Customer theme before first paint; navbar switch initializes after DOM load. -->\n' +
          '  <script src="../sharedJS/customer-theme-toggle.js?v=20261130-ui141"></script>\n' +
          '\n' +
          '    <!-- ======================================================\n' +
          '       RESPONSIVE VIEWPORT\n' +
          '    ======================================================= -->\n' +
          '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n' +
          '\n' +
          '    <title>Reservation Payment | Arvic Seaside</title>\n' +
          '\n' +
    --
    not ok 1795 - UI-42 full chat script remains valid JavaScript and landing fetches fresh version
      ---
      duration_ms: 7.081322
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/public-ai-chat-privacy-ui42.test.js:98:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /js\/ai-chat\.js\?v=20261209-ai-qa28/. Input:
        
        '<!doctype html>\n' +
          '<html lang="en">\n' +
          '  <head>\n' +
          '    <!-- ======================================================\n' +
          '      PUBLIC LANDING PAGE\n' +
          '      File: frontend/customerHTML/landing.html\n' +
          '      Purpose:\n' +
          '      - First page visitors see before login/register\n' +
          '      - Shows resort introduction, facilities, policies, map, and contact\n' +
          '      - Includes clickable Resort Showcase image gallery\n' +
          '      - Does not affect customer dashboard, booking, payment, or admin features\n' +
          '    ======================================================= -->\n' +
          '    <meta charset="UTF-8" />\n' +
          '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n' +

First 1200 lines of TAP output (full output in workflow artifact):
    TAP version 13
    # Subtest: UI-134B canonical static paths resolve case and spelling on Vercel
    ok 1 - UI-134B canonical static paths resolve case and spelling on Vercel
      ---
      duration_ms: 2.787124
      type: 'test'
      ...
    # Subtest: UI-134B local frontend prefix, backend media and blob previews are preserved
    ok 2 - UI-134B local frontend prefix, backend media and blob previews are preserved
      ---
      duration_ms: 0.894022
      type: 'test'
      ...
    # Subtest: UI-134B spinner clears on load, error, timeout and cached image
    ok 3 - UI-134B spinner clears on load, error, timeout and cached image
      ---
      duration_ms: 2.025359
      type: 'test'
      ...
    # Subtest: UI-134B every manifest path exists with exact case
    ok 4 - UI-134B every manifest path exists with exact case
      ---
      duration_ms: 3.163945
      type: 'test'
      ...
    # Subtest: UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
    ok 5 - UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
      ---
      duration_ms: 0.799321
      type: 'test'
      ...
    # Subtest: accepts valid JPEG, PNG, WebP signatures
    ok 6 - accepts valid JPEG, PNG, WebP signatures
      ---
      duration_ms: 0.866642
      type: 'test'
      ...
    # Subtest: rejects scripts, renamed files and arbitrary bytes
    ok 7 - rejects scripts, renamed files and arbitrary bytes
      ---
      duration_ms: 0.130645
      type: 'test'
      ...
    # Subtest: prevents malformed media identifiers
    ok 8 - prevents malformed media identifiers
      ---
      duration_ms: 0.192046
      type: 'test'
      ...
    # Subtest: enforces bounded photo size
    ok 9 - enforces bounded photo size
      ---
      duration_ms: 0.112117
      type: 'test'
      ...
    # Subtest: UI-140B Admin staff and map actions use shared confirmation before write
    ok 10 - UI-140B Admin staff and map actions use shared confirmation before write
      ---
      duration_ms: 2.184506
      type: 'test'
      ...
    # Subtest: UI-140B confirmation executes callback once, locks controls, and does not replay failures
    ok 11 - UI-140B confirmation executes callback once, locks controls, and does not replay failures
      ---
      duration_ms: 2.93887
      type: 'test'
      ...
    # Subtest: UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
    ok 12 - UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
      ---
      duration_ms: 4.488072
      type: 'test'
      ...
    # Subtest: UI-140B3 active financial and housekeeping actions use the shared confirmation
    ok 13 - UI-140B3 active financial and housekeeping actions use the shared confirmation
      ---
      duration_ms: 5.540887
      type: 'test'
      ...
    # Subtest: UI156C3 removed seed UI while accommodation deletion still requires confirmation
    ok 14 - UI156C3 removed seed UI while accommodation deletion still requires confirmation
      ---
      duration_ms: 0.551632
      type: 'test'
      ...
    # Subtest: UI156C3 normal Admin UI exposes no seed button or browser write action
    ok 15 - UI156C3 normal Admin UI exposes no seed button or browser write action
      ---
      duration_ms: 1.879451
      type: 'test'
      ...
    # Subtest: UI156C3 seeding is denied by default and blocked on production even with opt-in
    ok 16 - UI156C3 seeding is denied by default and blocked on production even with opt-in
      ---
      duration_ms: 0.22823
      type: 'test'
      ...
    # Subtest: UI156C3 only explicitly enabled designated test schema can seed
    ok 17 - UI156C3 only explicitly enabled designated test schema can seed
      ---
      duration_ms: 0.159067
      type: 'test'
      ...
    # Subtest: Legacy status endpoint rejects cancellation regardless of schedule without writes
    ok 18 - Legacy status endpoint rejects cancellation regardless of schedule without writes
      ---
      duration_ms: 1.26157
      type: 'test'
      ...
    # Subtest: Unified Admin cancellation allows a confirmed operational reason before check-in
    ok 19 - Unified Admin cancellation allows a confirmed operational reason before check-in
      ---
      duration_ms: 1.781966
      type: 'test'
      ...
    # Subtest: Unified Admin No-Show rejects future check-in
    ok 20 - Unified Admin No-Show rejects future check-in
      ---
      duration_ms: 0.305245
      type: 'test'
      ...
    # Subtest: Confirmed No-Show is available exactly at scheduled check-in
    ok 21 - Confirmed No-Show is available exactly at scheduled check-in
      ---
      duration_ms: 0.2619
      type: 'test'
      ...
    # Subtest: Past unresolved approved reservations can be cancelled for an operational reason
    ok 22 - Past unresolved approved reservations can be cancelled for an operational reason
      ---
      duration_ms: 0.342851
      type: 'test'
      ...
    # Subtest: Unified cancellation rejects checked-in, terminal and invalid schedules
    ok 23 - Unified cancellation rejects checked-in, terminal and invalid schedules
      ---
      duration_ms: 0.848334
      type: 'test'
      ...
    # Subtest: Unified cancellation requires explicit confirmation and a reason
    ok 24 - Unified cancellation requires explicit confirmation and a reason
      ---
      duration_ms: 0.18767
      type: 'test'
      ...
    # Subtest: Admin renders unified staff cancellation action
    ok 25 - Admin renders unified staff cancellation action
      ---
      duration_ms: 0.624561
      type: 'test'
      ...
    # Subtest: Booking availability gives different explanations for booked vs ended
    ok 26 - Booking availability gives different explanations for booked vs ended
      ---
      duration_ms: 0.957036
      type: 'test'
      ...
    # Subtest: UI-143B compact styling is scoped to five active Admin pages and screen only
    ok 27 - UI-143B compact styling is scoped to five active Admin pages and screen only
      ---
      duration_ms: 1.786853
      type: 'test'
      ...
    # Subtest: UI-143B retains form controls and existing access boundaries
    ok 28 - UI-143B retains form controls and existing access boundaries
      ---
      duration_ms: 2.121442
      type: 'test'
      ...
    # Subtest: Admin dashboard navigation uses the approved Dashboard label without changing routes or access attributes
    ok 29 - Admin dashboard navigation uses the approved Dashboard label without changing routes or access attributes
      ---
      duration_ms: 2.410342
      type: 'test'
      ...
    # Subtest: default Manila month-to-date counts only reservations created in selected period
    ok 30 - default Manila month-to-date counts only reservations created in selected period
      ---
      duration_ms: 40.824999
      type: 'test'
      ...
    # Subtest: custom range and reset preserve live counters and all reservation records
    ok 31 - custom range and reset preserve live counters and all reservation records
      ---
      duration_ms: 5.144337
      type: 'test'
      ...
    # Subtest: period controls and overview donut alignment are scoped without affecting print
    ok 32 - period controls and overview donut alignment are scoped without affecting print
      ---
      duration_ms: 0.31538
      type: 'test'
      ...
    # Subtest: dashboard date range starts collapsed, opens on demand and closes after valid apply/reset
    ok 33 - dashboard date range starts collapsed, opens on demand and closes after valid apply/reset
      ---
      duration_ms: 4.910588
      type: 'test'
      ...
    # Subtest: UI-145 report categorical counts stay donuts; net collections support signed bars and trends stay bar/line
    ok 34 - UI-145 report categorical counts stay donuts; net collections support signed bars and trends stay bar/line
      ---
      duration_ms: 3.990206
      type: 'test'
      ...
    # Subtest: UI-145 shared donut totals, percentages, exact peso values and reduced motion
    ok 35 - UI-145 shared donut totals, percentages, exact peso values and reduced motion
      ---
      duration_ms: 24.856963
      type: 'test'
      ...
    # Subtest: UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
    ok 36 - UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
      ---
      duration_ms: 2.633094
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: no token denied before DB access
    ok 37 - POST /api/rooms/categories: no token denied before DB access
      ---
      duration_ms: 71.868244
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: fake Admin token denied
    ok 38 - POST /api/rooms/categories: fake Admin token denied
      ---
      duration_ms: 18.508682
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Front Desk token denied
    ok 39 - POST /api/rooms/categories: Front Desk token denied
      ---
      duration_ms: 10.984759
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Customer token denied
    ok 40 - POST /api/rooms/categories: Customer token denied
      ---
      duration_ms: 4.565209
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: valid Admin can reach handler
    ok 41 - POST /api/rooms/categories: valid Admin can reach handler
      ---
      duration_ms: 5.428349
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: no token denied before DB access
    ok 42 - POST /api/rooms/seed-defaults: no token denied before DB access
      ---
      duration_ms: 4.07318
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: fake Admin token denied
    ok 43 - POST /api/rooms/seed-defaults: fake Admin token denied
      ---
      duration_ms: 3.102894
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Front Desk token denied
    ok 44 - POST /api/rooms/seed-defaults: Front Desk token denied
      ---
      duration_ms: 3.438063
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Customer token denied
    ok 45 - POST /api/rooms/seed-defaults: Customer token denied
      ---
      duration_ms: 5.671241
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: valid Admin can reach handler
    ok 46 - POST /api/rooms/seed-defaults: valid Admin can reach handler
      ---
      duration_ms: 4.051829
      type: 'test'
      ...
    # Subtest: POST /api/rooms: no token denied before DB access
    ok 47 - POST /api/rooms: no token denied before DB access
      ---
      duration_ms: 3.961784
      type: 'test'
      ...
    # Subtest: POST /api/rooms: fake Admin token denied
    ok 48 - POST /api/rooms: fake Admin token denied
      ---
      duration_ms: 5.479115
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Front Desk token denied
    ok 49 - POST /api/rooms: Front Desk token denied
      ---
      duration_ms: 10.684829
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Customer token denied
    ok 50 - POST /api/rooms: Customer token denied
      ---
      duration_ms: 3.311214
      type: 'test'
      ...
    # Subtest: POST /api/rooms: valid Admin can reach handler
    ok 51 - POST /api/rooms: valid Admin can reach handler
      ---
      duration_ms: 4.12693
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: no token denied before DB access
    ok 52 - PUT /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 11.655544
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: fake Admin token denied
    ok 53 - PUT /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 2.683969
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Front Desk token denied
    ok 54 - PUT /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 2.514057
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Customer token denied
    ok 55 - PUT /api/rooms/7: Customer token denied
      ---
      duration_ms: 2.394398
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: valid Admin can reach handler
    ok 56 - PUT /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 3.047421
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: no token denied before DB access
    ok 57 - DELETE /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 5.445926
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: fake Admin token denied
    ok 58 - DELETE /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 4.520357
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Front Desk token denied
    ok 59 - DELETE /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 4.476741
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Customer token denied
    ok 60 - DELETE /api/rooms/7: Customer token denied
      ---
      duration_ms: 5.015895
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: valid Admin can reach handler
    ok 61 - DELETE /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 3.739173
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: no token denied before DB access
    ok 62 - POST /api/map-markers: no token denied before DB access
      ---
      duration_ms: 3.411564
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: fake Admin token denied
    ok 63 - POST /api/map-markers: fake Admin token denied
      ---
      duration_ms: 2.909205
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Front Desk token denied
    ok 64 - POST /api/map-markers: Front Desk token denied
      ---
      duration_ms: 2.406747
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Customer token denied
    ok 65 - POST /api/map-markers: Customer token denied
      ---
      duration_ms: 7.880568
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: valid Admin can reach handler
    ok 66 - POST /api/map-markers: valid Admin can reach handler
      ---
      duration_ms: 2.758501
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: no token denied before DB access
    ok 67 - PUT /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 2.188792
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: fake Admin token denied
    ok 68 - PUT /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 3.602184
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Front Desk token denied
    ok 69 - PUT /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 1.649648
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Customer token denied
    ok 70 - PUT /api/map-markers/7: Customer token denied
      ---
      duration_ms: 2.331544
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: valid Admin can reach handler
    ok 71 - PUT /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 3.195462
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: no token denied before DB access
    ok 72 - DELETE /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 2.369221
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: fake Admin token denied
    ok 73 - DELETE /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 2.546234
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Front Desk token denied
    ok 74 - DELETE /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 3.110305
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Customer token denied
    ok 75 - DELETE /api/map-markers/7: Customer token denied
      ---
      duration_ms: 3.236994
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: valid Admin can reach handler
    ok 76 - DELETE /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 4.61025
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/categories
    ok 77 - Public browsing stays read-only: GET /api/rooms/categories
      ---
      duration_ms: 3.062033
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms
    ok 78 - Public browsing stays read-only: GET /api/rooms
      ---
      duration_ms: 2.379396
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/available
    ok 79 - Public browsing stays read-only: GET /api/rooms/available
      ---
      duration_ms: 1.783779
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/7
    ok 80 - Public browsing stays read-only: GET /api/rooms/7
      ---
      duration_ms: 1.895925
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/map-markers
    ok 81 - Public browsing stays read-only: GET /api/map-markers
      ---
      duration_ms: 1.703959
      type: 'test'
      ...
    # Subtest: Admin token cannot bypass current Front Desk database role
    ok 82 - Admin token cannot bypass current Front Desk database role
      ---
      duration_ms: 3.709548
      type: 'test'
      ...
    # Subtest: Disabled Admin token cannot modify Map Editor data
    ok 83 - Disabled Admin token cannot modify Map Editor data
      ---
      duration_ms: 2.482649
      type: 'test'
      ...
    # Subtest: Unverified Admin token cannot change accommodation prices
    ok 84 - Unverified Admin token cannot change accommodation prices
      ---
      duration_ms: 3.290543
      type: 'test'
      ...
    # Subtest: Admin Accommodation UI sends bearer token on mutations
    ok 85 - Admin Accommodation UI sends bearer token on mutations
      ---
      duration_ms: 1.079082
      type: 'test'
      ...
    # Subtest: Admin Map Editor UI sends bearer token on mutations
    ok 86 - Admin Map Editor UI sends bearer token on mutations
      ---
      duration_ms: 0.766823
      type: 'test'
      ...
    # Subtest: Seed route permits only signed Admin with explicit test opt-in, never defaultdb
    ok 87 - Seed route permits only signed Admin with explicit test opt-in, never defaultdb
      ---
      duration_ms: 9.198899
      type: 'test'
      ...
    # Subtest: UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
    ok 88 - UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
      ---
      duration_ms: 1.782116
      type: 'test'
      ...
    # Subtest: UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
    ok 89 - UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
      ---
      duration_ms: 1.53657
      type: 'test'
      ...
    # Subtest: UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
    ok 90 - UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
      ---
      duration_ms: 1.068402
      type: 'test'
      ...
    # Subtest: UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
    ok 91 - UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
      ---
      duration_ms: 0.338274
      type: 'test'
      ...
    # Subtest: UI-134E all seven active Admin pages use scoped loading helper and valid scripts
    ok 92 - UI-134E all seven active Admin pages use scoped loading helper and valid scripts
      ---
      duration_ms: 6.714266
      type: 'test'
      ...
    # Subtest: map and marker layer use the same scrollable mobile viewport
    ok 93 - map and marker layer use the same scrollable mobile viewport
      ---
      duration_ms: 1.072338
      type: 'test'
      ...
    # Subtest: mobile screen scrolls enlarged map horizontally instead of shrinking markers
    ok 94 - mobile screen scrolls enlarged map horizontally instead of shrinking markers
      ---
      duration_ms: 0.362801
      type: 'test'
      ...
    # Subtest: existing percentage calculation remains correct when canvas scrolls
    ok 95 - existing percentage calculation remains correct when canvas scrolls
      ---
      duration_ms: 1.378384
      type: 'test'
      ...
    # Subtest: UI-148 Manage Map is collapsed by default, retains controls and visible status
    ok 96 - UI-148 Manage Map is collapsed by default, retains controls and visible status
      ---
      duration_ms: 0.903807
      type: 'test'
      ...
    # Subtest: UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
    ok 97 - UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
      ---
      duration_ms: 0.337433
      type: 'test'
      ...
    # Subtest: UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
    ok 98 - UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
      ---
      duration_ms: 1.324824
      type: 'test'
      ...
    # Subtest: UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
    ok 99 - UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
      ---
      duration_ms: 1.602699
      type: 'test'
      ...
    # Subtest: UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
    ok 100 - UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
      ---
      duration_ms: 0.232717
      type: 'test'
      ...
    # Subtest: UI-148C coordinate inputs and list labels are removed; movement remains available
    ok 101 - UI-148C coordinate inputs and list labels are removed; movement remains available
      ---
      duration_ms: 0.441738
      type: 'test'
      ...
    # Subtest: UI-148C marker movement clamps values, obeys locks and preserves non-position edits
    ok 102 - UI-148C marker movement clamps values, obeys locks and preserves non-position edits
      ---
      duration_ms: 1.243713
      type: 'test'
      ...
    # Subtest: QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
    ok 103 - QA-156A replacing a map draft preserves the valid preview on cancel or validation failure
      ---
      duration_ms: 7.881745
      type: 'test'
      ...
    # Subtest: all Admin navbar pages load mobile navigation and a valid favicon path
    ok 104 - all Admin navbar pages load mobile navigation and a valid favicon path
      ---
      duration_ms: 2.911789
      type: 'test'
      ...
    # Subtest: responsive CSS makes the mobile toggle and open menu visible
    ok 105 - responsive CSS makes the mobile toggle and open menu visible
      ---
      duration_ms: 0.299085
      type: 'test'
      ...
    # Subtest: mobile menu supports open, Escape, link selection and desktop reset
    ok 106 - mobile menu supports open, Escape, link selection and desktop reset
      ---
      duration_ms: 1.588367
      type: 'test'
      ...
    # Subtest: Seven Admin-only pages load the same theme last and opt in via body class
    ok 107 - Seven Admin-only pages load the same theme last and opt in via body class
      ---
      duration_ms: 1.978087
      type: 'test'
      ...
    # Subtest: Shared Front Desk pages and Admin redirects are not visually modified
    ok 108 - Shared Front Desk pages and Admin redirects are not visually modified
      ---
      duration_ms: 1.781485
      type: 'test'
      ...
    # Subtest: Muted Admin palette uses Manager navy/teal colors and neutral cards
    ok 109 - Muted Admin palette uses Manager navy/teal colors and neutral cards
      ---
      duration_ms: 0.312626
      type: 'test'
      ...
    # Subtest: Screen-only, scoped stylesheet never changes printed reports or booking logic
    ok 110 - Screen-only, scoped stylesheet never changes printed reports or booking logic
      ---
      duration_ms: 0.350202
      type: 'test'
      ...
    # Subtest: Theme does not remove Admin operational and financial controls
    ok 111 - Theme does not remove Admin operational and financial controls
      ---
      duration_ms: 0.391173
      type: 'test'
      ...
    # Subtest: /api/bookings: missing token cannot cancel
    ok 112 - /api/bookings: missing token cannot cancel
      ---
      duration_ms: 98.036302
      type: 'test'
      ...
    # Subtest: /api/bookings: fake token cannot cancel
    ok 113 - /api/bookings: fake token cannot cancel
      ---
      duration_ms: 14.300411
      type: 'test'
      ...
    # Subtest: /api/bookings: Front Desk token cannot cancel
    ok 114 - /api/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 6.221372
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current frontdesk role
    ok 115 - /api/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 4.272457
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current staff role
    ok 116 - /api/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 4.376442
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current manager role
    ok 117 - /api/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 2.50281
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current owner role
    ok 118 - /api/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 5.527277
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current housekeeping role
    ok 119 - /api/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 6.738362
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current customer role
    ok 120 - /api/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 5.279317
      type: 'test'
      ...
    # Subtest: /api/bookings: disabled Admin is blocked
    ok 121 - /api/bookings: disabled Admin is blocked
      ---
      duration_ms: 3.326467
      type: 'test'
      ...
    # Subtest: /api/bookings: unverified Admin is blocked
    ok 122 - /api/bookings: unverified Admin is blocked
      ---
      duration_ms: 13.815649
      type: 'test'
      ...
    # Subtest: /api/bookings: direct completion is blocked before reading a reservation
    ok 123 - /api/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 6.036956
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to pending
    ok 124 - /api/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 4.366777
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to approved
    ok 125 - /api/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 2.793192
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to rejected
    ok 126 - /api/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 7.127222
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to cancelled
    ok 127 - /api/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 3.278797
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 103 cannot be reopened
    ok 128 - /api/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 2.929045
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 104 cannot be reopened
    ok 129 - /api/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 2.666684
      type: 'test'
      ...
    # Subtest: /api/bookings: terminal reservation 105 cannot be reopened
    ok 130 - /api/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 2.164715
      type: 'test'
      ...
    # Subtest: /api/bookings: legacy pre-check-in cancellation cannot bypass staff audit (101)
    ok 131 - /api/bookings: legacy pre-check-in cancellation cannot bypass staff audit (101)
      ---
      duration_ms: 4.874624
      type: 'test'
      ...
    # Subtest: /api/bookings: legacy pre-check-in cancellation cannot bypass staff audit (106)
    ok 132 - /api/bookings: legacy pre-check-in cancellation cannot bypass staff audit (106)
      ---
      duration_ms: 2.749558
      type: 'test'
      ...
    # Subtest: /api/bookings: expired or missing cancellation schedule cannot change reservation
    ok 133 - /api/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 3.883277
      type: 'test'
      ...
    # Subtest: /api/bookings: retrying an unchanged pre-check-in status does not write
    ok 134 - /api/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 2.475009
      type: 'test'
      ...
    # Subtest: /api/bookings: invalid IDs and status are rejected without reservation writes
    ok 135 - /api/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 14.494569
      type: 'test'
      ...
    # Subtest: /api/bookings: missing reservation returns 404
    ok 136 - /api/bookings: missing reservation returns 404
      ---
      duration_ms: 2.606364
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent check-in cannot be overwritten
    ok 137 - /api/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 2.671431
      type: 'test'
      ...
    # Subtest: /api/bookings: concurrent completion cannot be overwritten
    ok 138 - /api/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 2.128031
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing token cannot cancel
    ok 139 - /api/admin/bookings: missing token cannot cancel
      ---
      duration_ms: 1.847403
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: fake token cannot cancel
    ok 140 - /api/admin/bookings: fake token cannot cancel
      ---
      duration_ms: 2.334499
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: Front Desk token cannot cancel
    ok 141 - /api/admin/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 4.755367
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current frontdesk role
    ok 142 - /api/admin/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 2.037797
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current staff role
    ok 143 - /api/admin/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 2.247339
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current manager role
    ok 144 - /api/admin/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 2.818681
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current owner role
    ok 145 - /api/admin/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 5.632634
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current housekeeping role
    ok 146 - /api/admin/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 3.494909
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: signed token cannot bypass current customer role
    ok 147 - /api/admin/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 1.933572
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: disabled Admin is blocked
    ok 148 - /api/admin/bookings: disabled Admin is blocked
      ---
      duration_ms: 1.848986
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: unverified Admin is blocked
    ok 149 - /api/admin/bookings: unverified Admin is blocked
      ---
      duration_ms: 1.837708
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: direct completion is blocked before reading a reservation
    ok 150 - /api/admin/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 2.279557
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to pending
    ok 151 - /api/admin/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 1.970827
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to approved
    ok 152 - /api/admin/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 2.674335
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to rejected
    ok 153 - /api/admin/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 5.683896
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: checked-in guest cannot be set to cancelled
    ok 154 - /api/admin/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 1.582669
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 103 cannot be reopened
    ok 155 - /api/admin/bookings: terminal reservation 103 cannot be reopened
      ---
      duration_ms: 1.631421
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 104 cannot be reopened
    ok 156 - /api/admin/bookings: terminal reservation 104 cannot be reopened
      ---
      duration_ms: 1.681486
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: terminal reservation 105 cannot be reopened
    ok 157 - /api/admin/bookings: terminal reservation 105 cannot be reopened
      ---
      duration_ms: 1.692432
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: legacy pre-check-in cancellation cannot bypass staff audit (101)
    ok 158 - /api/admin/bookings: legacy pre-check-in cancellation cannot bypass staff audit (101)
      ---
      duration_ms: 1.720784
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: legacy pre-check-in cancellation cannot bypass staff audit (106)
    ok 159 - /api/admin/bookings: legacy pre-check-in cancellation cannot bypass staff audit (106)
      ---
      duration_ms: 1.692001
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
    ok 160 - /api/admin/bookings: expired or missing cancellation schedule cannot change reservation
      ---
      duration_ms: 3.090376
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: retrying an unchanged pre-check-in status does not write
    ok 161 - /api/admin/bookings: retrying an unchanged pre-check-in status does not write
      ---
      duration_ms: 1.472384
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: invalid IDs and status are rejected without reservation writes
    ok 162 - /api/admin/bookings: invalid IDs and status are rejected without reservation writes
      ---
      duration_ms: 7.315552
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: missing reservation returns 404
    ok 163 - /api/admin/bookings: missing reservation returns 404
      ---
      duration_ms: 2.101712
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent check-in cannot be overwritten
    ok 164 - /api/admin/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 2.600916
      type: 'test'
      ...
    # Subtest: /api/admin/bookings: concurrent completion cannot be overwritten
    ok 165 - /api/admin/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 1.971819
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: missing caller cannot write payment state
    ok 166 - legacy payment 101/mark-paid: missing caller cannot write payment state
      ---
      duration_ms: 1.91239
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: fake caller cannot write payment state
    ok 167 - legacy payment 101/mark-paid: fake caller cannot write payment state
      ---
      duration_ms: 1.778821
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Front Desk caller cannot write payment state
    ok 168 - legacy payment 101/mark-paid: Front Desk caller cannot write payment state
      ---
      duration_ms: 4.081658
      type: 'test'
      ...
    # Subtest: legacy payment 101/mark-paid: Admin caller cannot write payment state
    ok 169 - legacy payment 101/mark-paid: Admin caller cannot write payment state
      ---
      duration_ms: 3.383953
      type: 'test'
      ...
    # Subtest: legacy payment 101: missing caller cannot write payment state
    ok 170 - legacy payment 101: missing caller cannot write payment state
      ---
      duration_ms: 1.873282
      type: 'test'
      ...
    # Subtest: legacy payment 101: fake caller cannot write payment state
    ok 171 - legacy payment 101: fake caller cannot write payment state
      ---
      duration_ms: 2.124837
      type: 'test'
      ...
    # Subtest: legacy payment 101: Front Desk caller cannot write payment state
    ok 172 - legacy payment 101: Front Desk caller cannot write payment state
      ---
      duration_ms: 1.769357
      type: 'test'
      ...
    # Subtest: legacy payment 101: Admin caller cannot write payment state
    ok 173 - legacy payment 101: Admin caller cannot write payment state
      ---
      duration_ms: 1.612493
      type: 'test'
      ...
    # Subtest: UI-77 six overview cards preserve every existing metric ID once
    ok 174 - UI-77 six overview cards preserve every existing metric ID once
      ---
      duration_ms: 1.255672
      type: 'test'
      ...
    # Subtest: UI-77 existing counters and revenue remain intact while daily sources combine
    ok 175 - UI-77 existing counters and revenue remain intact while daily sources combine
      ---
      duration_ms: 3.358895
      type: 'test'
      ...
    # Subtest: UI-77 dashboard responsive grid has three, two, and one columns
    ok 176 - UI-77 dashboard responsive grid has three, two, and one columns
      ---
      duration_ms: 0.280338
      type: 'test'
      ...
    # Subtest: UI-156B2 five status options group unsuccessful reservations without changing records
    ok 177 - UI-156B2 five status options group unsuccessful reservations without changing records
      ---
      duration_ms: 3.406016
      type: 'test'
      ...
    # Subtest: Admin password disclosure begins hidden and preserves signed password API
    ok 178 - Admin password disclosure begins hidden and preserves signed password API
      ---
      duration_ms: 1.295771
      type: 'test'
      ...
    # Subtest: Open, close, reset passwords and prevent collapse during submission
    ok 179 - Open, close, reset passwords and prevent collapse during submission
      ---
      duration_ms: 1.732952
      type: 'test'
      ...
    # Subtest: Admin receipt offers distinct thermal and A4 controls
    ok 180 - Admin receipt offers distinct thermal and A4 controls
      ---
      duration_ms: 1.186849
      type: 'test'
      ...
    # Subtest: A4 print stylesheet names A4 paper and retains thermal CSS
    ok 181 - A4 print stylesheet names A4 paper and retains thermal CSS
      ---
      duration_ms: 0.407718
      type: 'test'
      ...
    # Subtest: printer controls choose a mode and return to normal after preview
    ok 182 - printer controls choose a mode and return to normal after preview
      ---
      duration_ms: 1.613885
      type: 'test'
      ...
    # Subtest: Admin receipt HTML includes the preview container and stylesheet
    ok 183 - Admin receipt HTML includes the preview container and stylesheet
      ---
      duration_ms: 1.155982
      type: 'test'
      ...
    # Subtest: Admin CSS overrides legacy hidden \#thermalReceipt rule
    ok 184 - Admin CSS overrides legacy hidden \#thermalReceipt rule
      ---
      duration_ms: 0.283332
      type: 'test'
      ...
    # Subtest: Admin receipt retains 80mm preview and print layout
    ok 185 - Admin receipt retains 80mm preview and print layout
      ---
      duration_ms: 0.280458
      type: 'test'
      ...
    # Subtest: Admin receipt loader renders content or a visible error
    ok 186 - Admin receipt loader renders content or a visible error
      ---
      duration_ms: 0.202452
      type: 'test'
      ...
    # Subtest: Bar charts hide the misleading single-swatch legend
    ok 187 - Bar charts hide the misleading single-swatch legend
      ---
      duration_ms: 1.909496
      type: 'test'
      ...
    # Subtest: Most-booked accommodation displays whole-number count ticks
    ok 188 - Most-booked accommodation displays whole-number count ticks
      ---
      duration_ms: 1.062964
      type: 'test'
      ...
    # Subtest: Only signed Admin can read independent financial report
    ok 189 - Only signed Admin can read independent financial report
      ---
      duration_ms: 1.127009
      type: 'test'
      ...
    # Subtest: Invalid dates rejected without database queries
    ok 190 - Invalid dates rejected without database queries
      ---
      duration_ms: 0.837599
      type: 'test'
      ...
    # Subtest: Dated verified PHP receipts counted before check-in, independently of reservation date/status
    ok 191 - Dated verified PHP receipts counted before check-in, independently of reservation date/status
      ---
      duration_ms: 1.027241
      type: 'test'
      ...
    # Subtest: Manual snapshot residual, entrance and bed amounts added once
    ok 192 - Manual snapshot residual, entrance and bed amounts added once
      ---
      duration_ms: 0.42321
      type: 'test'
      ...
    # Subtest: Admin card reads financial rows independent of filtered bookings and fails closed
    ok 193 - Admin card reads financial rows independent of filtered bookings and fails closed
      ---
      duration_ms: 1.920352
      type: 'test'
      ...
    # Subtest: REV-13: pending refunds remain collected and queue includes all dates
    ok 194 - REV-13: pending refunds remain collected and queue includes all dates
      ---
      duration_ms: 0.290543
      type: 'test'
      ...
    # Subtest: REV-13: same-period completed refund deducts exactly once
    ok 195 - REV-13: same-period completed refund deducts exactly once
      ---
      duration_ms: 0.293337
      type: 'test'
      ...
    # Subtest: REV-13: cross-month refund alone produces negative net and correct UTC boundaries
    ok 196 - REV-13: cross-month refund alone produces negative net and correct UTC boundaries
      ---
      duration_ms: 0.277093
      type: 'test'
      ...
    # Subtest: REV-13: zero payments and refunds return verified zero summary
    ok 197 - REV-13: zero payments and refunds return verified zero summary
      ---
      duration_ms: 0.49631
      type: 'test'
      ...
    # Subtest: REV-13: Admin chart supports signed amounts and refund recording requires explicit confirmation
    ok 198 - REV-13: Admin chart supports signed amounts and refund recording requires explicit confirmation
      ---
      duration_ms: 0.93295
      type: 'test'
      ...
    # Subtest: UI-81 reports retain both paid-charge figures in one card, not the three removed cards
    ok 199 - UI-81 reports retain both paid-charge figures in one card, not the three removed cards
      ---
      duration_ms: 1.286598
      type: 'test'
      ...
    # Subtest: UI-34 reports retain paid charges, accurate caveat and balanced print layout
    ok 200 - UI-34 reports retain paid charges, accurate caveat and balanced print layout
      ---
      duration_ms: 0.450542
      type: 'test'
