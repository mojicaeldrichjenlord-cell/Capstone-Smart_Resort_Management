// ============================================================
// ARVICSEASIDE ADMIN REPORTS SCRIPT
// Purpose:
// - Check admin/staff access
// - Load today-only reports by default
// - Load filtered reports only when admin/staff selects date range
// - Render monthly meeting-friendly cards and charts using Chart.js
// - Print reports
// - Works from frontend/adminHTML/admin-reports.html
// ============================================================

let allBookings = [];
// Paid charge aggregates are read independently of reservation creation dates.
let paidChargeRows = [];
let paidChargesLoaded = false;
let revisionAnalytics = null;
let bookingsLoaded = false;
let bookingStatusChart = null;
let bookingSourceChart = null;
let popularRoomsChart = null;
let salesByCategoryChart = null;
let guestsPerRoomChart = null;
let slotUsageChart = null;
let peakReservationDaysChart = null;
let guestVolumeTrendChart = null;
let monthlyCancellationChart = null;

let activeReportMode = "today";
let activeStartDate = "";
let activeEndDate = "";

// ============================================================
// SECTION 1: Chart colors
// Keeps report colors clean and readable.
// ============================================================

// Reports-20: muted, distinct chart colors. Status hues still differ for
// accessibility; categories no longer use the old rainbow-bright palette.
const REPORT_COLORS = {
  navy: "#0F172A",
  text: "#334155",
  muted: "#64748B",
  grid: "#E9EEF2",
  teal: "#0F766E",
  tealSoft: "#2B9A91",
  blue: "#577C99",
  blueSoft: "#8DAABD",
  green: "#3C8D76",
  greenSoft: "#8ABAA9",
  amber: "#B88F4E",
  amberSoft: "#D7BD8B",
  red: "#BB6F6F",
  redSoft: "#D6A3A3",
  gray: "#94A3B8",
  graySoft: "#CBD5E1",
  purple: "#8876A1",
  cyan: "#6C9EAD",
};

const STATUS_COLORS = {
  pending: REPORT_COLORS.amber,
  approved: REPORT_COLORS.green,
  rejected: REPORT_COLORS.red,
  cancelled: REPORT_COLORS.gray,
  completed: REPORT_COLORS.blue,
  no_show: REPORT_COLORS.purple,
};

// A small restrained series of colors reads clearly beside the teal KPI cards.
const MINIMAL_PALETTE = [
  REPORT_COLORS.tealSoft,
  REPORT_COLORS.blue,
  REPORT_COLORS.gray,
  REPORT_COLORS.cyan,
  REPORT_COLORS.purple,
];

// ============================================================
// SECTION 2: Chart.js default styling
// Makes charts consistent across reports.
// ============================================================

Chart.defaults.font.family = "Arial, system-ui, sans-serif";
Chart.defaults.color = REPORT_COLORS.text;
Chart.defaults.plugins.tooltip.backgroundColor = "#0F172A";
Chart.defaults.plugins.tooltip.titleColor = "#FFFFFF";
Chart.defaults.plugins.tooltip.bodyColor = "#E2E8F0";
Chart.defaults.plugins.tooltip.borderColor = "rgba(255,255,255,0.12)";
Chart.defaults.plugins.tooltip.borderWidth = 1;
Chart.defaults.plugins.tooltip.padding = 9;
Chart.defaults.plugins.tooltip.cornerRadius = 10;

// ============================================================
// SECTION 3: Page startup
// Checks access, sets events, and loads today report.
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  if (!checkAdminAccess()) return;
  setupLogout();
  setupReportEvents();
  setDateInputsToToday();
  loadTodayReports();
});

// ============================================================
// SECTION 4: Admin/staff access checker
// Allows admin and staff users.
// ============================================================

function checkAdminAccess() {
  let user = null;
  try {
    user = JSON.parse(localStorage.getItem("user") || "null");
  } catch (error) {
    console.error("Invalid stored account data:", error);
  }

  if (!user) {
    alert("Please login first.");
    window.location.href = "../authHTML/login.html";
    return false;
  }

  const role = String(user.role || "").trim().toLowerCase();
  if (role !== "admin") {
    const destinations = {
      customer: "../customerHTML/index.html",
      frontdesk: "../frontdeskHTML/frontdeskDashboard.html",
      staff: "../frontdeskHTML/frontdeskDashboard.html",
      manager: "../managerHTML/managerDashboard.html",
      housekeeping: "../housekeepingHTML/housekeepingDashboard.html",
    };
    alert("Access denied. Administrator account required.");
    window.location.href = destinations[role] || "../authHTML/login.html";
    return false;
  }

  return true;
}

// ============================================================
// SECTION 5: Logout
// Clears user and returns to login page.
// ============================================================

function setupLogout() {
  const logoutBtn = document.getElementById("logoutBtn");

  if (!logoutBtn) return;

  logoutBtn.addEventListener("click", (e) => {
    e.preventDefault();

    localStorage.removeItem("user");

    if (typeof showToast === "function") {
      showToast("Logged out successfully.", "success");
    } else {
      alert("Logged out successfully.");
    }

    setTimeout(() => {
      window.location.href = "../authHTML/login.html";
    }, 700);
  });
}

// ============================================================
// SECTION 6: Report button events
// Connects filter, reset, and print buttons.
// ============================================================

function setupReportEvents() {
  const applyBtn = document.getElementById("applyReportFilterBtn");
  const clearBtn = document.getElementById("clearReportFilterBtn");
  const printBtn = document.getElementById("printReportBtn");

  if (applyBtn) {
    applyBtn.addEventListener("click", applyReportFilters);
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      if(window.ArvicAdminLoading.isBusy("report-read"))return;
      setDateInputsToToday();
      loadTodayReports();
    });
  }

  if (printBtn) {
    printBtn.addEventListener("click", () => {
      if(window.ArvicAdminLoading.isBusy("report-read"))return;
      updatePrintReportMeta();
      // Prepare text tables for printing; chart canvases are screen-only.
      window.ArvicReportPresentation?.preparePrint();
      document.body.classList.add("printing-report");

      setTimeout(() => {
        window.print();

        setTimeout(() => {
          document.body.classList.remove("printing-report");
        }, 500);
      }, 250);
    });
  }
}

// ============================================================
// SECTION 7: Load reports from backend
// Default reads current date only. Filters read selected date range.
// ============================================================

// Display report data for the currently selected today-only view.
async function loadTodayReports() {
  if(window.ArvicAdminLoading.isBusy("report-read"))return;
  activeReportMode = "today";
  activeStartDate = getTodayDateString();
  activeEndDate = getTodayDateString();

  await fetchReports(`${API_BASE}/bookings?scope=today`);
}

// Build a custom date-range query and request matching reservation data.
async function loadFilteredReports(startDate, endDate) {
  if(window.ArvicAdminLoading.isBusy("report-read"))return;
  activeReportMode = "custom";
  activeStartDate = startDate;
  activeEndDate = endDate;

  const query = new URLSearchParams({
    startDate,
    endDate,
  });

  await fetchReports(`${API_BASE}/bookings?${query.toString()}`);
}

// Fetch reporting inputs using the signed Admin token, then refresh all report components.
// A failed request displays an error rather than outdated report figures.
async function fetchReports(url) {
  const loading=window.ArvicAdminLoading;
  const release=loading.begin("report-read",{button:document.getElementById("applyReportFilterBtn"),controls:loading.byIds(["reportStartDate","reportEndDate","clearReportFilterBtn","printReportBtn","reportAccommodationMetric","reportActivityMetric"]),status:document.getElementById("adminReportLoading"),label:"Loading Reports..."});
  if(!release)return;
  try {
    hideReportError();
    revisionAnalytics = null;
    bookingsLoaded = false;
    window.ArvicRevisionReports?.render(null);

    const adminToken = sessionStorage.getItem("adminToken");
    if (!adminToken) throw new Error("Admin session expired. Please log in again.");
    const response = await fetch(url, {
      headers: { Authorization: "Bearer " + adminToken },
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to load reports.");
    }

    allBookings = (Array.isArray(data) ? data : data.bookings || []).filter(booking => isDateWithinActiveRange(booking.created_at));
    bookingsLoaded = true;
    paidChargeRows = [];
    paidChargesLoaded = false;
    try {
      const chargeQuery = new URLSearchParams({ from: activeStartDate, to: activeEndDate });
      const chargeResponse = await fetch(
        `${API_BASE}/bookings/admin-report/paid-charges?${chargeQuery}`,
        { headers: { Authorization: "Bearer " + adminToken } },
      );
      const chargeData = await chargeResponse.json();
      if (!chargeResponse.ok || !Array.isArray(chargeData.charges)) {
        throw new Error(chargeData.message || "Paid charges could not be verified.");
      }
      // UI-34: Only these two PAID charge cards remain visible. Keep the
      // verified read-only charge rows, but do not depend on entrance refund
      // aggregates that are no longer displayed on this report.
      paidChargeRows = chargeData.charges;
      paidChargesLoaded = true;
    } catch (chargeError) {
      // Missing charge records must never turn into a fabricated 0 total.
      showReportError("Reservation statistics loaded, but paid charges are unavailable: " +
        chargeError.message);
    }
    try {
      const query = new URLSearchParams({ from: activeStartDate, to: activeEndDate });
      const revisionResponse = await fetch(`${API_BASE}/bookings/admin-report/revision-analytics?${query}`, {
        headers: { Authorization: "Bearer " + adminToken }, cache: "no-store",
      });
      const revision = await revisionResponse.json();
      if (!revisionResponse.ok || !revision.success) throw new Error(revision.message || "Revision analytics unavailable.");
      revisionAnalytics = revision;
    } catch (error) {
      revisionAnalytics = null;
      showReportError("Some financial or operational analytics are unavailable; no missing values are treated as zero.");
    }
    window.ArvicRevisionReports?.render(revisionAnalytics);
    if (!revisionAnalytics?.finance || !revisionAnalytics?.operations) {
      showReportError("Some report sections are unavailable. Review the unavailable labels before printing.");
    }
    renderReports(allBookings);
    updatePrintReportMeta();
  } catch (error) {
    console.error("fetchReports error:", error);

    showReportError(error.message || "Something went wrong while loading reports.");
    allBookings = [];
    bookingsLoaded = false;
    revisionAnalytics = null;
    window.ArvicRevisionReports?.render(null);
    paidChargeRows = [];
    paidChargesLoaded = false;
    renderReports([]);
    updatePrintReportMeta();
  } finally {release();}
}

// ============================================================
// SECTION 8: Apply report filters
// Uses backend date filtering instead of loading all records.
// ============================================================

// Normalize the start/end dates and stop requests with an invalid backwards date range.
function applyReportFilters() {
  if(window.ArvicAdminLoading.isBusy("report-read"))return;
  let startDate = document.getElementById("reportStartDate")?.value || "";
  let endDate = document.getElementById("reportEndDate")?.value || "";

  if (!startDate && !endDate) {
    setDateInputsToToday();
    loadTodayReports();
    return;
  }

  if (startDate && !endDate) {
    endDate = startDate;
    const endInput = document.getElementById("reportEndDate");
    if (endInput) endInput.value = endDate;
  }

  if (!startDate && endDate) {
    startDate = endDate;
    const startInput = document.getElementById("reportStartDate");
    if (startInput) startInput.value = startDate;
  }

  if (!Number.isFinite(Date.parse(startDate)) || !Number.isFinite(Date.parse(endDate)) || (Date.parse(endDate) - Date.parse(startDate))/86400000 + 1 > 366) {
    showReportError("Select a valid report range of 366 days or fewer.");
    return;
  }

  if (startDate > endDate) {
    showReportError("Start date cannot be later than end date.");
    return;
  }

  loadFilteredReports(startDate, endDate);
}

// ============================================================
// SECTION 9: Render all report sections
// Updates cards and charts.
// ============================================================

// Refresh the summary cards and each report chart using the same filtered booking list.
function renderReports(bookings) {
  updateStats(bookings);
  renderBookingStatusChart(bookings);
  renderBookingSourceChart(bookings);
  renderPopularRoomsChart(bookings);
  renderSalesByCategoryChart(bookings);
  renderGuestsPerRoomChart(bookings);
  renderSlotUsageChart(bookings);
  renderPeakReservationDaysChart(bookings);
  renderGuestVolumeTrendChart(bookings);
  renderMonthlyCancellationChart(bookings);

  if (salesByCategoryChart) salesByCategoryChart.rev04Unavailable = !revisionAnalytics?.finance;
  // Reports-20: read the just-rendered charts to produce compact empty states
  // and printer-friendly data tables. This never recalculates report totals.
  window.ArvicReportPresentation?.update(bookings, {
    bookingStatusChart,
    bookingSourceChart,
    popularRoomsChart,
    salesByCategoryChart,
    guestsPerRoomChart,
    slotUsageChart,
    peakReservationDaysChart,
    guestVolumeTrendChart,
    monthlyCancellationChart,
  });
  const estimateState=document.getElementById("rev04EstimateState");
  if(estimateState) {
    estimateState.hidden=!!revisionAnalytics?.finance;
    estimateState.textContent=revisionAnalytics?.finance?"":"Collection estimate unavailable.";
    const box=estimateState.closest(".chart-box");
    if(!revisionAnalytics?.finance&&box) {
      const empty=box.querySelector(".chart-empty-state");
      if(empty)empty.hidden=true;
    }
  }
  if (!bookingsLoaded) {
    const empty=document.getElementById("reportEmptyOverview");
    if(empty){empty.hidden=false;empty.textContent="Reservation data unavailable. Retry the report.";}
  }

}

// ============================================================
// SECTION 10: Update stat cards
// Counts reservations, guests, source, status, and collected money.
// ============================================================

function updateStats(bookings) {
  const totalBookings = bookings.length;

  const totalGuests = bookings.reduce((sum, booking) => {
    return sum + Number(booking.booked_guests ?? booking.guest_count ?? 0);
  }, 0);

  const onlineBookings = bookings.filter((booking) => {
    return String(booking.booking_source || "").toLowerCase() === "online";
  }).length;

  const manualBookings = bookings.filter((booking) => {
    return String(booking.booking_source || "").toLowerCase() === "manual";
  }).length;

  const approvedBookings = bookings.filter((booking) => {
    const status = String(booking.status || "").toLowerCase();
    return status === "approved";
  }).length;

  const completedBookings = bookings.filter((booking) => {
    const status = String(booking.status || "").toLowerCase();
    return status === "completed";
  }).length;

  const moneyCollected = revisionAnalytics?.finance?.snapshot?.amount;

  setText("totalBookingsCount", totalBookings);
  setText("totalGuestsCount", totalGuests);
  setText("onlineBookingsCount", onlineBookings);
  setText("manualBookingsCount", manualBookings);
  setText("approvedBookingsCount", approvedBookings);
  setText("completedBookingsCount", completedBookings);
  setText("totalRevenueAmount", moneyCollected == null ? "Unavailable" : `₱${formatMoney(moneyCollected)}`);
  if (!bookingsLoaded) for (const id of ["totalBookingsCount","totalGuestsCount","onlineBookingsCount","manualBookingsCount","approvedBookingsCount","completedBookingsCount"]) setText(id,"Unavailable");

  if (paidChargesLoaded) {
    const summary = summarizePaidAdditionalCharges(bookings, paidChargeRows);
    setText("paidBookingChargesAmount", `₱${formatMoney(summary.totalPaid)}`);
    setText("paidBedOverlapAmount", moneyCollected == null || !bookingsLoaded ? "Unavailable" : `₱${formatMoney(summary.alreadyCountedBed)}`);
    const byType = new Map();
    for (const row of paidChargeRows) byType.set(row.charge_name, (byType.get(row.charge_name)||0) + Number(row.amount||0));
    window.ArvicRevisionReports?.draw("rev04ChargesChart", [...byType], value => `₱${formatMoney(value)}`);
  } else {
    // Do not display a combined estimate without the verified charge read.
    setText("paidBookingChargesAmount", "Unavailable");
    setText("paidBedOverlapAmount", "Unavailable");
    window.ArvicRevisionReports?.draw("rev04ChargesChart", null);
  }
}

// ============================================================
// SECTION 11: Chart - Reservations by status
// ============================================================

function renderBookingStatusChart(bookings) {
  const counts = {
    pending: 0, approved: 0, completed: 0, cancelled: 0, rejected: 0, no_show: 0, other: 0,
  };

  bookings.forEach((booking) => {
    const status = String(booking.status || "").toLowerCase();

    if (Object.prototype.hasOwnProperty.call(counts, status)) {
      counts[status]++;
    } else counts.other++;
  });

  const canvas = document.getElementById("bookingStatusChart");
  if (!canvas) return;

  if (bookingStatusChart) {
    bookingStatusChart.destroy();
  }

  bookingStatusChart = new Chart(canvas, {
    type: "doughnut",
    data: {
      labels: ["Pending", "Approved", "Completed", "Cancelled", "Rejected", "No-show", "Other"],
      datasets: [{
          label: "Reservations",
          data: Object.values(counts),
          backgroundColor: [STATUS_COLORS.pending, STATUS_COLORS.approved, STATUS_COLORS.completed, STATUS_COLORS.cancelled, STATUS_COLORS.rejected, STATUS_COLORS.no_show, REPORT_COLORS.graySoft],
          borderWidth: 0,
          hoverOffset: 5,
        },
      ],
    },
    options: getDoughnutChartOptions("count"),
    plugins: [reportDonutCenter],
  });
}

// ============================================================
// SECTION 12: Chart - Online vs walk-in/manual
// ============================================================

function renderBookingSourceChart(bookings) {
  const sourceCounts = {
    Online: 0,
    Manual: 0,
    Other: 0,
  };

  bookings.forEach((booking) => {
    const source = String(booking.booking_source || "").toLowerCase();

    if (source === "manual") {
      sourceCounts.Manual += 1;
    } else if (source === "online") {
      sourceCounts.Online += 1;
    } else sourceCounts.Other += 1;
  });

  const canvas = document.getElementById("bookingSourceChart");
  if (!canvas) return;

  if (bookingSourceChart) {
    bookingSourceChart.destroy();
  }

  bookingSourceChart = new Chart(canvas, {
    type: "doughnut",
    data: {
      labels: ["Online", "Walk-in / Manual", "Other"],
      datasets: [
        {
          data: [sourceCounts.Online, sourceCounts.Manual, sourceCounts.Other],
          backgroundColor: [REPORT_COLORS.blue, REPORT_COLORS.tealSoft, REPORT_COLORS.gray],
          borderWidth: 0,
          hoverOffset: 5,
        },
      ],
    },
    options: getDoughnutChartOptions("count"),
    plugins: [reportDonutCenter],
  });
}

// ============================================================
// SECTION 13: Chart - Most booked accommodations
// ============================================================

function renderPopularRoomsChart(bookings) {
  const itemCounts = Object.create(null);
  bookings.filter(isDemandBooking).forEach(booking => {
    for (const item of booking.items || []) {
      const name = item.accommodation_name || "Unknown accommodation";
      itemCounts[name] = (itemCounts[name] || 0) + 1;
    }
  });

  const sortedItems = Object.entries(itemCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);

  const canvas = document.getElementById("popularRoomsChart");
  if (!canvas) return;

  if (popularRoomsChart) {
    popularRoomsChart.destroy();
  }

  const labels = sortedItems.length
    ? sortedItems.map((item) => item[0])
    : ["No data"];

  const values = sortedItems.length ? sortedItems.map((item) => item[1]) : [0];

  popularRoomsChart = new Chart(canvas, {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Reservations",
          data: values,
          backgroundColor: labels.map(
            (_, index) => MINIMAL_PALETTE[index % MINIMAL_PALETTE.length],
          ),
          borderRadius: 10,
          borderSkipped: false,
          maxBarThickness: 28,
        },
      ],
    },
    options: {
      ...getBarChartOptions(),
      indexAxis: "y",
      scales: {
        x: {
          beginAtZero: true,
          grid: getGridStyle(),
          // Reservation counts are whole numbers; avoid 0.2 / 0.4 ticks.
          ticks: {
            ...getTickStyle(),
            precision: 0,
            stepSize: 1,
            maxTicksLimit: 8,
          },
        },
        y: {
          grid: {
            display: false,
          },
          ticks: {
            color: REPORT_COLORS.text,
            font: {
              size: 11,
              weight: "600",
            },
          },
        },
      },
    },
  });
}

// ============================================================
// SECTION 14: Chart - Monthly sales by accommodation category
// Replaces the old Payment Method Summary.
// ============================================================

// Group the report's calculated collection estimates by accommodation category.
// This chart is not a substitute for a transaction-ledger reconciliation.
function renderSalesByCategoryChart(bookings) {
  const categories = revisionAnalytics?.finance?.snapshot?.categories || [];
  const finalLabels = categories.length ? categories.map(c=>c.label) : ["No data"];
  const values = categories.length ? categories.map(c=>Number(c.amount)) : [0];

  const canvas = document.getElementById("salesByCategoryChart");
  if (!canvas) return;

  if (salesByCategoryChart) {
    salesByCategoryChart.destroy();
  }

  salesByCategoryChart = new Chart(canvas, {
    type: "doughnut",
    data: {
      labels: finalLabels,
      datasets: [
        {
          label: "Sales Value",
          data: values,
          backgroundColor: finalLabels.map((_,i)=>MINIMAL_PALETTE[i%MINIMAL_PALETTE.length]),
          borderWidth: 0,
          hoverOffset: 5,
        },
      ],
    },
    options: getDoughnutChartOptions("money"),
    plugins: [reportDonutCenter],
  });
}

// ============================================================
// SECTION 15: Chart - Guests per accommodation
// ============================================================

function renderGuestsPerRoomChart(bookings) {
  const guestTotals = Object.create(null);

  bookings.filter(isDemandBooking).forEach((booking) => {
    const roomName = (booking.items || []).length > 1 ? "Mixed-accommodation bookings" : booking.items?.[0]?.accommodation_name || "Unknown accommodation";

    guestTotals[roomName] =
      (guestTotals[roomName] || 0) +
      Number(booking.booked_guests ?? booking.guest_count ?? 0);
  });

  const entries = Object.entries(guestTotals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  const canvas = document.getElementById("guestsPerRoomChart");
  if (!canvas) return;

  if (guestsPerRoomChart) {
    guestsPerRoomChart.destroy();
  }

  const labels = entries.length ? entries.map((item) => item[0]) : ["No data"];
  const values = entries.length ? entries.map((item) => item[1]) : [0];

  guestsPerRoomChart = new Chart(canvas, {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Guests",
          data: values,
          backgroundColor: REPORT_COLORS.tealSoft,
          borderRadius: 12,
          borderSkipped: false,
          maxBarThickness: 36,
        },
      ],
    },
    options: getBarChartOptions(),
  });
}

// ============================================================
// SECTION 16: Chart - Slot usage
// ============================================================

function renderSlotUsageChart(bookings) {
  const slotCounts = {
    "Day Tour": 0,
    Overnight: 0,
    "22/23 Hours": 0,
    Other: 0,
  };

  bookings.filter(isDemandBooking).forEach(booking => {
    for (const item of booking.items || []) {
    // Prefer the stable slot type; a display label may contain both
    // "Day" or "Night" and "Extended". Extended must win over either.
    const label = String(item.slot_type || item.slot_label || "").toLowerCase();
    if (label.includes("extended") || label.includes("hour") ||
        /(?:^|[^0-9])(?:22|23)(?:[^0-9]|$)/.test(label)) {
      slotCounts["22/23 Hours"] += 1;
    } else if (label.includes("day")) {
      slotCounts["Day Tour"] += 1;
    } else if (label.includes("overnight") || label.includes("night")) {
      slotCounts.Overnight += 1;
    } else {
      slotCounts.Other += 1;
    }
    }
  });

  const labels = Object.keys(slotCounts).filter((label) => slotCounts[label] > 0);
  const finalLabels = labels.length ? labels : ["No data"];
  const values = labels.length ? labels.map((label) => slotCounts[label]) : [0];

  const canvas = document.getElementById("slotUsageChart");
  if (!canvas) return;

  if (slotUsageChart) {
    slotUsageChart.destroy();
  }

  slotUsageChart = new Chart(canvas, {
    type: "doughnut",
    data: {
      labels: finalLabels,
      datasets: [
        {
          label: "Slot Usage",
          data: values,
          backgroundColor: finalLabels.map(
            (_, index) => MINIMAL_PALETTE[index % MINIMAL_PALETTE.length],
          ),
          borderWidth: 0,
          hoverOffset: 5,
        },
      ],
    },
    options: getDoughnutChartOptions("count"),
    plugins: [reportDonutCenter],
  });
}

// ============================================================
// SECTION 17: Chart - Peak reservation days
// Useful for staffing and promotion planning.
// ============================================================

function renderPeakReservationDaysChart(bookings) {
  const dayCounts = {
    Sunday: 0,
    Monday: 0,
    Tuesday: 0,
    Wednesday: 0,
    Thursday: 0,
    Friday: 0,
    Saturday: 0,
  };

  bookings.forEach((booking) => {
    const date = getBookingActivityDate(booking);
    if (!date) return;

    const dayName = date.toLocaleDateString("en-US", { weekday: "long", timeZone:"UTC" });
    dayCounts[dayName] = (dayCounts[dayName] || 0) + 1;
  });

  const labels = Object.keys(dayCounts);
  const values = labels.map((label) => dayCounts[label]);

  const canvas = document.getElementById("peakReservationDaysChart");
  if (!canvas) return;

  if (peakReservationDaysChart) {
    peakReservationDaysChart.destroy();
  }

  peakReservationDaysChart = new Chart(canvas, {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Reservations",
          data: values,
          backgroundColor: REPORT_COLORS.blueSoft,
          borderRadius: 12,
          borderSkipped: false,
          maxBarThickness: 38,
        },
      ],
    },
    options: getBarChartOptions(),
  });
}

// ============================================================
// SECTION 18: Chart - Guest volume trend
// Daily for short ranges, weekly for longer ranges.
// ============================================================

function renderGuestVolumeTrendChart(bookings) {
  const trendTotals = {};

  bookings.forEach((booking) => {
    const date = getBookingActivityDate(booking);
    if (!date) return;

    const key = getTrendLabel(date);
    trendTotals[key] =
      (trendTotals[key] || 0) + Number(booking.booked_guests ?? booking.guest_count ?? 0);
  });

  const entries = Object.entries(trendTotals).sort((a, b) => {
    return a[0].localeCompare(b[0]);
  });

  const labels = entries.length ? entries.map((entry) => entry[0]) : ["No data"];
  const values = entries.length ? entries.map((entry) => entry[1]) : [0];

  const canvas = document.getElementById("guestVolumeTrendChart");
  if (!canvas) return;

  if (guestVolumeTrendChart) {
    guestVolumeTrendChart.destroy();
  }

  guestVolumeTrendChart = new Chart(canvas, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: "Guests",
          data: values,
          borderColor: REPORT_COLORS.teal,
          backgroundColor: "rgba(20, 184, 166, 0.14)",
          fill: true,
          tension: 0.35,
          pointRadius: 4,
          pointHoverRadius: 6,
        },
      ],
    },
    options: getLineChartOptions(),
  });
}

// ============================================================
// SECTION 19: Chart - Monthly cancellation summary
// Focuses on meeting-level success vs cancellation data.
// ============================================================

function renderMonthlyCancellationChart(bookings) {
  const counts = {
    Successful: 0,
    Cancelled: 0,
    "No-Show": 0,
  };

  bookings.forEach((booking) => {
    const status = String(booking.status || "").toLowerCase();

    if (status === "approved" || status === "completed") {
      counts.Successful += 1;
    } else if (status === "cancelled") {
      counts.Cancelled += 1;
    } else if (status === "no_show") {
      counts["No-Show"] += 1;
    }
  });

  const labels = Object.keys(counts).filter((label) => counts[label] > 0);
  const finalLabels = labels.length ? labels : ["No data"];
  const values = labels.length ? labels.map((label) => counts[label]) : [0];

  const canvas = document.getElementById("monthlyCancellationChart");
  if (!canvas) return;

  if (monthlyCancellationChart) {
    monthlyCancellationChart.destroy();
  }

  monthlyCancellationChart = new Chart(canvas, {
    type: "doughnut",
    data: {
      labels: finalLabels,
      datasets: [
        {
          data: values,
          backgroundColor: finalLabels.map((label) => {
            if (label === "Successful") return REPORT_COLORS.green;
            if (label === "Cancelled") return REPORT_COLORS.gray;
            if (label === "No-Show") return REPORT_COLORS.purple;
            return REPORT_COLORS.blue;
          }),
          borderWidth: 0,
          hoverOffset: 5,
        },
      ],
    },
    options: getDoughnutChartOptions("count"),
    plugins: [reportDonutCenter],
  });
}

// ============================================================
// SECTION 20: Chart option helpers
// Shared chart configurations.
// ============================================================

function getBarChartOptions() {
  return {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 450,
    },
    layout: {
      padding: {
        top: 6,
        right: 8,
        bottom: 4,
        left: 4,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: getTickStyle(),
      },
      y: {
        beginAtZero: true,
        grid: getGridStyle(),
        ticks: {
          ...getTickStyle(),
          precision: 0,
        },
      },
    },
    plugins: {
      legend: {
        // Each bar is already identified by an axis label. A single-color
        // legend is misleading when individual statuses use different colors.
        display: false,
        position: "bottom",
        labels: getLegendStyle(),
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            const label = context.dataset.label || "Value";
            return `${label}: ${
              context.parsed.y ?? context.parsed.x ?? context.raw
            }`;
          },
        },
      },
    },
  };
}

function getMoneyBarChartOptions() {
  return {
    ...getBarChartOptions(),
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: getTickStyle(),
      },
      y: {
        beginAtZero: true,
        grid: getGridStyle(),
        ticks: {
          ...getTickStyle(),
          callback: (value) => `₱${formatMoney(value)}`,
        },
      },
    },
    plugins: {
      ...getBarChartOptions().plugins,
      tooltip: {
        callbacks: {
          label: (context) => {
            return `${context.dataset.label || "Amount"}: ₱${formatMoney(
              context.parsed.y ?? context.raw,
            )}`;
          },
        },
      },
    },
  };
}

function getLineChartOptions() {
  return {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 450,
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: getTickStyle(),
      },
      y: {
        beginAtZero: true,
        grid: getGridStyle(),
        ticks: {
          ...getTickStyle(),
          precision: 0,
        },
      },
    },
    plugins: {
      legend: {
        display: true,
        position: "bottom",
        labels: getLegendStyle(),
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            return `Guests: ${context.parsed.y ?? context.raw}`;
          },
        },
      },
    },
  };
}

// UI-145: one center total and readable HTML legend from the same dataset.
// The legend is intentionally not a toggle, so the denominator never changes.
function donutTotal(values){
  return values.reduce((sum,value)=>sum+(Number.isFinite(Number(value))&&Number(value)>0?Number(value):0),0);
}
function donutValue(value,kind){
  return kind==="money"?"₱"+Number(value).toLocaleString("en-PH",{minimumFractionDigits:2,maximumFractionDigits:2}):Number(value).toLocaleString("en-PH");
}
const reportDonutCenter={
  id:"arvicReportDonutCenter",
  afterDraw(chart){
    const dataset=chart.data.datasets[0];
    const total=donutTotal(dataset.data);
    const meta=chart.getDatasetMeta(0);
    const arc=meta.data[0];
    if(!arc||!Number.isFinite(arc.x)||!Number.isFinite(arc.y)||!arc.innerRadius)return;
    const kind=chart.options.plugins.arvicReportDonutCenter?.kind||"count";
    const ctx=chart.ctx;
    const color=getComputedStyle(chart.canvas).getPropertyValue("--report-donut-ink").trim()||"#334155";
    const label=getComputedStyle(chart.canvas).getPropertyValue("--report-donut-muted").trim()||"#64748b";
    const text=donutValue(total,kind);
    let size=Math.min(24,Math.max(12,arc.innerRadius*.46));
    ctx.save();ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.font="700 "+size+"px Arial, sans-serif";
    while(size>8&&ctx.measureText(text).width>arc.innerRadius*1.7){size--;ctx.font="700 "+size+"px Arial, sans-serif";}
    ctx.fillStyle=color;ctx.fillText(text,arc.x,arc.y-6,arc.innerRadius*1.7);
    ctx.font="600 10px Arial, sans-serif";ctx.fillStyle=label;
    ctx.fillText(kind==="money"?"Estimated total":"Total shown",arc.x,arc.y+14,arc.innerRadius*1.7);
    ctx.restore();
  }
};
function getDoughnutChartOptions(kind="count") {
  return {
    responsive:true,maintainAspectRatio:false,cutout:"70%",
    animation:{duration:window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches?0:250},
    layout:{padding:8},
    plugins:{
      arvicReportDonutCenter:{kind},
      legend:{display:false},
      tooltip:{callbacks:{label:context=>{
        const total=donutTotal(context.dataset.data),value=Number(context.raw||0);
        const percent=total?((value/total)*100).toFixed(1):"0.0";
        return context.label+": "+donutValue(value,kind)+" ("+percent+"%)";
      }}}
    }
  };
}

function getLegendStyle() {
  return {
    usePointStyle: true,
    pointStyle: "circle",
    boxWidth: 8,
    boxHeight: 8,
    padding: 10,
    color: REPORT_COLORS.text,
    font: {
      size: 10,
      weight: "700",
    },
  };
}

function getTickStyle() {
  return {
    color: REPORT_COLORS.muted,
    font: {
      size: 10,
      weight: "600",
    },
  };
}

function getGridStyle() {
  return {
    color: REPORT_COLORS.grid,
    drawBorder: false,
    lineWidth: 1,
  };
}

// ============================================================
// SECTION 21: Print report meta
// Updates generated date and selected date range before printing.
// ============================================================

function updatePrintReportMeta() {
  const generatedEl = document.getElementById("printReportDate");
  const rangeEl = document.getElementById("printReportRange");

  const now = new Date();

  const generatedText = now.toLocaleString("en-PH", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  let rangeText = "Date Range: Today";

  if (activeReportMode === "custom" && activeStartDate && activeEndDate) {
    rangeText = `Date Range: ${formatReadableDate(
      activeStartDate,
    )} to ${formatReadableDate(activeEndDate)}`;
  } else if (activeStartDate && activeEndDate && activeStartDate === activeEndDate) {
    rangeText = `Date Range: ${formatReadableDate(activeStartDate)}`;
  }

  if (generatedEl) {
    generatedEl.textContent = `Generated: ${generatedText}`;
  }

  if (rangeEl) {
    rangeEl.textContent = rangeText;
  }
}

function formatReadableDate(value) {
  if (!value) return "-";

  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString("en-PH", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// ============================================================
// SECTION 22: Report date helpers
// ============================================================

function getTodayDateString() {
  const now = new Date();
  const philippinesTime = new Date(
    now.toLocaleString("en-US", { timeZone: "Asia/Manila" }),
  );

  const year = philippinesTime.getFullYear();
  const month = String(philippinesTime.getMonth() + 1).padStart(2, "0");
  const day = String(philippinesTime.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function setDateInputsToToday() {
  const today = getTodayDateString();
  const startInput = document.getElementById("reportStartDate");
  const endInput = document.getElementById("reportEndDate");

  if (startInput) startInput.value = today;
  if (endInput) endInput.value = today;
}

function getBookingActivityDate(booking) {
  const day = manilaReportDay(booking.created_at);
  return day ? new Date(day + "T00:00:00Z") : null;
}
function getTrendLabel(date) {
  return date ? date.toISOString().slice(0,10) : "No date";
}
function isDemandBooking(booking) {
  return !["cancelled","rejected"].includes(String(booking.status || "").toLowerCase());
}

// ============================================================
// SECTION 23: Accommodation helpers
// ============================================================

// ============================================================
// SECTION 24: Revenue helpers
// Creation-date cohort helpers; actual provider captures and snapshot
// collections are calculated independently by the signed Admin endpoint.
// ============================================================

function manilaReportDay(value) {
  if (!value) return "";
  const text=String(value);
  const normalized=/^\d{4}-\d{2}-\d{2}$/.test(text)?text+"T00:00:00Z":text.replace(" ","T");
  const date=new Date(/(?:Z|[+-]\d{2}:\d{2})$/i.test(normalized)?normalized:normalized+"Z");
  if (!Number.isFinite(+date))return "";
  return new Date(+date+8*3600000).toISOString().slice(0,10);
}
function isDateWithinActiveRange(value) {
  const day=manilaReportDay(value);
  return !!day && day>=activeStartDate && day<=activeEndDate;
}
function isExtraBedPaid(booking) {
  return Number(booking.extra_bed_paid || 0) === 1 || String(booking.extra_bed_paid || "").toLowerCase() === "true";
}

// Compare paid additional charges with the legacy extra-bed field.
// Deduct an overlap ONLY for the same booking and the same report period.
function summarizePaidAdditionalCharges(bookings, rows) {
  const byId = new Map(bookings.map(booking => [Number(booking.id), booking]));
  const bedsById = new Map();
  let totalPaid = 0;
  for (const row of rows) {
    const amount = Number(row.amount);
    if (!Number.isFinite(amount) || amount <= 0) continue;
    totalPaid += amount;
    const type = String(row.charge_name || "").trim().toLowerCase();
    if (type === "extra bed charge" || type === "extra bed") {
      const id = Number(row.booking_id);
      bedsById.set(id, (bedsById.get(id) || 0) + amount);
    }
  }
  let alreadyCountedBed = 0;
  for (const [id, amount] of bedsById) {
    const booking = byId.get(id);
    if (!booking || !isExtraBedPaid(booking) || Number(booking.online_demo_capture)===1 || String(booking.note||"").includes("[PAYPAL DEMO]")) continue;
    alreadyCountedBed += Math.min(amount, Math.max(0, Number(booking.extra_bed_fee || 0)));
  }
  return { totalPaid, alreadyCountedBed };
}

// ============================================================
// SECTION 25: UI helpers
// Handles error text and common formatting.
// ============================================================

function showReportError(message) {
  const errorEl = document.getElementById("reportErrorMessage");
  if (!errorEl) return;

  errorEl.textContent = message;
  errorEl.style.display = "block";
}

function hideReportError() {
  const errorEl = document.getElementById("reportErrorMessage");
  if (!errorEl) return;

  errorEl.textContent = "";
  errorEl.style.display = "none";
}

function setText(id, value) {
  const el = document.getElementById(id);

  if (el) {
    el.textContent = value;
  }
}

function formatMoney(value) {
  return Number(value || 0).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
