# Isolated System Regression — testing branch

Source commit: a4835dd57aefe6fd2d622dada0fe4cedde2e2426
Exit code: 1

Discovered ordinary test files: 154
Network isolated (loopback only); real database integration and standalone smoke tools excluded.

---
Summary:
      duration_ms: 0.609265
      type: 'test'
      ...
    1..1549
    # tests 1549
    # suites 0
    # pass 1493
    # fail 56
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 6254.992324

Failed subtests (if any):
    not ok 14 - Cancel seed confirmation never sends a database-writing request
      ---
      duration_ms: 2.039044
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-accommodation-seed-safety.test.js:42:1'
      failureType: 'testCodeFailure'
      error: "Cannot read properties of undefined (reading 'isBusy')"
      code: 'ERR_TEST_FAILURE'
      name: 'TypeError'
      stack: |-
        seedDefaults (evalmachine.<anonymous>:2:31)
        evalmachine.<anonymous>:43:1
        Script.runInContext (node:vm:149:12)
        Script.runInNewContext (node:vm:154:17)
        Object.runInNewContext (node:vm:310:38)
        runScenario (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-accommodation-seed-safety.test.js:38:12)
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-accommodation-seed-safety.test.js:43:23)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
        Test.start (node:internal/test_runner/test:944:17)
      ...
    # Subtest: Confirmed seed makes one request and refreshes inventory
    not ok 15 - Confirmed seed makes one request and refreshes inventory
      ---
      duration_ms: 0.88663
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-accommodation-seed-safety.test.js:49:1'
      failureType: 'testCodeFailure'
      error: "Cannot read properties of undefined (reading 'isBusy')"
      code: 'ERR_TEST_FAILURE'
      name: 'TypeError'
      stack: |-
        seedDefaults (evalmachine.<anonymous>:2:31)
        evalmachine.<anonymous>:43:1
        Script.runInContext (node:vm:149:12)
        Script.runInNewContext (node:vm:154:17)
        Object.runInNewContext (node:vm:310:38)
        runScenario (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-accommodation-seed-safety.test.js:38:12)
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-accommodation-seed-safety.test.js:50:23)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
        Test.processPendingSubtests (node:internal/test_runner/test:744:18)
      ...
    # Subtest: allows approved future reservation to be cancelled by Admin
    ok 16 - allows approved future reservation to be cancelled by Admin
    --
    not ok 24 - UI-143B compact styling is scoped to five active Admin pages and screen only
      ---
      duration_ms: 4.81647
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-compact-ui143b.test.js:8:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /<body class="[^"]*admin-compact-ui143b"/. Input:
        
        '<!doctype html>\n' +
          '<html lang="en">\n' +
          '  <head>\n' +
          '    <meta charset="UTF-8" />\n' +
          '\n' +
          '    <!-- ======================================================\n' +
          '       RESPONSIVE VIEWPORT\n' +
          '       Makes map editor responsive on smaller screens.\n' +
          '    ======================================================= -->\n' +
          '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n' +
          '\n' +
          '    <title>Admin Map Editor | Arvic Seaside</title>\n' +
          '\n' +
          '    <!-- ======================================================\n' +
    --
    not ok 121 - /api/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 5.007592
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-operation-boundaries.test.js:177:5'
      failureType: 'testCodeFailure'
      error: |-
        Expected values to be strictly equal:
        
        500 !== 200
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: 200
      actual: 500
      operator: 'strictEqual'
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-operation-boundaries.test.js:179:14)
        process.processTicksAndRejections (node:internal/process/task_queues:103:5)
        async Test.run (node:internal/test_runner/test:1054:7)
        async Test.processPendingSubtests (node:internal/test_runner/test:744:7)
      ...
    # updateAdminBookingStatus error: Error: Unexpected database operation in isolated test: SELECT COUNT(*) AS item_count, SUM(CASE WHEN check_in_date IS NULL OR check_in_time IS NULL THEN 1 ELSE 0 END) AS invalid_items, DATE_FORMAT(MIN(TIMESTAMP(check_in_date, check_in_time)), '%Y-%m-%d %H:%i:%s') AS earliest_checkin FROM reservation_items WHERE reservation_id = ?
    --
    not ok 122 - /api/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 5.712224
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-operation-boundaries.test.js:177:5'
      failureType: 'testCodeFailure'
      error: |-
        Expected values to be strictly equal:
        
        500 !== 200
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: 200
      actual: 500
      operator: 'strictEqual'
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-operation-boundaries.test.js:179:14)
        process.processTicksAndRejections (node:internal/process/task_queues:103:5)
        async Test.run (node:internal/test_runner/test:1054:7)
        async Test.processPendingSubtests (node:internal/test_runner/test:744:7)
      ...
    # Subtest: /api/bookings: retrying an unchanged pre-check-in status does not write
    --
    not ok 126 - /api/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 6.381428
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-operation-boundaries.test.js:201:5'
      failureType: 'testCodeFailure'
      error: |-
        Expected values to be strictly equal:
        
        500 !== 409
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: 409
      actual: 500
      operator: 'strictEqual'
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-operation-boundaries.test.js:204:14)
        process.processTicksAndRejections (node:internal/process/task_queues:103:5)
        async Test.run (node:internal/test_runner/test:1054:7)
        async Test.processPendingSubtests (node:internal/test_runner/test:744:7)
      ...
    # updateAdminBookingStatus error: Error: Unexpected database operation in isolated test: SELECT COUNT(*) AS item_count, SUM(CASE WHEN check_in_date IS NULL OR check_in_time IS NULL THEN 1 ELSE 0 END) AS invalid_items, DATE_FORMAT(MIN(TIMESTAMP(check_in_date, check_in_time)), '%Y-%m-%d %H:%i:%s') AS earliest_checkin FROM reservation_items WHERE reservation_id = ?
    --
    not ok 127 - /api/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 2.6853
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-operation-boundaries.test.js:201:5'
      failureType: 'testCodeFailure'
      error: |-
        Expected values to be strictly equal:
        
        500 !== 409
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: 409
      actual: 500
      operator: 'strictEqual'
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-operation-boundaries.test.js:204:14)
        process.processTicksAndRejections (node:internal/process/task_queues:103:5)
        async Test.run (node:internal/test_runner/test:1054:7)
        async Test.processPendingSubtests (node:internal/test_runner/test:744:7)
      ...
    # Subtest: /api/admin/bookings: missing token cannot cancel
    --
    not ok 147 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (101)
      ---
      duration_ms: 1.7992
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-operation-boundaries.test.js:177:5'
      failureType: 'testCodeFailure'
      error: |-
        Expected values to be strictly equal:
        
        500 !== 200
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: 200
      actual: 500
      operator: 'strictEqual'
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-operation-boundaries.test.js:179:14)
        process.processTicksAndRejections (node:internal/process/task_queues:103:5)
        async Test.run (node:internal/test_runner/test:1054:7)
        async Test.processPendingSubtests (node:internal/test_runner/test:744:7)
      ...
    # updateAdminBookingStatus error: Error: Unexpected database operation in isolated test: SELECT COUNT(*) AS item_count, SUM(CASE WHEN check_in_date IS NULL OR check_in_time IS NULL THEN 1 ELSE 0 END) AS invalid_items, DATE_FORMAT(MIN(TIMESTAMP(check_in_date, check_in_time)), '%Y-%m-%d %H:%i:%s') AS earliest_checkin FROM reservation_items WHERE reservation_id = ?
    --
    not ok 148 - /api/admin/bookings: valid pre-check-in cancellation preserves every financial field (106)
      ---
      duration_ms: 1.897465
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-operation-boundaries.test.js:177:5'
      failureType: 'testCodeFailure'
      error: |-
        Expected values to be strictly equal:
        
        500 !== 200
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: 200
      actual: 500
      operator: 'strictEqual'
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-operation-boundaries.test.js:179:14)
        process.processTicksAndRejections (node:internal/process/task_queues:103:5)
        async Test.run (node:internal/test_runner/test:1054:7)
        async Test.processPendingSubtests (node:internal/test_runner/test:744:7)
      ...
    # Subtest: /api/admin/bookings: retrying an unchanged pre-check-in status does not write
    --
    not ok 152 - /api/admin/bookings: concurrent check-in cannot be overwritten
      ---
      duration_ms: 2.639392
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-operation-boundaries.test.js:201:5'
      failureType: 'testCodeFailure'
      error: |-
        Expected values to be strictly equal:
        
        500 !== 409
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: 409
      actual: 500
      operator: 'strictEqual'
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-operation-boundaries.test.js:204:14)
        process.processTicksAndRejections (node:internal/process/task_queues:103:5)
        async Test.run (node:internal/test_runner/test:1054:7)
        async Test.processPendingSubtests (node:internal/test_runner/test:744:7)
      ...
    # updateAdminBookingStatus error: Error: Unexpected database operation in isolated test: SELECT COUNT(*) AS item_count, SUM(CASE WHEN check_in_date IS NULL OR check_in_time IS NULL THEN 1 ELSE 0 END) AS invalid_items, DATE_FORMAT(MIN(TIMESTAMP(check_in_date, check_in_time)), '%Y-%m-%d %H:%i:%s') AS earliest_checkin FROM reservation_items WHERE reservation_id = ?
    --
    not ok 153 - /api/admin/bookings: concurrent completion cannot be overwritten
      ---
      duration_ms: 2.622426
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-operation-boundaries.test.js:201:5'
      failureType: 'testCodeFailure'
      error: |-
        Expected values to be strictly equal:
        
        500 !== 409
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: 409
      actual: 500
      operator: 'strictEqual'
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-operation-boundaries.test.js:204:14)
        process.processTicksAndRejections (node:internal/process/task_queues:103:5)
        async Test.run (node:internal/test_runner/test:1054:7)
        async Test.processPendingSubtests (node:internal/test_runner/test:744:7)
      ...
    # Subtest: legacy payment 101/mark-paid: missing caller cannot write payment state
    --
    not ok 187 - The report makes all financial sources visible as estimates
      ---
      duration_ms: 1.679573
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-report-paid-charges.test.js:98:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /Adjusted Collections Estimate/. Input:
        
        '<!doctype html>\n' +
          '<html lang="en">\n' +
          '  <head>\n' +
          '    <meta charset="UTF-8" />\n' +
          '\n' +
          '    <!-- ======================================================\n' +
          '       RESPONSIVE VIEWPORT\n' +
          '       Makes reports page mobile-friendly.\n' +
          '    ======================================================= -->\n' +
          '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n' +
          '\n' +
          '    <title>Admin Reports | Arvic Seaside</title>\n' +
          '\n' +
          '    <!-- ======================================================\n' +
    --
    not ok 189 - Adjusted estimate subtracts refunds and voided entrance collections
      ---
      duration_ms: 1.624852
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-report-paid-charges.test.js:123:1'
      failureType: 'testCodeFailure'
      error: |-
        Expected values to be strictly equal:
        + actual - expected
        
        + undefined
        - '₱150.00'
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: '₱150.00'
      operator: 'strictEqual'
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-report-paid-charges.test.js:138:10)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
        Test.processPendingSubtests (node:internal/test_runner/test:744:18)
        Test.postRun (node:internal/test_runner/test:1173:19)
    --
    not ok 190 - Without verified refund totals the UI must not show net collections
      ---
      duration_ms: 1.174376
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-report-paid-charges.test.js:145:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /Entrance refund\/correction totals are unavailable/. Input:
        
        '// ============================================================\n' +
          '// ARVICSEASIDE ADMIN REPORTS SCRIPT\n' +
          '// Purpose:\n' +
          '// - Check admin/staff access\n' +
          '// - Load today-only reports by default\n' +
          '// - Load filtered reports only when admin/staff selects date range\n' +
          '// - Render monthly meeting-friendly cards and charts using Chart.js\n' +
          '// - Print reports\n' +
          '// - Works from frontend/adminHTML/admin-reports.html\n' +
          '// ============================================================\n' +
          '\n' +
          'let allBookings = [];\n' +
          '// Paid charge aggregates are read independently of reservation creation dates.\n' +
          'let paidChargeRows = [];\n' +
    --
    not ok 194 - Report makes estimated collection semantics explicit on screen and print
      ---
      duration_ms: 4.921856
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-report-revenue-disclosure.test.js:28:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /Entrance refunds and payment corrections are deducted above/. Input:
        
        '<!doctype html>\n' +
          '<html lang="en">\n' +
          '  <head>\n' +
          '    <meta charset="UTF-8" />\n' +
          '\n' +
          '    <!-- ======================================================\n' +
          '       RESPONSIVE VIEWPORT\n' +
          '       Makes reports page mobile-friendly.\n' +
          '    ======================================================= -->\n' +
          '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n' +
          '\n' +
          '    <title>Admin Reports | Arvic Seaside</title>\n' +
          '\n' +
          '    <!-- ======================================================\n' +
    --
    not ok 203 - report page loads scoped compact stylesheet and presentation module
      ---
      duration_ms: 4.258355
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-reports-minimal-ui.test.js:87:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /class="has-fixed-navbar reports-minimal-page"/. Input:
        
        '<!doctype html>\n' +
          '<html lang="en">\n' +
          '  <head>\n' +
          '    <meta charset="UTF-8" />\n' +
          '\n' +
          '    <!-- ======================================================\n' +
          '       RESPONSIVE VIEWPORT\n' +
          '       Makes reports page mobile-friendly.\n' +
          '    ======================================================= -->\n' +
          '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n' +
          '\n' +
          '    <title>Admin Reports | Arvic Seaside</title>\n' +
          '\n' +
          '    <!-- ======================================================\n' +
    --
    not ok 218 - No corkage does not imply waived entrance or accommodation fees
      ---
      duration_ms: 0.861023
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-65-verified-facilities-and-corkage.test.js:66:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /walang corkage fee/i. Input:
        
        '**Entrance fee:** Separate po ito sa 50% accommodation downpayment at payable onsite. Estimate ang nasa booking page; Front Desk ang magco-confirm ng final fees at discounts.\n' +
          '**Corkage:** Wala pong corkage fee. Puwede kayong magdala ng sariling food at drinks.'
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected:
      actual: |-
        **Entrance fee:** Separate po ito sa 50% accommodation downpayment at payable onsite. Estimate ang nasa booking page; Front Desk ang magco-confirm ng final fees at discounts.
        **Corkage:** Wala pong corkage fee. Puwede kayong magdala ng sariling food at drinks.
      operator: 'match'
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-65-verified-facilities-and-corkage.test.js:69:10)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
    --
    not ok 245 - AI-68: new controller path is BEFORE compound/legacy preview and uses fresh DB
      ---
      duration_ms: 6.513108
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-68-room-price-followup.test.js:192:1'
      failureType: 'testCodeFailure'
      error: |-
        The expression evaluated to a falsy value:
        
          assert.ok(followup>0 && followup<compound && compound<preview)
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: true
      actual: false
      operator: '=='
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-68-room-price-followup.test.js:198:10)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
        Test.processPendingSubtests (node:internal/test_runner/test:744:18)
        Test.postRun (node:internal/test_runner/test:1173:19)
        Test.run (node:internal/test_runner/test:1101:12)
    --
    not ok 246 - Only the Cottage CATEGORY means no included amenities
      ---
      duration_ms: 2.690397
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-accommodation-category-amenities.test.js:14:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /Wala pong kasamang amenities/. Input:
        
        'Yung Big Shade 2 po, wala pang indicated guest capacity. Wala pong included amenities sa cottage na ito. Check niyo na lang po yung date at slot sa booking page.'
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected:
      actual: 'Yung Big Shade 2 po, wala pang indicated guest capacity. Wala pong included amenities sa cottage na ito. Check niyo na lang po yung date at slot sa booking page.'
      operator: 'match'
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-accommodation-category-amenities.test.js:20:10)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
        Test.start (node:internal/test_runner/test:944:17)
        startSubtestAfterBootstrap (node:internal/test_runner/harness:296:17)
      ...
    --
    not ok 248 - Function Area has confirmed tables, monoblock chairs and karaoke fallback
      ---
      duration_ms: 0.597723
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-accommodation-category-amenities.test.js:39:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /tables, Monoblock chairs, Karaoke/i. Input:
        
        'Yung Beach Pavillion po, wala pang indicated guest capacity. May tables, monoblock chairs, at karaoke. Check niyo na lang po yung date at slot sa booking page.'
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected:
      actual: 'Yung Beach Pavillion po, wala pang indicated guest capacity. May tables, monoblock chairs, at karaoke. Check niyo na lang po yung date at slot sa booking page.'
      operator: 'match'
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-accommodation-category-amenities.test.js:45:10)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
        Test.processPendingSubtests (node:internal/test_runner/test:744:18)
        Test.postRun (node:internal/test_runner/test:1173:19)
        Test.run (node:internal/test_runner/test:1101:12)
    --
    not ok 258 - Stale single-room focus cannot replace comparison request
      ---
      duration_ms: 5.318182
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-accommodation-comparison.test.js:76:1'
      failureType: 'testCodeFailure'
      error: |-
        The expression evaluated to a falsy value:
        
          assert.ok(backend.indexOf('if (isComparisonQuestion(message))') <
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: true
      actual: false
      operator: '=='
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-accommodation-comparison.test.js:81:10)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
        Test.processPendingSubtests (node:internal/test_runner/test:744:18)
        Test.postRun (node:internal/test_runner/test:1173:19)
        Test.run (node:internal/test_runner/test:1101:12)
    --
    not ok 472 - Compound-policy handler executes BEFORE preview and attaches only verified cards
      ---
      duration_ms: 5.505676
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-compound-guest-inquiry.test.js:119:1'
      failureType: 'testCodeFailure'
      error: |-
        The expression evaluated to a falsy value:
        
          assert.ok(compound>0 && preview>compound)
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: true
      actual: false
      operator: '=='
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-compound-guest-inquiry.test.js:124:10)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
        Test.processPendingSubtests (node:internal/test_runner/test:744:18)
        Test.postRun (node:internal/test_runner/test:1173:19)
        Test.run (node:internal/test_runner/test:1101:12)
    --
    not ok 488 - existing accommodation chat context and buttons remain present
      ---
      duration_ms: 3.092873
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-customer-chat-ui.test.js:63:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /savedContext\.room_id\s*=\s*roomId/. Input:
        
        '// ============================================================\n' +
          '// CUSTOMER ROOMS SCRIPT\n' +
          '// File: frontend/customerJS/rooms.js\n' +
          '// Purpose:\n' +
          '// - Check customer access\n' +
          '// - Load accommodations\n' +
          '// - Filter rooms/cottages/function areas\n' +
          '// - Handle image viewer\n' +
          '// - Handle logout\n' +
          '// - Works from frontend/customerHTML/rooms.html\n' +
          '// ============================================================\n' +
          '\n' +
          '\n' +
          'let allRooms = [];\n' +
    --
    not ok 489 - AI photo cards recover listed accommodation gallery when image is missing
      ---
      duration_ms: 4.317673
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-customer-chat-ui.test.js:77:1'
      failureType: 'testCodeFailure'
      error: |-
        Expected values to be strictly equal:
        + actual - expected
        
        + ''
        - 'https://smartresort-backend.onrender.com/api/rooms/media/44'
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: 'https://smartresort-backend.onrender.com/api/rooms/media/44'
      actual: ''
      operator: 'strictEqual'
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-customer-chat-ui.test.js:108:10)
        async Test.run (node:internal/test_runner/test:1054:7)
        async Test.processPendingSubtests (node:internal/test_runner/test:744:7)
      ...
    --
    not ok 490 - AI photo recovery refuses to render a different accommodation ID
      ---
      duration_ms: 3.69005
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-customer-chat-ui.test.js:113:1'
      failureType: 'testCodeFailure'
      error: |-
        Expected values to be strictly equal:
        + actual - expected
        
        + ''
        - 'data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22640%22%20height%3D%22360%22%3E%3Crect%20width%3D%22640%22%20height%3D%22360%22%20fill%3D%22%23e2e8f0%22%2F%3E%3Ctext%20x%3D%22320%22%20y%3D%22185%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%22%20font-size%3D%2224%22%20fill%3D%22%23475569%22%3EPhoto%20unavailable%3C%2Ftext%3E%3C%2Fsvg%3E'
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: 'data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22640%22%20height%3D%22360%22%3E%3Crect%20width%3D%22640%22%20height%3D%22360%22%20fill%3D%22%23e2e8f0%22%2F%3E%3Ctext%20x%3D%22320%22%20y%3D%22185%22%20text-anchor%3D%22middle%22%20font-family%3D%22Arial%22%20font-size%3D%2224%22%20fill%3D%22%23475569%22%3EPhoto%20unavailable%3C%2Ftext%3E%3C%2Fsvg%3E'
      actual: ''
      operator: 'strictEqual'
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-customer-chat-ui.test.js:132:10)
        async Test.run (node:internal/test_runner/test:1054:7)
        async Test.processPendingSubtests (node:internal/test_runner/test:744:7)
      ...
    --
    not ok 572 - Feature and booking questions are not hijacked by generic details flow
      ---
      duration_ms: 4.33009
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-natural-room-details.test.js:40:1'
      failureType: 'testCodeFailure'
      error: |-
        Expected values to be strictly equal:
        
        'cr' !== 'private_cr'
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: 'private_cr'
      actual: 'cr'
      operator: 'strictEqual'
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-natural-room-details.test.js:50:10)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
        Test.processPendingSubtests (node:internal/test_runner/test:744:18)
        Test.postRun (node:internal/test_runner/test:1173:19)
        Test.run (node:internal/test_runner/test:1101:12)
    --
    not ok 578 - Controller routes exact read-only DB facts before Gemini
      ---
      duration_ms: 4.367435
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-natural-room-details.test.js:109:1'
      failureType: 'testCodeFailure'
      error: |-
        The expression evaluated to a falsy value:
        
          assert.ok(start > 0 && end > start)
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: true
      actual: false
      operator: '=='
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-natural-room-details.test.js:115:10)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
        Test.processPendingSubtests (node:internal/test_runner/test:744:18)
        Test.postRun (node:internal/test_runner/test:1173:19)
        Test.run (node:internal/test_runner/test:1101:12)
    --
    not ok 579 - Named CR question about B overrides older selected A with exact DB lookup
      ---
      duration_ms: 0.719558
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-natural-room-details.test.js:157:1'
      failureType: 'testCodeFailure'
      error: |-
        The expression evaluated to a falsy value:
        
          assert.ok(begin > 0 && end > begin)
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: true
      actual: false
      operator: '=='
      stack: |-
        extractFastHandler (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-natural-room-details.test.js:133:10)
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-natural-room-details.test.js:162:9)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
        Test.processPendingSubtests (node:internal/test_runner/test:744:18)
        Test.postRun (node:internal/test_runner/test:1173:19)
    --
    not ok 580 - Pronoun CR question honors selected room, not previous other room
      ---
      duration_ms: 0.616716
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-natural-room-details.test.js:178:1'
      failureType: 'testCodeFailure'
      error: |-
        The expression evaluated to a falsy value:
        
          assert.ok(begin > 0 && end > begin)
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: true
      actual: false
      operator: '=='
      stack: |-
        extractFastHandler (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-natural-room-details.test.js:133:10)
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-natural-room-details.test.js:183:9)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
        Test.processPendingSubtests (node:internal/test_runner/test:744:18)
        Test.postRun (node:internal/test_runner/test:1173:19)
    --
    not ok 581 - Unrecognized Family Room C does not get A's amenities as an answer
      ---
      duration_ms: 0.375337
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-natural-room-details.test.js:194:1'
      failureType: 'testCodeFailure'
      error: |-
        The expression evaluated to a falsy value:
        
          assert.ok(begin > 0 && end > begin)
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: true
      actual: false
      operator: '=='
      stack: |-
        extractFastHandler (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-natural-room-details.test.js:133:10)
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-natural-room-details.test.js:199:9)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
        Test.processPendingSubtests (node:internal/test_runner/test:744:18)
        Test.postRun (node:internal/test_runner/test:1173:19)
    --
    not ok 582 - Natural named B details override older selected A and list DB-factual 8 pax
      ---
      duration_ms: 0.4107
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-natural-room-details.test.js:210:1'
      failureType: 'testCodeFailure'
      error: |-
        The expression evaluated to a falsy value:
        
          assert.ok(begin > 0 && end > begin)
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: true
      actual: false
      operator: '=='
      stack: |-
        extractFastHandler (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-natural-room-details.test.js:133:10)
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-natural-room-details.test.js:216:9)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
        Test.processPendingSubtests (node:internal/test_runner/test:744:18)
        Test.postRun (node:internal/test_runner/test:1173:19)
    --
    not ok 583 - Two named rooms require comparison instead of arbitrary A or B
      ---
      duration_ms: 0.313505
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-natural-room-details.test.js:236:1'
      failureType: 'testCodeFailure'
      error: |-
        The expression evaluated to a falsy value:
        
          assert.ok(begin > 0 && end > begin)
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: true
      actual: false
      operator: '=='
      stack: |-
        extractFastHandler (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-natural-room-details.test.js:133:10)
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-natural-room-details.test.js:241:9)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
        Test.processPendingSubtests (node:internal/test_runner/test:744:18)
        Test.postRun (node:internal/test_runner/test:1173:19)
    --
    not ok 608 - Pair route precedes single-room preview in API
      ---
      duration_ms: 4.820749
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-pair-recommendation.test.js:74:1'
      failureType: 'testCodeFailure'
      error: |-
        The expression evaluated to a falsy value:
        
          assert.ok(source.indexOf("if (isPairRecommendationQuestion(message))")<
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: true
      actual: false
      operator: '=='
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-pair-recommendation.test.js:77:10)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
        Test.processPendingSubtests (node:internal/test_runner/test:744:18)
        Test.postRun (node:internal/test_runner/test:1173:19)
        Test.run (node:internal/test_runner/test:1101:12)
    --
    not ok 739 - Own food and drinks allowed, with separate unknown corkage amount
      ---
      duration_ms: 4.47134
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-verified-guest-policies.test.js:22:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /hasn't been confirmed/. Input:
        
        'Yes, you may bring your own food and drinks to the resort. There is no corkage fee for bringing your own food and drinks.'
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected:
      actual: 'Yes, you may bring your own food and drinks to the resort. There is no corkage fee for bringing your own food and drinks.'
      operator: 'match'
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-verified-guest-policies.test.js:27:10)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
        Test.start (node:internal/test_runner/test:944:17)
        startSubtestAfterBootstrap (node:internal/test_runner/harness:296:17)
      ...
    --
    not ok 747 - Known policy is available to grounded AI in its prompt
      ---
      duration_ms: 0.608694
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-verified-guest-policies.test.js:84:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /Corkage fees.*remain unverified/. Input:
        
        'CLIENT-VERIFIED / OFFICIALLY PUBLISHED RESORT-WIDE FACTS:\n' +
          '- parking: The resort has FREE on-site parking for ANY type of vehicle, including motorcycles, cars, vans and buses. There is no parking fee. Do NOT claim unlimited spaces, a reserved/private parking bay, covered or guarded parking, or parking capacity.\n' +
          '- pets: CLIENT-VERIFIED 2026-11-22: Animals and pets are NOT ALLOWED inside Arvic Seaside Beach Resort and Hotel. This includes dogs, cats and other animals. Never claim the property is pet-friendly or that guests may bring a pet for a fee. Do not invent exceptions or a pet boarding service.\n' +
          '- outsideFood: CLIENT-VERIFIED 2026-11-23: Guests MAY bring their own food and drinks into the resort, including alcoholic drinks, with NO CORKAGE FEE. Do not confuse corkage with separately charged entrance fees, accommodations or other verified charges.\n' +
          '- leisurePolicies: CLIENT-VERIFIED 2026-11-22: Guests MAY bring alcoholic drinks; smoking and vaping are permitted; bringing and using their OWN videoke/karaoke equipment and speakers is permitted. The resort sets NO TIME RESTRICTIONS for these activities. This permission is separate from whether a room provides built-in karaoke/speakers. Do NOT invent extra equipment, unverified fees, smoking areas, noise limits, age restrictions or local
          '- convenienceStore: CLIENT-VERIFIED 2026-11-23: A convenience store exists INSIDE Arvic Seaside Resort and is OPEN 24 HOURS A DAY, 7 DAYS A WEEK (24/7). Do not invent merchandise, inventory, prices or other services.\n' +
          '- restobar: CLIENT-VERIFIED 2026-11-23: A restobar exists INSIDE Arvic Seaside Resort, SERVES FOOD AND DRINKS (general categories only), and is OPEN DAILY 6:00 PM to 6:00 AM THE NEXT DAY, closing at 6:00 AM. The restobar is NOT 24/7. Food and drinks are confirmed but no specific dishes, menu items, brands, prices, or alcoholic-drink sales are verified; never invent these or other special service features.\n' +
          '- roomWifi: CLIENT-VERIFIED 2026-11-22: FREE Wi-Fi is available ONLY in room accommodations. It is not included in cottages, function areas or common areas. Never invent a network password, speed, or guaranteed coverage beyond the rooms.\n' +
          '- location: The resort is at 17 Mahogany Street, Brgy. Bagong Karsada, Naic, Cavite, Philippines. Do not invent directions or transport routes.\n' +
          '- openingHours: The resort is open 24 hours a day, Monday to Sunday. This does NOT mean guests may choose custom check-in/out hours; accommodation booking follows fixed Day/Night slots.\n' +
          '- contact: Published resort contact numbers: 0956-912-5625 and 0967-817-0662. For uncertain policies, refer the guest to the Front Desk.\n' +
          '- pool: CLIENT-VERIFIED 2026-11-22: The swimming pool is ALWAYS OPEN, including at night. There are NO specific swimming attire or dress-code restrictions. Do not claim entry is free, promise lifeguards or make up supervision, safety, age, or depth rules. Pool access is separate from fixed accommodation booking slots.\n' +
          'Use these facts naturally for paraphrased questions; do NOT require a customer to use any specific keywords.\n' +
          'Resort-wide parking being free does NOT mean entrance, room, or pool admission is free.\n' +
    --
    not ok 757 - Approved policies appear in grounded Gemini prompt
      ---
      duration_ms: 0.979184
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-verified-leisure-policies.test.js:67:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /Corkage fees.*remain unverified/. Input:
        
        'CLIENT-VERIFIED / OFFICIALLY PUBLISHED RESORT-WIDE FACTS:\n' +
          '- parking: The resort has FREE on-site parking for ANY type of vehicle, including motorcycles, cars, vans and buses. There is no parking fee. Do NOT claim unlimited spaces, a reserved/private parking bay, covered or guarded parking, or parking capacity.\n' +
          '- pets: CLIENT-VERIFIED 2026-11-22: Animals and pets are NOT ALLOWED inside Arvic Seaside Beach Resort and Hotel. This includes dogs, cats and other animals. Never claim the property is pet-friendly or that guests may bring a pet for a fee. Do not invent exceptions or a pet boarding service.\n' +
          '- outsideFood: CLIENT-VERIFIED 2026-11-23: Guests MAY bring their own food and drinks into the resort, including alcoholic drinks, with NO CORKAGE FEE. Do not confuse corkage with separately charged entrance fees, accommodations or other verified charges.\n' +
          '- leisurePolicies: CLIENT-VERIFIED 2026-11-22: Guests MAY bring alcoholic drinks; smoking and vaping are permitted; bringing and using their OWN videoke/karaoke equipment and speakers is permitted. The resort sets NO TIME RESTRICTIONS for these activities. This permission is separate from whether a room provides built-in karaoke/speakers. Do NOT invent extra equipment, unverified fees, smoking areas, noise limits, age restrictions or local
          '- convenienceStore: CLIENT-VERIFIED 2026-11-23: A convenience store exists INSIDE Arvic Seaside Resort and is OPEN 24 HOURS A DAY, 7 DAYS A WEEK (24/7). Do not invent merchandise, inventory, prices or other services.\n' +
          '- restobar: CLIENT-VERIFIED 2026-11-23: A restobar exists INSIDE Arvic Seaside Resort, SERVES FOOD AND DRINKS (general categories only), and is OPEN DAILY 6:00 PM to 6:00 AM THE NEXT DAY, closing at 6:00 AM. The restobar is NOT 24/7. Food and drinks are confirmed but no specific dishes, menu items, brands, prices, or alcoholic-drink sales are verified; never invent these or other special service features.\n' +
          '- roomWifi: CLIENT-VERIFIED 2026-11-22: FREE Wi-Fi is available ONLY in room accommodations. It is not included in cottages, function areas or common areas. Never invent a network password, speed, or guaranteed coverage beyond the rooms.\n' +
          '- location: The resort is at 17 Mahogany Street, Brgy. Bagong Karsada, Naic, Cavite, Philippines. Do not invent directions or transport routes.\n' +
          '- openingHours: The resort is open 24 hours a day, Monday to Sunday. This does NOT mean guests may choose custom check-in/out hours; accommodation booking follows fixed Day/Night slots.\n' +
          '- contact: Published resort contact numbers: 0956-912-5625 and 0967-817-0662. For uncertain policies, refer the guest to the Front Desk.\n' +
          '- pool: CLIENT-VERIFIED 2026-11-22: The swimming pool is ALWAYS OPEN, including at night. There are NO specific swimming attire or dress-code restrictions. Do not claim entry is free, promise lifeguards or make up supervision, safety, age, or depth rules. Pool access is separate from fixed accommodation booking slots.\n' +
          'Use these facts naturally for paraphrased questions; do NOT require a customer to use any specific keywords.\n' +
          'Resort-wide parking being free does NOT mean entrance, room, or pool admission is free.\n' +
    --
    not ok 765 - Mixed pets + Wi-Fi/corkage answer newly verified facts and still-unknown corkage separately
      ---
      duration_ms: 0.667061
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-verified-pets-policy.test.js:52:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /Corkage fees haven't been confirmed/. Input:
        
        'Sorry, animals and pets are not allowed at Arvic Seaside Resort, including dogs and cats. Free Wi-Fi is available in rooms only, not cottages or common areas. You may bring your own food and drinks with no corkage fee.'
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected:
      actual: 'Sorry, animals and pets are not allowed at Arvic Seaside Resort, including dogs and cats. Free Wi-Fi is available in rooms only, not cottages or common areas. You may bring your own food and drinks with no corkage fee.'
      operator: 'match'
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-verified-pets-policy.test.js:58:10)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
        Test.processPendingSubtests (node:internal/test_runner/test:744:18)
        Test.postRun (node:internal/test_runner/test:1173:19)
        Test.run (node:internal/test_runner/test:1101:12)
    --
    not ok 778 - Controller routes explicit previews before generic Gemini and cards remain DB-owned
      ---
      duration_ms: 3.436903
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-verified-preview.test.js:132:1'
      failureType: 'testCodeFailure'
      error: |-
        The expression evaluated to a falsy value:
        
          assert.ok(direct > 0 && model > direct)
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: true
      actual: false
      operator: '=='
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/ai-verified-preview.test.js:136:10)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
        Test.processPendingSubtests (node:internal/test_runner/test:744:18)
        Test.postRun (node:internal/test_runner/test:1173:19)
        Test.run (node:internal/test_runner/test:1101:12)
    --
    not ok 847 - AUTH-70 browser: only a signed token redirects to dashboard; token stays in sessionStorage
      ---
      duration_ms: 3.249966
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/auth-registration-session.test.js:184:1'
      failureType: 'testCodeFailure'
      error: |-
        Expected values to be strictly equal:
        + actual - expected
        
        + ''
        - '../customerHTML/index.html'
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: '../customerHTML/index.html'
      actual: ''
      operator: 'strictEqual'
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/auth-registration-session.test.js:188:10)
        process.processTicksAndRejections (node:internal/process/task_queues:103:5)
        async Test.run (node:internal/test_runner/test:1054:7)
        async Test.processPendingSubtests (node:internal/test_runner/test:744:7)
    --
    not ok 850 - AUTH-70: registration page refreshes corrected JS and does not store JWT in localStorage
      ---
      duration_ms: 2.878359
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/auth-registration-session.test.js:210:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /register\.js\?v=20261125-auth87/. Input:
        
        '<!doctype html>\n' +
          '<html lang="en">\n' +
          '  <head>\n' +
          '    <meta charset="UTF-8" />\n' +
          '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n' +
          '    <title>Register | Arvic Seaside</title>\n' +
          '    <!-- Arvic Seaside: square brand favicon for browser tabs and Google Search. -->\n' +
          '    <link rel="icon" type="image/svg+xml" sizes="any" href="../favicon.svg" />\n' +
          '\n' +
          '    <!-- ======================================================\n' +
          '         PAGE STYLES\n' +
          '    ======================================================= -->\n' +
          '    <link rel="stylesheet" href="../sharedCSS/global.css" />\n' +
          '    <link rel="stylesheet" href="../authCSS/register.css?v=20261130-ui135" />\n' +
    --
    not ok 1031 - All eight Customer pages load fresh CSS and direction-aware JS
      ---
      duration_ms: 0.554645
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/customer-sticky-navbar.test.js:25:1'
      failureType: 'testCodeFailure'
      error: 'index'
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
    not ok 1032 - Downward scroll hides; very small upward scroll immediately reveals
      ---
      duration_ms: 1.12382
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/customer-sticky-navbar.test.js:83:1'
      failureType: 'testCodeFailure'
      error: 'menuToggle?.setAttribute is not a function'
      code: 'ERR_TEST_FAILURE'
      name: 'TypeError'
      stack: |-
        syncMenuAccessibility (customer-scroll-nav.js:112:17)
        customer-scroll-nav.js:162:3
        customer-scroll-nav.js:164:3
        Script.runInContext (node:vm:149:12)
        Script.runInNewContext (node:vm:154:17)
        Object.runInNewContext (node:vm:310:38)
        mount (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/customer-sticky-navbar.test.js:75:6)
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/customer-sticky-navbar.test.js:84:13)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
      ...
    # Subtest: Top of page and expanded hamburger always keep navbar visible
    not ok 1033 - Top of page and expanded hamburger always keep navbar visible
      ---
      duration_ms: 1.49081
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/customer-sticky-navbar.test.js:100:1'
      failureType: 'testCodeFailure'
      error: 'menuToggle?.setAttribute is not a function'
      code: 'ERR_TEST_FAILURE'
      name: 'TypeError'
      stack: |-
        syncMenuAccessibility (customer-scroll-nav.js:112:17)
        customer-scroll-nav.js:162:3
        customer-scroll-nav.js:164:3
        Script.runInContext (node:vm:149:12)
        Script.runInNewContext (node:vm:154:17)
        Object.runInNewContext (node:vm:310:38)
        mount (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/customer-sticky-navbar.test.js:75:6)
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/customer-sticky-navbar.test.js:101:13)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
      ...
    # Subtest: Safari pageshow, resizing, and menu actions reset hidden navigation
    not ok 1034 - Safari pageshow, resizing, and menu actions reset hidden navigation
      ---
      duration_ms: 0.645238
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/customer-sticky-navbar.test.js:117:1'
      failureType: 'testCodeFailure'
      error: 'menuToggle?.setAttribute is not a function'
      code: 'ERR_TEST_FAILURE'
      name: 'TypeError'
      stack: |-
        syncMenuAccessibility (customer-scroll-nav.js:112:17)
        customer-scroll-nav.js:162:3
        customer-scroll-nav.js:164:3
        Script.runInContext (node:vm:149:12)
        Script.runInNewContext (node:vm:154:17)
        Object.runInNewContext (node:vm:310:38)
        mount (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/customer-sticky-navbar.test.js:75:6)
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/customer-sticky-navbar.test.js:118:13)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
      ...
    # Subtest: Remember Me remains concise without the explanatory paragraph
    ok 1035 - Remember Me remains concise without the explanatory paragraph
    --
    not ok 1081 - Five Front Desk pages use the scoped theme as their last stylesheet
      ---
      duration_ms: 1.431553
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/frontdesk-muted-manager-theme.test.js:23:1'
      failureType: 'testCodeFailure'
      error: 'frontdeskDashboard.html'
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected:
      actual: |-
        <!doctype html>
        <html lang="en">
          <head>
            <meta charset="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        
            <title>Front Desk Dashboard | ArvicSeaside</title>
        
            <link rel="stylesheet" href="../sharedCSS/global.css" />
            <link rel="stylesheet" href="../css/style.css" />
            <link rel="stylesheet" href="../frontdeskCSS/frontdeskDashboard.css" />
              <!-- Consistent, centered confirmation for accidental logout clicks. -->
    --
    not ok 1082 - Role-aware manual reservation and payment pages use matching colors
      ---
      duration_ms: 0.259091
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/frontdesk-muted-manager-theme.test.js:34:1'
      failureType: 'testCodeFailure'
      error: 'admin-walkin.html'
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected:
      actual: |-
        <!doctype html>
        <html lang="en">
          <head>
            <meta charset="UTF-8" />
        
            <!-- ======================================================
               RESPONSIVE VIEWPORT
               Makes manual reservation page mobile-friendly.
            ======================================================= -->
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        
            <title>Manual Reservation | ArvicSeaside</title>
    --
    not ok 1083 - Front Desk theme is purely screen-only and does not change layouts or printing
      ---
      duration_ms: 0.71502
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/frontdesk-muted-manager-theme.test.js:50:1'
      failureType: 'testCodeFailure'
      error: |-
        The input was expected to not match the regular expression /@media print|@import|display:\s*none|pointer-events|position:\s*fixed|position:\s*absolute/. Input:
        
        '/*\n' +
          ' * STAGE UI-23 — Front Desk muted palette shared with Admin, Customer, Manager.\n' +
          ' *\n' +
          ' * Opt-in only via body.frontdesk-manager-tone, including the two role-aware\n' +
          ' * manual reservation pages located under adminHTML. This stylesheet is\n' +
          ' * strictly visual: it does not change responsive layout, form/slot behavior,\n' +
          ' * role-aware navigation, receipt printing, validation, or payment logic.\n' +
          ' * Do not style state-dependent badges, payment alerts, or guest-status colors.\n' +
          ' */\n' +
          '@media screen {\n' +
          '  body.frontdesk-manager-tone {\n' +
          '    --navy: #172554;\n' +
          '    --navy-2: #1e3a5f;\n' +
          '    --teal: #0f766e;\n' +
    --
    not ok 1095 - UI-78 keeps two reservation summary cards without payment counters
      ---
      duration_ms: 5.957981
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/frontdesk-reservation-overview-ui78.test.js:15:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /frontdeskReservations\.js\?v=20261124-ui80/. Input:
        
        '<!doctype html>\n' +
          '<html lang="en">\n' +
          '  <head>\n' +
          '    <meta charset="UTF-8" />\n' +
          '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n' +
          '\n' +
          '    <title>Reservation Records | ArvicSeaside Front Desk</title>\n' +
          '\n' +
          '    <link rel="stylesheet" href="../sharedCSS/global.css" />\n' +
          '    <link rel="stylesheet" href="../css/style.css" />\n' +
          '    <link rel="stylesheet" href="../frontdeskCSS/frontdeskReservations.css?v=20261124-ui78" />\n' +
          '      <!-- Consistent, centered confirmation for accidental logout clicks. -->\n' +
          '    <link rel="stylesheet" href="../sharedCSS/logout-confirm.css" />\n' +
          '    <!-- UI-23: muted Front Desk theme; screen-only, loaded after page styles. -->\n' +
    --
    not ok 1098 - UI-78 dedicated payment page retains all three counters
      ---
      duration_ms: 0.882557
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/frontdesk-reservation-overview-ui78.test.js:52:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /id="pendingPaymentCount"/. Input:
        
        '<!doctype html>\n' +
          '<html lang="en">\n' +
          '  <head>\n' +
          '    <meta charset="UTF-8" />\n' +
          '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n' +
          '\n' +
          '    <title>Payment Management | ArvicSeaside Front Desk</title>\n' +
          '\n' +
          '    <link rel="stylesheet" href="../sharedCSS/global.css" />\n' +
          '    <link rel="stylesheet" href="../css/style.css" />\n' +
          '    <link rel="stylesheet" href="../frontdeskCSS/frontdeskPayments.css" />\n' +
          '      <!-- Consistent, centered confirmation for accidental logout clicks. -->\n' +
          '    <link rel="stylesheet" href="../sharedCSS/logout-confirm.css" />\n' +
          '    <link rel="stylesheet" href="../sharedCSS/action-confirm.css?v=20261130-ui140b2" />\n' +
    --
    not ok 1278 - Admin cards use explicit online/manual reservation labels without changing IDs
      ---
      duration_ms: 5.342076
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/manager-admin-revenue-visibility.test.js:12:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /<div class="overview-label">Online Reservation Today<\/div>/. Input:
        
        '<!doctype html>\n' +
          '<!-- Page structure for admin. Scripts update its interactive parts. Keep IDs aligned with the linked JavaScript. -->\n' +
          '<html lang="en">\n' +
          '  <head>\n' +
          '    <meta charset="UTF-8" />\n' +
          '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n' +
          '    <title>Admin Dashboard | ArvicSeaside</title>\n' +
          '\n' +
          '    <link rel="stylesheet" href="../sharedCSS/global.css" />\n' +
          '    <link rel="stylesheet" href="../css/style.css" />\n' +
          '    <link rel="stylesheet" href="../adminCSS/admin.css" />\n' +
          '    <!-- Resort favicon and accessible Admin mobile navigation. -->\n' +
          '  <link rel="stylesheet" href="../adminCSS/admin-mobile-nav.css" />\n' +
          '  <link rel="icon" type="image/png" href="../images/arvic-logo.png" />\n' +
    --
    not ok 1378 - Manager reservation approval keeps a visible result after list refresh
      ---
      duration_ms: 12.988138
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/manager-ui-polish.test.js:200:1'
      failureType: 'testCodeFailure'
      error: 'Pending reservation must show Approve'
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: true
      actual: ~
      operator: '=='
      stack: |-
        createReservationUI (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/manager-ui-polish.test.js:196:10)
        async TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/manager-ui-polish.test.js:201:14)
        async Test.run (node:internal/test_runner/test:1054:7)
        async Test.processPendingSubtests (node:internal/test_runner/test:744:7)
      ...
    # Subtest: Manager reservation conflict remains visible after list refresh
    not ok 1379 - Manager reservation conflict remains visible after list refresh
      ---
      duration_ms: 4.121683
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/manager-ui-polish.test.js:210:1'
      failureType: 'testCodeFailure'
      error: 'Pending reservation must show Approve'
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: true
      actual: ~
      operator: '=='
      stack: |-
        createReservationUI (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/manager-ui-polish.test.js:196:10)
        async TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/manager-ui-polish.test.js:211:14)
        async Test.run (node:internal/test_runner/test:1054:7)
        async Test.processPendingSubtests (node:internal/test_runner/test:744:7)
      ...
    # Subtest: Manager and Housekeeping task screens disable actions during pending API requests
    not ok 1380 - Manager and Housekeeping task screens disable actions during pending API requests
      ---
      duration_ms: 3.678033
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/manager-ui-polish.test.js:220:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /function setBusy\(next\)/. Input:
        
        '// Manager-operated housekeeping task assignment and verification.\n' +
          '// All requests use mgr1 signed token; no Admin, reservation or payment writes.\n' +
          'document.addEventListener("DOMContentLoaded", () => {\n' +
          '  // Only an authenticated Manager can assign, reassign, or verify tasks.\n' +
          '  const token = sessionStorage.getItem("managerToken");\n' +
          '  const message = document.getElementById("hkManagerMessage");\n' +
          '  const dayInput = document.getElementById("hkManagerDate");\n' +
          '  const eligible = document.getElementById("hkEligibleItem");\n' +
          '  const staffSelect = document.getElementById("hkAssignee");\n' +
          '  const tbody = document.getElementById("hkManagerRows");\n' +
          '  const filter = document.getElementById("hkManagerFilter");\n' +
          '  const createForm = document.getElementById("hkCreateForm");\n' +
          '  const statusFilter = document.getElementById("hkManagerStatusFilter");\n' +
          '  const proofDialog = document.getElementById("hkManagerProofDialog");\n' +
    --
    not ok 1391 - minimal stylesheet loads last, is page-scoped, and role navbar is intact
      ---
      duration_ms: 3.016972
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/manual-payment-minimal-ui.test.js:18:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /<body class="has-fixed-navbar manual-payment-page">/. Input:
        
        '<!doctype html>\n' +
          '<html lang="en">\n' +
          '  <head>\n' +
          '    <meta charset="UTF-8" />\n' +
          '\n' +
          '    <!-- ======================================================\n' +
          '       RESPONSIVE VIEWPORT\n' +
          '    ======================================================= -->\n' +
          '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n' +
          '\n' +
          '    <title>Manual Reservation Payment | ArvicSeaside</title>\n' +
          '\n' +
          '    <!-- ======================================================\n' +
          '       PAGE CSS FILES\n' +
    --
    not ok 1513 - UI-86 successful registration switches to OTP only, clears form and blocks duplicate submissions
      ---
      duration_ms: 3.641659
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/register-otp-ui86.test.js:42:1'
      failureType: 'testCodeFailure'
      error: |-
        registerHeading
        
        false !== true
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected: true
      actual: false
      operator: 'strictEqual'
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/register-otp-ui86.test.js:45:98)
        async Test.run (node:internal/test_runner/test:1054:7)
        async Test.processPendingSubtests (node:internal/test_runner/test:744:7)
      ...
    # Subtest: UI-86 failed registration preserves input and keeps verification hidden
    ok 1514 - UI-86 failed registration preserves input and keeps verification hidden
    --
    not ok 1520 - UI-88 retains existing password limits and registration security flow
      ---
      duration_ms: 2.156428
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/register-password-animation-ui88.test.js:34:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /sessionStorage\.setItem\("customerToken", customerToken\)/. Input:
        
        '// ============================================================\n' +
          '// ARVICSEASIDE REGISTER SCRIPT\n' +
          '// Purpose:\n' +
          '// - Submit registration form\n' +
          '// - First name and last name are required\n' +
          '// - Middle name is optional\n' +
          '// - Password requires 8–16 characters and the existing Good/Strong strength rule\n' +
          "// - Send OTP to user's email\n" +
          '// - Verify OTP before account can login\n' +
          '// - Auto-login user after successful OTP verification\n' +
          '// - Resend OTP with cooldown timer\n' +
          '// ============================================================\n' +
          '\n' +
          'const RESEND_COOLDOWN_SECONDS = 60;\n' +

First 1200 lines of TAP output (full output in workflow artifact):
    TAP version 13
    # Subtest: UI-134B canonical static paths resolve case and spelling on Vercel
    ok 1 - UI-134B canonical static paths resolve case and spelling on Vercel
      ---
      duration_ms: 2.302134
      type: 'test'
      ...
    # Subtest: UI-134B local frontend prefix, backend media and blob previews are preserved
    ok 2 - UI-134B local frontend prefix, backend media and blob previews are preserved
      ---
      duration_ms: 0.910916
      type: 'test'
      ...
    # Subtest: UI-134B spinner clears on load, error, timeout and cached image
    ok 3 - UI-134B spinner clears on load, error, timeout and cached image
      ---
      duration_ms: 2.406838
      type: 'test'
      ...
    # Subtest: UI-134B every manifest path exists with exact case
    ok 4 - UI-134B every manifest path exists with exact case
      ---
      duration_ms: 5.724181
      type: 'test'
      ...
    # Subtest: UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
    ok 5 - UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
      ---
      duration_ms: 0.755297
      type: 'test'
      ...
    # Subtest: accepts valid JPEG, PNG, WebP signatures
    ok 6 - accepts valid JPEG, PNG, WebP signatures
      ---
      duration_ms: 1.238721
      type: 'test'
      ...
    # Subtest: rejects scripts, renamed files and arbitrary bytes
    ok 7 - rejects scripts, renamed files and arbitrary bytes
      ---
      duration_ms: 0.197212
      type: 'test'
      ...
    # Subtest: prevents malformed media identifiers
    ok 8 - prevents malformed media identifiers
      ---
      duration_ms: 0.257891
      type: 'test'
      ...
    # Subtest: enforces bounded photo size
    ok 9 - enforces bounded photo size
      ---
      duration_ms: 0.140848
      type: 'test'
      ...
    # Subtest: UI-140B Admin staff and map actions use shared confirmation before write
    ok 10 - UI-140B Admin staff and map actions use shared confirmation before write
      ---
      duration_ms: 2.270506
      type: 'test'
      ...
    # Subtest: UI-140B confirmation executes callback once, locks controls, and does not replay failures
    ok 11 - UI-140B confirmation executes callback once, locks controls, and does not replay failures
      ---
      duration_ms: 2.085423
      type: 'test'
      ...
    # Subtest: UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
    ok 12 - UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation
      ---
      duration_ms: 7.1167
      type: 'test'
      ...
    # Subtest: UI-140B3 active financial and housekeeping actions use the shared confirmation
    ok 13 - UI-140B3 active financial and housekeeping actions use the shared confirmation
      ---
      duration_ms: 9.385564
      type: 'test'
      ...
    # Subtest: Cancel seed confirmation never sends a database-writing request
    not ok 14 - Cancel seed confirmation never sends a database-writing request
      ---
      duration_ms: 2.039044
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-accommodation-seed-safety.test.js:42:1'
      failureType: 'testCodeFailure'
      error: "Cannot read properties of undefined (reading 'isBusy')"
      code: 'ERR_TEST_FAILURE'
      name: 'TypeError'
      stack: |-
        seedDefaults (evalmachine.<anonymous>:2:31)
        evalmachine.<anonymous>:43:1
        Script.runInContext (node:vm:149:12)
        Script.runInNewContext (node:vm:154:17)
        Object.runInNewContext (node:vm:310:38)
        runScenario (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-accommodation-seed-safety.test.js:38:12)
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-accommodation-seed-safety.test.js:43:23)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
        Test.start (node:internal/test_runner/test:944:17)
      ...
    # Subtest: Confirmed seed makes one request and refreshes inventory
    not ok 15 - Confirmed seed makes one request and refreshes inventory
      ---
      duration_ms: 0.88663
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-accommodation-seed-safety.test.js:49:1'
      failureType: 'testCodeFailure'
      error: "Cannot read properties of undefined (reading 'isBusy')"
      code: 'ERR_TEST_FAILURE'
      name: 'TypeError'
      stack: |-
        seedDefaults (evalmachine.<anonymous>:2:31)
        evalmachine.<anonymous>:43:1
        Script.runInContext (node:vm:149:12)
        Script.runInNewContext (node:vm:154:17)
        Object.runInNewContext (node:vm:310:38)
        runScenario (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-accommodation-seed-safety.test.js:38:12)
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-accommodation-seed-safety.test.js:50:23)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
        Test.processPendingSubtests (node:internal/test_runner/test:744:18)
      ...
    # Subtest: allows approved future reservation to be cancelled by Admin
    ok 16 - allows approved future reservation to be cancelled by Admin
      ---
      duration_ms: 1.632003
      type: 'test'
      ...
    # Subtest: rejects cancellation after scheduled check-in time
    ok 17 - rejects cancellation after scheduled check-in time
      ---
      duration_ms: 0.373462
      type: 'test'
      ...
    # Subtest: rejects cancellation exactly at check-in start
    ok 18 - rejects cancellation exactly at check-in start
      ---
      duration_ms: 1.399098
      type: 'test'
      ...
    # Subtest: rejects cancellation of a previously checked-in stay
    ok 19 - rejects cancellation of a previously checked-in stay
      ---
      duration_ms: 0.192875
      type: 'test'
      ...
    # Subtest: rejects cancellation when any accommodation item has invalid schedule
    ok 20 - rejects cancellation when any accommodation item has invalid schedule
      ---
      duration_ms: 0.292012
      type: 'test'
      ...
    # Subtest: rejects cancellation for completed or No-Show records
    ok 21 - rejects cancellation for completed or No-Show records
      ---
      duration_ms: 0.246385
      type: 'test'
      ...
    # Subtest: Admin UI hides cancellation after first check-in and retains No-Show option
    ok 22 - Admin UI hides cancellation after first check-in and retains No-Show option
      ---
      duration_ms: 0.51458
      type: 'test'
      ...
    # Subtest: Booking availability gives different explanations for booked vs ended
    ok 23 - Booking availability gives different explanations for booked vs ended
      ---
      duration_ms: 0.782206
      type: 'test'
      ...
    # Subtest: UI-143B compact styling is scoped to five active Admin pages and screen only
    not ok 24 - UI-143B compact styling is scoped to five active Admin pages and screen only
      ---
      duration_ms: 4.81647
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-compact-ui143b.test.js:8:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /<body class="[^"]*admin-compact-ui143b"/. Input:
        
        '<!doctype html>\n' +
          '<html lang="en">\n' +
          '  <head>\n' +
          '    <meta charset="UTF-8" />\n' +
          '\n' +
          '    <!-- ======================================================\n' +
          '       RESPONSIVE VIEWPORT\n' +
          '       Makes map editor responsive on smaller screens.\n' +
          '    ======================================================= -->\n' +
          '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n' +
          '\n' +
          '    <title>Admin Map Editor | Arvic Seaside</title>\n' +
          '\n' +
          '    <!-- ======================================================\n' +
          '       PAGE CSS FILES\n' +
          '       global.css = shared base styles\n' +
          '       style.css = old navbar/button styles for now\n' +
          '       admin-map-editor.css = map editor page only\n' +
          '    ======================================================= -->\n' +
          '    <link rel="stylesheet" href="../sharedCSS/global.css" />\n' +
          '    <link rel="stylesheet" href="../css/style.css" />\n' +
          '    <link rel="stylesheet" href="../adminCSS/admin-map-editor.css?v=20261130-ui144" />\n' +
          '    <!-- Resort favicon and accessible Admin mobile navigation. -->\n' +
          '  <link rel="stylesheet" href="../adminCSS/admin-mobile-nav.css" />\n' +
          '  <link rel="icon" type="image/png" href="../images/arvic-logo.png" />\n' +
          '    <!-- Consistent, centered confirmation for accidental logout clicks. -->\n' +
          '    <link rel="stylesheet" href="../sharedCSS/logout-confirm.css" />\n' +
          '    <link rel="stylesheet" href="../sharedCSS/action-confirm.css?v=20261130-ui140b1" />\n' +
          '    <link rel="stylesheet" href="../adminCSS/admin-manager-tone.css?v=20261119-ui21" />\n' +
          '  <link rel="stylesheet" href="../adminCSS/admin-compact-ui143b.css?v=20261130-ui143b" />\n' +
          '  <link rel="stylesheet" href="../sharedCSS/action-loading.css?v=20261130-ui134c" />\n' +
          '  <link rel="stylesheet" href="../adminCSS/admin-map-workspace-ui148.css?v=20261130-ui148c" />\n' +
          '</head>\n' +
          '\n' +
          '  <body class="has-fixed-navbar admin-manager-tone admin-compact-ui143b map-workspace-ui148">\n' +
          '    <!-- ======================================================\n' +
          '       ADMIN NAVBAR\n' +
          '       This page is inside adminHTML.\n' +
          '       Pages not yet moved still use ../ links.\n' +
          '    ======================================================= -->\n' +
          '    <header class="navbar">\n' +
          '      <div class="logo">Arvic Seaside Admin</div>\n' +
          '\n' +
          '      <nav>\n' +
          '        <a href="admin.html">Bookings</a>\n' +
          '        <a href="admin-rooms.html">Accommodations</a>\n' +
          '        <a href="admin-map-editor.html" class="active-nav">Map Editor</a>\n' +
          '        <a href="admin-reports.html">Reports</a>\n' +
          '        <!-- Administrator-only: staff directory, account status and secure password reset. -->\n' +
          '        <a href="admin-staff.html">Staff Accounts</a>\n' +
          '        <a href="admin-profile.html">Profile</a>\n' +
          '        <a href="#" id="logoutBtn">Logout</a>\n' +
          '      </nav>\n' +
          '    </header>\n' +
          '\n' +
          '    <!-- ======================================================\n' +
          '       MAIN MAP EDITOR\n' +
          '       Allows admin to place and link map markers.\n' +
          '    ======================================================= -->\n' +
          '    <main class="map-editor-shell">\n' +
          '      <section class="map-editor-hero">\n' +
          '        <div class="map-workspace-heading">\n' +
          '          <h1>Resort Map Editor</h1>\n' +
          '          <p>Place, move and link accommodation markers.</p>\n' +
          '          <p id="mapLayoutStatus" class="action-loading-status" aria-busy="true" role="status" aria-live="polite">Loading current map layout...</p>\n' +
          '        </div>\n' +
          '        <details class="map-settings-disclosure">\n' +
          '          <summary>Manage Map</summary>\n' +
          '          <section class="map-image-settings" aria-labelledby="mapImageSettingsTitle">\n' +
          '            <h2 id="mapImageSettingsTitle">Resort Map Image</h2>\n' +
          '            <label class="map-upload-picker" for="mapImageFile">\n' +
          '              <span class="map-upload-icon" aria-hidden="true">\n' +
          '                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V3m-5 5 5-5 5 5M4 15v5a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5"/></svg>\n' +
          '              </span>\n' +
          '              <span class="map-upload-copy">\n' +
          '                <strong>Choose map image</strong>\n' +
          '                <small id="mapFileRequirements">JPG, PNG or WebP · Maximum 3 MB</small>\n' +
          '              </span>\n' +
          '              <input type="file" id="mapImageFile" accept="image/jpeg,image/png,image/webp" aria-describedby="mapFileRequirements mapPreviewDetails" disabled />\n' +
          '            </label>\n' +
          '            <img id="mapImagePreview" alt="New map preview before publishing" hidden />\n' +
          '            <p id="mapPreviewDetails" class="action-loading-status" aria-live="polite"></p>\n' +
          '            <div class="editor-toolbar map-image-actions">\n' +
          '              <button type="button" class="editor-btn primary" id="publishMapImageBtn" disabled>Publish Map</button>\n' +
          '              <button type="button" class="editor-btn light" id="discardMapImageBtn" disabled>Discard Preview</button>\n' +
          '              <button type="button" class="editor-btn light" id="restoreMapImageBtn" disabled>Restore Previous</button>\n' +
          '            </div>\n' +
          '            <p class="field-help">Existing markers keep their percentage positions and accommodation links. Review and reposition them after replacing the image if the layout has changed. Restore changes the image only, not marker edits.</p>\n' +
          '          </section>\n' +
          '        </details>\n' +
          '      </section>\n' +
          '\n' +
          '      <section class="editor-layout">\n' +
          '        <div class="editor-card">\n' +
          '          <p id="markerEditorLoading" class="action-loading-status" role="status" aria-live="polite" hidden>Loading markers...</p>\n' +
          '          <div class="editor-toolbar">\n' +
          '            <button type="button" class="editor-btn primary" id="addMarkerBtn">\n' +
          '              + Add Marker\n' +
          '            </button>\n' +
          '\n' +
          '            <button type="button" class="editor-btn primary" id="saveLayoutBtn">\n' +
          '              Save Layout\n' +
          '            </button>\n' +
          '\n' +
          '            <button type="button" class="editor-btn light" id="loadDefaultBtn">\n' +
          '              Load Default Markers\n' +
          '            </button>\n' +
          '\n' +
          '            <button type="button" class="editor-btn danger" id="clearMarkersBtn">\n' +
          '              Clear Markers\n' +
          '            </button>\n' +
          '          </div>\n' +
          '\n' +
          '          <!-- Scrollable viewport keeps the map large on phones without\n' +
          '               changing marker coordinates or modifying the stored map. -->\n' +
          '          <div\n' +
          '            class="map-editor-viewport"\n' +
          '            role="region"\n' +
          '            aria-label="Scrollable resort map"\n' +
          '            aria-describedby="mapMobileHint"\n' +
          '            tabindex="0"\n' +
          '          >\n' +
          '            <div class="map-editor-wrap" id="mapEditorWrap">\n' +
          '            <img\n' +
          '              id="resortMapImage"\n' +
          '              src="../images/resort-map-layout.jpg"\n' +
          '              alt="Arvic Seaside Map Layout"\n' +
          '              \n' +
          '            />\n' +
          '\n' +
          '              <div id="mapMarkersLayer"></div>\n' +
          '            </div>\n' +
          '          </div>\n' +
          '          <p id="mapMobileHint" class="map-mobile-hint">\n' +
          '            Swipe sideways to explore the map. Select a marker, choose Move Marker,\n' +
          '            then tap its new location. Choose Save Layout to save changes.\n' +
          '          </p>\n' +
          '\n' +
          '          <div class="editor-note">\n' +
          '            Select <strong>Add Marker</strong> and click the map. Drag existing markers to move them.\n' +
          '            Link the correct accommodation and choose <strong>Save Layout</strong>.\n' +
          '          </div>\n' +
          '        </div>\n' +
          '\n' +
          '        <!-- ======================================================\n' +
          '           RIGHT SIDE: MARKER DETAILS PANEL\n' +
          '        ======================================================= -->\n' +
          '        <aside class="editor-panel">\n' +
          '          <section class="marker-details-section" aria-labelledby="markerDetailsTitle">\n' +
          '          <h2 id="markerDetailsTitle">Marker Details</h2>\n' +
          '          <div class="marker-detail-grid">\n' +
          '          <div class="form-group marker-detail-wide">\n' +
          '            <label for="linkedAccommodation">Linked Accommodation</label>\n' +
          '\n' +
          '            <select id="linkedAccommodation">\n' +
          '              <option value="">No linked accommodation</option>\n' +
          '            </select>\n' +
          '\n' +
          '            <small class="field-help">Choose the exact accommodation.</small>\n' +
          '          </div>\n' +
          '\n' +
          '          <div class="form-group">\n' +
          '            <label for="markerName">Marker Name</label>\n' +
          '            <input\n' +
          '              type="text"\n' +
          '              id="markerName"\n' +
          '              placeholder="Example: Small Shade 1"\n' +
          '            />\n' +
          '          </div>\n' +
          '\n' +
          '          <div class="form-group">\n' +
          '            <label for="markerType">Marker Type</label>\n' +
          '\n' +
          '            <select id="markerType">\n' +
          '              <option value="room">Room</option>\n' +
          '              <option value="shade">Shade / Cottage</option>\n' +
          '              <option value="pavilion">Function Area / Pavilion</option>\n' +
          '              <option value="kubo">Kubo / Nipa Hut</option>\n' +
          '              <option value="service">Service Area</option>\n' +
          '            </select>\n' +
          '          </div>\n' +
          '\n' +
          '          <div class="form-group marker-detail-wide marker-position-tools">\n' +
          '            <div class="marker-color-field">\n' +
          '              <label for="markerColor">Marker Color</label>\n' +
          '              <input type="color" id="markerColor" value="#14b8a6" />\n' +
          '            </div>\n' +
          '            <div class="marker-move-field">\n' +
          '              <button type="button" class="editor-btn light" id="moveMarkerBtn" aria-pressed="false" aria-describedby="markerMoveHint" disabled>Move Marker</button>\n' +
          '              <small id="markerMoveHint" class="field-help" role="status" aria-live="polite">Drag a marker, or choose Move Marker and tap the map. Arrow keys work on this button.</small>\n' +
          '            </div>\n' +
          '          </div>\n' +
          '\n' +
          '          <div class="form-group marker-detail-wide">\n' +
          '            <label for="markerInfo">Short Info</label>\n' +
          '            <textarea id="markerInfo" rows="2" placeholder="Example: Cottage accommodation for 8-10 pax."></textarea>\n' +
          '          </div>\n' +
          '          </div>\n' +
          '          <div class="editor-toolbar">\n' +
          '            <button type="button" class="editor-btn primary" id="updateMarkerBtn">\n' +
          '              Update Marker\n' +
          '            </button>\n' +
          '\n' +
          '            <button type="button" class="editor-btn danger" id="deleteMarkerBtn">\n' +
          '              Delete Marker\n' +
          '            </button>\n' +
          '          </div>\n' +
          '\n' +
          '          </section>\n' +
          '          <section class="marker-list-section" aria-labelledby="markerListTitle">\n' +
          '            <div '... 1492 more characters
        
      code: 'ERR_ASSERTION'
      name: 'AssertionError'
      expected:
      actual: |-
        <!doctype html>
        <html lang="en">
          <head>
            <meta charset="UTF-8" />
        
            <!-- ======================================================
               RESPONSIVE VIEWPORT
               Makes map editor responsive on smaller screens.
            ======================================================= -->
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        
            <title>Admin Map Editor | Arvic Seaside</title>
        
            <!-- ======================================================
               PAGE CSS FILES
               global.css = shared base styles
               style.css = old navbar/button styles for now
               admin-map-editor.css = map editor page only
            ======================================================= -->
            <link rel="stylesheet" href="../sharedCSS/global.css" />
            <link rel="stylesheet" href="../css/style.css" />
            <link rel="stylesheet" href="../adminCSS/admin-map-editor.css?v=20261130-ui144" />
            <!-- Resort favicon and accessible Admin mobile navigation. -->
          <link rel="stylesheet" href="../adminCSS/admin-mobile-nav.css" />
          <link rel="icon" type="image/png" href="../images/arvic-logo.png" />
            <!-- Consistent, centered confirmation for accidental logout clicks. -->
            <link rel="stylesheet" href="../sharedCSS/logout-confirm.css" />
            <link rel="stylesheet" href="../sharedCSS/action-confirm.css?v=20261130-ui140b1" />
            <link rel="stylesheet" href="../adminCSS/admin-manager-tone.css?v=20261119-ui21" />
          <link rel="stylesheet" href="../adminCSS/admin-compact-ui143b.css?v=20261130-ui143b" />
          <link rel="stylesheet" href="../sharedCSS/action-loading.css?v=20261130-ui134c" />
          <link rel="stylesheet" href="../adminCSS/admin-map-workspace-ui148.css?v=20261130-ui148c" />
        </head>
        
          <body class="has-fixed-navbar admin-manager-tone admin-compact-ui143b map-workspace-ui148">
            <!-- ======================================================
               ADMIN NAVBAR
               This page is inside adminHTML.
               Pages not yet moved still use ../ links.
            ======================================================= -->
            <header class="navbar">
              <div class="logo">Arvic Seaside Admin</div>
        
              <nav>
                <a href="admin.html">Bookings</a>
                <a href="admin-rooms.html">Accommodations</a>
                <a href="admin-map-editor.html" class="active-nav">Map Editor</a>
                <a href="admin-reports.html">Reports</a>
                <!-- Administrator-only: staff directory, account status and secure password reset. -->
                <a href="admin-staff.html">Staff Accounts</a>
                <a href="admin-profile.html">Profile</a>
                <a href="#" id="logoutBtn">Logout</a>
              </nav>
            </header>
        
            <!-- ======================================================
               MAIN MAP EDITOR
               Allows admin to place and link map markers.
            ======================================================= -->
            <main class="map-editor-shell">
              <section class="map-editor-hero">
                <div class="map-workspace-heading">
                  <h1>Resort Map Editor</h1>
                  <p>Place, move and link accommodation markers.</p>
                  <p id="mapLayoutStatus" class="action-loading-status" aria-busy="true" role="status" aria-live="polite">Loading current map layout...</p>
                </div>
                <details class="map-settings-disclosure">
                  <summary>Manage Map</summary>
                  <section class="map-image-settings" aria-labelledby="mapImageSettingsTitle">
                    <h2 id="mapImageSettingsTitle">Resort Map Image</h2>
                    <label class="map-upload-picker" for="mapImageFile">
                      <span class="map-upload-icon" aria-hidden="true">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V3m-5 5 5-5 5 5M4 15v5a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5"/></svg>
                      </span>
                      <span class="map-upload-copy">
                        <strong>Choose map image</strong>
                        <small id="mapFileRequirements">JPG, PNG or WebP · Maximum 3 MB</small>
                      </span>
                      <input type="file" id="mapImageFile" accept="image/jpeg,image/png,image/webp" aria-describedby="mapFileRequirements mapPreviewDetails" disabled />
                    </label>
                    <img id="mapImagePreview" alt="New map preview before publishing" hidden />
                    <p id="mapPreviewDetails" class="action-loading-status" aria-live="polite"></p>
                    <div class="editor-toolbar map-image-actions">
                      <button type="button" class="editor-btn primary" id="publishMapImageBtn" disabled>Publish Map</button>
                      <button type="button" class="editor-btn light" id="discardMapImageBtn" disabled>Discard Preview</button>
                      <button type="button" class="editor-btn light" id="restoreMapImageBtn" disabled>Restore Previous</button>
                    </div>
                    <p class="field-help">Existing markers keep their percentage positions and accommodation links. Review and reposition them after replacing the image if the layout has changed. Restore changes the image only, not marker edits.</p>
                  </section>
                </details>
              </section>
        
              <section class="editor-layout">
                <div class="editor-card">
                  <p id="markerEditorLoading" class="action-loading-status" role="status" aria-live="polite" hidden>Loading markers...</p>
                  <div class="editor-toolbar">
                    <button type="button" class="editor-btn primary" id="addMarkerBtn">
                      + Add Marker
                    </button>
        
                    <button type="button" class="editor-btn primary" id="saveLayoutBtn">
                      Save Layout
                    </button>
        
                    <button type="button" class="editor-btn light" id="loadDefaultBtn">
                      Load Default Markers
                    </button>
        
                    <button type="button" class="editor-btn danger" id="clearMarkersBtn">
                      Clear Markers
                    </button>
                  </div>
        
                  <!-- Scrollable viewport keeps the map large on phones without
                       changing marker coordinates or modifying the stored map. -->
                  <div
                    class="map-editor-viewport"
                    role="region"
                    aria-label="Scrollable resort map"
                    aria-describedby="mapMobileHint"
                    tabindex="0"
                  >
                    <div class="map-editor-wrap" id="mapEditorWrap">
                    <img
                      id="resortMapImage"
                      src="../images/resort-map-layout.jpg"
                      alt="Arvic Seaside Map Layout"
                      
                    />
        
                      <div id="mapMarkersLayer"></div>
                    </div>
                  </div>
                  <p id="mapMobileHint" class="map-mobile-hint">
                    Swipe sideways to explore the map. Select a marker, choose Move Marker,
                    then tap its new location. Choose Save Layout to save changes.
                  </p>
        
                  <div class="editor-note">
                    Select <strong>Add Marker</strong> and click the map. Drag existing markers to move them.
                    Link the correct accommodation and choose <strong>Save Layout</strong>.
                  </div>
                </div>
        
                <!-- ======================================================
                   RIGHT SIDE: MARKER DETAILS PANEL
                ======================================================= -->
                <aside class="editor-panel">
                  <section class="marker-details-section" aria-labelledby="markerDetailsTitle">
                  <h2 id="markerDetailsTitle">Marker Details</h2>
                  <div class="marker-detail-grid">
                  <div class="form-group marker-detail-wide">
                    <label for="linkedAccommodation">Linked Accommodation</label>
        
                    <select id="linkedAccommodation">
                      <option value="">No linked accommodation</option>
                    </select>
        
                    <small class="field-help">Choose the exact accommodation.</small>
                  </div>
        
                  <div class="form-group">
                    <label for="markerName">Marker Name</label>
                    <input
                      type="text"
                      id="markerName"
                      placeholder="Example: Small Shade 1"
                    />
                  </div>
        
                  <div class="form-group">
                    <label for="markerType">Marker Type</label>
        
                    <select id="markerType">
                      <option value="room">Room</option>
                      <option value="shade">Shade / Cottage</option>
                      <option value="pavilion">Function Area / Pavilion</option>
                      <option value="kubo">Kubo / Nipa Hut</option>
                      <option value="service">Service Area</option>
                    </select>
                  </div>
        
                  <div class="form-group marker-detail-wide marker-position-tools">
                    <div class="marker-color-field">
                      <label for="markerColor">Marker Color</label>
                      <input type="color" id="markerColor" value="#14b8a6" />
                    </div>
                    <div class="marker-move-field">
                      <button type="button" class="editor-btn light" id="moveMarkerBtn" aria-pressed="false" aria-describedby="markerMoveHint" disabled>Move Marker</button>
                      <small id="markerMoveHint" class="field-help" role="status" aria-live="polite">Drag a marker, or choose Move Marker and tap the map. Arrow keys work on this button.</small>
                    </div>
                  </div>
        
                  <div class="form-group marker-detail-wide">
                    <label for="markerInfo">Short Info</label>
                    <textarea id="markerInfo" rows="2" placeholder="Example: Cottage accommodation for 8-10 pax."></textarea>
                  </div>
                  </div>
                  <div class="editor-toolbar">
                    <button type="button" class="editor-btn primary" id="updateMarkerBtn">
                      Update Marker
                    </button>
        
                    <button type="button" class="editor-btn danger" id="deleteMarkerBtn">
                      Delete Marker
                    </button>
                  </div>
        
                  </section>
                  <section class="marker-list-section" aria-labelledby="markerListTitle">
                    <div class="marker-list-heading">
                      <h2 id="markerListTitle">Markers</h2>
                      <span id="mapMarkerSearchStatus" role="status" aria-live="polite"></span>
                    </div>
                    <label class="map-search-label" for="mapMarkerSearch">Search markers</label>
                    <input id="mapMarkerSearch" type="search" placeholder="Search name or accommodation..." autocomplete="off" />
                    <div class="marker-list" id="markerList"></div>
                  </section>
                </aside>
              </section>
            </main>
        
            <!-- ======================================================
               PAGE SCRIPTS
            ======================================================= -->
            <script src="../sharedJS/toast.js"></script>
            <script src="../sharedJS/api-config.js?v=20261126-auth101"></script>
            <script src="../js/active-nav.js"></script>
            <script src="../sharedJS/action-confirm.js?v=20261130-ui140b1"></script>
            <script src="../sharedJS/resort-map-layout-ui144.js?v=20261130-ui144"></script>
            <script src="../sharedJS/admin-action-loading-ui134e.js?v=20261130-ui134e"></script>
            <script src="../adminJS/admin-map-editor.js?v=20261130-ui148c"></script>
            <script src="../adminJS/admin-map-layout-ui144.js?v=20261130-ui148b"></script>
            <script src="../adminJS/admin-map-workspace-ui148.js?v=20261130-ui148"></script>
            <script src="../adminJS/admin-mobile-nav.js"></script>
            <script src="../sharedJS/logout-confirm.js?v=20261126-auth98"></script>
          </body>
        </html>
      operator: 'match'
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-compact-ui143b.test.js:11:10)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
        Test.start (node:internal/test_runner/test:944:17)
        startSubtestAfterBootstrap (node:internal/test_runner/harness:296:17)
      ...
    # Subtest: UI-143B retains form controls and existing access boundaries
    ok 25 - UI-143B retains form controls and existing access boundaries
      ---
      duration_ms: 2.074957
      type: 'test'
      ...
    # Subtest: UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
    ok 26 - UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
      ---
      duration_ms: 3.356962
      type: 'test'
      ...
    # Subtest: UI-145 shared donut totals, percentages, exact peso values and reduced motion
    ok 27 - UI-145 shared donut totals, percentages, exact peso values and reduced motion
      ---
      duration_ms: 23.207457
      type: 'test'
      ...
    # Subtest: UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
    ok 28 - UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
      ---
      duration_ms: 1.750188
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: no token denied before DB access
    ok 29 - POST /api/rooms/categories: no token denied before DB access
      ---
      duration_ms: 65.843294
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: fake Admin token denied
    ok 30 - POST /api/rooms/categories: fake Admin token denied
      ---
      duration_ms: 12.312341
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Front Desk token denied
    ok 31 - POST /api/rooms/categories: Front Desk token denied
      ---
      duration_ms: 7.704189
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: Customer token denied
    ok 32 - POST /api/rooms/categories: Customer token denied
      ---
      duration_ms: 3.270805
      type: 'test'
      ...
    # Subtest: POST /api/rooms/categories: valid Admin can reach handler
    ok 33 - POST /api/rooms/categories: valid Admin can reach handler
      ---
      duration_ms: 7.786972
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: no token denied before DB access
    ok 34 - POST /api/rooms/seed-defaults: no token denied before DB access
      ---
      duration_ms: 3.224616
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: fake Admin token denied
    ok 35 - POST /api/rooms/seed-defaults: fake Admin token denied
      ---
      duration_ms: 3.227411
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Front Desk token denied
    ok 36 - POST /api/rooms/seed-defaults: Front Desk token denied
      ---
      duration_ms: 2.43539
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: Customer token denied
    ok 37 - POST /api/rooms/seed-defaults: Customer token denied
      ---
      duration_ms: 6.530123
      type: 'test'
      ...
    # Subtest: POST /api/rooms/seed-defaults: valid Admin can reach handler
    ok 38 - POST /api/rooms/seed-defaults: valid Admin can reach handler
      ---
      duration_ms: 4.51195
      type: 'test'
      ...
    # Subtest: POST /api/rooms: no token denied before DB access
    ok 39 - POST /api/rooms: no token denied before DB access
      ---
      duration_ms: 2.7194
      type: 'test'
      ...
    # Subtest: POST /api/rooms: fake Admin token denied
    ok 40 - POST /api/rooms: fake Admin token denied
      ---
      duration_ms: 4.411361
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Front Desk token denied
    ok 41 - POST /api/rooms: Front Desk token denied
      ---
      duration_ms: 7.882473
      type: 'test'
      ...
    # Subtest: POST /api/rooms: Customer token denied
    ok 42 - POST /api/rooms: Customer token denied
      ---
      duration_ms: 5.600319
      type: 'test'
      ...
    # Subtest: POST /api/rooms: valid Admin can reach handler
    ok 43 - POST /api/rooms: valid Admin can reach handler
      ---
      duration_ms: 3.553443
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: no token denied before DB access
    ok 44 - PUT /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 6.274265
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: fake Admin token denied
    ok 45 - PUT /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 5.267937
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Front Desk token denied
    ok 46 - PUT /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 3.249704
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: Customer token denied
    ok 47 - PUT /api/rooms/7: Customer token denied
      ---
      duration_ms: 2.608516
      type: 'test'
      ...
    # Subtest: PUT /api/rooms/7: valid Admin can reach handler
    ok 48 - PUT /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 2.882161
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: no token denied before DB access
    ok 49 - DELETE /api/rooms/7: no token denied before DB access
      ---
      duration_ms: 9.540975
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: fake Admin token denied
    ok 50 - DELETE /api/rooms/7: fake Admin token denied
      ---
      duration_ms: 5.183673
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Front Desk token denied
    ok 51 - DELETE /api/rooms/7: Front Desk token denied
      ---
      duration_ms: 4.104878
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: Customer token denied
    ok 52 - DELETE /api/rooms/7: Customer token denied
      ---
      duration_ms: 6.049593
      type: 'test'
      ...
    # Subtest: DELETE /api/rooms/7: valid Admin can reach handler
    ok 53 - DELETE /api/rooms/7: valid Admin can reach handler
      ---
      duration_ms: 3.819126
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: no token denied before DB access
    ok 54 - POST /api/map-markers: no token denied before DB access
      ---
      duration_ms: 5.66158
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: fake Admin token denied
    ok 55 - POST /api/map-markers: fake Admin token denied
      ---
      duration_ms: 3.098951
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Front Desk token denied
    ok 56 - POST /api/map-markers: Front Desk token denied
      ---
      duration_ms: 4.967403
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: Customer token denied
    ok 57 - POST /api/map-markers: Customer token denied
      ---
      duration_ms: 2.131381
      type: 'test'
      ...
    # Subtest: POST /api/map-markers: valid Admin can reach handler
    ok 58 - POST /api/map-markers: valid Admin can reach handler
      ---
      duration_ms: 7.400851
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: no token denied before DB access
    ok 59 - PUT /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 4.36314
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: fake Admin token denied
    ok 60 - PUT /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 2.581527
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Front Desk token denied
    ok 61 - PUT /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 2.57735
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: Customer token denied
    ok 62 - PUT /api/map-markers/7: Customer token denied
      ---
      duration_ms: 1.781974
      type: 'test'
      ...
    # Subtest: PUT /api/map-markers/7: valid Admin can reach handler
    ok 63 - PUT /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 1.980157
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: no token denied before DB access
    ok 64 - DELETE /api/map-markers/7: no token denied before DB access
      ---
      duration_ms: 3.607903
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: fake Admin token denied
    ok 65 - DELETE /api/map-markers/7: fake Admin token denied
      ---
      duration_ms: 2.187634
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Front Desk token denied
    ok 66 - DELETE /api/map-markers/7: Front Desk token denied
      ---
      duration_ms: 2.628956
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: Customer token denied
    ok 67 - DELETE /api/map-markers/7: Customer token denied
      ---
      duration_ms: 3.452464
      type: 'test'
      ...
    # Subtest: DELETE /api/map-markers/7: valid Admin can reach handler
    ok 68 - DELETE /api/map-markers/7: valid Admin can reach handler
      ---
      duration_ms: 3.273058
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/categories
    ok 69 - Public browsing stays read-only: GET /api/rooms/categories
      ---
      duration_ms: 9.231276
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms
    ok 70 - Public browsing stays read-only: GET /api/rooms
      ---
      duration_ms: 2.737156
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/available
    ok 71 - Public browsing stays read-only: GET /api/rooms/available
      ---
      duration_ms: 2.125081
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/rooms/7
    ok 72 - Public browsing stays read-only: GET /api/rooms/7
      ---
      duration_ms: 2.0499
      type: 'test'
      ...
    # Subtest: Public browsing stays read-only: GET /api/map-markers
    ok 73 - Public browsing stays read-only: GET /api/map-markers
      ---
      duration_ms: 2.188195
      type: 'test'
      ...
    # Subtest: Admin token cannot bypass current Front Desk database role
    ok 74 - Admin token cannot bypass current Front Desk database role
      ---
      duration_ms: 2.637489
      type: 'test'
      ...
    # Subtest: Disabled Admin token cannot modify Map Editor data
    ok 75 - Disabled Admin token cannot modify Map Editor data
      ---
      duration_ms: 2.659351
      type: 'test'
      ...
    # Subtest: Unverified Admin token cannot change accommodation prices
    ok 76 - Unverified Admin token cannot change accommodation prices
      ---
      duration_ms: 8.243706
      type: 'test'
      ...
    # Subtest: Admin Accommodation UI sends bearer token on mutations
    ok 77 - Admin Accommodation UI sends bearer token on mutations
      ---
      duration_ms: 1.245531
      type: 'test'
      ...
    # Subtest: Admin Map Editor UI sends bearer token on mutations
    ok 78 - Admin Map Editor UI sends bearer token on mutations
      ---
      duration_ms: 0.8248
      type: 'test'
      ...
    # Subtest: UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
    ok 79 - UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh
      ---
      duration_ms: 2.127205
      type: 'test'
      ...
    # Subtest: UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
    ok 80 - UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success
      ---
      duration_ms: 1.81279
      type: 'test'
      ...
    # Subtest: UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
    ok 81 - UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs
      ---
      duration_ms: 1.101779
      type: 'test'
      ...
    # Subtest: UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
    ok 82 - UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes
      ---
      duration_ms: 0.418298
      type: 'test'
      ...
    # Subtest: UI-134E all seven active Admin pages use scoped loading helper and valid scripts
    ok 83 - UI-134E all seven active Admin pages use scoped loading helper and valid scripts
      ---
      duration_ms: 5.680347
      type: 'test'
      ...
    # Subtest: map and marker layer use the same scrollable mobile viewport
    ok 84 - map and marker layer use the same scrollable mobile viewport
      ---
      duration_ms: 0.741166
      type: 'test'
      ...
    # Subtest: mobile screen scrolls enlarged map horizontally instead of shrinking markers
    ok 85 - mobile screen scrolls enlarged map horizontally instead of shrinking markers
      ---
      duration_ms: 0.234937
      type: 'test'
      ...
    # Subtest: existing percentage calculation remains correct when canvas scrolls
    ok 86 - existing percentage calculation remains correct when canvas scrolls
      ---
      duration_ms: 0.932559
      type: 'test'
      ...
    # Subtest: UI-148 Manage Map is collapsed by default, retains controls and visible status
    ok 87 - UI-148 Manage Map is collapsed by default, retains controls and visible status
      ---
      duration_ms: 0.829857
      type: 'test'
      ...
    # Subtest: UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
    ok 88 - UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains
      ---
      duration_ms: 0.347494
      type: 'test'
      ...
    # Subtest: UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
    ok 89 - UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders
      ---
      duration_ms: 1.378428
      type: 'test'
      ...
    # Subtest: UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
    ok 90 - UI-148B styled file chooser keeps native accessible input, requirements, and validated filename
      ---
      duration_ms: 0.993749
      type: 'test'
      ...
    # Subtest: UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
    ok 91 - UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card
      ---
      duration_ms: 0.195459
      type: 'test'
      ...
    # Subtest: UI-148C coordinate inputs and list labels are removed; movement remains available
    ok 92 - UI-148C coordinate inputs and list labels are removed; movement remains available
      ---
      duration_ms: 0.441502
      type: 'test'
      ...
    # Subtest: UI-148C marker movement clamps values, obeys locks and preserves non-position edits
    ok 93 - UI-148C marker movement clamps values, obeys locks and preserves non-position edits
      ---
      duration_ms: 1.095209
      type: 'test'
      ...
    # Subtest: all Admin navbar pages load mobile navigation and a valid favicon path
    ok 94 - all Admin navbar pages load mobile navigation and a valid favicon path
      ---
      duration_ms: 1.676167
      type: 'test'
      ...
    # Subtest: responsive CSS makes the mobile toggle and open menu visible
    ok 95 - responsive CSS makes the mobile toggle and open menu visible
      ---
      duration_ms: 0.257831
      type: 'test'
      ...
    # Subtest: mobile menu supports open, Escape, link selection and desktop reset
    ok 96 - mobile menu supports open, Escape, link selection and desktop reset
      ---
      duration_ms: 1.546736
      type: 'test'
      ...
    # Subtest: Seven Admin-only pages load the same theme last and opt in via body class
    ok 97 - Seven Admin-only pages load the same theme last and opt in via body class
      ---
      duration_ms: 1.526747
      type: 'test'
      ...
    # Subtest: Shared Front Desk pages and Admin redirects are not visually modified
    ok 98 - Shared Front Desk pages and Admin redirects are not visually modified
      ---
      duration_ms: 1.362985
      type: 'test'
      ...
    # Subtest: Muted Admin palette uses Manager navy/teal colors and neutral cards
    ok 99 - Muted Admin palette uses Manager navy/teal colors and neutral cards
      ---
      duration_ms: 0.693025
      type: 'test'
      ...
    # Subtest: Screen-only, scoped stylesheet never changes printed reports or booking logic
    ok 100 - Screen-only, scoped stylesheet never changes printed reports or booking logic
      ---
      duration_ms: 0.337599
      type: 'test'
      ...
    # Subtest: Theme does not remove Admin operational and financial controls
    ok 101 - Theme does not remove Admin operational and financial controls
      ---
      duration_ms: 0.377768
      type: 'test'
      ...
    # Subtest: /api/bookings: missing token cannot cancel
    ok 102 - /api/bookings: missing token cannot cancel
      ---
      duration_ms: 80.057387
      type: 'test'
      ...
    # Subtest: /api/bookings: fake token cannot cancel
    ok 103 - /api/bookings: fake token cannot cancel
      ---
      duration_ms: 6.961201
      type: 'test'
      ...
    # Subtest: /api/bookings: Front Desk token cannot cancel
    ok 104 - /api/bookings: Front Desk token cannot cancel
      ---
      duration_ms: 4.709162
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current frontdesk role
    ok 105 - /api/bookings: signed token cannot bypass current frontdesk role
      ---
      duration_ms: 9.475677
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current staff role
    ok 106 - /api/bookings: signed token cannot bypass current staff role
      ---
      duration_ms: 5.089494
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current manager role
    ok 107 - /api/bookings: signed token cannot bypass current manager role
      ---
      duration_ms: 3.171198
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current owner role
    ok 108 - /api/bookings: signed token cannot bypass current owner role
      ---
      duration_ms: 2.878655
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current housekeeping role
    ok 109 - /api/bookings: signed token cannot bypass current housekeeping role
      ---
      duration_ms: 5.144084
      type: 'test'
      ...
    # Subtest: /api/bookings: signed token cannot bypass current customer role
    ok 110 - /api/bookings: signed token cannot bypass current customer role
      ---
      duration_ms: 7.595688
      type: 'test'
      ...
    # Subtest: /api/bookings: disabled Admin is blocked
    ok 111 - /api/bookings: disabled Admin is blocked
      ---
      duration_ms: 3.719138
      type: 'test'
      ...
    # Subtest: /api/bookings: unverified Admin is blocked
    ok 112 - /api/bookings: unverified Admin is blocked
      ---
      duration_ms: 10.950849
      type: 'test'
      ...
    # Subtest: /api/bookings: direct completion is blocked before reading a reservation
    ok 113 - /api/bookings: direct completion is blocked before reading a reservation
      ---
      duration_ms: 9.96402
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to pending
    ok 114 - /api/bookings: checked-in guest cannot be set to pending
      ---
      duration_ms: 5.508333
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to approved
    ok 115 - /api/bookings: checked-in guest cannot be set to approved
      ---
      duration_ms: 12.14248
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to rejected
    ok 116 - /api/bookings: checked-in guest cannot be set to rejected
      ---
      duration_ms: 3.158449
      type: 'test'
      ...
    # Subtest: /api/bookings: checked-in guest cannot be set to cancelled
    ok 117 - /api/bookings: checked-in guest cannot be set to cancelled
      ---
      duration_ms: 4.873405
      type: 'test'
