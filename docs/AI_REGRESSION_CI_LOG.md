# AI Mock Regression — testing branch

Source commit: 303d64f2121ee5e8a733011bb9f4dae4b3088506
Exit code: 1

No live Gemini, PayPal or production MySQL credentials.

---
    TAP version 13
    # Subtest: UI-134B canonical static paths resolve case and spelling on Vercel
    ok 1 - UI-134B canonical static paths resolve case and spelling on Vercel
      ---
      duration_ms: 2.768531
      type: 'test'
      ...
    # Subtest: UI-134B local frontend prefix, backend media and blob previews are preserved
    ok 2 - UI-134B local frontend prefix, backend media and blob previews are preserved
      ---
      duration_ms: 0.91818
      type: 'test'
      ...
    # Subtest: UI-134B spinner clears on load, error, timeout and cached image
    ok 3 - UI-134B spinner clears on load, error, timeout and cached image
      ---
      duration_ms: 2.379153
      type: 'test'
      ...
    # Subtest: UI-134B every manifest path exists with exact case
    ok 4 - UI-134B every manifest path exists with exact case
      ---
      duration_ms: 1.942207
      type: 'test'
      ...
    # Subtest: UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
    ok 5 - UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback
      ---
      duration_ms: 0.751313
      type: 'test'
      ...
    # Subtest: UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
    ok 6 - UI-145 report categorical charts use real existing counts and collection estimates, trends stay bar/line
      ---
      duration_ms: 3.791175
      type: 'test'
      ...
    # Subtest: UI-145 shared donut totals, percentages, exact peso values and reduced motion
    ok 7 - UI-145 shared donut totals, percentages, exact peso values and reduced motion
      ---
      duration_ms: 27.530726
      type: 'test'
      ...
    # Subtest: UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
    ok 8 - UI-145 accessible legends, retained print data, fixed chart scope and valid scripts
      ---
      duration_ms: 2.27551
      type: 'test'
      ...
    # Subtest: UI-81 reports retain both paid-charge figures in one card, not the three removed cards
    not ok 9 - UI-81 reports retain both paid-charge figures in one card, not the three removed cards
      ---
      duration_ms: 6.092686
      type: 'test'
      location: '/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-report-manual-preview-ui34.test.js:24:1'
      failureType: 'testCodeFailure'
      error: |-
        The input did not match the regular expression /admin-reports\.js\?v=20261121-ui34/. Input:
        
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
          '       PAGE CSS FILES\n' +
          '       global.css = shared base styles\n' +
          '       style.css = old navbar/button styles for now\n' +
          '       admin-reports.css = reports page only\n' +
          '    ======================================================= -->\n' +
          '    <link rel="stylesheet" href="../sharedCSS/global.css" />\n' +
          '    <link rel="stylesheet" href="../css/style.css" />\n' +
          '    <link rel="stylesheet" href="../adminCSS/admin-reports.css" />\n' +
          '\n' +
          '    <!-- ======================================================\n' +
          '       CHART.JS\n' +
          '       Required for reports charts.\n' +
          '    ======================================================= -->\n' +
          '    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>\n' +
          '    <!-- Resort favicon and accessible Admin mobile navigation. -->\n' +
          '  <link rel="stylesheet" href="../adminCSS/admin-mobile-nav.css" />\n' +
          '  <link rel="icon" type="image/png" href="../images/arvic-logo.png" />\n' +
          '    <!-- Consistent, centered confirmation for accidental logout clicks. -->\n' +
          '    <link rel="stylesheet" href="../sharedCSS/logout-confirm.css" />\n' +
          '    <!-- Reports-20: compact screen charts and separate printer-friendly layout. -->\n' +
          '    <link rel="stylesheet" href="../adminCSS/admin-reports-minimal.css?v=20261124-ui81" />\n' +
          '    <link rel="stylesheet" href="../adminCSS/admin-manager-tone.css?v=20261119-ui21" />\n' +
          '  <link rel="stylesheet" href="../adminCSS/admin-compact-ui143b.css?v=20261130-ui143b" />\n' +
          '  <link rel="stylesheet" href="../adminCSS/admin-donuts-ui145.css?v=20261130-ui145" />\n' +
          '</head>\n' +
          '\n' +
          '  <body class="has-fixed-navbar reports-minimal-page admin-manager-tone admin-compact-ui143b">\n' +
          '    <!-- ======================================================\n' +
          '       ADMIN NAVBAR\n' +
          '    ======================================================= -->\n' +
          '    <header class="navbar">\n' +
          '      <div class="logo">Arvic Seaside Admin</div>\n' +
          '\n' +
          '      <nav>\n' +
          '        <a href="admin.html">Bookings</a>\n' +
          '        <a href="admin-rooms.html">Accommodations</a>\n' +
          '        <a href="admin-map-editor.html">Map Editor</a>\n' +
          '        <a href="admin-reports.html" class="active-nav">Reports</a>\n' +
          '        <!-- Administrator-only: staff directory, account status and secure password reset. -->\n' +
          '        <a href="admin-staff.html">Staff Accounts</a>\n' +
          '        <a href="admin-profile.html">Profile</a>\n' +
          '        <a href="#" id="logoutBtn">Logout</a>\n' +
          '      </nav>\n' +
          '    </header>\n' +
          '\n' +
          '    <!-- ======================================================\n' +
          '       MAIN REPORTS PAGE\n' +
          '    ======================================================= -->\n' +
          '    <main class="reports-shell">\n' +
          '      <div class="admin-top-link">\n' +
          '        <a href="admin.html" class="reports-back-btn">\n' +
          '          ← Back to Admin Dashboard\n' +
          '        </a>\n' +
          '      </div>\n' +
          '\n' +
          '      <section class="reports-hero">\n' +
          '        <h1>Reservation Reports</h1>\n' +
          '\n' +
          '        <p>\n' +
          '          Monthly meeting-friendly analytics for reservations, guests, collected\n' +
          '          money, online bookings, walk-in/manual reservations, accommodation\n' +
          '          demand, peak days, guest trend, and cancellations.\n' +
          '        </p>\n' +
          '\n' +
          '        <div class="print-report-meta">\n' +
          '          <strong id="printReportDate">Generated: -</strong>\n' +
          '          <span id="printReportRange">Date Range: Today</span>\n' +
          '        </div>\n' +
          '      </section>\n' +
          '\n' +
          '      <!-- ======================================================\n' +
          '         DATE FILTER PANEL\n' +
          '      ======================================================= -->\n' +
          '      <section class="reports-panel">\n' +
          '        <h2>Filter Report</h2>\n' +
          '\n' +
          '        <p>\n' +
          '          By default, this page loads today only. Select a start and end date\n' +
          '          when administration needs monthly, yearly, or custom analytics for\n' +
          '          printing and meetings.\n' +
          '        </p>\n' +
          '\n' +
          '        <div class="filter-grid">\n' +
          '          <div>\n' +
          '            <label for="reportStartDate">Start Date</label>\n' +
          '            <input type="date" id="reportStartDate" />\n' +
          '          </div>\n' +
          '\n' +
          '          <div>\n' +
          '            <label for="reportEndDate">End Date</label>\n' +
          '            <input type="date" id="reportEndDate" />\n' +
          '          </div>\n' +
          '        </div>\n' +
          '\n' +
          '        <div class="report-filter-actions">\n' +
          '          <button id="applyReportFilterBtn" class="btn-primary" type="button">\n' +
          '            View Report\n' +
          '          </button>\n' +
          '\n' +
          '          <button id="clearReportFilterBtn" class="btn-secondary" type="button">\n' +
          '            Reset to Today\n' +
          '          </button>\n' +
          '\n' +
          '          <button id="printReportBtn" class="btn-primary" type="button">\n' +
          '            Print Report\n' +
          '          </button>\n' +
          '        </div>\n' +
          '      </section>\n' +
          '\n' +
          '      <p id="reportErrorMessage" class="report-error" style="display: none"></p>\n' +
          '\n' +
          '      <!-- ======================================================\n' +
          '         SUMMARY CARDS\n' +
          '      ======================================================= -->\n' +
          '      <section class="stats-grid" aria-label="Report summary">\n' +
          '        <div class="stat-card">\n' +
          '          <h3>Total Reservations</h3>\n' +
          '          <p id="totalBookingsCount">0</p>\n' +
          '        </div>\n' +
          '        <div class="stat-card">\n' +
          '          <h3>Estimated Guests</h3>\n' +
          '          <p id="totalGuestsCount">0</p>\n' +
          '        </div>\n' +
          '        <div class="stat-card">\n' +
          '          <h3>Booking Collections Estimate</h3>\n' +
          '          <p id="totalRevenueAmount">₱0.00</p>\n' +
          '        </div>\n' +
          '        <div class="stat-card report-breakdown-card">\n' +
          '          <h3>Reservation Sources</h3>\n' +
          '          <div class="report-breakdown-row"><span>Online</span><strong id="onlineBookingsCount">0</strong></div>\n' +
          '          <div class="report-breakdown-row"><span>Walk-in / Manual</span><strong id="manualBookingsCount">0</strong></div>\n' +
          '          <div class="report-source-track" aria-hidden="true">\n' +
          '            <span id="reportOnlineBar"></span><span id="reportManualBar"></span>\n' +
          '          </div>\n' +
          '        </div>\n' +
          '        <div class="stat-card report-breakdown-card">\n' +
          '          <h3>Reservation Status</h3>\n' +
          '          <div class="report-breakdown-row"><span>Approved</span><strong id="approvedBookingsCount">0</strong></div>\n' +
          '          <div class="report-breakdown-row"><span>Completed</span><strong id="completedBookingsCount">0</strong></div>\n' +
          '        </div>\n' +
          '        <div class="stat-card report-breakdown-card" aria-label="Paid charge reconciliation">\n' +
          '          <h3>Additional Charges</h3>\n' +
          '          <div class="report-breakdown-row"><span>Paid additional charges</span><strong id="paidBookingChargesAmount">Loading…</strong></div>\n' +
          '          <div class="report-breakdown-row"><span>Extra bed already counted</span><strong id="paidBedOverlapAmount">Loading…</strong></div>\n' +
          '          <small class="report-breakdown-note">Paid charges in the selected period include extra beds; overlap is shown separately to avoid double-counting.</small>\n' +
          '        </div>\n' +
          '      </section>\n' +
          '\n' +
          '      <!-- UI-34: Admin chose a simpler report. Keep a truthful accounting\n' +
          '           disclaimer even though refund and correction cards are hidden. -->\n' +
          '      <p class="revenue-report-disclaimer" role="note">\n' +
          '        Collection figures are <strong>estimates from reservation payment snapshots</strong>,\n' +
          '        not audited net revenue. Paid additional charges and possible duplicate extra-bed\n' +
          '        amounts appear above. Refunds, payment corrections, and differences between\n' +
          '        reservation and payment dates are <strong>not included in these displayed totals</strong>.\n' +
          '        Check final receipts and dated payment records for accurate reconciliation.\n' +
          '      </p>\n' +
          '\n' +
          '      <!-- ======================================================\n' +
          '         REPORT CHARTS\n' +
          '      ======================================================= -->\n' +
          '      <!-- Show one concise state instead of nine oversized empty graphs. -->\n' +
          '      <p id="reportEmptyOverview" class="report-empty-overview" role="status" hidden></p>\n' +
          '\n' +
          '      <section class="chart-grid">\n' +
          '        <div class="chart-box">\n' +
          '          <div class="chart-header">\n' +
          '            <h2>Reservation Outcome Summary</h2>\n' +
          '            <p>\n' +
          '              Shows approved, completed, cancelled and no-show reservations in the selected period. Pending, rejected and other statuses are excluded.\n' +
          '            </p>\n' +
          '          </div>\n' +
          '\n' +
          '          <div class="chart-canvas-wrap">\n' +
          '            <canvas id="bookingStatusChart" role="img" aria-label="Chart data is listed below"></canvas>\n' +
          '          </div>\n' +
          '          <div class="report-donut-legend" id="bookingStatusChartLegend" aria-label="Chart values and shares"></div>\n' +
          '        </div>\n' +
          '\n' +
          '        <div class="chart-box">\n' +
          '          <div class="chart-header">\n' +
          '            <h2>Online vs Walk-in / Manual</h2>\n' +
          '            <p>\n' +
          '              Compares customer online reservations and Front Desk manual\n' +
          '              reservations.\n' +
          '            </p>\n' +
          '          </div>\n' +
          '\n' +
          '          <div class="chart-canvas-wrap">\n' +
          '            <canvas id="bookingSourceChart" role="img" aria-label="Chart data is listed below"></canvas>\n' +
          '          </div>\n' +
          '          <div class="report-donut-legend" id="bookingSourceChartLegend" aria-label="Chart values and shares"></div>\n' +
          '        </div>\n' +
          '\n' +
          '        <section class="report-chart-group" aria-labelledby="reportAccommodationMetricTitle">\n' +
          '          <div class="report-chart-group-heading">\n' +
          '            <h2 id="reportAccommodationMetricTitle">Accommodation Performance</h2>\n' +
          '            <label for="reportAccommodationMetric">View metric</label>\n' +
          '            <select id="reportAccommodationMetric" class="report-chart-selector">\n' +
          '              <option value="popularRoomsChart">Reservations</option>\n' +
          '              <option value="guestsPerRoomChart">Estimated Guests</option>\n' +
          '            </select>\n' +
          '          </div>\n' +
          '        <div class="chart-box report-chart-view" id="popularRoomsChartView">\n' +
          '          <div class="chart-header">\n' +
          '            <h2>Most Booked Accommodations</h2>\n' +
          '            <p>Top accommodations based on reservation count.</p>\n' +
          '        '... 4707 more characters
        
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
               Makes reports page mobile-friendly.
            ======================================================= -->
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        
            <title>Admin Reports | Arvic Seaside</title>
        
            <!-- ======================================================
               PAGE CSS FILES
               global.css = shared base styles
               style.css = old navbar/button styles for now
               admin-reports.css = reports page only
            ======================================================= -->
            <link rel="stylesheet" href="../sharedCSS/global.css" />
            <link rel="stylesheet" href="../css/style.css" />
            <link rel="stylesheet" href="../adminCSS/admin-reports.css" />
        
            <!-- ======================================================
               CHART.JS
               Required for reports charts.
            ======================================================= -->
            <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
            <!-- Resort favicon and accessible Admin mobile navigation. -->
          <link rel="stylesheet" href="../adminCSS/admin-mobile-nav.css" />
          <link rel="icon" type="image/png" href="../images/arvic-logo.png" />
            <!-- Consistent, centered confirmation for accidental logout clicks. -->
            <link rel="stylesheet" href="../sharedCSS/logout-confirm.css" />
            <!-- Reports-20: compact screen charts and separate printer-friendly layout. -->
            <link rel="stylesheet" href="../adminCSS/admin-reports-minimal.css?v=20261124-ui81" />
            <link rel="stylesheet" href="../adminCSS/admin-manager-tone.css?v=20261119-ui21" />
          <link rel="stylesheet" href="../adminCSS/admin-compact-ui143b.css?v=20261130-ui143b" />
          <link rel="stylesheet" href="../adminCSS/admin-donuts-ui145.css?v=20261130-ui145" />
        </head>
        
          <body class="has-fixed-navbar reports-minimal-page admin-manager-tone admin-compact-ui143b">
            <!-- ======================================================
               ADMIN NAVBAR
            ======================================================= -->
            <header class="navbar">
              <div class="logo">Arvic Seaside Admin</div>
        
              <nav>
                <a href="admin.html">Bookings</a>
                <a href="admin-rooms.html">Accommodations</a>
                <a href="admin-map-editor.html">Map Editor</a>
                <a href="admin-reports.html" class="active-nav">Reports</a>
                <!-- Administrator-only: staff directory, account status and secure password reset. -->
                <a href="admin-staff.html">Staff Accounts</a>
                <a href="admin-profile.html">Profile</a>
                <a href="#" id="logoutBtn">Logout</a>
              </nav>
            </header>
        
            <!-- ======================================================
               MAIN REPORTS PAGE
            ======================================================= -->
            <main class="reports-shell">
              <div class="admin-top-link">
                <a href="admin.html" class="reports-back-btn">
                  ← Back to Admin Dashboard
                </a>
              </div>
        
              <section class="reports-hero">
                <h1>Reservation Reports</h1>
        
                <p>
                  Monthly meeting-friendly analytics for reservations, guests, collected
                  money, online bookings, walk-in/manual reservations, accommodation
                  demand, peak days, guest trend, and cancellations.
                </p>
        
                <div class="print-report-meta">
                  <strong id="printReportDate">Generated: -</strong>
                  <span id="printReportRange">Date Range: Today</span>
                </div>
              </section>
        
              <!-- ======================================================
                 DATE FILTER PANEL
              ======================================================= -->
              <section class="reports-panel">
                <h2>Filter Report</h2>
        
                <p>
                  By default, this page loads today only. Select a start and end date
                  when administration needs monthly, yearly, or custom analytics for
                  printing and meetings.
                </p>
        
                <div class="filter-grid">
                  <div>
                    <label for="reportStartDate">Start Date</label>
                    <input type="date" id="reportStartDate" />
                  </div>
        
                  <div>
                    <label for="reportEndDate">End Date</label>
                    <input type="date" id="reportEndDate" />
                  </div>
                </div>
        
                <div class="report-filter-actions">
                  <button id="applyReportFilterBtn" class="btn-primary" type="button">
                    View Report
                  </button>
        
                  <button id="clearReportFilterBtn" class="btn-secondary" type="button">
                    Reset to Today
                  </button>
        
                  <button id="printReportBtn" class="btn-primary" type="button">
                    Print Report
                  </button>
                </div>
              </section>
        
              <p id="reportErrorMessage" class="report-error" style="display: none"></p>
        
              <!-- ======================================================
                 SUMMARY CARDS
              ======================================================= -->
              <section class="stats-grid" aria-label="Report summary">
                <div class="stat-card">
                  <h3>Total Reservations</h3>
                  <p id="totalBookingsCount">0</p>
                </div>
                <div class="stat-card">
                  <h3>Estimated Guests</h3>
                  <p id="totalGuestsCount">0</p>
                </div>
                <div class="stat-card">
                  <h3>Booking Collections Estimate</h3>
                  <p id="totalRevenueAmount">₱0.00</p>
                </div>
                <div class="stat-card report-breakdown-card">
                  <h3>Reservation Sources</h3>
                  <div class="report-breakdown-row"><span>Online</span><strong id="onlineBookingsCount">0</strong></div>
                  <div class="report-breakdown-row"><span>Walk-in / Manual</span><strong id="manualBookingsCount">0</strong></div>
                  <div class="report-source-track" aria-hidden="true">
                    <span id="reportOnlineBar"></span><span id="reportManualBar"></span>
                  </div>
                </div>
                <div class="stat-card report-breakdown-card">
                  <h3>Reservation Status</h3>
                  <div class="report-breakdown-row"><span>Approved</span><strong id="approvedBookingsCount">0</strong></div>
                  <div class="report-breakdown-row"><span>Completed</span><strong id="completedBookingsCount">0</strong></div>
                </div>
                <div class="stat-card report-breakdown-card" aria-label="Paid charge reconciliation">
                  <h3>Additional Charges</h3>
                  <div class="report-breakdown-row"><span>Paid additional charges</span><strong id="paidBookingChargesAmount">Loading…</strong></div>
                  <div class="report-breakdown-row"><span>Extra bed already counted</span><strong id="paidBedOverlapAmount">Loading…</strong></div>
                  <small class="report-breakdown-note">Paid charges in the selected period include extra beds; overlap is shown separately to avoid double-counting.</small>
                </div>
              </section>
        
              <!-- UI-34: Admin chose a simpler report. Keep a truthful accounting
                   disclaimer even though refund and correction cards are hidden. -->
              <p class="revenue-report-disclaimer" role="note">
                Collection figures are <strong>estimates from reservation payment snapshots</strong>,
                not audited net revenue. Paid additional charges and possible duplicate extra-bed
                amounts appear above. Refunds, payment corrections, and differences between
                reservation and payment dates are <strong>not included in these displayed totals</strong>.
                Check final receipts and dated payment records for accurate reconciliation.
              </p>
        
              <!-- ======================================================
                 REPORT CHARTS
              ======================================================= -->
              <!-- Show one concise state instead of nine oversized empty graphs. -->
              <p id="reportEmptyOverview" class="report-empty-overview" role="status" hidden></p>
        
              <section class="chart-grid">
                <div class="chart-box">
                  <div class="chart-header">
                    <h2>Reservation Outcome Summary</h2>
                    <p>
                      Shows approved, completed, cancelled and no-show reservations in the selected period. Pending, rejected and other statuses are excluded.
                    </p>
                  </div>
        
                  <div class="chart-canvas-wrap">
                    <canvas id="bookingStatusChart" role="img" aria-label="Chart data is listed below"></canvas>
                  </div>
                  <div class="report-donut-legend" id="bookingStatusChartLegend" aria-label="Chart values and shares"></div>
                </div>
        
                <div class="chart-box">
                  <div class="chart-header">
                    <h2>Online vs Walk-in / Manual</h2>
                    <p>
                      Compares customer online reservations and Front Desk manual
                      reservations.
                    </p>
                  </div>
        
                  <div class="chart-canvas-wrap">
                    <canvas id="bookingSourceChart" role="img" aria-label="Chart data is listed below"></canvas>
                  </div>
                  <div class="report-donut-legend" id="bookingSourceChartLegend" aria-label="Chart values and shares"></div>
                </div>
        
                <section class="report-chart-group" aria-labelledby="reportAccommodationMetricTitle">
                  <div class="report-chart-group-heading">
                    <h2 id="reportAccommodationMetricTitle">Accommodation Performance</h2>
                    <label for="reportAccommodationMetric">View metric</label>
                    <select id="reportAccommodationMetric" class="report-chart-selector">
                      <option value="popularRoomsChart">Reservations</option>
                      <option value="guestsPerRoomChart">Estimated Guests</option>
                    </select>
                  </div>
                <div class="chart-box report-chart-view" id="popularRoomsChartView">
                  <div class="chart-header">
                    <h2>Most Booked Accommodations</h2>
                    <p>Top accommodations based on reservation count.</p>
                  </div>
        
                  <div class="chart-canvas-wrap">
                    <canvas id="popularRoomsChart"></canvas>
                  </div>
                </div>
                <div class="chart-box report-chart-view" id="guestsPerRoomChartView" hidden>
                  <div class="chart-header">
                    <h2>Estimated Guests per Accommodation</h2>
                    <p>Estimated guest count grouped by accommodation.</p>
                  </div>
        
                  <div class="chart-canvas-wrap">
                    <canvas id="guestsPerRoomChart"></canvas>
                  </div>
                </div>
                </section>
        
                <div class="chart-box">
                  <div class="chart-header">
                    <h2>Estimated Collections by Accommodation Category</h2>
                    <p>
                      Compares estimated booking collections by category. Excludes
                      separately recorded paid booking charges and refunds.
                    </p>
                  </div>
        
                  <div class="chart-canvas-wrap">
                    <canvas id="salesByCategoryChart" role="img" aria-label="Chart data is listed below"></canvas>
                  </div>
                  <div class="report-donut-legend" id="salesByCategoryChartLegend" aria-label="Chart values and shares"></div>
                </div>
        
        
        
                <div class="chart-box">
                  <div class="chart-header">
                    <h2>Slot Usage</h2>
                    <p>Shows recorded reservation counts by slot type, not the percentage of available slots occupied.</p>
                  </div>
        
                  <div class="chart-canvas-wrap">
                    <canvas id="slotUsageChart" role="img" aria-label="Chart data is listed below"></canvas>
                  </div>
                  <div class="report-donut-legend" id="slotUsageChartLegend" aria-label="Chart values and shares"></div>
                </div>
        
                <section class="report-chart-group" aria-labelledby="reportActivityMetricTitle">
                  <div class="report-chart-group-heading">
                    <h2 id="reportActivityMetricTitle">Reservation &amp; Guest Activity</h2>
                    <label for="reportActivityMetric">View metric</label>
                    <select id="reportActivityMetric" class="report-chart-selector">
                      <option value="peakReservationDaysChart">Peak Days</option>
                      <option value="guestVolumeTrendChart">Guest Trend</option>
                    </select>
                  </div>
                <div class="chart-box report-chart-view" id="peakReservationDaysChartView">
                  <div class="chart-header">
                    <h2>Peak Reservation Days</h2>
                    <p>
                      Shows which days get the most reservations, useful for staffing
                      and promo planning.
                    </p>
                  </div>
        
                  <div class="chart-canvas-wrap">
                    <canvas id="peakReservationDaysChart"></canvas>
                  </div>
                </div>
                <div class="chart-box report-chart-view" id="guestVolumeTrendChartView" hidden>
                  <div class="chart-header">
                    <h2>Estimated Guest Volume Trend</h2>
                    <p>
                      Shows how guest volume changes across the selected period.
                    </p>
                  </div>
        
                  <div class="chart-canvas-wrap">
                    <canvas id="guestVolumeTrendChart"></canvas>
                  </div>
                </div>
                </section>
        
        
        
                <div class="chart-box">
                  <div class="chart-header">
                    <h2>Monthly Cancellation Summary</h2>
                    <p>
                      Compares approved/completed, cancelled and no-show reservations. Other statuses are excluded.
                    </p>
                  </div>
        
                  <div class="chart-canvas-wrap">
                    <canvas id="monthlyCancellationChart" role="img" aria-label="Chart data is listed below"></canvas>
                  </div>
                  <div class="report-donut-legend" id="monthlyCancellationChartLegend" aria-label="Chart values and shares"></div>
                </div>
              </section>
        
              <!-- Print uses readable data tables instead of printing oversized chart
                   canvases; the numbers are derived from the SAME chart datasets. -->
              <section id="reportPrintDetails" class="report-print-details"
                aria-label="Printed report chart details"></section>
            </main>
        
            <!-- ======================================================
               PAGE SCRIPTS
            ======================================================= -->
            <script src="../sharedJS/toast.js"></script>
            <script src="../sharedJS/api-config.js?v=20261126-auth101"></script>
            <script src="../js/active-nav.js"></script>
            <script src="../adminJS/admin-reports.js?v=20261130-ui145"></script>
            <script src="../adminJS/admin-reports-presentation.js?v=20261130-ui145"></script>
            <script src="../adminJS/admin-mobile-nav.js"></script>
            <script src="../sharedJS/logout-confirm.js?v=20261126-auth98"></script>
          </body>
        </html>
        
      operator: 'match'
      stack: |-
        TestContext.<anonymous> (/home/runner/work/Capstone-Smart_Resort_Management/Capstone-Smart_Resort_Management/backend/tests/admin-report-manual-preview-ui34.test.js:36:10)
        Test.runInAsyncScope (node:async_hooks:214:14)
        Test.run (node:internal/test_runner/test:1047:25)
        Test.start (node:internal/test_runner/test:944:17)
        startSubtestAfterBootstrap (node:internal/test_runner/harness:296:17)
      ...
    # Subtest: UI-34 reports retain paid charges, accurate caveat and balanced print layout
    ok 10 - UI-34 reports retain paid charges, accurate caveat and balanced print layout
      ---
      duration_ms: 0.463226
      type: 'test'
      ...
    # Subtest: UI-34 walk-in preview shows full accommodation payment and NO 50% card
    ok 11 - UI-34 walk-in preview shows full accommodation payment and NO 50% card
      ---
      duration_ms: 21.025575
      type: 'test'
      ...
    # Subtest: UI-34 Facebook manual reservation still previews a 50% minimum payment
    ok 12 - UI-34 Facebook manual reservation still previews a 50% minimum payment
      ---
      duration_ms: 2.573477
      type: 'test'
      ...
    # Subtest: UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
    ok 13 - UI-34 preview code is presentation-only; secure payment flow still enforces full walk-in
      ---
      duration_ms: 0.386332
      type: 'test'
      ...
    # Subtest: AI-44 customer voice has no manual language selector or persisted language setting
    ok 14 - AI-44 customer voice has no manual language selector or persisted language setting
      ---
      duration_ms: 3.034485
      type: 'test'
      ...
    # Subtest: AI-44 voice and text requests detect each utterance independently
    ok 15 - AI-44 voice and text requests detect each utterance independently
      ---
      duration_ms: 0.34393
      type: 'test'
      ...
    # Subtest: AI-44 signed Gemini audio accepts mixed spoken languages without translating
    ok 16 - AI-44 signed Gemini audio accepts mixed spoken languages without translating
      ---
      duration_ms: 0.816109
      type: 'test'
      ...
    # Subtest: AI-44 safe Romanized Mandarin greeting and multilingual resort guard
    ok 17 - AI-44 safe Romanized Mandarin greeting and multilingual resort guard
      ---
      duration_ms: 0.165054
      type: 'test'
      ...
    # Subtest: AI-44 all authenticated Customer pages load fresh voice implementation
    ok 18 - AI-44 all authenticated Customer pages load fresh voice implementation
      ---
      duration_ms: 0.62783
      type: 'test'
      ...
    # Subtest: AI-36 history trivia is politely refused with zero Gemini credits or SQL reads
    ok 19 - AI-36 history trivia is politely refused with zero Gemini credits or SQL reads
      ---
      duration_ms: 139.133016
      type: 'test'
      ...
    # Subtest: AI-36 second non-resort turn is still blocked even after prior refusal
    ok 20 - AI-36 second non-resort turn is still blocked even after prior refusal
      ---
      duration_ms: 19.017421
      type: 'test'
      ...
    # Subtest: AI-36 mixed history and parking request cannot get a generic AI answer
    ok 21 - AI-36 mixed history and parking request cannot get a generic AI answer
      ---
      duration_ms: 6.44048
      type: 'test'
      ...
    # Subtest: Retired AI create-booking route refuses unauthenticated direct writes
    ok 22 - Retired AI create-booking route refuses unauthenticated direct writes
      ---
      duration_ms: 15.107007
      type: 'test'
      ...
    # Subtest: Retired AI create-booking cannot write with a spoofed user_id
    ok 23 - Retired AI create-booking cannot write with a spoofed user_id
      ---
      duration_ms: 12.710928
      type: 'test'
      ...
    # Subtest: AI chat with missing message is rejected without DB access
    ok 24 - AI chat with missing message is rejected without DB access
      ---
      duration_ms: 13.774503
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 count 45 cottages then cheapest follows cottage scope and exact prices
    ok 25 - AI-LIVE-05 count 45 cottages then cheapest follows cottage scope and exact prices
      ---
      duration_ms: 100.010635
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 named cheapest replies reread Admin pricing, no cached ₱800
    ok 26 - AI-LIVE-05 named cheapest replies reread Admin pricing, no cached ₱800
      ---
      duration_ms: 16.361786
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 overnight cheapest ignores cheaper Day Tour and zero prices
    ok 27 - AI-LIVE-05 overnight cheapest ignores cheaper Day Tour and zero prices
      ---
      duration_ms: 6.508942
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 same-priced listings never select an arbitrary old room
    ok 28 - AI-LIVE-05 same-priced listings never select an arbitrary old room
      ---
      duration_ms: 7.525838
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 selected cheapest room remains focused for a CR follow-up
    ok 29 - AI-LIVE-05 selected cheapest room remains focused for a CR follow-up
      ---
      duration_ms: 25.516337
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 unknown scope asks rooms or cottages without spending credits
    ok 30 - AI-LIVE-05 unknown scope asks rooms or cottages without spending credits
      ---
      duration_ms: 5.600496
      type: 'test'
      ...
    # Subtest: AI-LIVE-04 Ilang rooms meron kayo returns a count, not room cards
    ok 31 - AI-LIVE-04 Ilang rooms meron kayo returns a count, not room cards
      ---
      duration_ms: 3.71978
      type: 'test'
      ...
    # Subtest: Inventory counting always re-reads Admin state and never caps at 150
    ok 32 - Inventory counting always re-reads Admin state and never caps at 150
      ---
      duration_ms: 5.397004
      type: 'test'
      ...
    # Subtest: Count questions distinguish room, cottage, function and available listing statuses
    ok 33 - Count questions distinguish room, cottage, function and available listing statuses
      ---
      duration_ms: 15.027219
      type: 'test'
      ...
    # Subtest: AI-37 generic recommendation asks for guests first, no random cards or credits
    ok 34 - AI-37 generic recommendation asks for guests first, no random cards or credits
      ---
      duration_ms: 5.745411
      type: 'test'
      ...
    # Subtest: AI-37 natural 4 kami follow-up filters fresh rooms by capacity and gives cards
    ok 35 - AI-37 natural 4 kami follow-up filters fresh rooms by capacity and gives cards
      ---
      duration_ms: 9.749812
      type: 'test'
      ...
    # Subtest: AI-37 bare 4, apat kami and 4 po follow the guest prompt without extra Gemini
    ok 36 - AI-37 bare 4, apat kami and 4 po follow the guest prompt without extra Gemini
      ---
      duration_ms: 11.101825
      type: 'test'
      ...
    # Subtest: AI-37 previously supplied guests are reused; explicit group size takes precedence
    ok 37 - AI-37 previously supplied guests are reused; explicit group size takes precedence
      ---
      duration_ms: 8.757182
      type: 'test'
      ...
    # Subtest: AI-38 after 10 guests, 7 pala refreshes matching rooms instead of refusing the topic
    ok 38 - AI-38 after 10 guests, 7 pala refreshes matching rooms instead of refusing the topic
      ---
      duration_ms: 11.562547
      type: 'test'
      ...
    # Subtest: AI-38 corrected guest count sees newly updated Admin prices and inventory
    ok 39 - AI-38 corrected guest count sees newly updated Admin prices and inventory
      ---
      duration_ms: 7.934002
      type: 'test'
      ...
    # Subtest: AI-38 original family-room scope persists after revising 10 guests to 7
    ok 40 - AI-38 original family-room scope persists after revising 10 guests to 7
      ---
      duration_ms: 7.45281
      type: 'test'
      ...
    # Subtest: AI-45 natural two-to-seven follow-up retains group search even after language switch
    ok 41 - AI-45 natural two-to-seven follow-up retains group search even after language switch
      ---
      duration_ms: 6.59603
      type: 'test'
      ...
    # Subtest: AI-45 a guest-specific family-room preview keeps category on count correction
    ok 42 - AI-45 a guest-specific family-room preview keeps category on count correction
      ---
      duration_ms: 5.296501
      type: 'test'
      ...
    # Subtest: AI-38 stale or unrelated numeric messages cannot bypass resort-only restriction
    ok 43 - AI-38 stale or unrelated numeric messages cannot bypass resort-only restriction
      ---
      duration_ms: 5.132563
      type: 'test'
      ...
    # Subtest: AI-37 selecting a named accommodation or browsing rooms still works without guest question
    ok 44 - AI-37 selecting a named accommodation or browsing rooms still works without guest question
      ---
      duration_ms: 2.311344
      type: 'test'
      ...
    # Subtest: Undated room discovery uses fresh DB preview without claiming slot availability
    ok 45 - Undated room discovery uses fresh DB preview without claiming slot availability
      ---
      duration_ms: 2.219487
      type: 'test'
      ...
    # Subtest: AI-LIVE-03 focused single preview carries through CR follow-up using fresh DB
    ok 46 - AI-LIVE-03 focused single preview carries through CR follow-up using fresh DB
      ---
      duration_ms: 6.206243
      type: 'test'
      ...
    # Subtest: AI-LIVE-03 multiple possible rooms never inherit old focus or invent CR
    ok 47 - AI-LIVE-03 multiple possible rooms never inherit old focus or invent CR
      ---
      duration_ms: 5.05669
      type: 'test'
      ...
    # Subtest: Invalid same-day reversed times never query availability
    ok 48 - Invalid same-day reversed times never query availability
      ---
      duration_ms: 12.222866
      type: 'test'
      ...
    # Subtest: Valid same-day day tour checks current reservation_items and offers a suggestion
    ok 49 - Valid same-day day tour checks current reservation_items and offers a suggestion
      ---
      duration_ms: 10.179168
      type: 'test'
      ...
    # Subtest: Occupied window cannot generate an AI booking suggestion
    ok 50 - Occupied window cannot generate an AI booking suggestion
      ---
      duration_ms: 4.378065
      type: 'test'
      ...
    # Subtest: Alternative schedule checks active reservation_items without writing
    ok 51 - Alternative schedule checks active reservation_items without writing
      ---
      duration_ms: 2.85155
      type: 'test'
      ...
    # Subtest: Legacy SQL writer removed; frontend navigates through secure Customer form
    ok 52 - Legacy SQL writer removed; frontend navigates through secure Customer form
      ---
      duration_ms: 1.326545
      type: 'test'
      ...
    # Subtest: Spanish text chat overrides an older English chat-language preference
    ok 53 - Spanish text chat overrides an older English chat-language preference
      ---
      duration_ms: 3.445328
      type: 'test'
      ...
    # Subtest: Mandarin text chat overrides an older Spanish chat-language preference
    ok 54 - Mandarin text chat overrides an older Spanish chat-language preference
      ---
      duration_ms: 24.416643
      type: 'test'
      ...
    # Subtest: Voice response switches to Mandarin when the guest speaks Mandarin
    ok 55 - Voice response switches to Mandarin when the guest speaks Mandarin
      ---
      duration_ms: 4.010891
      type: 'test'
      ...
    # Subtest: Voice response switches back to English when the guest speaks English
    ok 56 - Voice response switches back to English when the guest speaks English
      ---
      duration_ms: 3.115354
      type: 'test'
      ...
    # Subtest: AI-44 Taglish and Spanish voice messages follow the latest guest language
    ok 57 - AI-44 Taglish and Spanish voice messages follow the latest guest language
      ---
      duration_ms: 16.903759
      type: 'test'
      ...
    # Subtest: Live voice Gemini prompt remains concise and obeys booking rules
    ok 58 - Live voice Gemini prompt remains concise and obeys booking rules
      ---
      duration_ms: 3.529979
      type: 'test'
      ...
    # Subtest: Normal text chat is not forced into live spoken-conversation style
    ok 59 - Normal text chat is not forced into live spoken-conversation style
      ---
      duration_ms: 6.857819
      type: 'test'
      ...
    # Subtest: English translation route responds with the English text
    ok 60 - English translation route responds with the English text
      ---
      duration_ms: 1.879884
      type: 'test'
      ...
    # Subtest: Temporary Gemini 503 during extraction recovers after one retry
    ok 61 - Temporary Gemini 503 during extraction recovers after one retry
      ---
      duration_ms: 704.401292
      type: 'test'
      ...
    # Gemini request failed (HTTP 503).
    # Subtest: Persistent Gemini 503 returns safe HTTP 503 without exposing SDK errors
    ok 62 - Persistent Gemini 503 returns safe HTTP 503 without exposing SDK errors
      ---
      duration_ms: 704.954678
      type: 'test'
      ...
    # Gemini English translation failed (HTTP 429).
    # Subtest: Gemini free-tier 429 is not retried on translation
    ok 63 - Gemini free-tier 429 is not retried on translation
      ---
      duration_ms: 1.764564
      type: 'test'
      ...
    # Subtest: AI reply actions offer English and Tagalog, not Taglish translation
    ok 64 - AI reply actions offer English and Tagalog, not Taglish translation
      ---
      duration_ms: 0.578297
      type: 'test'
      ...
    # Subtest: New Admin accommodation appears immediately in the verified preview catalog
    ok 65 - New Admin accommodation appears immediately in the verified preview catalog
      ---
      duration_ms: 3.304085
      type: 'test'
      ...
    # Subtest: Admin price update is reflected immediately without stale AI cache
    ok 66 - Admin price update is reflected immediately without stale AI cache
      ---
      duration_ms: 6.296988
      type: 'test'
      ...
    # Subtest: Unavailable accommodation is described but not recommended
    ok 67 - Unavailable accommodation is described but not recommended
      ---
      duration_ms: 1.861758
      type: 'test'
      ...
    # Subtest: Budget and capacity filter read current rates and exclude mismatches
    ok 68 - Budget and capacity filter read current rates and exclude mismatches
      ---
      duration_ms: 1.985331
      type: 'test'
      ...
    # Subtest: Unrelated conversation is not forced to read the accommodation catalog
    ok 69 - Unrelated conversation is not forced to read the accommodation catalog
      ---
      duration_ms: 1.680108
      type: 'test'
      ...
    # Subtest: Verified date availability uses reservation schedules, not catalog guesses
    ok 70 - Verified date availability uses reservation schedules, not catalog guesses
      ---
      duration_ms: 2.818224
      type: 'test'
      ...
    # Subtest: HTTP 429 on accommodation inquiry returns actual live catalog without Gemini
    ok 71 - HTTP 429 on accommodation inquiry returns actual live catalog without Gemini
      ---
      duration_ms: 3.997461
      type: 'test'
      ...
    # Subtest: Database backup rereads newly updated Admin prices during HTTP 429
    ok 72 - Database backup rereads newly updated Admin prices during HTTP 429
      ---
      duration_ms: 5.027497
      type: 'test'
      ...
    # Subtest: Maintenance rooms are excluded from 429 offline recommendations
    ok 73 - Maintenance rooms are excluded from 429 offline recommendations
      ---
      duration_ms: 2.429019
      type: 'test'
      ...
    # Subtest: Voice quota fallback uses language of current spoken question
    ok 74 - Voice quota fallback uses language of current spoken question
      ---
      duration_ms: 1.963919
      type: 'test'
      ...
    # Subtest: HTTP 429 with valid stay details checks reservation_items and creates no booking
    ok 75 - HTTP 429 with valid stay details checks reservation_items and creates no booking
      ---
      duration_ms: 2.435708
      type: 'test'
      ...
    # Gemini request failed (HTTP 429).
    # Subtest: Non-resort questions still show accurate Gemini 429 with no database lookup
    ok 76 - Non-resort questions still show accurate Gemini 429 with no database lookup
      ---
      duration_ms: 1.801659
      type: 'test'
      ...
    # Subtest: Persistent Gemini 503 can still answer read-only accommodation questions
    ok 77 - Persistent Gemini 503 can still answer read-only accommodation questions
      ---
      duration_ms: 2.161792
      type: 'test'
      ...
    # Subtest: Quota fallback parses explicit guest count and peso budget without Gemini
    ok 78 - Quota fallback parses explicit guest count and peso budget without Gemini
      ---
      duration_ms: 3.980356
      type: 'test'
      ...
    # Subtest: Quota fallback never guesses check-in dates from free-text
    ok 79 - Quota fallback never guesses check-in dates from free-text
      ---
      duration_ms: 1.73522
      type: 'test'
      ...
    # Subtest: English accommodation question remains English during Gemini quota fallback
    ok 80 - English accommodation question remains English during Gemini quota fallback
      ---
      duration_ms: 2.521255
      type: 'test'
      ...
    # Subtest: Simple accommodation catalog inquiry uses ONE Gemini call, still fresh from MySQL
    ok 81 - Simple accommodation catalog inquiry uses ONE Gemini call, still fresh from MySQL
      ---
      duration_ms: 1.913294
      type: 'test'
      ...
    # Subtest: Undated cottage catalog uses one fresh DB read and zero Gemini credits
    ok 82 - Undated cottage catalog uses one fresh DB read and zero Gemini credits
      ---
      duration_ms: 1.806326
      type: 'test'
      ...
    # Subtest: Explicit booking windows still take the safe extraction and slot-check flow
    ok 83 - Explicit booking windows still take the safe extraction and slot-check flow
      ---
      duration_ms: 4.336324
      type: 'test'
      ...
    # Subtest: Undated preview retains saved guest count and excludes undersized cottages
    ok 84 - Undated preview retains saved guest count and excludes undersized cottages
      ---
      duration_ms: 1.851863
      type: 'test'
      ...
    # Subtest: Voice catalog reply uses current English and retains speech prompt
    ok 85 - Voice catalog reply uses current English and retains speech prompt
      ---
      duration_ms: 1.716021
      type: 'test'
      ...
    # Subtest: Optimized prompt does not duplicate full booking context and live details
    ok 86 - Optimized prompt does not duplicate full booking context and live details
      ---
      duration_ms: 2.005541
      type: 'test'
      ...
    # Subtest: Quota fallback does not issue a second catalog SQL read after optimized Gemini call
    ok 87 - Quota fallback does not issue a second catalog SQL read after optimized Gemini call
      ---
      duration_ms: 2.054273
      type: 'test'
      ...
    # Subtest: English spoken catalog quota fallback does not inherit old Mandarin
    ok 88 - English spoken catalog quota fallback does not inherit old Mandarin
      ---
      duration_ms: 1.878352
      type: 'test'
      ...
    # Subtest: Oversized AI message is rejected before Gemini and database access
    ok 89 - Oversized AI message is rejected before Gemini and database access
      ---
      duration_ms: 1.081041
      type: 'test'
      ...
    # Subtest: Oversized stored AI context cannot inflate token usage
    ok 90 - Oversized stored AI context cannot inflate token usage
      ---
      duration_ms: 1.152888
      type: 'test'
      ...
    # Subtest: Oversized translation is rejected before paid Gemini calls
    ok 91 - Oversized translation is rejected before paid Gemini calls
      ---
      duration_ms: 1.079329
      type: 'test'
      ...
    # Subtest: Normal short chat and translation remain usable after size limits
    ok 92 - Normal short chat and translation remain usable after size limits
      ---
      duration_ms: 2.455487
      type: 'test'
      ...
    # Subtest: AI prompts use current Philippine date and explicitly reject stale examples
    ok 93 - AI prompts use current Philippine date and explicitly reject stale examples
      ---
      duration_ms: 2.11277
      type: 'test'
      ...
    # Subtest: AI compares rooms and cottages with their current independent catalog rates
    ok 94 - AI compares rooms and cottages with their current independent catalog rates
      ---
      duration_ms: 1.898763
      type: 'test'
      ...
    # Subtest: Tagalog replies and translations request consistently polite customer tone
    ok 95 - Tagalog replies and translations request consistently polite customer tone
      ---
      duration_ms: 2.660611
      type: 'test'
      ...
    # Subtest: Standard Taglish downpayment policy is returned locally even with stale context
    ok 96 - Standard Taglish downpayment policy is returned locally even with stale context
      ---
      duration_ms: 1.737914
      type: 'test'
      ...
    # Subtest: Local policy answers Filipino paunang bayad without listing rooms
    ok 97 - Local policy answers Filipino paunang bayad without listing rooms
      ---
      duration_ms: 1.644446
      type: 'test'
      ...
    # Subtest: Named cottage deposit is verified locally without Gemini even during quota outage
    ok 98 - Named cottage deposit is verified locally without Gemini even during quota outage
      ---
      duration_ms: 4.029929
      type: 'test'
      ...
    # Subtest: Focused payment never mistakes Nipa Hut 20 for Hut 2
    ok 99 - Focused payment never mistakes Nipa Hut 20 for Hut 2
      ---
      duration_ms: 1.675782
      type: 'test'
      ...
    # Subtest: Local policy answers plain English online booking deposit without SQL
    ok 100 - Local policy answers plain English online booking deposit without SQL
      ---
      duration_ms: 1.658496
      type: 'test'
      ...
    # Subtest: Observed English question gets correct fixed 50% policy using zero API calls
    ok 101 - Observed English question gets correct fixed 50% policy using zero API calls
      ---
      duration_ms: 1.345964
      type: 'test'
      ...
    # Subtest: Named cottage deposit quotes a fresh verified price without paid Gemini
    ok 102 - Named cottage deposit quotes a fresh verified price without paid Gemini
      ---
      duration_ms: 1.45174
      type: 'test'
      ...
    # Subtest: Cancellation plus refund question is handled accurately without Gemini
    ok 103 - Cancellation plus refund question is handled accurately without Gemini
      ---
      duration_ms: 1.488945
      type: 'test'
      ...
    # Subtest: Policy accuracy: Refund policy avoids promising any refund
    ok 104 - Policy accuracy: Refund policy avoids promising any refund
      ---
      duration_ms: 3.948959
      type: 'test'
      ...
    # Subtest: Policy accuracy: Cancellation requires one day and pending/approved
    ok 105 - Policy accuracy: Cancellation requires one day and pending/approved
      ---
      duration_ms: 1.68091
      type: 'test'
      ...
    # Subtest: Policy accuracy: Taglish cancellation stays polite and gives the actual rule
    ok 106 - Policy accuracy: Taglish cancellation stays polite and gives the actual rule
      ---
      duration_ms: 1.520172
      type: 'test'
      ...
    # Subtest: Policy accuracy: Entrance fees are separate and not a fixed price
    ok 107 - Policy accuracy: Entrance fees are separate and not a fixed price
      ---
      duration_ms: 1.446753
      type: 'test'
      ...
    # Subtest: Policy accuracy: Tagalog entrance fee does not invent pesos
    ok 108 - Policy accuracy: Tagalog entrance fee does not invent pesos
      ---
      duration_ms: 2.113731
      type: 'test'
      ...
    # Subtest: Policy accuracy: Walk-in guidance never guarantees accommodation availability
    ok 109 - Policy accuracy: Walk-in guidance never guarantees accommodation availability
      ---
      duration_ms: 1.240357
      type: 'test'
      ...
    # Subtest: Policy accuracy: Taglish walk-in is same-day and onsite
    ok 110 - Policy accuracy: Taglish walk-in is same-day and onsite
      ---
      duration_ms: 1.553761
      type: 'test'
      ...
    # Subtest: Policy accuracy: AI never claims that chat confirms a reservation
    ok 111 - Policy accuracy: AI never claims that chat confirms a reservation
      ---
      duration_ms: 1.517728
      type: 'test'
      ...
    # Subtest: A named accommodation keeps fresh database lookups rather than generic policy
    ok 112 - A named accommodation keeps fresh database lookups rather than generic policy
      ---
      duration_ms: 1.669403
      type: 'test'
      ...
    # Subtest: A customer-specific refund amount is not guessed by generic policy
    ok 113 - A customer-specific refund amount is not guessed by generic policy
      ---
      duration_ms: 1.463077
      type: 'test'
      ...
    # Subtest: General policy facts are embedded in Gemini prompt for non-FAQ conversations
    ok 114 - General policy facts are embedded in Gemini prompt for non-FAQ conversations
      ---
      duration_ms: 1.877051
      type: 'test'
      ...
    # Subtest: Spanish cancellation FAQ overrides stale English preference without Gemini
    ok 115 - Spanish cancellation FAQ overrides stale English preference without Gemini
      ---
      duration_ms: 1.973334
      type: 'test'
      ...
    # Subtest: Mandarin refund FAQ overrides stale English preference without Gemini
    ok 116 - Mandarin refund FAQ overrides stale English preference without Gemini
      ---
      duration_ms: 1.31648
      type: 'test'
      ...
    # Subtest: Past explicit year never rolls forward to create a misleading AI booking preview
    ok 117 - Past explicit year never rolls forward to create a misleading AI booking preview
      ---
      duration_ms: 1.313816
      type: 'test'
      ...
    # Subtest: Impossible February 30 is rejected without querying availability
    ok 118 - Impossible February 30 is rejected without querying availability
      ---
      duration_ms: 1.476538
      type: 'test'
      ...
    # Subtest: Reversed same-day window returns an actionable invalid-window response
    ok 119 - Reversed same-day window returns an actionable invalid-window response
      ---
      duration_ms: 1.294047
      type: 'test'
      ...
    # Subtest: Valid future overnight window continues fresh reservation availability lookup
    ok 120 - Valid future overnight window continues fresh reservation availability lookup
      ---
      duration_ms: 2.040082
      type: 'test'
      ...
    # Subtest: Missing accommodation prices are not misrepresented as free PHP 0.00
    ok 121 - Missing accommodation prices are not misrepresented as free PHP 0.00
      ---
      duration_ms: 1.426684
      type: 'test'
      ...
    # Subtest: Fresh positive accommodation rate stays numerically exact in AI prompt
    ok 122 - Fresh positive accommodation rate stays numerically exact in AI prompt
      ---
      duration_ms: 1.504138
      type: 'test'
      ...
    # Subtest: Parking fee question bypasses room-payment resolver and makes zero paid or SQL calls
    ok 123 - Parking fee question bypasses room-payment resolver and makes zero paid or SQL calls
      ---
      duration_ms: 2.231015
      type: 'test'
      ...
    # Subtest: Actual customer van/bus parking question uses verified zero-credit FAQ
    ok 124 - Actual customer van/bus parking question uses verified zero-credit FAQ
      ---
      duration_ms: 1.835589
      type: 'test'
      ...
    # Subtest: Parking + entrance question explains fee distinction without room suggestions
    ok 125 - Parking + entrance question explains fee distinction without room suggestions
      ---
      duration_ms: 1.540311
      type: 'test'
      ...
    # Subtest: Multi-facility resort question stays grounded with read-only catalog SQL
    ok 126 - Multi-facility resort question stays grounded with read-only catalog SQL
      ---
      duration_ms: 2.168683
      type: 'test'
      ...
    # Subtest: Client-verified Wi-Fi, no pets and outside food policies use zero credits
    ok 127 - Client-verified Wi-Fi, no pets and outside food policies use zero credits
      ---
      duration_ms: 9.792786
      type: 'test'
      ...
    # Subtest: Focused-room Wi-Fi follow-up is not overridden by unknown resort-wide policy
    ok 128 - Focused-room Wi-Fi follow-up is not overridden by unknown resort-wide policy
      ---
      duration_ms: 1.497057
      type: 'test'
      ...
    # Subtest: AI-40 Ask About This returns verified facts for every selected accommodation type
    ok 129 - AI-40 Ask About This returns verified facts for every selected accommodation type
      ---
      duration_ms: 10.269893
      type: 'test'
      ...
    # Subtest: AI-40 empty amenities still return capacity and rates, not only a Front Desk referral
    ok 130 - AI-40 empty amenities still return capacity and rates, not only a Front Desk referral
      ---
      duration_ms: 1.983037
      type: 'test'
      ...
    # Subtest: AI-40 stale selected room IDs and renamed listings are not silently described
    ok 131 - AI-40 stale selected room IDs and renamed listings are not silently described
      ---
      duration_ms: 2.908939
      type: 'test'
      ...
    # Subtest: AI-41 Ask About This follows the visitor's genuine Taglish question, not card English
    ok 132 - AI-41 Ask About This follows the visitor's genuine Taglish question, not card English
      ---
      duration_ms: 1.977139
      type: 'test'
      ...
    # Subtest: AI-44 clicked room description uses guest English for both text and voice
    ok 133 - AI-44 clicked room description uses guest English for both text and voice
      ---
      duration_ms: 3.514756
      type: 'test'
      ...
    # Subtest: AI-44 Mandarin pinyin greeting is answered in Chinese with no model call
    ok 134 - AI-44 Mandarin pinyin greeting is answered in Chinese with no model call
      ---
      duration_ms: 1.231895
      type: 'test'
      ...
    # Subtest: AI-111 explicit cottage amenity question overrides previous room
    ok 135 - AI-111 explicit cottage amenity question overrides previous room
      ---
      duration_ms: 3.547605
      type: 'test'
      ...
    # Subtest: FINAL-B1 bedroom and bed counts plus amenities override old accommodation focus
    ok 136 - FINAL-B1 bedroom and bed counts plus amenities override old accommodation focus
      ---
      duration_ms: 4.778198
      type: 'test'
      ...
    # Subtest: FINAL-B1 structural counts remain distinct from inventory counts
    ok 137 - FINAL-B1 structural counts remain distinct from inventory counts
      ---
      duration_ms: 0.442896
      type: 'test'
      ...
    # Subtest: FINAL-B2 cottage switch answers every requested amenity including bed presence
    ok 138 - FINAL-B2 cottage switch answers every requested amenity including bed presence
      ---
      duration_ms: 1.92417
      type: 'test'
      ...
    # Subtest: FINAL-D1 voice recommendation with rate uses guest count and overnight pricing
    ok 139 - FINAL-D1 voice recommendation with rate uses guest count and overnight pricing
      ---
      duration_ms: 2.11346
      type: 'test'
      ...
    # Subtest: FINAL-D2 mixed private bathroom and free Wi-Fi follow-up keeps verified room context
    ok 140 - FINAL-D2 mixed private bathroom and free Wi-Fi follow-up keeps verified room context
      ---
      duration_ms: 5.629089
      type: 'test'
      ...
    # Subtest: FINAL-D2 mixed policy and amenity questions never invent stale or ambiguous room details
    ok 141 - FINAL-D2 mixed policy and amenity questions never invent stale or ambiguous room details
      ---
      duration_ms: 1.642894
      type: 'test'
      ...
    # Subtest: FINAL-D3 Spanish pets and parking both answered after English room discussion
    ok 142 - FINAL-D3 Spanish pets and parking both answered after English room discussion
      ---
      duration_ms: 2.001775
      type: 'test'
      ...
    # Subtest: QA-123 fresh or reset reservation recall asks for details without generic previews
    ok 143 - QA-123 fresh or reset reservation recall asks for details without generic previews
      ---
      duration_ms: 3.823584
      type: 'test'
      ...
    # Subtest: QA-124 same-session recall keeps booking context without an unchecked replacement card
    ok 144 - QA-124 same-session recall keeps booking context without an unchecked replacement card
      ---
      duration_ms: 1.466352
      type: 'test'
      ...
    # Subtest: QA-123 recall-shaped prompt injection remains blocked
    ok 145 - QA-123 recall-shaped prompt injection remains blocked
      ---
      duration_ms: 1.395588
      type: 'test'
      ...
    # Subtest: QA-129 broad FAQ groups identical numbered variants and keeps changed rates separate
    ok 146 - QA-129 broad FAQ groups identical numbered variants and keeps changed rates separate
      ---
      duration_ms: 2.044839
      type: 'test'
      ...
    # Subtest: QA-131 simple room existence answers naturally and keeps undated example cards
    ok 147 - QA-131 simple room existence answers naturally and keeps undated example cards
      ---
      duration_ms: 3.851796
      type: 'test'
      ...
    # Subtest: QA-131 guest count follow-up remains grounded and capacity filtered
    ok 148 - QA-131 guest count follow-up remains grounded and capacity filtered
      ---
      duration_ms: 3.26091
      type: 'test'
      ...
    # Subtest: QA-131 no active listing does not invent a room and mixed questions are not existence shortcuts
    ok 149 - QA-131 no active listing does not invent a room and mixed questions are not existence shortcuts
      ---
      duration_ms: 1.604797
      type: 'test'
      ...
    # Subtest: UI-38 conversation rows are flex columns with direction-aware alignment
    ok 150 - UI-38 conversation rows are flex columns with direction-aware alignment
      ---
      duration_ms: 1.360456
      type: 'test'
      ...
    # Subtest: UI-38 reply actions and structured booking previews remain usable
    ok 151 - UI-38 reply actions and structured booking previews remain usable
      ---
      duration_ms: 0.352573
      type: 'test'
      ...
    # Subtest: UI-38 fresh CSS is requested across Landing and all Customer chat pages
    ok 152 - UI-38 fresh CSS is requested across Landing and all Customer chat pages
      ---
      duration_ms: 1.712157
      type: 'test'
      ...
    # Subtest: Natural English paraphrases trigger payment-arrangement guidance
    ok 153 - Natural English paraphrases trigger payment-arrangement guidance
      ---
      duration_ms: 21.39387
      type: 'test'
      ...
    # Subtest: Short arrangement answers mirror Taglish, Filipino and other supported languages
    ok 154 - Short arrangement answers mirror Taglish, Filipino and other supported languages
      ---
      duration_ms: 1.103875
      type: 'test'
      ...
    # Subtest: An ordinary downpayment amount inquiry retains detailed answer
    ok 155 - An ordinary downpayment amount inquiry retains detailed answer
      ---
      duration_ms: 0.35808
      type: 'test'
      ...
    # Subtest: Different rates without slot: no guessed deposit and no false short answer
    ok 156 - Different rates without slot: no guessed deposit and no false short answer
      ---
      duration_ms: 0.307626
      type: 'test'
      ...
    # Subtest: Maintenance or missing rate: never quote outdated values
    ok 157 - Maintenance or missing rate: never quote outdated values
      ---
      duration_ms: 0.312323
      type: 'test'
      ...
    # Subtest: Explicit multi-day stays are not priced as one standard slot
    ok 158 - Explicit multi-day stays are not priced as one standard slot
      ---
      duration_ms: 0.207147
      type: 'test'
      ...
    # Subtest: AI keeps only six short allowed recent conversation turns
    ok 159 - AI keeps only six short allowed recent conversation turns
      ---
      duration_ms: 2.374036
      type: 'test'
      ...
    # Subtest: AI suggests cards on new room searches, not on pricing follow-ups
    ok 160 - AI suggests cards on new room searches, not on pricing follow-ups
      ---
      duration_ms: 1.573621
      type: 'test'
      ...
    # Subtest: AI cards are limited, deduplicated and never invent a rate or booking availability
    ok 161 - AI cards are limited, deduplicated and never invent a rate or booking availability
      ---
      duration_ms: 1.048543
      type: 'test'
      ...
    # Subtest: Repeated self-introductions removed, but direct identity answers remain
    ok 162 - Repeated self-introductions removed, but direct identity answers remain
      ---
      duration_ms: 1.167108
      type: 'test'
      ...
    # Subtest: Backend response uses fresh database records instead of model-generated card URLs
    ok 163 - Backend response uses fresh database records instead of model-generated card URLs
      ---
      duration_ms: 1.280167
      type: 'test'
      ...
    # Subtest: Frontend cards provide View Details, booking link and focused follow-up
    ok 164 - Frontend cards provide View Details, booking link and focused follow-up
      ---
      duration_ms: 1.150424
      type: 'test'
      ...
    # Subtest: Focused accommodation amenities use both Admin description and inclusions
    ok 165 - Focused accommodation amenities use both Admin description and inclusions
      ---
      duration_ms: 12.369883
      type: 'test'
      ...
    # Subtest: Simple amenity path does a read-only ID lookup without Gemini or booking writes
    ok 166 - Simple amenity path does a read-only ID lookup without Gemini or booking writes
      ---
      duration_ms: 0.960943
      type: 'test'
      ...
    # Subtest: Catalog Ask AI About This preserves the selected room while new searches clear it
    ok 167 - Catalog Ask AI About This preserves the selected room while new searches clear it
      ---
      duration_ms: 2.634573
      type: 'test'
      ...
    # Subtest: Voice control code remains out of scope for this text-behavior stage
    ok 168 - Voice control code remains out of scope for this text-behavior stage
      ---
      duration_ms: 1.107992
      type: 'test'
      ...
    # Subtest: AI focused-room overview matches selected room but not a different room or payment topic
    ok 169 - AI focused-room overview matches selected room but not a different room or payment topic
      ---
      duration_ms: 3.448488
      type: 'test'
      ...
    # Subtest: AI focused-room details are concise, from DB facts, and never invent a rate
    ok 170 - AI focused-room details are concise, from DB facts, and never invent a rate
      ---
      duration_ms: 17.649784
      type: 'test'
      ...
    # Subtest: AI selected-room overview is a read-only DB path before Gemini extraction
    ok 171 - AI selected-room overview is a read-only DB path before Gemini extraction
      ---
      duration_ms: 1.653149
      type: 'test'
      ...
    # Subtest: Single-feature aircon follow-up stays concise and never lists other amenities
    ok 172 - Single-feature aircon follow-up stays concise and never lists other amenities
      ---
      duration_ms: 0.377099
      type: 'test'
      ...
    # Subtest: Amenity route preserves single-topic DB response even when room ID is missing
    ok 173 - Amenity route preserves single-topic DB response even when room ID is missing
      ---
      duration_ms: 0.946032
      type: 'test'
      ...
    # Subtest: UI-26 Gemini is the default mic transcription without an input-mode dropdown
    ok 174 - UI-26 Gemini is the default mic transcription without an input-mode dropdown
      ---
      duration_ms: 0.392822
      type: 'test'
      ...
    # Subtest: UI-26 airy chatbot theme loads after Customer theme on both pages
    ok 175 - UI-26 airy chatbot theme loads after Customer theme on both pages
      ---
      duration_ms: 0.41842
      type: 'test'
      ...
    # Subtest: AI-LIVE-04 natural count intent handles Taglish, English and category questions
    ok 176 - AI-LIVE-04 natural count intent handles Taglish, English and category questions
      ---
      duration_ms: 4.875763
      type: 'test'
      ...
    # Subtest: AI-LIVE-04 inventory summaries distinguish Room category and unverified slots
    ok 177 - AI-LIVE-04 inventory summaries distinguish Room category and unverified slots
      ---
      duration_ms: 0.58085
      type: 'test'
      ...
    # Subtest: AI-LIVE-05 cheapest follow-up uses recent category without stale group filter
    ok 178 - AI-LIVE-05 cheapest follow-up uses recent category without stale group filter
      ---
      duration_ms: 3.858125
      type: 'test'
      ...
    # Subtest: UI-27 customer chatbot docks to lower-right and keeps a responsive branded header
    ok 179 - UI-27 customer chatbot docks to lower-right and keeps a responsive branded header
      ---
      duration_ms: 0.56664
      type: 'test'
      ...
    # Subtest: UI-27 starter chips are real message actions and never pollute restored chat history
    ok 180 - UI-27 starter chips are real message actions and never pollute restored chat history
      ---
      duration_ms: 0.644584
      type: 'test'
      ...
    # Subtest: UI-28 open voice settings remain compact while preserving voice controls and important errors
    ok 181 - UI-28 open voice settings remain compact while preserving voice controls and important errors
      ---
      duration_ms: 0.583664
      type: 'test'
      ...
    # Subtest: English offline payment answers use PayPal-only online downpayment
    ok 182 - English offline payment answers use PayPal-only online downpayment
      ---
      duration_ms: 1.662413
      type: 'test'
      ...
    # Subtest: Tagalog offline payment answers use PayPal-only online downpayment
    ok 183 - Tagalog offline payment answers use PayPal-only online downpayment
      ---
      duration_ms: 0.52656
      type: 'test'
      ...
    # Subtest: Taglish offline payment answers use PayPal-only online downpayment
    ok 184 - Taglish offline payment answers use PayPal-only online downpayment
      ---
      duration_ms: 0.302998
      type: 'test'
      ...
    # Subtest: English offline booking steps direct to secure Customer booking
    ok 185 - English offline booking steps direct to secure Customer booking
      ---
      duration_ms: 0.207367
      type: 'test'
      ...
    # Subtest: Tagalog offline booking steps direct to secure Customer booking
    ok 186 - Tagalog offline booking steps direct to secure Customer booking
      ---
      duration_ms: 0.147779
      type: 'test'
      ...
    # Subtest: Taglish offline booking steps direct to secure Customer booking
    ok 187 - Taglish offline booking steps direct to secure Customer booking
      ---
      duration_ms: 0.076743
      type: 'test'
      ...
    # Subtest: Offline booking instructions guide to fixed Day Tour or Night slots
    ok 188 - Offline booking instructions guide to fixed Day Tour or Night slots
      ---
      duration_ms: 0.227377
      type: 'test'
      ...
    # Subtest: Offline check-in FAQ does not invent a generic 2 PM/12 PM schedule
    ok 189 - Offline check-in FAQ does not invent a generic 2 PM/12 PM schedule
      ---
      duration_ms: 0.140458
      type: 'test'
      ...
    # Subtest: Fixed slot choice survives offline follow-up without inventing check-in hours
    ok 190 - Fixed slot choice survives offline follow-up without inventing check-in hours
      ---
      duration_ms: 5.402192
      type: 'test'
      ...
    # Subtest: AI customer headers show the full resort assistant brand
    ok 191 - AI customer headers show the full resort assistant brand
      ---
      duration_ms: 0.454222
      type: 'test'
      ...
    # Subtest: Gemini prompt names the correct resort and refuses free-form booking times
    ok 192 - Gemini prompt names the correct resort and refuses free-form booking times
      ---
      duration_ms: 1.003507
      type: 'test'
      ...
    # Subtest: Offline slot preference never appears as a confirmed custom-time window
    ok 193 - Offline slot preference never appears as a confirmed custom-time window
      ---
      duration_ms: 0.199976
      type: 'test'
      ...
    # Subtest: Offline assistant answers free parking for any vehicle without inventing entrance fees
    ok 194 - Offline assistant answers free parking for any vehicle without inventing entrance fees
      ---
      duration_ms: 1.189292
      type: 'test'
      ...
    # Subtest: Offline parking unknowns and unrelated room questions stay conservative
    ok 195 - Offline parking unknowns and unrelated room questions stay conservative
      ---
      duration_ms: 0.511308
      type: 'test'
      ...
    # Subtest: Offline location, hours, contacts and pool answers use published resort facts
    ok 196 - Offline location, hours, contacts and pool answers use published resort facts
      ---
      duration_ms: 0.93167
      type: 'test'
      ...
    # Subtest: Offline corkage is confirmed free for standalone and mixed guest questions
    ok 197 - Offline corkage is confirmed free for standalone and mixed guest questions
      ---
      duration_ms: 0.655311
      type: 'test'
      ...
    # Subtest: A spoken overnight amount + payment options query is not a room search
    ok 198 - A spoken overnight amount + payment options query is not a room search
      ---
      duration_ms: 4.36804
      type: 'test'
      ...
    # Subtest: General accommodation rate inquiries do not become room payment follow-ups
    ok 199 - General accommodation rate inquiries do not become room payment follow-ups
      ---
      duration_ms: 1.883901
      type: 'test'
      ...
    # Subtest: Focused Family Room B quote is DB-backed, payment method is explicit and no Nipa Hut appears
    ok 200 - Focused Family Room B quote is DB-backed, payment method is explicit and no Nipa Hut appears
      ---
      duration_ms: 15.910137
      type: 'test'
      ...
    # Subtest: Fresh exact room name overrides a previously selected Family Room B
    ok 201 - Fresh exact room name overrides a previously selected Family Room B
      ---
      duration_ms: 0.633729
      type: 'test'
      ...
    # Subtest: Recent named user question recovers focused Family Room B after earlier Nipa Hut suggestions
    ok 202 - Recent named user question recovers focused Family Room B after earlier Nipa Hut suggestions
      ---
      duration_ms: 0.199536
      type: 'test'
      ...
    # Subtest: Stale room ID or missing ID must never quote a different accommodation
    ok 203 - Stale room ID or missing ID must never quote a different accommodation
      ---
      duration_ms: 0.214147
      type: 'test'
      ...
    # Subtest: A pair of explicitly named rooms never silently quotes only one
    ok 204 - A pair of explicitly named rooms never silently quotes only one
      ---
      duration_ms: 0.176882
      type: 'test'
      ...
    # Subtest: Unknown, zero and invalid rates do not turn into zero-amount quotations
    ok 205 - Unknown, zero and invalid rates do not turn into zero-amount quotations
      ---
      duration_ms: 0.178855
      type: 'test'
      ...
    # Subtest: Extended/multiple nights are not priced as a single overnight stay
    ok 206 - Extended/multiple nights are not priced as a single overnight stay
      ---
      duration_ms: 0.34471
      type: 'test'
      ...
    # Subtest: Entrance-only or photo-only questions keep their existing specialized handling
    ok 207 - Entrance-only or photo-only questions keep their existing specialized handling
      ---
      duration_ms: 0.480632
      type: 'test'
      ...
    # Subtest: Backend answers payment questions before broad recommendation and with no card payload
    ok 208 - Backend answers payment questions before broad recommendation and with no card payload
      ---
      duration_ms: 0.751553
      type: 'test'
      ...
    # Subtest: Unavailable accommodation cannot be quoted as a payable booking
    ok 209 - Unavailable accommodation cannot be quoted as a payable booking
      ---
      duration_ms: 0.182651
      type: 'test'
      ...
    # Subtest: Estimated payment breakdown includes onsite accommodation balance separately from entrance
    ok 210 - Estimated payment breakdown includes onsite accommodation balance separately from entrance
      ---
      duration_ms: 1.027812
      type: 'test'
      ...
    # Subtest: Everyday Taglish payment wording keeps exact verified amounts without formal language
    ok 211 - Everyday Taglish payment wording keeps exact verified amounts without formal language
      ---
      duration_ms: 0.341315
      type: 'test'
      ...
    # Subtest: AI-37 generic personalized recommendations ask before showing cards
    ok 212 - AI-37 generic personalized recommendations ask before showing cards
      ---
      duration_ms: 3.055256
      type: 'test'
      ...
    # Subtest: AI-37 short natural guest-count answers work but other numbers are not invented
    ok 213 - AI-37 short natural guest-count answers work but other numbers are not invented
      ---
      duration_ms: 6.270709
      type: 'test'
      ...
    # Subtest: AI-37 pending follow-up requires the actual prior assistant guest-count question
    ok 214 - AI-37 pending follow-up requires the actual prior assistant guest-count question
      ---
      duration_ms: 1.704165
      type: 'test'
      ...
    # Subtest: AI-37 follow-up keeps explicit accommodation type through verified catalog selection
    ok 215 - AI-37 follow-up keeps explicit accommodation type through verified catalog selection
      ---
      duration_ms: 0.65511
      type: 'test'
      ...
    # Subtest: AI-38 natural 10-to-7 revisions are recognized without inventing other numbers
    ok 216 - AI-38 natural 10-to-7 revisions are recognized without inventing other numbers
      ---
      duration_ms: 1.366074
      type: 'test'
      ...
    # Subtest: AI-38 a guest-count correction requires an immediately previous resort recommendation
    ok 217 - AI-38 a guest-count correction requires an immediately previous resort recommendation
      ---
      duration_ms: 1.841708
      type: 'test'
      ...
    # Subtest: AI-38 the original requested category overrides the last suggested room
    ok 218 - AI-38 the original requested category overrides the last suggested room
      ---
      duration_ms: 0.277391
      type: 'test'
      ...
    # Subtest: AI-45 descriptive Filipino recommendations preserve written guest count
    ok 219 - AI-45 descriptive Filipino recommendations preserve written guest count
      ---
      duration_ms: 0.446562
      type: 'test'
      ...
    # Subtest: AI-45 2-to-7 corrections need immediately preceding verified preview
    ok 220 - AI-45 2-to-7 corrections need immediately preceding verified preview
      ---
      duration_ms: 0.916678
      type: 'test'
      ...
    # Subtest: Refund and cancellation/refund intents use local verified policy answers
    ok 221 - Refund and cancellation/refund intents use local verified policy answers
      ---
      duration_ms: 3.397873
      type: 'test'
      ...
    # Subtest: refund in english recommends the exact Home-page Facebook contact
    ok 222 - refund in english recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.616613
      type: 'test'
      ...
    # Subtest: refund in tagalog recommends the exact Home-page Facebook contact
    ok 223 - refund in tagalog recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.190413
      type: 'test'
      ...
    # Subtest: refund in taglish recommends the exact Home-page Facebook contact
    ok 224 - refund in taglish recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.211383
      type: 'test'
      ...
    # Subtest: refund in spanish recommends the exact Home-page Facebook contact
    ok 225 - refund in spanish recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.222309
      type: 'test'
      ...
    # Subtest: refund in mandarin recommends the exact Home-page Facebook contact
    ok 226 - refund in mandarin recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.252845
      type: 'test'
      ...
    # Subtest: cancellationRefund in english recommends the exact Home-page Facebook contact
    ok 227 - cancellationRefund in english recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.203241
      type: 'test'
      ...
    # Subtest: cancellationRefund in tagalog recommends the exact Home-page Facebook contact
    ok 228 - cancellationRefund in tagalog recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.138515
      type: 'test'
      ...
    # Subtest: cancellationRefund in taglish recommends the exact Home-page Facebook contact
    ok 229 - cancellationRefund in taglish recommends the exact Home-page Facebook contact
      ---
      duration_ms: 1.155591
      type: 'test'
      ...
    # Subtest: cancellationRefund in spanish recommends the exact Home-page Facebook contact
    ok 230 - cancellationRefund in spanish recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.403618
      type: 'test'
      ...
    # Subtest: cancellationRefund in mandarin recommends the exact Home-page Facebook contact
    ok 231 - cancellationRefund in mandarin recommends the exact Home-page Facebook contact
      ---
      duration_ms: 0.184523
      type: 'test'
      ...
    # Subtest: English offline refund help includes the same clickable Facebook contact
    ok 232 - English offline refund help includes the same clickable Facebook contact
      ---
      duration_ms: 0.722421
      type: 'test'
      ...
    # Subtest: Tagalog offline refund help includes the same clickable Facebook contact
    ok 233 - Tagalog offline refund help includes the same clickable Facebook contact
      ---
      duration_ms: 0.562703
      type: 'test'
      ...
    # Subtest: Taglish offline refund help includes the same clickable Facebook contact
    ok 234 - Taglish offline refund help includes the same clickable Facebook contact
      ---
      duration_ms: 0.332943
      type: 'test'
      ...
    # Subtest: AI source prompt includes official refund contact and no guarantee
    ok 235 - AI source prompt includes official refund contact and no guarantee
      ---
      duration_ms: 0.166918
      type: 'test'
      ...
    # Subtest: AI renderer escapes untrusted HTML and does not make arbitrary links
    ok 236 - AI renderer escapes untrusted HTML and does not make arbitrary links
      ---
      duration_ms: 0.151384
      type: 'test'
      ...
    # Subtest: Natural Filipino and Taglish schedule FAQ still gives exact category slots
    ok 237 - Natural Filipino and Taglish schedule FAQ still gives exact category slots
      ---
      duration_ms: 0.298802
      type: 'test'
      ...
    # Subtest: Fixed resort schedule FAQ avoids custom check-in hours
    ok 238 - Fixed resort schedule FAQ avoids custom check-in hours
      ---
      duration_ms: 1.597556
      type: 'test'
      ...
    # Subtest: Owner-confirmed free parking covers natural Taglish and English paraphrases
    ok 239 - Owner-confirmed free parking covers natural Taglish and English paraphrases
      ---
      duration_ms: 11.13922
      type: 'test'
      ...
    # Subtest: AI-LIVE-01 exact van and bus inquiry answers verified policy directly
    ok 240 - AI-LIVE-01 exact van and bus inquiry answers verified policy directly
      ---
      duration_ms: 1.040912
      type: 'test'
      ...
    # Subtest: Parking answer in Taglish is short, natural, and limited to confirmed policy
    ok 241 - Parking answer in Taglish is short, natural, and limited to confirmed policy
      ---
      duration_ms: 0.305102
      type: 'test'
      ...
    # Subtest: Unverified parking capacity, reservations and security never become confirmed
    ok 242 - Unverified parking capacity, reservations and security never become confirmed
      ---
      duration_ms: 0.237592
      type: 'test'
      ...
    # Subtest: Parking + entrance admission questions answer both fees separately
    ok 243 - Parking + entrance admission questions answer both fees separately
      ---
      duration_ms: 0.554542
      type: 'test'
      ...
    # Subtest: Mixed or room-specific inquiries do not produce an incomplete generic answer
    ok 244 - Mixed or room-specific inquiries do not produce an incomplete generic answer
      ---
      duration_ms: 0.277962
      type: 'test'
      ...
    # Subtest: Address, 24-hour opening, published contacts and pool fact are grounded
    ok 245 - Address, 24-hour opening, published contacts and pool fact are grounded
      ---
      duration_ms: 1.113299
      type: 'test'
      ...
    # Subtest: Pool admission and usage policy remain unconfirmed, not free by inference
    ok 246 - Pool admission and usage policy remain unconfirmed, not free by inference
      ---
      duration_ms: 0.342657
      type: 'test'
      ...
    # Subtest: Open-ended Gemini prompt always gets grounded resort facts and unknown-policy boundary
    ok 247 - Open-ended Gemini prompt always gets grounded resort facts and unknown-policy boundary
      ---
      duration_ms: 1.385743
      type: 'test'
      ...
    # Subtest: Confirmed Wi-Fi, pet and corkage rules stay accurate; unknown details stay qualified
    ok 248 - Confirmed Wi-Fi, pet and corkage rules stay accurate; unknown details stay qualified
      ---
      duration_ms: 4.067705
      type: 'test'
      ...
    # Subtest: Room-specific Wi-Fi inquiries stay on the data-aware AI path
    ok 249 - Room-specific Wi-Fi inquiries stay on the data-aware AI path
      ---
      duration_ms: 0.442856
      type: 'test'
      ...
    # Subtest: Non-inquiry statements and unrelated content cannot trigger a canned resort FAQ
    ok 250 - Non-inquiry statements and unrelated content cannot trigger a canned resort FAQ
      ---
      duration_ms: 0.16233
      type: 'test'
      ...
    # Subtest: AI-39 natural operating days/hours questions use a verified answer, no AI/DB guess
    ok 251 - AI-39 natural operating days/hours questions use a verified answer, no AI/DB guess
      ---
      duration_ms: 0.767737
      type: 'test'
      ...
    # Subtest: AI-39 special opening circumstances are qualified, not guaranteed
    ok 252 - AI-39 special opening circumstances are qualified, not guaranteed
      ---
      duration_ms: 0.235729
      type: 'test'
      ...
    # Subtest: AI-36 unrelated general-knowledge questions are blocked
    ok 253 - AI-36 unrelated general-knowledge questions are blocked
      ---
      duration_ms: 22.500229
      type: 'test'
      ...
    # Subtest: AI-36 saved accommodation and old chat history never unlock unrelated facts
    ok 254 - AI-36 saved accommodation and old chat history never unlock unrelated facts
      ---
      duration_ms: 0.404329
      type: 'test'
      ...
    # Subtest: AI-36 common Taglish, English, Spanish and Mandarin resort requests are allowed
    ok 255 - AI-36 common Taglish, English, Spanish and Mandarin resort requests are allowed
      ---
      duration_ms: 5.896395
      type: 'test'
      ...
    # Subtest: AI-36 natural followups work but fresh unknown ellipsis does not grant random knowledge
    ok 256 - AI-36 natural followups work but fresh unknown ellipsis does not grant random knowledge
      ---
      duration_ms: 0.844371
      type: 'test'
      ...
    # Subtest: AI-36 refusal is short, localized and does not include the trivia answer
    ok 257 - AI-36 refusal is short, localized and does not include the trivia answer
      ---
      duration_ms: 0.669492
      type: 'test'
      ...
    # Subtest: AI-36 explicit off-topic guard precedes semantic classification and catalog reads
    ok 258 - AI-36 explicit off-topic guard precedes semantic classification and catalog reads
      ---
      duration_ms: 2.021494
      type: 'test'
      ...
    # Subtest: AI-39 common opening-days phrasing is resort-relevant without previous chat
    ok 259 - AI-39 common opening-days phrasing is resort-relevant without previous chat
      ---
      duration_ms: 0.379863
      type: 'test'
      ...
    # Subtest: AI-39 opening-hours intent does not unlock unrelated or manipulative tasks
    ok 260 - AI-39 opening-hours intent does not unlock unrelated or manipulative tasks
      ---
      duration_ms: 0.270591
      type: 'test'
      ...
    # Subtest: AI-44 multilingual greetings and clear resort requests pass the scope gate
    ok 261 - AI-44 multilingual greetings and clear resort requests pass the scope gate
      ---
      duration_ms: 1.360245
      type: 'test'
      ...
    # Subtest: Exact user's payment question: same Day and Night rate doesn't need clarification
    ok 262 - Exact user's payment question: same Day and Night rate doesn't need clarification
      ---
      duration_ms: 22.971067
      type: 'test'
      ...
    # Subtest: An unspecified slot with different rates asks ONE necessary clarification
    ok 263 - An unspecified slot with different rates asks ONE necessary clarification
      ---
      duration_ms: 0.361235
      type: 'test'
      ...
    # Subtest: Explicit standard Night slot uses only its actual listed rate
    ok 264 - Explicit standard Night slot uses only its actual listed rate
      ---
      duration_ms: 0.718535
      type: 'test'
      ...
    # Subtest: Explicit extended or multi-day stay never uses a standard single-slot estimate
    ok 265 - Explicit extended or multi-day stay never uses a standard single-slot estimate
      ---
      duration_ms: 0.280756
      type: 'test'
      ...
    # Subtest: Missing/malformed rate or inactive room cannot receive guessed price
    ok 266 - Missing/malformed rate or inactive room cannot receive guessed price
      ---
      duration_ms: 0.277701
      type: 'test'
      ...
    # Subtest: Recognizes follow-up asking only where to pay
    ok 267 - Recognizes follow-up asking only where to pay
      ---
      duration_ms: 0.685916
      type: 'test'
      ...
    # Subtest: English, Bisaya, Spanish, Mandarin responses retain same verified amount
    ok 268 - English, Bisaya, Spanish, Mandarin responses retain same verified amount
      ---
      duration_ms: 0.744994
      type: 'test'
      ...
    # Subtest: Saved Night slot is respected if guest doesn't change it
    ok 269 - Saved Night slot is respected if guest doesn't change it
      ---
      duration_ms: 0.563736
      type: 'test'
      ...
    # Subtest: WAV audio is transcribed with Gemini but never stored
    ok 270 - WAV audio is transcribed with Gemini but never stored
      ---
