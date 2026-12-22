// ============================================================
// ARVICSEASIDE FRONT DESK GUEST MANAGEMENT
// File: frontend/frontdeskJS/frontdeskGuests.js
//
// STEP 3F-A:
// - Front Desk role guard
// - Load active reservation records
// - Identify Ready Today / Inside / Needs Payment / Upcoming
// - Search/filter guest arrivals
// - Check In / Allow Entry without auto-collecting accommodation balance
//
// STEP 3F-B1:
// - Guest Adjustment for checked-in guests
// - Preserve original booked guest count
// - Save verified actual onsite guest count
// - Preserve already-paid Extra Guest Charge history
// - Create/update only the additional unpaid difference
//
// STEP 3F-B2:
// - Entrance Fee Adjustment for checked-in guests
// - Senior Citizen fixed special entrance rate
// - PWD fixed special entrance rate
// - Kid fixed special entrance rate
// - Multiple adjustment types in one reservation
// - Accommodation free entrance inclusions applied first
// - Uses verified actual guest count
// - Shows gross, deductions, final fee, remaining, and overpayment
//
// STEP 3F-F:
// - Add Accommodation and Extend Stay buttons for checked-in guests
// - Detailed stay modals are handled by frontdeskStay.js
// - New accommodation/extension amounts remain unpaid until later collection
//
// Existing backend used:
// GET /api/bookings?scope=all
// PUT /api/bookings/:id/check-in
// PUT /api/admin/bookings/:id/guest-adjustment
// GET /api/bookings/:id/charges
// GET /api/bookings/:id/discounts
// PUT /api/bookings/:id/discounts
// DELETE /api/bookings/:id/discounts
// ============================================================

// Entrance adjustments and charge history require an authenticated Front Desk session.
function requireFrontDeskFinancialAuthorization() {
  const token = sessionStorage.getItem("frontDeskToken");
  if (!token) {
    throw new Error("Front Desk session is missing. Please log in again.");
  }
  return `Bearer ${token}`;
}

let allGuestBookings = [];

// ============================================================
// STEP 3F-B1 STATE
// ============================================================

let selectedGuestAdjustmentBookingId = null;

let guestAdjustmentPaidExtraGuestTotal = 0;
// Require a verified paid-charge summary before submitting.
let guestAdjustmentChargesLoaded = false;
let guestAdjustmentLoadGeneration = 0;

// ============================================================
// STEP 3F-B2 STATE
// ============================================================

let selectedEntranceAdjustmentBookingId = null;

let currentEntranceAdjustmentMeta = {
  entrance_type: "pool_beach",
  has_overnight_style: false,
  entrance_rate_per_pax: 0,
  adult_entrance_rate_per_pax: 0,
  entrance_discount_policy: null,
  special_entrance_rate_per_pax: 0,
  special_rate_adjustment_per_pax: 0,
  senior_pwd_discount_rate: 0.2,
  total_saved_special_rate_pax: 0,
  special_rate_adjustment_invalid: false,
  excess_special_rate_pax: 0,
  entrance_reconciliation_required: false,
  booked_guest_count: 0,
  actual_guest_count: 1,
  included_free_entrance_pax: 0,
  chargeable_entrance_guests: 0,
  gross_entrance_fee: 0,
  total_entrance_deduction: 0,
  final_entrance_fee: 0,
  entrance_fee_collected: 0,
  entrance_fee_collected_gross: 0,
  entrance_fee_reconciled_out: 0,
  entrance_reconciliation_excess: 0,
  entrance_fee_remaining: 0,
  entrance_fee_overpaid: 0,
};

// ============================================================
// SECTION 1: STARTUP
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  const user = getLoggedInUser();

  if (!user) {
    window.location.href = "../authHTML/login.html";
    return;
  }

  const role = normalizeRole(user.role);

  if (role !== "frontdesk") {
    redirectByRole(role);
    return;
  }

  setupGuestEvents();
  loadGuestBookings();
});

// ============================================================
// SECTION 2: ROLE HELPERS
// ============================================================

function getLoggedInUser() {
  try {
    return JSON.parse(
      localStorage.getItem("user") ||
        "null",
    );
  } catch {
    return null;
  }
}

function normalizeRole(role) {
  const value = String(role || "")
    .trim()
    .toLowerCase();

  if (value === "staff") {
    return "frontdesk";
  }

  return value;
}

function redirectByRole(role) {
  const routes = {
    customer:
      "../customerHTML/index.html",
    admin:
      "../adminHTML/admin.html",
    manager:
      "../managerHTML/managerDashboard.html",
    housekeeping:
      "../housekeepingHTML/housekeepingDashboard.html",
  };

  window.location.href =
    routes[role] ||
    "../authHTML/login.html";
}

// ============================================================
// SECTION 3: EVENTS
// ============================================================

function setupGuestEvents() {
  document
    .getElementById("logoutBtn")
    ?.addEventListener(
      "click",
      (event) => {
        event.preventDefault();

        localStorage.removeItem(
          "user",
        );

        showMessage(
          "Logged out successfully.",
          "success",
        );

        setTimeout(() => {
          window.location.href =
            "../authHTML/login.html";
        }, 500);
      },
    );

  document
    .getElementById("refreshBtn")
    ?.addEventListener(
      "click",
      loadGuestBookings,
    );

  document
    .getElementById("searchInput")
    ?.addEventListener(
      "input",
      applyGuestFilters,
    );

  document
    .getElementById("arrivalFilter")
    ?.addEventListener(
      "change",
      applyGuestFilters,
    );

  // ----------------------------------------------------------
  // STEP 3F-B1: Guest Adjustment modal events
  // ----------------------------------------------------------

  document.getElementById("extraGuestRateInput")?.addEventListener("input", updateGuestAdjustmentPreview);
  document.querySelectorAll("#guestAdjustmentModal [data-extra-rate]").forEach(button => {
    button.addEventListener("click", () => {
      if (window.ArvicFDLoading.isBusy("guest-adjustment")) return;
      const field = document.getElementById("extraGuestRateInput");
      if (!field) return;
      field.value = Number(button.dataset.extraRate).toFixed(2);
      const guide = button.closest("details");
      if (guide) guide.open = false;
      updateGuestAdjustmentPreview();
    });
  });

  document
    .getElementById(
      "actualGuestCountInput",
    )
    ?.addEventListener(
      "input",
      updateGuestAdjustmentPreview,
    );

  document
    .getElementById(
      "saveGuestAdjustmentBtn",
    )
    ?.addEventListener(
      "click",
      saveGuestAdjustment,
    );

  document
    .getElementById(
      "cancelGuestAdjustmentBtn",
    )
    ?.addEventListener(
      "click",
      closeGuestAdjustmentModal,
    );

  document
    .getElementById(
      "closeGuestAdjustmentBtn",
    )
    ?.addEventListener(
      "click",
      closeGuestAdjustmentModal,
    );

  document
    .getElementById(
      "guestAdjustmentModal",
    )
    ?.addEventListener(
      "click",
      (event) => {
        if (
          event.target ===
          document.getElementById(
            "guestAdjustmentModal",
          )
        ) {
          closeGuestAdjustmentModal();
        }
      },
    );

  // ----------------------------------------------------------
  // STEP 3F-B2: Entrance Fee Adjustment modal events
  // ----------------------------------------------------------

  [
    "entranceSeniorPaxInput",
    "entrancePwdPaxInput",
    "entranceKidFreePaxInput",
  ].forEach((inputId) => {
    document
      .getElementById(inputId)
      ?.addEventListener(
        "input",
        updateEntranceAdjustmentPreview,
      );
  });

  document
    .getElementById(
      "saveEntranceAdjustmentBtn",
    )
    ?.addEventListener(
      "click",
      saveEntranceAdjustment,
    );

  document
    .getElementById(
      "removeEntranceAdjustmentBtn",
    )
    ?.addEventListener(
      "click",
      removeEntranceAdjustment,
    );


  document
    .getElementById(
      "reconcileEntranceOverpaymentBtn",
    )
    ?.addEventListener(
      "click",
      reconcileEntranceOverpayment,
    );

  document
    .getElementById(
      "cancelEntranceAdjustmentBtn",
    )
    ?.addEventListener(
      "click",
      closeEntranceAdjustmentModal,
    );

  document
    .getElementById(
      "closeEntranceAdjustmentBtn",
    )
    ?.addEventListener(
      "click",
      closeEntranceAdjustmentModal,
    );

  document
    .getElementById(
      "entranceAdjustmentModal",
    )
    ?.addEventListener(
      "click",
      (event) => {
        if (
          event.target ===
          document.getElementById(
            "entranceAdjustmentModal",
          )
        ) {
          closeEntranceAdjustmentModal();
        }
      },
    );
}

// ============================================================
// SECTION 4: LOAD RESERVATIONS
// ============================================================

async function loadGuestBookings() {
  const loading=window.ArvicFDLoading;
  const release=loading.begin("guest-list",document.getElementById("refreshBtn"),"Refreshing...",loading.ids(["searchInput","arrivalFilter"]));
  if(!release)return;
  setGuestRecords(`
    <div class="guest-state-box action-loading-status" role="status" aria-busy="true">
      Loading guest records...
    </div>
  `);

  try {
    const response = await fetch(
      `${API_BASE}/bookings?scope=all`,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
          Authorization: requireFrontDeskFinancialAuthorization(),
        },
        cache: "no-store",
      },
    );

    const data =
      await response.json();

    if (!response.ok) {
      throw new Error(
        data.message ||
          "Failed to load guest records.",
      );
    }

    allGuestBookings =
      Array.isArray(data)
        ? data
        : Array.isArray(
              data.bookings,
            )
          ? data.bookings
          : [];

    updateGuestSummary();
    applyGuestFilters();
  } catch (error) {
    console.error(
      "frontdesk loadGuestBookings error:",
      error,
    );

    setGuestRecords(`
      <div class="guest-state-box error">
        Failed to load guest records.
      </div>
    `);

    showMessage(
      error.message ||
        "Failed to load guest records.",
      "error",
    );
  } finally {release();}
}

// ============================================================
// SECTION 5: GUEST STATE LOGIC
// ============================================================

function getGuestState(booking) {
  const reservationStatus =
    getReservationStatus(booking);

  const paymentStatus =
    getPaymentStatus(booking);

  const checkedIn =
    isCheckedIn(booking);

  if (
    [
      "completed",
      "cancelled",
      "rejected",
    ].includes(
      reservationStatus,
    )
  ) {
    return "closed";
  }

  if (checkedIn) {
    return "inside";
  }

  const dateState =
    getCheckInDateState(booking);

  if (
    reservationStatus ===
      "approved" &&
    [
      "partially_paid",
      "paid",
    ].includes(paymentStatus)
  ) {
    if (dateState === "today") {
      return "ready";
    }

    if (dateState === "future" || dateState === "not_started") {
      return "upcoming";
    }

    if (dateState === "past" || dateState === "expired") {
      return "passed";
    }
  }

  if (
    [
      "pending",
      "unpaid",
    ].includes(paymentStatus) ||
    reservationStatus ===
      "pending"
  ) {
    return "needs_payment";
  }

  return dateState === "future"
    ? "upcoming"
    : "other";
}

function canCheckIn(booking) {
  return (
    getGuestState(booking) ===
    "ready"
  );
}

function getCheckInDateState(
  booking,
) {
  const checkInDate =
    getCheckInDateOnly(
      booking,
    );

  if (!checkInDate) {
    return "missing";
  }

  const today =
    getPhilippineTodayDateKey();

  if (checkInDate === today) {
    // Date-only eligibility is unsafe for stays whose checkout has passed.
    return checkInWindowStatus(booking);
  }

  return checkInDate > today
    ? "future"
    : "past";
}

function getCheckInDateOnly(
  booking,
) {
  const value =
    booking.check_in ||
    booking.check_in_date ||
    booking.items?.[0]
      ?.check_in_date ||
    "";

  return normalizeDateKey(value);
}

// ------------------------------------------------------------
// Stage 95-I: Manila-time check-in window (UI safety guard).
// All reservation items are checked; backend independently enforces
// the same window before updating attendance or financial records.
// ------------------------------------------------------------
function normalizeScheduleTime(value) {
  const text = String(value || "").trim();
  const match = /^(\d{1,2}):([0-5]\d)(?::([0-5]\d))?$/.exec(text);
  if (!match || Number(match[1]) > 23) return "";
  return `${String(Number(match[1])).padStart(2, "0")}:${match[2]}:${match[3] || "00"}`;
}

function getCheckInScheduleWindow(booking) {
  const items = Array.isArray(booking.items) && booking.items.length
    ? booking.items
    : [booking];
  const windows = [];

  for (const item of items) {
    const startDate = normalizeDateKey(item.check_in_date || item.check_in);
    const endDate = normalizeDateKey(item.check_out_date || item.check_out);
    const startTime = normalizeScheduleTime(item.check_in_time);
    const endTime = normalizeScheduleTime(item.check_out_time);
    if (!startDate || !endDate || !startTime || !endTime) return null;
    const start = `${startDate} ${startTime}`;
    const end = `${endDate} ${endTime}`;
    if (end <= start) return null;
    windows.push({ start, end });
  }

  if (!windows.length) return null;
  return {
    start: windows.map((window) => window.start).sort()[0],
    end: windows.map((window) => window.end).sort().at(-1),
  };
}

function getPhilippineNowDateTimeKey(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Manila",
    year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const fields = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${fields.year}-${fields.month}-${fields.day} ${fields.hour}:${fields.minute}:${fields.second}`;
}

function checkInWindowStatus(booking) {
  const window = getCheckInScheduleWindow(booking);
  if (!window) return "missing";
  const nowKey = getPhilippineNowDateTimeKey();
  if (nowKey < window.start) return "not_started";
  if (nowKey >= window.end) return "expired";
  return "today";
}

function getPhilippineTodayDateKey() {
  const parts =
    new Intl.DateTimeFormat(
      "en-CA",
      {
        timeZone:
          "Asia/Manila",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      },
    ).formatToParts(
      new Date(),
    );

  const values = {};

  parts.forEach((part) => {
    values[part.type] =
      part.value;
  });

  return `${values.year}-${values.month}-${values.day}`;
}

function normalizeDateKey(value) {
  if (!value) {
    return "";
  }

  if (
    typeof value === "string"
  ) {
    const directMatch =
      value.match(
        /^(\d{4})-(\d{2})-(\d{2})/,
      );

    if (directMatch) {
      return `${directMatch[1]}-${directMatch[2]}-${directMatch[3]}`;
    }
  }

  const date =
    new Date(value);

  if (
    Number.isNaN(
      date.getTime(),
    )
  ) {
    return "";
  }

  return new Intl.DateTimeFormat(
    "en-CA",
    {
      timeZone:
        "Asia/Manila",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    },
  ).format(date);
}

// ============================================================
// SECTION 6: SUMMARY
// ============================================================

function updateGuestSummary() {
  const active =
    allGuestBookings.filter(
      (booking) =>
        getGuestState(
          booking,
        ) !== "closed",
    );

  setText(
    "readyTodayCount",
    active.filter(
      (booking) =>
        getGuestState(
          booking,
        ) === "ready",
    ).length,
  );

  setText(
    "insideCount",
    active.filter(
      (booking) =>
        getGuestState(
          booking,
        ) === "inside",
    ).length,
  );

  setText(
    "needsPaymentCount",
    active.filter(
      (booking) =>
        getGuestState(
          booking,
        ) ===
        "needs_payment",
    ).length,
  );

  setText(
    "upcomingCount",
    active.filter(
      (booking) =>
        getGuestState(
          booking,
        ) ===
        "upcoming",
    ).length,
  );
}

function setText(id, value) {
  const element =
    document.getElementById(
      id,
    );

  if (element) {
    element.textContent =
      String(value);
  }
}

// ============================================================
// SECTION 7: FILTERS
// ============================================================

function syncReleaseSummaryCards() {
  const view=document.getElementById("arrivalFilter")?.value;
  document.querySelectorAll("[data-record-summary-view]").forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.recordSummaryView===view)));
}
function selectReleaseSummaryView(view, reset=false) {
  const dropdown=document.getElementById("arrivalFilter");
  if (!dropdown || window.ArvicFDLoading?.isBusy("guest-list")) return;
  dropdown.value=reset || dropdown.value===view ? "all" : view;
  for(const id of ["searchInput"]) {const field=document.getElementById(id);if(field)field.value="";}
  applyGuestFilters();
}
document.addEventListener("DOMContentLoaded",()=>{
  document.querySelectorAll("[data-record-summary-view]").forEach(button=>button.addEventListener("click",()=>selectReleaseSummaryView(button.dataset.recordSummaryView)));
  document.querySelector("[data-record-summary-reset]")?.addEventListener("click",()=>selectReleaseSummaryView("all",true));
  syncReleaseSummaryCards();
});

function applyGuestFilters() {
  syncReleaseSummaryCards();
  const search = String(
    document.getElementById(
      "searchInput",
    )?.value || "",
  )
    .trim()
    .toLowerCase();

  const selectedView =
    String(
      document.getElementById(
        "arrivalFilter",
      )?.value || "ready",
    )
      .trim()
      .toLowerCase();

  let filtered =
    allGuestBookings.filter(
      (booking) =>
        getGuestState(
          booking,
        ) !== "closed",
    );

  if (
    selectedView !== "all"
  ) {
    filtered =
      filtered.filter(
        (booking) =>
          getGuestState(
            booking,
          ) ===
          selectedView,
      );
  }

  if (search) {
    filtered =
      filtered.filter(
        (booking) => {
          const searchableText =
            [
              booking.id,
              booking
                .reservation_code,
              getGuestName(
                booking,
              ),
              booking.phone,
              booking.contact_no,
              booking.email,
              booking.room_name,
              booking
                .accommodation_name,
              booking
                .accommodation_list,
              booking
                .booking_source,
              booking
                .payment_method,
              booking
                .payment_status,
              booking.status,
            ]
              .join(" ")
              .toLowerCase();

          return searchableText.includes(
            search,
          );
        },
      );
  }

  renderGuestRecords(
    filtered,
  );
}

// ============================================================
// SECTION 8: RENDER
// ============================================================

function renderGuestRecords(
  bookings,
) {
  const recordCount =
    document.getElementById(
      "recordCount",
    );

  if (recordCount) {
    recordCount.textContent =
      `${bookings.length} ${
        bookings.length === 1
          ? "record"
          : "records"
      }`;
  }

  if (!bookings.length) {
    setGuestRecords(`
      <div class="guest-state-box">
        No guest records found for the selected view.
      </div>
    `);

    return;
  }

  setGuestRecords(`
    <div class="guest-record-list">
      ${bookings
        .map(
          renderGuestCard,
        )
        .join("")}
    </div>
  `);
}

function renderGuestAccommodationSection(booking) {
  const items = Array.isArray(booking.items) ? booking.items.filter(item=>item && typeof item==="object") : [];
  if (!items.length) return `<section class="guest-info-box">
          <span class="info-label">
            Accommodation / Schedule
          </span>

          <strong>
            ${escapeHtml(
              getAccommodationName(
                booking,
              ),
            )}
          </strong>

          <span>
            Check-in:
            ${escapeHtml(
              formatDate(
                getCheckInDateOnly(
                  booking,
                ),
              ),
            )}
            ${escapeHtml(
              formatTime(
                getCheckInTime(
                  booking,
                ),
              ),
            )}
          </span>

          <span>
            Check-out:
            ${escapeHtml(
              formatDate(
                getCheckOutDate(
                  booking,
                ),
              ),
            )}
            ${escapeHtml(
              formatTime(
                getCheckOutTime(
                  booking,
                ),
              ),
            )}
          </span>
        </section>`;
  const renderItem = (item, index) => {
    const capacity = Number(item.max_capacity);
    const duration = Number(item.stay_duration);
    const slot = item.slot_label || ({day_tour:"Day Tour",night:"Night",day_extended:"Day Extended",night_extended:"Night Extended"}[item.slot_type]) || "Schedule";
    const name = item.accommodation_name || item.room_name || item.name || "Accommodation";
    return `
      <div class="guest-accommodation-detail">
        <div class="guest-accommodation-meta">
          <small>${items.length>1 ? "Accommodation "+(index+1)+" of "+items.length : "Accommodation details"}</small>
          <small>${Number.isSafeInteger(capacity)&&capacity>0?capacity+" pax":"Capacity not listed"}</small>
        </div>
        <strong>${escapeHtml(name)}</strong>
        <small>${escapeHtml(slot)}${Number.isSafeInteger(duration)&&duration>1?" · "+duration+" "+(["night","night_extended"].includes(item.slot_type)?"nights":"days"):""}</small>
        <div class="guest-accommodation-schedule"><small>Check-in:</small><span>${escapeHtml(formatDate(normalizeDateKey(item.check_in_date)))} ${escapeHtml(formatTime(item.check_in_time))}</span></div>
        <div class="guest-accommodation-schedule"><small>Check-out:</small><span>${escapeHtml(formatDate(normalizeDateKey(item.check_out_date)))} ${escapeHtml(formatTime(item.check_out_time))}</span></div>
      </div>`;
  };
  if (items.length === 1) return `
    <section class="guest-info-box guest-accommodation-box">
      <span class="info-label">Accommodation / Schedule</span>
      ${renderItem(items[0],0)}
    </section>`;
  const physicalCount = new Set(items.map(item=>String(item.accommodation_id??"").trim()).filter(Boolean)).size;
  const countLabel = physicalCount>0 && items.every(item=>String(item.accommodation_id??"").trim()) ?
    physicalCount+" Accommodation"+(physicalCount===1?"":"s") : items.length+" Accommodation Items";
  return `
    <section class="guest-info-box guest-accommodation-box">
      <span class="info-label">Accommodation / Schedule</span>
      <strong>${escapeHtml(countLabel)}</strong>
      ${physicalCount>0&&physicalCount!==items.length?`<small>${items.length} reserved schedules</small>`:""}
      <details class="guest-accommodation-details">
        <summary><span class="guest-accommodation-view-label">View Accommodations (${items.length})</span><span class="guest-accommodation-hide-label">Hide Accommodations</span></summary>
        <div class="guest-accommodation-scroll" tabindex="0" role="region" aria-label="Reserved accommodation schedules">
          ${items.map(renderItem).join("")}
        </div>
        <small class="guest-accommodation-hint">Scroll to view other accommodations ↓</small>
      </details>
    </section>`;
}

function renderGuestCard(
  booking,
) {
  const bookingId =
    Number(
      booking.id || 0,
    );

  const state =
    getGuestState(booking);

  const paymentStatus =
    getPaymentStatus(booking);

  const reservationStatus =
    getReservationStatus(
      booking,
    );

  const remainingBalance =
    toMoney(
      booking
        .remaining_balance,
    );

  const entranceFee =
    toMoney(
      booking
        .estimated_entrance_fee,
    );

  const entranceFeeCollected =
    toMoney(
      booking
        .entrance_fee_collected,
    );

  // ----------------------------------------------------------
  // Current card behavior:
  // The booking list endpoint still exposes the stored entrance
  // values. Step 3F-B2's detailed recalculation appears inside
  // the Entrance Adjustment modal where the backend returns:
  // - gross entrance fee from actual guests
  // - deductions
  // - final entrance fee
  // - remaining entrance fee
  //
  // We intentionally do not fake those values in the card.
  // ----------------------------------------------------------

  const accommodationCollectNow =
    remainingBalance;

  const collectionHeading =
    state === "inside"
      ? "Collection Summary"
      : "Arrival Payment Status";

  const entranceLabel =
    state === "inside"
      ? "Entrance Fee Collected"
      : "Estimated Entrance Fee";

  const entranceDisplayAmount =
    state === "inside"
      ? entranceFeeCollected
      : entranceFee;

  return `
    <article class="guest-record-card state-${escapeHtml(
      state,
    )}">
      <div class="guest-card-head">
        <div>
          <div class="reservation-code">
            ${escapeHtml(
              booking.reservation_code ||
                `Reservation #${
                  booking.id ||
                  "-"
                }`,
            )}
          </div>

          <div class="reservation-id">
            Reservation ID: #${escapeHtml(
              booking.id ||
                "-",
            )}
          </div>
        </div>

        <div class="guest-badges">
          <span class="guest-state-badge guest-state-${escapeHtml(
            state,
          )}">
            ${escapeHtml(
              formatGuestState(
                state,
              ),
            )}
          </span>

          <span class="reservation-badge reservation-${escapeHtml(
            reservationStatus,
          )}">
            ${escapeHtml(
              formatReservationStatus(
                reservationStatus,
              ),
            )}
          </span>

          <span class="payment-badge payment-${escapeHtml(
            paymentStatus,
          )}">
            ${escapeHtml(
              formatPaymentStatus(
                paymentStatus,
              ),
            )}
          </span>
        </div>
      </div>

      <div class="guest-info-grid">
        <section class="guest-info-box">
          <span class="info-label">Guest</span>

          <strong>
            ${escapeHtml(
              getGuestName(
                booking,
              ),
            )}
          </strong>

          <span>
            ${escapeHtml(
              booking.phone ||
                booking.contact_no ||
                "-",
            )}
          </span>

          ${
            booking.email
              ? `
                <span>
                  ${escapeHtml(
                    booking.email,
                  )}
                </span>
              `
              : ""
          }
        </section>

        ${renderGuestAccommodationSection(booking)}

        <section class="guest-info-box">
          <span class="info-label">
            Guest Count
          </span>

          <strong>
            ${getActualGuestCount(
              booking,
            )} guest(s)
          </strong>

          <span>
            Booked:
            ${getBookedGuestCount(
              booking,
            )}
          </span>
        </section>

        <section class="guest-info-box payment-collection-box">
          <span class="info-label">
            ${escapeHtml(
              collectionHeading,
            )}
          </span>

          <span>
            Remaining Accommodation:
            <strong
              class="${
                remainingBalance >
                0
                  ? "amount-attention"
                  : ""
              }"
            >
              ₱${formatMoney(
                remainingBalance,
              )}
            </strong>
          </span>

          <span>
            ${escapeHtml(
              entranceLabel,
            )}:
            <strong>
              ₱${formatMoney(
                entranceDisplayAmount,
              )}
            </strong>
          </span>

          ${
            state === "inside"
              ? `
                <small class="collection-helper-text">
                  Open Entrance Adjustment for the recalculated
                  entrance balance based on verified actual guests.
                </small>
              `
              : `
                <span>
                  Accommodation Balance After Entry:
                  <strong
                    class="${
                      accommodationCollectNow > 0
                        ? "amount-total"
                        : ""
                    }"
                  >
                    ₱${formatMoney(
                      accommodationCollectNow,
                    )}
                  </strong>
                </span>

                <small class="collection-helper-text">
                  Check In / Allow Entry does not collect or auto-settle this
                  accommodation balance. If an amount remains, collect it after
                  entry using Accommodation Balance. Entrance fee remains a
                  separate Front Desk workflow.
                </small>
              `
          }
        </section>
      </div>

      ${window.CustomerBookingNote.render(booking)}
      ${window.ArvicCancellation?.detailsButton(booking)||""}
      <div class="guest-card-footer">
        <div class="guest-state-message">
          ${escapeHtml(
            getGuestStateMessage(
              booking,
            ),
          )}
        </div>

        <div class="guest-actions">
          ${window.ArvicCancellation?.cancelButton(booking)||""}
          ${renderGuestAction(
            booking,
            bookingId,
          )}
        </div>
      </div>
    </article>
  `;
}

function renderGuestAction(
  booking,
  bookingId,
) {
  const state =
    getGuestState(booking);

  if (state === "ready") {
    return `
      <button
        type="button"
        class="btn-primary checkin-btn"
        onclick="checkInGuest(${bookingId}, this)"
      >
        Check In / Allow Entry
      </button>
    `;
  }

  if (state === "inside") {
    return `
      <button
        type="button"
        class="guest-adjustment-action-btn"
        onclick="openGuestAdjustmentModal(${bookingId})"
      >
        Guest Adjustment
      </button>

      <button
        type="button"
        class="entrance-adjustment-action-btn"
        onclick="openEntranceAdjustmentModal(${bookingId})"
      >
        Entrance Adjustment
      </button>

      <button
        type="button"
        class="stay-add-action-btn"
        onclick="openAddAccommodationModal(${bookingId})"
      >
        Add Accommodation
      </button>

      <button
        type="button"
        class="stay-extend-action-btn"
        onclick="openExtendStayModal(${bookingId})"
      >
        Extend Stay
      </button>

      <span class="guest-action-disabled">
        Already Inside
      </span>
    `;
  }

  if (
    state ===
    "needs_payment"
  ) {
    return `
      <a
        href="frontdeskPayments.html"
        class="guest-action-link"
      >
        Open Payments
      </a>
    `;
  }

  if (
    state === "upcoming"
  ) {
    return `
      <button
        type="button"
        class="guest-action-disabled"
        disabled
      >
        ${getCheckInDateState(booking) === "not_started" ? "Check-in Time Not Started" : "Not Yet Check-in Date"}
      </button>
    `;
  }

  if (
    state === "passed"
  ) {
    return `
      <button
        type="button"
        class="guest-action-disabled warning"
        disabled
      >
        ${getCheckInDateState(booking) === "expired" ? "Check-in Window Closed" : "Check-in Date Passed"}
      </button>
    `;
  }

  return "";
}

// ============================================================
// SECTION 9: CHECK-IN
// ============================================================

async function checkInGuest(
  bookingId,
  button,
) {
  if (!bookingId) {
    showMessage(
      "Invalid reservation ID.",
      "error",
    );
    return;
  }

  const booking =
    allGuestBookings.find(
      (item) =>
        Number(item.id) ===
        Number(bookingId),
    );

  if (
    !booking ||
    !canCheckIn(booking)
  ) {
    showMessage(
      "This reservation is not currently eligible for check-in.",
      "error",
    );
    return;
  }

  // A signed Front Desk session is required to admit guests.
  const frontDeskToken = sessionStorage.getItem("frontDeskToken");
  if (!frontDeskToken) {
    showMessage(
      "Front Desk session is missing. Please log in again before checking in guests.",
      "error",
    );
    return;
  }

  const remainingBalance =
    toMoney(
      booking
        .remaining_balance,
    );

  const entranceFee =
    toMoney(
      booking
        .estimated_entrance_fee,
    );

  await window.ArvicConfirm.run({
    title: "Check in this guest and allow entry?",
    message: [
        `Current remaining accommodation balance: ₱${formatMoney(remainingBalance)}`,
        `Estimated entrance fee: ₱${formatMoney(entranceFee)} (finalized after guest/entrance adjustment)`,
        "",
        "Check In / Allow Entry does NOT collect or mark the remaining accommodation balance as paid.",
        remainingBalance > 0 ? "After entry, use Accommodation Balance to collect the remaining accommodation payment." : "Accommodation is already fully paid.",
        "Entrance fee collection remains separate after Guest Adjustment and Entrance Adjustment."
      ].join("\n"),
    confirmLabel: "Check In / Allow Entry",
    danger: false,
    action: async () => {
      const originalText =
        button?.textContent ||
        "Check In / Allow Entry";

      try {
        if (button) {
          button.disabled = true;
          button.textContent =
            "Checking In...";
        }

        const response =
          await fetch(
            `${API_BASE}/bookings/${bookingId}/check-in`,
            {
              method: "PUT",
              headers: {
                "Content-Type":
                  "application/json",
                Authorization: `Bearer ${frontDeskToken}`,
              },
            },
          );

        const data =
          await response.json();

        if (!response.ok) {
          throw new Error(
            data.message ||
              "Failed to check in guest.",
          );
        }

        showMessage(
          remainingBalance > 0
            ? "Guest checked in successfully. Remaining accommodation balance is still unpaid and can now be collected through Accommodation Balance."
            : "Guest checked in successfully. The reservation is now inside the resort.",
          "success",
        );

        await loadGuestBookings();

        const filter =
          document.getElementById(
            "arrivalFilter",
          );

        if (filter) {
          filter.value =
            "inside";
          applyGuestFilters();
        }
      } catch (error) {
        console.error(
          "frontdesk checkInGuest error:",
          error,
        );

        showMessage(
          error.message ||
            "Failed to check in guest.",
          "error",
        );
        throw error;
      } finally {
        if (
          button &&
          document.body.contains(
            button,
          )
        ) {
          button.disabled =
            false;

          button.textContent =
            originalText;
        }
      }
    }
  });
}

// ============================================================
// STEP 3F-B1: GUEST ADJUSTMENT
// ============================================================

function getBookedGuestCount(
  booking,
) {
  return Math.max(
    0,
    Number(
      booking?.booked_guests ??
        booking?.guest_count ??
        0,
    ),
  );
}

function getActualGuestCount(
  booking,
) {
  const bookedCount =
    getBookedGuestCount(
      booking,
    );

  return Math.max(
    1,
    Number(
      booking
        ?.actual_guest_count ??
        booking
          ?.actual_guests ??
        booking?.guests ??
        bookedCount,
    ),
  );
}

function findGuestBookingById(
  bookingId,
) {
  return (
    allGuestBookings.find(
      (booking) =>
        Number(
          booking.id,
        ) ===
        Number(
          bookingId,
        ),
    ) || null
  );
}

async function openGuestAdjustmentModal(
  bookingId,
) {
  if(window.ArvicFDLoading.isBusy("guest-adjustment"))return;
  const booking =
    findGuestBookingById(
      bookingId,
    );

  const modal =
    document.getElementById(
      "guestAdjustmentModal",
    );

  const guestText =
    document.getElementById(
      "guestAdjustmentGuestText",
    );

  const actualInput =
    document.getElementById(
      "actualGuestCountInput",
    );

  const rateInput =
    document.getElementById(
      "extraGuestRateInput",
    );

  if (
    !booking ||
    !modal ||
    !actualInput ||
    !rateInput
  ) {
    showMessage(
      "Reservation not found.",
      "error",
    );
    return;
  }

  if (
    getGuestState(
      booking,
    ) !== "inside"
  ) {
    showMessage(
      "Guest Adjustment is only available for checked-in guests.",
      "error",
    );
    return;
  }

  selectedGuestAdjustmentBookingId =
    Number(bookingId);

  const addCapacityButton = modal.querySelector("[data-guest-capacity-add]");
  if (addCapacityButton) addCapacityButton.onclick = () => {
    if (window.ArvicFDLoading.isBusy("guest-adjustment")) return;
    const id = selectedGuestAdjustmentBookingId;
    if (!id || typeof openAddAccommodationModal !== "function") {
      showMessage("Unable to open Add Accommodation. Refresh and try again.", "error");
      return;
    }
    closeGuestAdjustmentModal();
    openAddAccommodationModal(id);
  };

  actualInput.value =
    getActualGuestCount(
      booking,
    );

  rateInput.readOnly = false;
  rateInput.disabled = false;
  rateInput.value = booking.actual_guest_count == null || Number(actualInput.value) <= getBookedGuestCount(booking) ? "250.00" : "";
  guestAdjustmentChargesLoaded = false;
  const generation = ++guestAdjustmentLoadGeneration;
  const guide = modal.querySelector(".guest-rate-guide");
  if (guide) guide.open = false;

  guestAdjustmentPaidExtraGuestTotal =
    0;

  if (guestText) {
    guestText.textContent =
      `Verify actual guests for ${getGuestName(
        booking,
      )} under reservation ${
        booking.reservation_code ||
        `#${booking.id}`
      }.`;
  }

  modal.classList.add(
    "show",
  );

  document.body.classList.add(
    "guest-modal-open",
  );

  updateGuestAdjustmentPreview();

  await loadGuestAdjustmentChargeSummary(bookingId, generation);
  if (generation !== guestAdjustmentLoadGeneration) return;
  updateGuestAdjustmentPreview();
}

function closeGuestAdjustmentModal(force=false) {
  if(force!==true&&window.ArvicFDLoading.isBusy("guest-adjustment"))return;
  selectedGuestAdjustmentBookingId =
    null;

  guestAdjustmentPaidExtraGuestTotal =
    0;
  guestAdjustmentChargesLoaded = false;
  guestAdjustmentLoadGeneration++;

  document
    .getElementById(
      "guestAdjustmentModal",
    )
    ?.classList.remove(
      "show",
    );

  document.body.classList.remove(
    "guest-modal-open",
  );
}

async function loadGuestAdjustmentChargeSummary(
  bookingId, generation,
) {
  const paidText =
    document.getElementById(
      "paidExtraGuestChargeText",
    );

  guestAdjustmentPaidExtraGuestTotal =
    0;

  if (paidText) {
    paidText.textContent =
      "Loading...";
  }

  try {
    const response =
      await fetch(
        `${API_BASE}/bookings/${Number(
          bookingId,
        )}/charges`,
        {
          method: "GET",
          headers: {
            Authorization: requireFrontDeskFinancialAuthorization(),
            Accept:
              "application/json",
          },
          cache: "no-store",
        },
      );

    if (!response.ok) {
      throw new Error(
        "Failed to load existing Extra Guest Charges.",
      );
    }

    const data =
      await response.json();

    const charges =
      Array.isArray(
        data?.charges,
      )
        ? data.charges
        : [];

    if (generation !== guestAdjustmentLoadGeneration) return;
    const rateInput = document.getElementById("extraGuestRateInput");
    const existing = charges.find(charge =>
      String(charge.charge_name || "").trim().toLowerCase() === "extra guest charge" &&
      Number(charge.is_paid || 0) !== 1);
    const priorRate = String(existing?.charge_note || "").match(/Current rate: ₱([\d.]+) per extra guest/);
    if (rateInput && !rateInput.value && priorRate && parseGuestAdjustmentRate(priorRate[1]) !== null) {
      rateInput.value = Number(priorRate[1]).toFixed(2);
    }
    guestAdjustmentChargesLoaded = true;
    guestAdjustmentPaidExtraGuestTotal =
      charges
        .filter(
          (charge) => {
            const name =
              String(
                charge
                  ?.charge_name ||
                  "",
              )
                .trim()
                .toLowerCase();

            return (
              name ===
                "extra guest charge" &&
              Number(
                charge
                  ?.is_paid ||
                  0,
              ) === 1
            );
          },
        )
        .reduce(
          (
            sum,
            charge,
          ) =>
            sum +
            Math.max(
              Number(
                charge
                  ?.charge_amount ||
                  0,
              ),
              0,
            ),
          0,
        );
  } catch (error) {
    if (generation !== guestAdjustmentLoadGeneration) return;
    guestAdjustmentChargesLoaded = false;
    console.error(
      "loadGuestAdjustmentChargeSummary error:",
      error,
    );

    guestAdjustmentPaidExtraGuestTotal =
      0;

    showMessage(
      "Could not load previous Extra Guest Charge payments. Review charges before collecting a new amount.",
      "error",
    );
  } finally {
    if (generation === guestAdjustmentLoadGeneration && paidText) {
      paidText.textContent =
        `₱${formatMoney(
          guestAdjustmentPaidExtraGuestTotal,
        )}`;
    }
  }
}

function parseGuestAdjustmentRate(value) {
  if (typeof value !== "string" || !/^\d+(?:\.\d{1,2})?$/.test(value.trim())) return null;
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 && number <= 100000 ? number : null;
}

// FDA-02: count each physical accommodation only once, using server-supplied active flags.
function getCurrentGuestCapacity(booking) {
  if (!Array.isArray(booking?.items) || !booking.items.length) return null;
  const byId = new Map();
  for (const item of booking.items) {
    if (item.capacity_active_now == null) return null;
    if (Number(item.capacity_active_now) !== 1) continue;
    const id=Number(item.accommodation_id), capacity=Number(item.max_capacity);
    if (!Number.isSafeInteger(id)||id<=0||!Number.isSafeInteger(capacity)||capacity<=0) return null;
    byId.set(id,capacity);
  }
  return [...byId.values()].reduce((sum,n)=>sum+n,0);
}

function renderGuestCapacity(booking, input) {
  const cap=getCurrentGuestCapacity(booking);
  const count=Number(input?.value);
  const status=document.querySelector("#guestAdjustmentModal [data-guest-capacity-status]");
  const add=document.querySelector("#guestAdjustmentModal [data-guest-capacity-add]");
  if(input){if(cap!==null)input.max=String(cap);else input.removeAttribute("max");}
  const exceeded=cap!==null && count>cap;
  if(status){
    status.textContent=cap===null?"Capacity not verified. Refresh guest records; the server will validate before saving.":exceeded?
      "Maximum capacity exceeded by "+(count-cap)+" pax (limit: "+cap+"). Please add another available accommodation to accommodate the additional guests before applying this adjustment.":
      "Maximum current accommodation capacity: "+cap+" pax.";
    status.style.color=exceeded?"#dc2626":"";
  }
  if(add){add.hidden=!exceeded;add.style.display=exceeded?"":"none";}
  return cap;
}

function updateGuestAdjustmentPreview() {
  const booking =
    findGuestBookingById(
      selectedGuestAdjustmentBookingId,
    );

  const actualInput =
    document.getElementById(
      "actualGuestCountInput",
    );

  const rateInput =
    document.getElementById(
      "extraGuestRateInput",
    );

  const bookedText =
    document.getElementById(
      "bookedGuestCountText",
    );

  const extraText =
    document.getElementById(
      "extraGuestCountText",
    );

  const chargePreview =
    document.getElementById(
      "extraGuestChargePreview",
    );

  const paidText =
    document.getElementById(
      "paidExtraGuestChargeText",
    );

  const dueText =
    document.getElementById(
      "additionalExtraGuestDueText",
    );

  const bookedGuests =
    getBookedGuestCount(
      booking,
    );

  const actualGuests =
    Math.max(
      1,
      Number(
        actualInput?.value ||
          1,
      ),
    );

  renderGuestCapacity(booking,actualInput);
  const parsedRate = parseGuestAdjustmentRate(rateInput?.value);
  const extraGuestRate = parsedRate ?? 0;

  const extraGuests =
    Math.max(
      actualGuests -
        bookedGuests,
      0,
    );

  const extraGuestCharge = Math.round(extraGuests * Math.round(extraGuestRate * 100)) / 100;
  const live = document.querySelector("#guestAdjustmentModal .guest-rate-live-amount");
  if (live) live.textContent = parsedRate === null ? "Enter rate" : `₱${formatMoney(extraGuestCharge)}`;

  const additionalAmountDue =
    Math.max(
      extraGuestCharge -
        guestAdjustmentPaidExtraGuestTotal,
      0,
    );

  if (bookedText) {
    bookedText.textContent =
      String(
        bookedGuests,
      );
  }

  if (extraText) {
    extraText.textContent =
      String(
        extraGuests,
      );
  }

  if (chargePreview) {
    chargePreview.textContent = parsedRate === null ? "Enter rate" : `₱${formatMoney(extraGuestCharge)}`;
  }

  if (paidText) {
    paidText.textContent =
      `₱${formatMoney(
        guestAdjustmentPaidExtraGuestTotal,
      )}`;
  }

  if (dueText) {
    dueText.textContent = !guestAdjustmentChargesLoaded ? "Not verified" :
      parsedRate === null ? "Enter rate" : `₱${formatMoney(additionalAmountDue)}`;
  }
}

async function readJsonResponseSafely(
  response,
) {
  const rawText =
    await response.text();

  if (!rawText) {
    return {};
  }

  try {
    return JSON.parse(
      rawText,
    );
  } catch (error) {
    console.warn(
      "API response was not valid JSON:",
      rawText,
    );

    return {
      message: rawText,
    };
  }
}

async function finishGuestAdjustmentSuccess(
  successMessage,
) {
  closeGuestAdjustmentModal(true);

  showMessage(
    successMessage ||
      "Guest adjustment applied successfully.",
    "success",
  );

  try {
    await loadGuestBookings();

    const filter =
      document.getElementById(
        "arrivalFilter",
      );

    if (filter) {
      filter.value =
        "inside";
      applyGuestFilters();
    }
  } catch (error) {
    console.error(
      "Guest Adjustment saved but list refresh failed:",
      error,
    );

    showMessage(
      "Guest Adjustment was saved, but the guest list could not refresh automatically. Please click Refresh.",
      "error",
    );
  }
}

async function saveGuestAdjustment() {
  const loading=window.ArvicFDLoading;
  if (loading.isBusy("guest-adjustment")) return;
  const countTab = document.getElementById("guestAdjustmentModal-section-0-tab");
  const reviewTab = document.getElementById("guestAdjustmentModal-section-1-tab");
  if (countTab?.getAttribute("aria-selected") === "true" && reviewTab) {
    reviewTab.click();
    return;
  }
  const release=loading.begin("guest-adjustment",document.getElementById("saveGuestAdjustmentBtn"),"Applying...",[...loading.ids(["actualGuestCountInput","extraGuestRateInput","closeGuestAdjustmentBtn","cancelGuestAdjustmentBtn"]),...document.querySelectorAll("#guestAdjustmentModal [data-extra-rate], #guestAdjustmentModal .fd-tab-trigger")]);
  if(!release)return;
  try {await saveGuestAdjustmentRequest();} finally {release();}
}

async function saveGuestAdjustmentRequest() {
  const booking =
    findGuestBookingById(
      selectedGuestAdjustmentBookingId,
    );

  const actualInput =
    document.getElementById(
      "actualGuestCountInput",
    );

  const rateInput =
    document.getElementById(
      "extraGuestRateInput",
    );

  const saveBtn =
    document.getElementById(
      "saveGuestAdjustmentBtn",
    );

  if (
    !booking ||
    !selectedGuestAdjustmentBookingId
  ) {
    showMessage(
      "No selected reservation.",
      "error",
    );
    return;
  }

  const reservationId =
    Number(
      selectedGuestAdjustmentBookingId,
    );

  const actualGuestCount =
    Number(
      actualInput?.value ||
        0,
    );

  const extraGuestRate = parseGuestAdjustmentRate(rateInput?.value);

  if (
    !Number.isSafeInteger(
      actualGuestCount,
    ) ||
    actualGuestCount < 1
  ) {
    showMessage(
      "Actual guest count must be a whole number and at least 1.",
      "error",
    );
    return;
  }

  const currentCapacity = getCurrentGuestCapacity(booking);
  if (currentCapacity !== null && actualGuestCount > currentCapacity) {
    renderGuestCapacity(booking,actualInput);
    showMessage("Guest count exceeds current accommodation capacity. Add an available accommodation first.","error");
    return;
  }

  if (!guestAdjustmentChargesLoaded) {
    showMessage("Cannot verify previous paid charges. Reopen Guest Adjustment.", "error");
    return;
  }

  if (extraGuestRate === null) {
    showMessage("Enter a valid extra guest rate from ₱0 to ₱100,000, up to two decimal places.", "error");
    return;
  }

  const frontDeskToken = sessionStorage.getItem("frontDeskToken");
  if (!frontDeskToken) {
    showMessage(
      "Front Desk session is missing. Please log in again before adjusting guests.",
      "error",
    );
    return;
  }

  const originalText =
    saveBtn?.textContent ||
    "Apply Guest Adjustment";

  try {
    if (saveBtn) {
      saveBtn.disabled =
        true;

      saveBtn.textContent =
        "Applying...";
    }

    const response =
      await fetch(
        `${API_BASE}/admin/bookings/${reservationId}/guest-adjustment`,
        {
          method: "PUT",
          headers: {
            "Content-Type":
              "application/json",
            Authorization: `Bearer ${frontDeskToken}`,
          },
          body:
            JSON.stringify({
              actual_guest_count:
                actualGuestCount,
              extra_guest_rate: extraGuestRate,
            }),
        },
      );

    const data =
      await readJsonResponseSafely(
        response,
      );

    if (!response.ok) {
      if(data.code==="GUEST_CAPACITY_EXCEEDED"){
        const status=document.querySelector("#guestAdjustmentModal [data-guest-capacity-status]");
        const add=document.querySelector("#guestAdjustmentModal [data-guest-capacity-add]");
        if(status)status.textContent=data.message;
        if(add){add.hidden=false;add.style.display="";}
        showMessage(data.message,"error");
        return;
      }
      throw new Error(data.message || "Failed to apply guest adjustment.");
    }

    await finishGuestAdjustmentSuccess(
      data.message ||
        "Guest adjustment applied successfully.",
    );

    return;
  } catch (error) {
    console.error(
      "frontdesk saveGuestAdjustment error:",
      error,
    );

    // Actual count alone cannot prove the selected rate was saved.
    showMessage((error.message || "Failed to apply guest adjustment.") + " Refresh and review saved charges before retrying.", "error");
  } finally {
    if (saveBtn) {
      saveBtn.disabled =
        false;

      saveBtn.textContent =
        originalText;
    }
  }
}

// ============================================================
// STEP 3F-B2: ENTRANCE FEE ADJUSTMENT
// ============================================================

// ------------------------------------------------------------
// Reset modal data before loading the selected reservation.
// ------------------------------------------------------------

function resetEntranceAdjustmentForm() {
  const seniorInput =
    document.getElementById(
      "entranceSeniorPaxInput",
    );

  const pwdInput =
    document.getElementById(
      "entrancePwdPaxInput",
    );

  const kidInput =
    document.getElementById(
      "entranceKidFreePaxInput",
    );

  const noteInput =
    document.getElementById(
      "entranceAdjustmentNoteInput",
    );

  const currentBox =
    document.getElementById(
      "currentEntranceAdjustmentBox",
    );

  if (seniorInput) {
    seniorInput.value = "0";
  }

  if (pwdInput) {
    pwdInput.value = "0";
  }

  if (kidInput) {
    kidInput.value = "0";
  }

  if (noteInput) {
    noteInput.value = "";
  }

  currentEntranceAdjustmentMeta = {
    entrance_type:
      "pool_beach",
    has_overnight_style:
      false,
    entrance_rate_per_pax:
      0,
    senior_pwd_discount_rate:
      0.2,
    booked_guest_count:
      0,
    actual_guest_count:
      1,
    included_free_entrance_pax:
      0,
    chargeable_entrance_guests:
      0,
    gross_entrance_fee:
      0,
    total_entrance_deduction:
      0,
    final_entrance_fee:
      0,
    entrance_fee_collected:
      0,
    entrance_fee_remaining:
      0,
    entrance_fee_overpaid:
      0,
  };

  if (currentBox) {
    currentBox.classList.add(
      "empty",
    );

    currentBox.innerHTML =
      "No entrance adjustment has been applied yet.";
  }

  updateEntranceAdjustmentPreview();
}

// ------------------------------------------------------------
// Read and validate three quantity fields as whole numbers.
// ------------------------------------------------------------

function getEntranceAdjustmentPaxValues() {
  const readInput = (
    id,
  ) => {
    const raw =
      Number(
        document.getElementById(
          id,
        )?.value || 0,
      );

    if (
      !Number.isFinite(raw)
    ) {
      return 0;
    }

    return raw;
  };

  return {
    seniorPax:
      readInput(
        "entranceSeniorPaxInput",
      ),

    pwdPax:
      readInput(
        "entrancePwdPaxInput",
      ),

    kidFreePax:
      readInput(
        "entranceKidFreePaxInput",
      ),
  };
}

function formatEntranceAdjustmentType(
  type,
) {
  const value =
    String(type || "")
      .trim()
      .toLowerCase();

  if (value === "senior") {
    return "Senior Citizen Special Rate";
  }

  if (value === "pwd") {
    return "PWD Special Rate";
  }

  if (
    value === "kid_free"
  ) {
    return "Kid Special Rate";
  }

  return "Entrance Adjustment";
}

// ------------------------------------------------------------
// Open modal only for checked-in / Inside Resort reservations.
// ------------------------------------------------------------

async function openEntranceAdjustmentModal(
  bookingId,
) {
  if(window.ArvicFDLoading.isBusy("entrance-adjustment"))return;
  const booking =
    findGuestBookingById(
      bookingId,
    );

  const modal =
    document.getElementById(
      "entranceAdjustmentModal",
    );

  const guestText =
    document.getElementById(
      "entranceAdjustmentGuestText",
    );

  if (
    !booking ||
    !modal
  ) {
    showMessage(
      "Reservation not found.",
      "error",
    );
    return;
  }

  if (
    getGuestState(
      booking,
    ) !== "inside"
  ) {
    showMessage(
      "Entrance Adjustment is only available for checked-in guests.",
      "error",
    );
    return;
  }

  selectedEntranceAdjustmentBookingId =
    Number(bookingId);

  resetEntranceAdjustmentForm();

  if (guestText) {
    guestText.textContent =
      `Verify entrance adjustments for ${getGuestName(
        booking,
      )} under reservation ${
        booking.reservation_code ||
        `#${booking.id}`
      }.`;
  }

  modal.classList.add(
    "show",
  );

  document.body.classList.add(
    "guest-modal-open",
  );

  await loadEntranceAdjustment();
}

function closeEntranceAdjustmentModal(force=false) {
  if(force!==true&&window.ArvicFDLoading.isBusy("entrance-adjustment"))return;
  selectedEntranceAdjustmentBookingId =
    null;
  const details = document.getElementById("additionalEntranceClaimDetails");
  if (details) details.value = "";

  document
    .getElementById(
      "entranceAdjustmentModal",
    )
    ?.classList.remove(
      "show",
    );

  document.body.classList.remove(
    "guest-modal-open",
  );
}

// ------------------------------------------------------------
// Load saved rows + backend computation metadata.
// ------------------------------------------------------------

async function loadEntranceAdjustment() {
  if (
    !selectedEntranceAdjustmentBookingId
  ) {
    return;
  }

  const currentBox =
    document.getElementById(
      "currentEntranceAdjustmentBox",
    );

  const seniorInput =
    document.getElementById(
      "entranceSeniorPaxInput",
    );

  const pwdInput =
    document.getElementById(
      "entrancePwdPaxInput",
    );

  const kidInput =
    document.getElementById(
      "entranceKidFreePaxInput",
    );

  const noteInput =
    document.getElementById(
      "entranceAdjustmentNoteInput",
    );

  if (currentBox) {
    currentBox.classList.add(
      "empty",
    );

    currentBox.textContent =
      "Loading entrance adjustment...";
  }

  try {
    const response =
      await fetch(
        `${API_BASE}/bookings/${Number(
          selectedEntranceAdjustmentBookingId,
        )}/discounts`,
        {
          method: "GET",
          headers: {
            Authorization: requireFrontDeskFinancialAuthorization(),
            Accept:
              "application/json",
          },
          cache: "no-store",
        },
      );

    const data =
      await response.json();

    if (!response.ok) {
      throw new Error(
        data.message ||
          "Failed to load entrance adjustment.",
      );
    }

    const meta =
      data.meta || {};

    currentEntranceAdjustmentMeta = {
      ...currentEntranceAdjustmentMeta,

      entrance_type:
        String(
          meta.entrance_type ||
            "pool_beach",
        ),

      has_overnight_style:
        Boolean(
          meta.has_overnight_style,
        ),

      entrance_rate_per_pax:
        Number(
          meta
            .entrance_rate_per_pax ||
            0,
        ),

      adult_entrance_rate_per_pax:
        Number(
          meta
            .adult_entrance_rate_per_pax ??
            meta.entrance_rate_per_pax ??
            0,
        ),

      entrance_discount_policy: meta.entrance_discount_policy || null,
      online_recognized_counts: meta.online_recognized_counts || {},
      online_locked_counts: meta.online_locked_counts || {},

      special_entrance_rate_per_pax:
        Number(
          meta
            .special_entrance_rate_per_pax ||
            0,
        ),

      special_rate_adjustment_per_pax:
        Number(
          meta
            .special_rate_adjustment_per_pax ||
            0,
        ),

      total_saved_special_rate_pax:
        Number(
          meta
            .total_saved_special_rate_pax ||
            0,
        ),

      special_rate_adjustment_invalid:
        Boolean(
          meta
            .special_rate_adjustment_invalid,
        ),

      excess_special_rate_pax:
        Number(
          meta
            .excess_special_rate_pax ||
            0,
        ),

      entrance_reconciliation_required:
        Boolean(
          meta
            .entrance_reconciliation_required,
        ),

      senior_pwd_discount_rate:
        Number(
          meta
            .senior_pwd_discount_rate ||
            0.2,
        ),

      booked_guest_count:
        Number(
          meta
            .booked_guest_count ||
            0,
        ),

      actual_guest_count:
        Number(
          meta
            .actual_guest_count ||
            1,
        ),

      included_free_entrance_pax:
        Number(
          meta
            .included_free_entrance_pax ||
            0,
        ),

      chargeable_entrance_guests:
        Number(
          meta
            .chargeable_entrance_guests ||
            0,
        ),

      gross_entrance_fee:
        Number(
          meta
            .gross_entrance_fee ||
            0,
        ),

      total_entrance_deduction:
        Number(
          meta
            .total_entrance_deduction ||
            0,
        ),

      final_entrance_fee:
        Number(
          meta
            .final_entrance_fee ||
            0,
        ),

      entrance_fee_collected:
        Number(
          meta
            .entrance_fee_collected ||
            0,
        ),

      entrance_fee_collected_gross:
        Number(
          meta
            .entrance_fee_collected_gross ??
            meta.entrance_fee_collected ??
            0,
        ),

      entrance_fee_reconciled_out:
        Number(
          meta
            .entrance_fee_reconciled_out ||
            0,
        ),

      entrance_reconciliation_excess:
        Number(
          meta
            .entrance_reconciliation_excess ||
            0,
        ),

      entrance_fee_remaining:
        Number(
          meta
            .entrance_fee_remaining ||
            0,
        ),

      entrance_fee_overpaid:
        Number(
          meta
            .entrance_fee_overpaid ||
            0,
        ),
    };

    const discounts =
      Array.isArray(
        data.discounts,
      )
        ? data.discounts
        : data.discount
          ? [
              data.discount,
            ]
          : [];

    if (seniorInput) {
      seniorInput.value =
        "0";
    }

    if (pwdInput) {
      pwdInput.value =
        "0";
    }

    if (kidInput) {
      kidInput.value =
        "0";
    }

    let latestNote = "";

    discounts.forEach(
      (discount) => {
        const type =
          String(
            discount
              .discount_type ||
              "",
          )
            .trim()
            .toLowerCase();

        const qualifiedPax =
          Number(
            discount
              .qualified_pax ||
              0,
          );

        if (
          type ===
            "senior" &&
          seniorInput
        ) {
          seniorInput.value =
            qualifiedPax;
        }

        if (
          type === "pwd" &&
          pwdInput
        ) {
          pwdInput.value =
            qualifiedPax;
        }

        if (
          type ===
            "kid_free" &&
          kidInput
        ) {
          kidInput.value =
            qualifiedPax;
        }

        if (
          discount
            .discount_note
        ) {
          latestNote =
            String(
              discount
                .discount_note,
            ).trim();
        }
      },
    );

    if (noteInput) {
      noteInput.value =
        latestNote;
    }

    const original = currentEntranceAdjustmentMeta.online_recognized_counts;
    const locked = currentEntranceAdjustmentMeta.online_locked_counts;
    const hasOnline = Number(original.senior || 0) + Number(original.pwd || 0) > 0;
    const notice = document.getElementById("onlineEntranceClaimNotice");
    if (notice) {
      notice.hidden = !hasOnline;
      notice.textContent = hasOnline ? "Recognized online: " + original.senior + " senior, " + original.pwd + " PWD. Current locked counts: " + locked.senior + " senior, " + locked.pwd + " PWD. Enter total pax including these guests; only additional eligible guests may be adjusted." : "";
    }
    const section = document.getElementById("additionalEntranceClaimSection");
    if (section) { section.hidden = !hasOnline; section.style.display = hasOnline ? "" : "none"; }
    const details = document.getElementById("additionalEntranceClaimDetails");
    if (details) details.value = "";
    const remove = document.getElementById("removeEntranceAdjustmentBtn");
    if (remove) remove.hidden = hasOnline;
    renderCurrentEntranceAdjustment(
      discounts,
    );

    updateEntranceAdjustmentPreview();
  } catch (error) {
    console.error(
      "loadEntranceAdjustment error:",
      error,
    );

    if (currentBox) {
      currentBox.classList.add(
        "empty",
      );

      currentBox.textContent =
        "Failed to load entrance adjustment.";
    }

    showMessage(
      error.message ||
        "Failed to load entrance adjustment.",
      "error",
    );
  }
}

// ------------------------------------------------------------
// Render saved rows returned by the backend.
// ------------------------------------------------------------

function renderCurrentEntranceAdjustment(
  discounts,
) {
  const currentBox =
    document.getElementById(
      "currentEntranceAdjustmentBox",
    );

  if (!currentBox) {
    return;
  }

  if (
    !Array.isArray(
      discounts,
    ) ||
    !discounts.length
  ) {
    currentBox.classList.add(
      "empty",
    );

    currentBox.innerHTML =
      "No entrance adjustment has been applied yet.";

    return;
  }

  const rowsHtml =
    discounts
      .map(
        (discount) => {
          return `
            <div class="current-entrance-adjustment-line">
              <span>
                ${escapeHtml(
                  formatEntranceAdjustmentType(
                    discount
                      .discount_type,
                  ),
                )}
                — ${Number(
                  discount
                    .qualified_pax ||
                    0,
                )} pax
              </span>

              <strong>
                -₱${formatMoney(
                  discount
                    .discount_amount,
                )}
              </strong>
            </div>
          `;
        },
      )
      .join("");

  currentBox.classList.remove(
    "empty",
  );

  currentBox.innerHTML = `
    <strong class="current-entrance-adjustment-title">
      Current Saved Entrance Adjustments
    </strong>

    ${rowsHtml}

    <div class="current-entrance-adjustment-line total">
      <span>
        Total Saved Deduction
      </span>

      <strong>
        -₱${formatMoney(
          currentEntranceAdjustmentMeta
            .total_entrance_deduction,
        )}
      </strong>
    </div>
  `;
}

// ------------------------------------------------------------
// Client-side live preview.
//
// Backend remains source of truth. This preview only helps Front
// Desk understand the amount before clicking Apply.
// ------------------------------------------------------------

function calculateEntranceAdjustmentPreview() {
  const {
    seniorPax,
    pwdPax,
    kidFreePax,
  } =
    getEntranceAdjustmentPaxValues();

  const entranceRate =
    Number(
      currentEntranceAdjustmentMeta
        .adult_entrance_rate_per_pax ||
      currentEntranceAdjustmentMeta
        .entrance_rate_per_pax ||
        0,
    );

  const specialRate =
    Number(
      currentEntranceAdjustmentMeta
        .special_entrance_rate_per_pax ||
        0,
    );

  const adjustmentPerPax =
    Math.max(
      Number(
        currentEntranceAdjustmentMeta
          .special_rate_adjustment_per_pax ||
          (entranceRate - specialRate) ||
          0,
      ),
      0,
    );

  const grossEntranceFee =
    Number(
      currentEntranceAdjustmentMeta
        .gross_entrance_fee ||
        0,
    );

  const collected =
    Number(
      currentEntranceAdjustmentMeta
        .entrance_fee_collected ||
        0,
    );

  const seniorDiscount =
    Math.max(
      0,
      adjustmentPerPax *
        seniorPax,
    );

  const pwdDiscount =
    Math.max(
      0,
      adjustmentPerPax *
        pwdPax,
    );

  const kidDiscount =
    Math.max(
      0,
      adjustmentPerPax *
        kidFreePax,
    );

  const totalDeduction =
    seniorDiscount +
    pwdDiscount +
    kidDiscount;

  const finalEntranceFee =
    Math.max(
      grossEntranceFee -
        totalDeduction,
      0,
    );

  const remainingEntranceFee =
    Math.max(
      finalEntranceFee -
        collected,
      0,
    );

  const overpaidEntranceFee =
    Math.max(
      collected -
        finalEntranceFee,
      0,
    );

  return {
    seniorPax,
    pwdPax,
    kidFreePax,
    seniorDiscount,
    pwdDiscount,
    kidDiscount,
    totalDeduction,
    finalEntranceFee,
    remainingEntranceFee,
    overpaidEntranceFee,
  };
}

function updateEntranceAdjustmentPreview() {
  const preview =
    calculateEntranceAdjustmentPreview();

  setText(
    "entranceBookedGuestsText",
    Number(
      currentEntranceAdjustmentMeta
        .booked_guest_count ||
        0,
    ),
  );

  setText(
    "entranceActualGuestsText",
    Number(
      currentEntranceAdjustmentMeta
        .actual_guest_count ||
        0,
    ),
  );

  setText(
    "entranceIncludedFreeText",
    `${Number(
      currentEntranceAdjustmentMeta
        .included_free_entrance_pax ||
        0,
    )} pax`,
  );

  setText(
    "entranceChargeableGuestsText",
    Number(
      currentEntranceAdjustmentMeta
        .chargeable_entrance_guests ||
        0,
    ),
  );

  setText(
    "entranceRateText",
    `₱${formatMoney(
      currentEntranceAdjustmentMeta
        .entrance_rate_per_pax,
    )}`,
  );

  setText(
    "entranceCollectedText",
    `₱${formatMoney(
      currentEntranceAdjustmentMeta
        .entrance_fee_collected,
    )}`,
  );

  setText(
    "grossEntranceFeeText",
    `₱${formatMoney(
      currentEntranceAdjustmentMeta
        .gross_entrance_fee,
    )}`,
  );

  setText(
    "entranceSeniorDiscountText",
    `-₱${formatMoney(
      preview.seniorDiscount,
    )}`,
  );

  setText(
    "entrancePwdDiscountText",
    `-₱${formatMoney(
      preview.pwdDiscount,
    )}`,
  );

  setText(
    "entranceKidDiscountText",
    `-₱${formatMoney(
      preview.kidDiscount,
    )}`,
  );

  setText(
    "entranceTotalDeductionText",
    `-₱${formatMoney(
      preview.totalDeduction,
    )}`,
  );

  setText(
    "finalEntranceFeeText",
    `₱${formatMoney(
      preview.finalEntranceFee,
    )}`,
  );

  setText(
    "remainingEntranceFeeText",
    `₱${formatMoney(
      preview.remainingEntranceFee,
    )}`,
  );

  setText(
    "entranceOverpaidText",
    `₱${formatMoney(
      preview.overpaidEntranceFee,
    )}`,
  );

  const overpaidRow =
    document.getElementById(
      "entranceOverpaidRow",
    );

  if (overpaidRow) {
    overpaidRow.classList.toggle(
      "show",
      preview.overpaidEntranceFee >
        0,
    );
  }

  const reconciliationPanel =
    document.getElementById(
      "entranceReconciliationPanel",
    );

  const reconcileButton =
    document.getElementById(
      "reconcileEntranceOverpaymentBtn",
    );

  const serverOverpayment =
    Number(
      currentEntranceAdjustmentMeta
        .entrance_fee_overpaid ||
        0,
    );

  const savedAdjustmentInvalid =
    Boolean(
      currentEntranceAdjustmentMeta
        .special_rate_adjustment_invalid,
    );

  if (reconciliationPanel) {
    reconciliationPanel.hidden =
      serverOverpayment <= 0;
  }

  setText(
    "entranceGrossCollectedText",
    `₱${formatMoney(
      currentEntranceAdjustmentMeta
        .entrance_fee_collected_gross ||
        0,
    )}`,
  );

  setText(
    "entranceReconciledOutText",
    `₱${formatMoney(
      currentEntranceAdjustmentMeta
        .entrance_fee_reconciled_out ||
        0,
    )}`,
  );

  setText(
    "entranceReconciliationAmountText",
    `₱${formatMoney(
      serverOverpayment,
    )}`,
  );

  if (reconcileButton) {
    reconcileButton.disabled =
      serverOverpayment <= 0 ||
      savedAdjustmentInvalid;

    reconcileButton.textContent =
      savedAdjustmentInvalid
        ? "Correct Entrance Adjustment First"
        : "Confirm Overpayment Reconciliation";
  }

  const policyNote =
    document.getElementById(
      "entranceAdjustmentPolicyNote",
    );

  if (policyNote) {
    const chargeableGuests =
      Number(
        currentEntranceAdjustmentMeta
          .chargeable_entrance_guests ||
          0,
      );

    const totalQualified =
      preview.seniorPax +
      preview.pwdPax +
      preview.kidFreePax;

    const specialRate =
      Number(
        currentEntranceAdjustmentMeta
          .special_entrance_rate_per_pax ||
          0,
      );

    const isPercentPolicy = currentEntranceAdjustmentMeta.entrance_discount_policy === "percent_20_v1";
    const percentage = Number(currentEntranceAdjustmentMeta.senior_pwd_discount_rate || 0) * 100;
    const baseMessage =
      `Qualified discount pax: ${totalQualified} / ${chargeableGuests} chargeable entrance guests. ` +
      (isPercentPolicy
        ? `${percentage}% entrance fee discount per qualified Senior/PWD/Kid guest. Discounted rate: ₱${formatMoney(specialRate)}.`
        : `This reservation retains its original special entrance rate of ₱${formatMoney(specialRate)} per qualified guest.`);

    const policySavedAdjustmentInvalid =
      Boolean(
        currentEntranceAdjustmentMeta
          .special_rate_adjustment_invalid,
      );

    if (
      totalQualified >
      chargeableGuests ||
      policySavedAdjustmentInvalid
    ) {
      policyNote.classList.add(
        "invalid",
      );

      policyNote.textContent =
        `${baseMessage} The saved/current special-rate quantities exceed the allowed chargeable guest count. Correct the quantities and Apply Entrance Adjustment before collection or checkout.`;
    } else {
      policyNote.classList.remove(
        "invalid",
      );

      policyNote.textContent =
        baseMessage;
    }
  }
}

// ------------------------------------------------------------
// Validate UI values before calling the backend.
// Backend validates again for security and consistency.
// ------------------------------------------------------------

function validateEntranceAdjustmentInput() {
  const values =
    getEntranceAdjustmentPaxValues();

  const inputs = [
    {
      label:
        "Senior Citizen pax",
      value:
        values.seniorPax,
    },
    {
      label:
        "PWD pax",
      value:
        values.pwdPax,
    },
    {
      label:
        "Kid special-rate pax",
      value:
        values.kidFreePax,
    },
  ];

  for (
    const input
    of inputs
  ) {
    if (
      !Number.isInteger(
        input.value,
      ) ||
      input.value < 0
    ) {
      return {
        valid: false,
        message:
          `${input.label} must be a whole number and cannot be negative.`,
      };
    }
  }

  const totalQualified =
    values.seniorPax +
    values.pwdPax +
    values.kidFreePax;

  const original = currentEntranceAdjustmentMeta.online_recognized_counts || {};
  const hasOnline = Number(original.senior || 0) + Number(original.pwd || 0) > 0;
  if (totalQualified <= 0 && !hasOnline) {
    return {
      valid: false,
      message:
        "Enter at least one Senior Citizen, PWD, or Kid special-rate guest before applying an entrance adjustment.",
    };
  }

  const chargeableGuests =
    Number(
      currentEntranceAdjustmentMeta
        .chargeable_entrance_guests ||
        0,
    );

  if (
    totalQualified >
    chargeableGuests
  ) {
    return {
      valid: false,
      message:
        "Total qualified Senior/PWD/Kid pax cannot be greater than the chargeable entrance guest count.",
    };
  }

  const note =
    String(
      document.getElementById(
        "entranceAdjustmentNoteInput",
      )?.value || "",
    ).trim();

  if (!note) {
    return {
      valid: false,
      message:
        "Please add a verification note for the entrance adjustment.",
    };
  }

  let additionalClaims = [];
  if (hasOnline) {
    const locked = currentEntranceAdjustmentMeta.online_locked_counts || {};
    const expected = {senior:values.seniorPax-Number(locked.senior||0),
      pwd:values.pwdPax-Number(locked.pwd||0),kid_free:values.kidFreePax};
    if (Object.values(expected).some(n => n < 0))
      return {valid:false,message:"Online discounts are locked. Only additional guests can be adjusted."};
    const raw = document.getElementById("additionalEntranceClaimDetails")?.value || "";
    const kinds = {senior:"senior",pwd:"pwd",kid:"kid_free"};
    for (const line of raw.split(/\r?\n/).filter(x=>x.trim())) {
      const [type,fullName,birthDate,idNumber,...extra] = line.split("|").map(x=>x.trim());
      const kind = kinds[type.toLowerCase()];
      if (!kind || !fullName || !/^\d{4}-\d{2}-\d{2}$/.test(birthDate||"") || (kind!=="kid_free"&&!idNumber) || extra.length)
        return {valid:false,message:"Enter each additional guest using the shown name, birthdate and ID format."};
      additionalClaims.push({kind,fullName,birthDate,idNumber});
    }
    for (const kind of Object.keys(expected)) if (additionalClaims.filter(c=>c.kind===kind).length!==expected[kind])
      return {valid:false,message:"Additional guest details must match the additional qualified pax."};
  }
  return {
    valid: true,
    values,
    note,
    additionalClaims,
  };
}

// ------------------------------------------------------------
// Save Senior / PWD / Kid adjustments.
// ------------------------------------------------------------

async function saveEntranceAdjustment() {
  const loading=window.ArvicFDLoading;
  const release=loading.begin("entrance-adjustment",document.getElementById("saveEntranceAdjustmentBtn"),"Applying...",loading.ids(["entranceSeniorPaxInput","entrancePwdPaxInput","entranceKidFreePaxInput","entranceAdjustmentNoteInput","closeEntranceAdjustmentBtn","cancelEntranceAdjustmentBtn","removeEntranceAdjustmentBtn","collectEntranceFeeBtn","reconcileEntranceOverpaymentBtn"]));
  if(!release)return;
  try {await saveEntranceAdjustmentRequest();} finally {release();}
}

async function saveEntranceAdjustmentRequest() {
  if (
    !selectedEntranceAdjustmentBookingId
  ) {
    showMessage(
      "No selected reservation.",
      "error",
    );
    return;
  }

  const validation =
    validateEntranceAdjustmentInput();

  if (!validation.valid) {
    showMessage(
      validation.message,
      "error",
    );
    return;
  }

  const saveBtn =
    document.getElementById(
      "saveEntranceAdjustmentBtn",
    );

  const originalText =
    saveBtn?.textContent ||
    "Apply Entrance Adjustment";

  try {
    if (saveBtn) {
      saveBtn.disabled =
        true;

      saveBtn.textContent =
        "Applying...";
    }

    const response =
      await fetch(
        `${API_BASE}/bookings/${Number(
          selectedEntranceAdjustmentBookingId,
        )}/discounts`,
        {
          method: "PUT",
          headers: {
            Authorization: requireFrontDeskFinancialAuthorization(),
            "Content-Type":
              "application/json",
          },
          body:
            JSON.stringify({
              senior_pax:
                validation.values
                  .seniorPax,

              pwd_pax:
                validation.values
                  .pwdPax,

              kid_free_pax:
                validation.values
                  .kidFreePax,

              discount_note:
                validation.note,
              additional_claims: validation.additionalClaims || [],
            }),
        },
      );

    const data =
      await response.json();

    if (!response.ok) {
      throw new Error(
        data.message ||
          "Failed to save entrance adjustment.",
      );
    }

    showMessage(
      data.message ||
        "Entrance adjustments saved successfully.",
      "success",
    );

    closeEntranceAdjustmentModal(true);

    await loadGuestBookings();

    const filter =
      document.getElementById(
        "arrivalFilter",
      );

    if (filter) {
      filter.value =
        "inside";

      applyGuestFilters();
    }
  } catch (error) {
    console.error(
      "saveEntranceAdjustment error:",
      error,
    );

    showMessage(
      error.message ||
        "Failed to save entrance adjustment.",
      "error",
    );
  } finally {
    if (saveBtn) {
      saveBtn.disabled =
        false;

      saveBtn.textContent =
        originalText;
    }
  }
}

// ------------------------------------------------------------
// Remove all Senior/PWD/Kid rows for this reservation.
// ------------------------------------------------------------

async function removeEntranceAdjustment() {
  const online = currentEntranceAdjustmentMeta.online_recognized_counts || {};
  if (Number(online.senior || 0) + Number(online.pwd || 0) > 0) { showMessage("Online discounts cannot be removed. Adjust only additional eligible guests.", "error"); return; }
  if (
    !selectedEntranceAdjustmentBookingId
  ) {
    showMessage(
      "No selected reservation.",
      "error",
    );
    return;
  }

  await window.ArvicConfirm.run({
    title: "Remove entrance adjustments?",
    message: "This removes all Senior Citizen, PWD, and qualified kid entrance adjustments for this reservation.",
    confirmLabel: "Remove Adjustments",
    danger: true,
    action: async () => {
      const removeBtn =
        document.getElementById(
          "removeEntranceAdjustmentBtn",
        );

      const originalText =
        removeBtn?.textContent ||
        "Remove Adjustment";

      try {
        if (removeBtn) {
          removeBtn.disabled =
            true;

          removeBtn.textContent =
            "Removing...";
        }

        const response =
          await fetch(
            `${API_BASE}/bookings/${Number(
              selectedEntranceAdjustmentBookingId,
            )}/discounts`,
            {
              method:
                "DELETE",
              headers: {
                Authorization: requireFrontDeskFinancialAuthorization(),
                Accept:
                  "application/json",
              },
            },
          );

        const data =
          await response.json();

        if (!response.ok) {
          throw new Error(
            data.message ||
              "Failed to remove entrance adjustment.",
          );
        }

        showMessage(
          data.message ||
            "Entrance adjustments removed successfully.",
          "success",
        );

        closeEntranceAdjustmentModal();

        await loadGuestBookings();

        const filter =
          document.getElementById(
            "arrivalFilter",
          );

        if (filter) {
          filter.value =
            "inside";

          applyGuestFilters();
        }
      } catch (error) {
        console.error(
          "removeEntranceAdjustment error:",
          error,
        );

        showMessage(
          error.message ||
            "Failed to remove entrance adjustment.",
          "error",
        );
        throw error;
      } finally {
        if (removeBtn) {
          removeBtn.disabled =
            false;

          removeBtn.textContent =
            originalText;
        }
      }
    }
  });
}

// ------------------------------------------------------------
// Reconcile CURRENT server-calculated entrance overpayment.
// The browser never supplies the money amount.
// ------------------------------------------------------------

async function reconcileEntranceOverpayment() {
  if (!selectedEntranceAdjustmentBookingId) {
    showMessage(
      "No selected reservation.",
      "error",
    );
    return;
  }

  const reconciliationType =
    String(
      document.getElementById(
        "entranceReconciliationType",
      )?.value || "",
    )
      .trim()
      .toLowerCase();

  const note =
    String(
      document.getElementById(
        "entranceReconciliationNote",
      )?.value || "",
    ).trim();

  if (!["refund", "correction"].includes(reconciliationType)) {
    showMessage(
      "Choose a valid reconciliation type.",
      "error",
    );
    return;
  }

  if (!note) {
    showMessage(
      "Please add a reconciliation note.",
      "error",
    );

    document
      .getElementById(
        "entranceReconciliationNote",
      )
      ?.focus();

    return;
  }

  if (
    currentEntranceAdjustmentMeta
      .special_rate_adjustment_invalid
  ) {
    showMessage(
      "Correct the saved Entrance Adjustment before reconciling the overpayment.",
      "error",
    );
    return;
  }

  const amount =
    Number(
      currentEntranceAdjustmentMeta
        .entrance_fee_overpaid ||
        0,
    );

  if (amount <= 0) {
    showMessage(
      "No entrance overpayment currently requires reconciliation.",
      "error",
    );
    return;
  }

  const label =
    reconciliationType === "refund"
      ? "Refunded to Guest"
      : "Payment Correction / Void";

  await window.ArvicConfirm.run({
    title: "Confirm entrance overpayment reconciliation?",
    message: [`Type: ${label}`, `Current server-calculated overpayment: ₱${formatMoney(amount)}`, "", "The original entrance collection will be preserved for audit history.", "A separate reconciliation record will reduce the net entrance collected amount."].join("\n"),
    confirmLabel: "Confirm Reconciliation",
    danger: true,
    action: async () => {
      const button =
        document.getElementById(
          "reconcileEntranceOverpaymentBtn",
        );

      const originalText =
        button?.textContent ||
        "Confirm Overpayment Reconciliation";

      try {
        if (button) {
          button.disabled = true;
          button.textContent =
            "Reconciling...";
        }

        const response =
          await fetch(
            `${API_BASE}/bookings/${Number(
              selectedEntranceAdjustmentBookingId,
            )}/entrance-reconciliation`,
            {
              method: "POST",
              headers: {
                Authorization: requireFrontDeskFinancialAuthorization(),
                "Content-Type":
                  "application/json",
              },
              body: JSON.stringify({
                reconciliation_type:
                  reconciliationType,
                note,
              }),
            },
          );

        const data =
          await readJsonResponseSafely(
            response,
          );

        if (!response.ok) {
          throw new Error(
            data.message ||
              "Failed to reconcile entrance overpayment.",
          );
        }

        showMessage(
          data.message ||
            "Entrance overpayment reconciled successfully.",
          "success",
        );

        const noteInput =
          document.getElementById(
            "entranceReconciliationNote",
          );

        if (noteInput) {
          noteInput.value = "";
        }

        await loadEntranceAdjustment();
        await loadGuestBookings();

        const filter =
          document.getElementById(
            "arrivalFilter",
          );

        if (filter) {
          filter.value = "inside";
          applyGuestFilters();
        }
      } catch (error) {
        console.error(
          "reconcileEntranceOverpayment error:",
          error,
        );

        showMessage(
          error.message ||
            "Failed to reconcile entrance overpayment.",
          "error",
        );
        throw error;
      } finally {
        if (button) {
          button.disabled = false;
          button.textContent =
            originalText;
        }

        updateEntranceAdjustmentPreview();
      }
    }
  });
}

// ============================================================
// SECTION 10: RECORD STATE TEXT
// ============================================================

function getGuestStateMessage(
  booking,
) {
  const state =
    getGuestState(booking);

  if (state === "ready") {
    return "Confirmed reservation is ready for today's check-in.";
  }

  if (state === "inside") {
    return "Guest is already checked in and currently inside the resort.";
  }

  if (
    state ===
    "needs_payment"
  ) {
    return "Required payment must be verified before check-in.";
  }

  if (
    state === "upcoming"
  ) {
    if (getCheckInDateState(booking) === "not_started") {
      return "Scheduled check-in time has not started yet. Entry is not allowed.";
    }
    return `Scheduled check-in: ${formatDate(
      getCheckInDateOnly(
        booking,
      ),
    )}.`;
  }

  if (state === "passed") {
    if (getCheckInDateState(booking) === "expired") {
      return "Scheduled checkout time has already passed. Check-in is no longer allowed.";
    }
    return "Scheduled check-in date has already passed. Review this reservation manually.";
  }

  return "Review this reservation before processing guest entry.";
}

// ============================================================
// SECTION 11: BOOKING HELPERS
// ============================================================

function getReservationStatus(
  booking,
) {
  return String(
    booking.status ||
      booking
        .reservation_status ||
      "pending",
  ).toLowerCase();
}

function getPaymentStatus(
  booking,
) {
  return String(
    booking.payment_status ||
      "pending",
  ).toLowerCase();
}

function isCheckedIn(booking) {
  const raw =
    booking.is_checked_in;

  return (
    raw === true ||
    Number(raw || 0) === 1 ||
    String(raw || "")
      .toLowerCase() ===
      "true"
  );
}

function getGuestName(booking) {
  const direct =
    booking.customer_name ||
    booking.fullname ||
    booking.guest_name ||
    booking.name;

  if (direct) {
    return String(
      direct,
    ).trim();
  }

  return (
    [
      booking.first_name,
      booking.middle_name,
      booking.last_name,
    ]
      .filter(Boolean)
      .join(" ")
      .trim() ||
    "Guest"
  );
}

function getAccommodationName(
  booking,
) {
  return (
    booking
      .accommodation_list ||
    booking.room_name ||
    booking
      .accommodation_name ||
    booking.items
      ?.map(
        (item) =>
          item
            .accommodation_name,
      )
      .filter(Boolean)
      .join(", ") ||
    "N/A"
  );
}

function getCheckInTime(
  booking,
) {
  return (
    booking.check_in_time ||
    booking.items?.[0]
      ?.check_in_time ||
    ""
  );
}

function getCheckOutDate(
  booking,
) {
  return normalizeDateKey(
    booking.check_out ||
      booking
        .check_out_date ||
      booking.items?.[0]
        ?.check_out_date ||
      "",
  );
}

function getCheckOutTime(
  booking,
) {
  return (
    booking.check_out_time ||
    booking.items?.[0]
      ?.check_out_time ||
    ""
  );
}

// ============================================================
// SECTION 12: FORMATTING
// ============================================================

function formatGuestState(
  state,
) {
  const labels = {
    ready:
      "Ready Today",
    inside:
      "Inside Resort",
    needs_payment:
      "Needs Payment",
    upcoming:
      "Upcoming",
    passed:
      "Date Passed",
    other:
      "Review",
  };

  return (
    labels[state] ||
    titleCase(state)
  );
}

function formatReservationStatus(
  status,
) {
  const labels = {
    pending:
      "Pending",
    approved:
      "Reservation Confirmed",
    completed:
      "Completed",
    cancelled:
      "Cancelled",
    rejected:
      "Rejected",
  };

  return (
    labels[status] ||
    titleCase(status)
  );
}

function formatPaymentStatus(
  status,
) {
  const labels = {
    pending:
      "Pending",
    unpaid:
      "Unpaid",
    partially_paid:
      "Partially Paid",
    paid:
      "Paid",
    rejected:
      "Rejected",
  };

  return (
    labels[status] ||
    titleCase(status)
  );
}

function titleCase(value) {
  return String(
    value || "",
  )
    .replace(
      /_/g,
      " ",
    )
    .replace(
      /\b\w/g,
      (
        character,
      ) =>
        character.toUpperCase(),
    );
}

function formatDate(value) {
  if (!value) {
    return "-";
  }

  const date =
    new Date(
      `${value}T00:00:00`,
    );

  if (
    Number.isNaN(
      date.getTime(),
    )
  ) {
    return value;
  }

  return date.toLocaleDateString(
    "en-PH",
    {
      year:
        "numeric",
      month:
        "short",
      day:
        "numeric",
    },
  );
}

function formatTime(value) {
  if (!value) {
    return "-";
  }

  const match =
    String(
      value,
    ).match(
      /^(\d{1,2}):(\d{2})/,
    );

  if (!match) {
    return value;
  }

  const date =
    new Date();

  date.setHours(
    Number(match[1]),
    Number(match[2]),
    0,
    0,
  );

  return date.toLocaleTimeString(
    "en-PH",
    {
      hour:
        "numeric",
      minute:
        "2-digit",
    },
  );
}

function toMoney(value) {
  const amount =
    Number(
      value || 0,
    );

  return Number.isFinite(
    amount,
  )
    ? amount
    : 0;
}

function formatMoney(value) {
  return Number(
    value || 0,
  ).toLocaleString(
    "en-PH",
    {
      minimumFractionDigits:
        2,
      maximumFractionDigits:
        2,
    },
  );
}

// ============================================================
// SECTION 13: DOM / MESSAGE HELPERS
// ============================================================

function setGuestRecords(html) {
  const container =
    document.getElementById(
      "guestRecords",
    );

  if (container) {
    container.innerHTML =
      html;
  }
}

function showMessage(
  message,
  type = "success",
) {
  if (
    typeof showToast ===
    "function"
  ) {
    showToast(
      message,
      type,
    );
    return;
  }

  alert(message);
}

function escapeHtml(value) {
  return String(
    value ?? "",
  )
    .replace(
      /&/g,
      "&amp;",
    )
    .replace(
      /</g,
      "&lt;",
    )
    .replace(
      />/g,
      "&gt;",
    )
    .replace(
      /"/g,
      "&quot;",
    )
    .replace(
      /'/g,
      "&#039;",
    );
}
