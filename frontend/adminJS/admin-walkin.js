// Browser behavior for admin walkin. Handles clicks, reads API results and updates the page.
// Note: Keep existing behavior unchanged when adding new features.
const ADMIN_WALKIN_DRAFT_KEY = "smartresort_admin_walkin_draft_v2";
const ADMIN_WALKIN_SUCCESS_RESET_KEY = "smartresort_admin_walkin_success_reset";

let availableAccommodations = [];
let bookingItemCounter = 0;
// Preview-only slot lookups are cancellable and do not create reservations.
const manualSlotRequests = new WeakMap();
let manualPaymentChecking = false;

document.addEventListener("DOMContentLoaded", async () => {
  if (!checkAdminAccess()) {
    return;
  }
  setupLogout();
  setupGlobalPickerClose();
  prepareManualReservationDraft();
  setupManualForm();
  setupContactNumberInputGuard();
  setupReservationTypeField();
  setupManualReservationDateRules();

  const restoreDraft = shouldRestoreManualDraft();

  if (!restoreDraft) {
    forceClearManualForm();
  }

  await loadAccommodations();

  if (restoreDraft) {
    restoreDraftIfAny();
  } else {
    ensureAtLeastOneBookingItem();
    refreshAllAccommodationPickers();
    updateSummary();

    setTimeout(() => {
      forceClearManualForm();
      ensureAtLeastOneBookingItem();
      refreshAllAccommodationPickers();
      updateSummary();
    }, 200);
  }
});

function checkAdminAccess() {
  let user = null;

  try {
    user = JSON.parse(
      localStorage.getItem("user") || "null",
    );
  } catch (error) {
    console.error(
      "Manual reservation user parse error:",
      error,
    );
  }

  if (!user) {
    alert("Please login first.");

    window.location.replace(
      "../authHTML/login.html",
    );

    return false;
  }

  let role = String(user.role || "")
    .trim()
    .toLowerCase();

  if (role === "staff") {
    role = "frontdesk";
  }

  if (role === "frontdesk") {
    return true;
  }

  const routes = {
    admin: "admin.html",
    manager:
      "../managerHTML/managerDashboard.html",
    housekeeping:
      "../housekeepingHTML/housekeepingDashboard.html",
    customer:
      "../customerHTML/index.html",
  };

  alert(
    "Access denied. Manual reservations are handled by Front Desk.",
  );

  window.location.replace(
    routes[role] ||
      "../authHTML/login.html",
  );

  return false;
}

function setupLogout() {
  const logoutBtn = document.getElementById("logoutBtn");
  if (!logoutBtn) return;

  logoutBtn.addEventListener("click", (e) => {
    e.preventDefault();

    localStorage.removeItem("user");

    if (typeof showToast === "function") {
      showToast("Logged out successfully.", "success");
    }

    setTimeout(() => {
      window.location.href = "../authHTML/login.html";
    }, 700);
  });
}

async function loadAccommodations() {
  try {
    const response = await fetch(`${API_BASE}/rooms/available`);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to load accommodations.");
    }

    if (Array.isArray(data)) {
      availableAccommodations = data;
    } else if (Array.isArray(data.rooms)) {
      availableAccommodations = data.rooms;
    } else if (Array.isArray(data.accommodations)) {
      availableAccommodations = data.accommodations;
    } else {
      availableAccommodations = [];
    }

    console.log("[admin-walkin] Loaded accommodations:", availableAccommodations.length);

    if (!availableAccommodations.length) {
      showMessage("No available accommodations found.", "error");
      return;
    }

    refreshAllAccommodationPickers();
    updateSummary();
  } catch (error) {
    console.error("loadAccommodations error:", error);
    showMessage(error.message || "Failed to load accommodations.", "error");
  }
}

// UI-149G: shared user-triggered append action; draft restoration stays unchanged.
function addManualItemFromAction() {
  if (manualPaymentChecking || document.getElementById("addItemBtn")?.disabled) return;
  addBookingItem();
  const cards = document.querySelectorAll(".booking-item-card");
  const latestCard = cards[cards.length - 1];
  if (latestCard) {
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    latestCard.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  }
}

function setupManualForm() {
  const addItemBtn = document.getElementById("addItemBtn");
  const form = document.getElementById("walkInForm");

  if (addItemBtn) {
    addItemBtn.addEventListener("click", addManualItemFromAction);
  }

  [
    document.getElementById("guestCount"),
    document.getElementById("entranceType"),
    document.getElementById("customerNote"),
    document.getElementById("firstName"),
    document.getElementById("middleName"),
    document.getElementById("lastName"),
    document.getElementById("contactNo"),
    document.getElementById("manualReservationType"),
  ].forEach((el) => {
    if (el) {
      el.addEventListener("input", updateSummary);
      el.addEventListener("change", updateSummary);
    }
  });

  if (form) {
    form.addEventListener("submit", goToPaymentScreen);
  }
}

function setupReservationTypeField() {
  if (document.getElementById("manualReservationType")) {
    return;
  }

  const guestInfoSection = document.querySelector(".section-box");
  const firstNameField = document.getElementById("firstName");
  const targetGrid = firstNameField?.closest(".walkin-grid");

  if (!targetGrid && !guestInfoSection) {
    return;
  }

  const wrapper = document.createElement("div");
  wrapper.className = targetGrid ? "walkin-group full-width" : "manual-type-injected-box";
  wrapper.innerHTML = `
    <label for="manualReservationType">Reservation Type</label>
    <select id="manualReservationType" required>
      <option value="walkin">Walk-in / On-the-Day Guest</option>
      <option value="facebook">Facebook Messenger / Other Reservation</option>
    </select>
    <small class="field-help">
      Walk-in / On-the-Day is for guests already onsite. Facebook Messenger / Other Reservation is for bookings arranged through Messenger or another approved channel.
    </small>
  `;

  if (targetGrid) {
    targetGrid.insertBefore(wrapper, targetGrid.firstElementChild);
  } else {
    guestInfoSection.insertBefore(wrapper, guestInfoSection.firstElementChild?.nextSibling || null);
  }

  const reservationType = document.getElementById("manualReservationType");
  if (reservationType) {
    reservationType.addEventListener("change", updateSummary);
  }
}

function getManualReservationType() {
  return document.getElementById("manualReservationType")?.value || "walkin";
}

function formatManualReservationType(type) {
  return type === "facebook" ? "Facebook Messenger / Other Reservation" : "Walk-in / On-the-Day Guest";
}

function setupManualReservationDateRules() {
  const reservationType = document.getElementById("manualReservationType");

  if (
    reservationType &&
    reservationType.dataset.dateRuleBound !== "true"
  ) {
    reservationType.dataset.dateRuleBound = "true";

    reservationType.addEventListener("change", () => {
      applyManualReservationDateRules();
      updateSummary();
      scheduleAllManualSlotChecks();
    });
  }

  applyManualReservationDateRules();
}

// Stage Booking-17: live Time Slot previews for both Front Desk walk-in and
// Facebook/Messenger reservations. Reuse the EXISTING read-only conflict API.
// These previews are advisory; final save still validates on the server.
function getManualBookingCards() {
  return [...document.querySelectorAll(".booking-item-card")];
}

function getManualSlotCandidate(card, slotType) {
  const id = Number(card.querySelector(".accommodation-value")?.value || 0);
  const accommodation = getAccommodationById(id);
  const date = String(card.querySelector(".date-input")?.value || "");
  const duration = getStayDuration({
    stay_duration: card.querySelector(".stay-duration-select")?.value || 1,
  });
  const slot = getSlotOptions(accommodation).find(item => item.value === slotType);
  if (!accommodation || !slot || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  const cleanDuration = ["day_extended", "night_extended"].includes(slotType) ? duration : 1;
  const endDate = calculateCheckOutDate(date, slot.start, slot.end, cleanDuration);
  return {
    accommodation_id: id, accommodation_name: accommodation.name,
    check_in_date: date, slot_type: slotType, stay_duration: cleanDuration,
    start: date + " " + slot.start, end: endDate + " " + slot.end,
  };
}

function getManualLocalConflict(card, candidate) {
  if (!candidate) return "";
  for (const other of getManualBookingCards()) {
    if (other === card) continue;
    const otherSlot = other.querySelector(".slot-select")?.value || "";
    const selected = getManualSlotCandidate(other, otherSlot);
    if (selected && selected.accommodation_id === candidate.accommodation_id &&
        candidate.start < selected.end && selected.start < candidate.end) {
      return candidate.accommodation_name +
        " has overlapping time slots within this manual reservation.";
    }
  }
  return "";
}

function cancelManualSlotRequest(card) {
  const active = manualSlotRequests.get(card);
  if (active?.timer) clearTimeout(active.timer);
  active?.controller?.abort();
  manualSlotRequests.delete(card);
}

function setManualItemAvailability(card, state, message) {
  if (!card?.isConnected) return;
  card.dataset.availabilityStatus = state;
  const note = card.querySelector(".manual-item-availability");
  if (note) {
    note.dataset.state = state;
    note.textContent = message;
  }
  updateManualPaymentNavigation();
}

function updateManualPaymentNavigation() {
  const cards = getManualBookingCards();
  const ready = cards.length > 0 && cards.every(
    card => card.dataset.availabilityStatus === "available"
  );
  const nextBtn = document.getElementById("manualNextPaymentBtn");
  if (nextBtn) {
    nextBtn.disabled = !ready || manualPaymentChecking;
    nextBtn.title = nextBtn.disabled
      ? "Select and verify all accommodation schedules before payment." : "";
  }
}

function getManualSlotLabel(state) {
  if (state === "available") return "Available";
  if (state === "unavailable") return "Unavailable";
  if (state === "error") return "Unable to verify";
  return "Checking...";
}

function getManualPrecheckState(card, candidate, results) {
  if (!candidate) return "incomplete";
  const today = getPhilippineTodayInputDate();
  const type = getManualReservationType();
  if (candidate.check_in_date < today ||
      (type === "walkin" && candidate.check_in_date !== today)) {
    return "unavailable";
  }
  // Use the EXISTING Manila-time guard for same-day expired schedules.
  const validation = validateManualReservationSchedules([candidate]);
  if (!validation.valid || getManualLocalConflict(card, candidate)) {
    return "unavailable";
  }
  return results?.[candidate.slot_type] || "checking";
}

function renderManualSlotStatuses(card, results = null) {
  if (!card?.isConnected) return;
  const select = card.querySelector(".slot-select");
  const hint = card.querySelector(".manual-slot-status");
  if (!select || !hint) return;
  const candidateRoom = getAccommodationById(Number(card.querySelector(".accommodation-value")?.value || 0));
  const date = String(card.querySelector(".date-input")?.value || "");
  // The room may be selected while the native dropdown still contains only
  // its placeholder after dynamic item insertion or a stale card lookup.
  // Restore four real slot choices before labeling their availability.
  if (candidateRoom) {
    const expected = getSlotOptions(candidateRoom);
    const actual = new Set([...select.options].map(option => option.value));
    if (expected.some(slot => !actual.has(slot.value))) {
      const previousSlot = select.value;
      populateSlotOptions(Number(card.dataset.itemId), card);
      if (expected.some(slot => slot.value === previousSlot)) {
        select.value = previousSlot;
        populateStayDurationOptions(Number(card.dataset.itemId), card);
      }
    }
    const capacity = card.querySelector(".capacity-display");
    if (capacity && (!capacity.value || capacity.value === "-")) {
      capacity.value = candidateRoom.max_capacity || 0;
    }
  }
  if (!candidateRoom || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    hint.dataset.state = "incomplete";
    hint.textContent = "Select an accommodation and date to check time slots.";
    setManualItemAvailability(card, "incomplete", "Choose a time slot to verify availability.");
    return;
  }
  let available = 0, unavailable = 0, errors = 0, pending = 0;
  const states = {};
  for (const slot of getSlotOptions(candidateRoom)) {
    const option = [...select.options].find(item => item.value === slot.value);
    if (!option) continue;
    const candidate = getManualSlotCandidate(card, slot.value);
    const state = getManualPrecheckState(card, candidate, results);
    states[slot.value] = state;
    option.textContent = slot.label + " (" + formatTimeDisplay(slot.start) +
      " - " + formatTimeDisplay(slot.end) + ") — " + getManualSlotLabel(state);
    option.disabled = state === "unavailable";
    if (state === "available") available++;
    else if (state === "unavailable") unavailable++;
    else if (state === "error") errors++;
    else pending++;
  }
  hint.dataset.state = pending ? "checking" : errors ? "error" :
    unavailable ? "mixed" : "available";
  if (pending) hint.textContent = "Checking live time slots for the selected date...";
  else if (errors === getSlotOptions(candidateRoom).length) {
    hint.textContent = "Availability could not be verified. Change the selection to retry.";
  } else {
    hint.textContent = available + " of 4 slots currently show available." +
      (errors ? " Some slots could not be verified." : "") +
      " All schedules will be rechecked before payment.";
  }

  if (select.value && states[select.value] === "unavailable") {
    select.value = "";
    const itemId = Number(card.dataset.itemId);
    populateStayDurationOptions(itemId);
    updateItemPreview(itemId);
    updateSummary();
    setManualItemAvailability(card, "incomplete",
      "This time slot is unavailable. Choose a different slot or date.");
    return;
  }
  if (!select.value) {
    setManualItemAvailability(card, "incomplete",
      "Select a time slot to continue.");
    return;
  }
  const state = states[select.value] || "checking";
  const detail = state === "available"
    ? "Selected schedule currently available. Final verification required."
    : state === "unavailable" ? "Selected schedule is unavailable."
    : state === "error" ? "Unable to verify selected schedule. Change the selection to retry."
    : "Checking selected schedule with the server...";
  setManualItemAvailability(card, state, detail);
}

async function requestManualSlotAvailability(candidate, signal) {
  const response = await fetch(API_BASE + "/bookings/check-item-availability", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Accept": "application/json" },
    body: JSON.stringify({
      mode: "add", accommodation_id: candidate.accommodation_id,
      slot_type: candidate.slot_type, check_in_date: candidate.check_in_date,
      stay_duration: candidate.stay_duration,
    }),
    signal, cache: "no-store",
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Availability check failed.");
  return { available: data.available === true,
    message: String(data.message || "Schedule unavailable.") };
}

function scheduleManualSlotCheck(card) {
  if (!card?.isConnected) return;
  const room = getAccommodationById(Number(card.querySelector(".accommodation-value")?.value || 0));
  const date = String(card.querySelector(".date-input")?.value || "");
  const duration = getStayDuration({
    stay_duration: card.querySelector(".stay-duration-select")?.value || 1,
  });
  const type = getManualReservationType();
  if (!room || !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      date < getPhilippineTodayInputDate() ||
      (type === "walkin" && date !== getPhilippineTodayInputDate())) {
    cancelManualSlotRequest(card);
    renderManualSlotStatuses(card);
    return;
  }
  const key = JSON.stringify({ id: Number(room.id), date, duration, type });
  const cached = manualSlotRequests.get(card);
  // 15-second hint cache saves requests when switching only the selected slot.
  // A network error is not cached and must never be called "booked".
  if (cached?.key === key && Date.now() - cached.started < 15000 &&
      (!cached.results || Object.values(cached.results).every(x => x !== "error"))) {
    renderManualSlotStatuses(card, cached.results);
    return;
  }
  cancelManualSlotRequest(card);
  const controller = new AbortController();
  const request = { key, controller, started: Date.now(), results: null, timer: null };
  manualSlotRequests.set(card, request);
  renderManualSlotStatuses(card);
  request.timer = setTimeout(async () => {
    const slots = getSlotOptions(room);
    // Expired same-day slots can be classified locally without any API call.
    const checks = await Promise.allSettled(slots.map(async slot => {
      const candidate = getManualSlotCandidate(card, slot.value);
      if (!candidate || !validateManualReservationSchedules([candidate]).valid) {
        return "unavailable";
      }
      const result = await requestManualSlotAvailability(candidate, controller.signal);
      return result.available ? "available" : "unavailable";
    }));
    if (controller.signal.aborted || !card.isConnected ||
        manualSlotRequests.get(card) !== request) return;
    request.results = {};
    slots.forEach((slot, index) => {
      const check = checks[index];
      request.results[slot.value] = check.status === "fulfilled"
        ? check.value : "error";
    });
    renderManualSlotStatuses(card, request.results);
  }, 300);
}

function scheduleAllManualSlotChecks() {
  for (const card of getManualBookingCards()) scheduleManualSlotCheck(card);
  updateManualPaymentNavigation();
}

// Prevent navigations based on an old green label: recheck every selected
// item just before creating the payment draft. This does not create a booking.
async function verifyManualSlotsBeforePayment(cards) {
  const signature = JSON.stringify({
    reservationType: getManualReservationType(),
    selections: cards.map(card =>
      getManualSlotCandidate(card, card.querySelector(".slot-select")?.value || "")),
  });
  const selections = cards.map(card =>
    getManualSlotCandidate(card, card.querySelector(".slot-select")?.value || ""));
  if (selections.some(x => !x)) return false;
  for (let i = 0; i < cards.length; i++) {
    if (getManualPrecheckState(cards[i], selections[i], {}) === "unavailable") {
      setManualItemAvailability(cards[i], "unavailable",
        "This schedule has ended or overlaps another accommodation item.");
      return false;
    }
  }
  const results = await Promise.allSettled(
    selections.map(selection => requestManualSlotAvailability(selection)),
  );
  const afterSignature = JSON.stringify({
    reservationType: getManualReservationType(),
    selections: cards.map(card =>
      getManualSlotCandidate(card, card.querySelector(".slot-select")?.value || "")),
  });
  if (signature !== afterSignature) {
    showMessage("Reservation schedule changed during verification. Try again.", "error");
    scheduleAllManualSlotChecks();
    return false;
  }
  let allowed = true;
  results.forEach((result, index) => {
    if (result.status !== "fulfilled") {
      allowed = false;
      setManualItemAvailability(cards[index], "error",
        "Could not verify this schedule. Please retry.");
      return;
    }
    const valid = result.value.available;
    if (!valid) allowed = false;
    setManualItemAvailability(cards[index], valid ? "available" : "unavailable",
      valid ? "Verified before payment." : result.value.message);
  });
  if (!allowed) showMessage(
    "One or more time slots are unavailable or could not be verified.", "error");
  return allowed;
}

function getPhilippineTodayInputDate() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Manila",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const values = {};

  parts.forEach((part) => {
    values[part.type] = part.value;
  });

  return `${values.year}-${values.month}-${values.day}`;
}

function applyManualReservationDateRules() {
  const today = getPhilippineTodayInputDate();
  const reservationType = getManualReservationType();
  const dateInputs = [
    ...document.querySelectorAll(".booking-item-card .date-input"),
  ];

  dateInputs.forEach((dateInput) => {
    dateInput.min = today;

    if (reservationType === "walkin") {
      dateInput.max = today;
      dateInput.value = today;
      dateInput.title = "Walk-in reservations are limited to today only.";
    } else {
      dateInput.removeAttribute("max");
      dateInput.title =
        "Facebook/Messenger reservations may use today or a future date.";

      if (!dateInput.value || dateInput.value < today) {
        dateInput.value = today;
      }
    }

    const card = dateInput.closest(".booking-item-card");
    const itemId = Number(card?.dataset?.itemId || 0);

    if (itemId) {
      updateItemPreview(itemId, card);
    }
  });
  scheduleAllManualSlotChecks();
}

// Bug #006: evaluate FIXED checkout date/time in Philippine time, not only
// the selected calendar date. A late walk-in remains valid until checkout.
function validateManualReservationSchedules(items) {
  return ManualScheduleGuard.validateItems(
    items, availableAccommodations, getSlotOptions,
  );
}

function validateSelectedItemSchedule(itemId) {
  const card = document.querySelector(
    `.booking-item-card[data-item-id="${itemId}"]`,
  );
  if (!card) return { valid: true };

  const accommodationId = Number(card.querySelector(".accommodation-value")?.value);
  const slotType = card.querySelector(".slot-select")?.value;
  const checkInDate = card.querySelector(".date-input")?.value;
  if (!accommodationId || !slotType || !checkInDate) return { valid: true };

  const stayDuration = Number(card.querySelector(".stay-duration-select")?.value || 1);
  return validateManualReservationSchedules([{
    accommodation_id: accommodationId,
    slot_type: slotType,
    check_in_date: checkInDate,
    stay_duration: stayDuration,
  }]);
}

function warnIfSelectedScheduleEnded(itemId) {
  const result = validateSelectedItemSchedule(itemId);
  if (!result.valid) showMessage(result.message, "error");
}

function validateManualReservationDates(items, reservationType) {
  const today = getPhilippineTodayInputDate();

  for (const item of items) {
    const checkInDate = String(item?.check_in_date || "").slice(0, 10);

    if (!checkInDate) {
      return {
        valid: false,
        message: "Each accommodation item must have a reservation date.",
      };
    }

    if (reservationType === "walkin" && checkInDate !== today) {
      return {
        valid: false,
        message:
          "Walk-in guests must use today's reservation date because they are already onsite.",
      };
    }

    if (reservationType === "facebook" && checkInDate < today) {
      return {
        valid: false,
        message:
          "Facebook/Messenger reservations cannot use a past reservation date.",
      };
    }
  }

  return {
    valid: true,
    message: "",
  };
}

function setupContactNumberInputGuard() {
  const contactInput = document.getElementById("contactNo");
  if (!contactInput) return;

  contactInput.setAttribute("inputmode", "numeric");
  contactInput.setAttribute("maxlength", "11");
  contactInput.setAttribute("placeholder", "Example: 09123456789");
  contactInput.setAttribute("autocomplete", "off");

  contactInput.addEventListener("input", () => {
    contactInput.value = String(contactInput.value || "")
      .replace(/\D/g, "")
      .slice(0, 11);
  });
}

function isValidPhilippineMobileNumber(contactNo) {
  return /^09\d{9}$/.test(String(contactNo || "").trim());
}

async function goToPaymentScreen(e) {
  e.preventDefault();
  if (manualPaymentChecking) return;

  const first_name = document.getElementById("firstName").value.trim();
  const middle_name = document.getElementById("middleName").value.trim();
  const last_name = document.getElementById("lastName").value.trim();
  const contact_no = document.getElementById("contactNo").value.trim();
  const reservation_type = getManualReservationType();
  const guest_count = Number(document.getElementById("guestCount").value);
  const entrance_type = document.getElementById("entranceType").value;
  const customerNote = document.getElementById("customerNote").value.trim();
  const items = collectBookingItems();

  if (!first_name || !last_name || !contact_no || !guest_count) {
    showMessage("Please fill in all required guest information.", "error");
    return;
  }

  if (!window.GuestNameValidation.hasValidNameParts(first_name, middle_name, last_name)) {
    showMessage(window.GuestNameValidation.NAME_ERROR, "error");
    return;
  }

  if (!isValidPhilippineMobileNumber(contact_no)) {
    showMessage("Contact number must be exactly 11 digits and start with 09.", "error");
    document.getElementById("contactNo")?.focus();
    return;
  }

  if (items.length && (!Number.isSafeInteger(guest_count) || guest_count < 1 || guest_count > getSelectedGuestCapacity())) {
    showMessage("Guest count must be within the selected accommodation capacity.", "error");
    return;
  }

  if (!items.length) {
    showMessage("Please add at least one accommodation item.", "error");
    return;
  }
  const cards = getManualBookingCards();
  // Previously incomplete cards were omitted from collectBookingItems().
  // Never proceed with only a subset of the selected accommodations.
  if (items.length !== cards.length) {
    showMessage("Select an accommodation, date and time slot for every item.", "error");
    return;
  }

  const reservationDateValidation =
    validateManualReservationDates(items, reservation_type);

  if (!reservationDateValidation.valid) {
    showMessage(reservationDateValidation.message, "error");
    applyManualReservationDateRules();
    return;
  }

  // Do not write a payment-page draft when ANY selected slot has fully ended.
  // Re-check at submit time because a valid window can expire while the form
  // is open. The backend independently rejects expired schedules as well.
  const scheduleValidation = validateManualReservationSchedules(items);

  if (!scheduleValidation.valid) {
    showMessage(scheduleValidation.message, "error");
    const invalidCard = document.querySelectorAll(".booking-item-card")[
      scheduleValidation.itemIndex
    ];
    invalidCard?.querySelector(".slot-select")?.focus();
    return;
  }

  // Advisory labels can go stale. Require a fresh conflict check for ALL
  // selected schedules before writing the manual payment-page draft.
  const loading=window.ArvicFDLoading;
  const release=loading.begin("manual-availability",document.getElementById("manualNextPaymentBtn"),"Checking Availability...",Array.from(document.getElementById("walkInForm").elements));
  if(!release)return;
  manualPaymentChecking = true;
  updateManualPaymentNavigation();
  let verified = false;
  try {
    verified = await verifyManualSlotsBeforePayment(cards);
  } catch (error) {
    console.error("Manual pre-payment schedule verification:", error);
    showMessage("Unable to verify availability. Please retry.", "error");
  } finally {
    manualPaymentChecking = false;
    release();
    updateManualPaymentNavigation();
  }
  if (!verified) return;
  if (JSON.stringify(collectBookingItems()) !== JSON.stringify(items) ||
      getManualReservationType() !== reservation_type ||
      !validateManualReservationSchedules(items).valid) {
    showMessage("Your schedule changed during verification. Please retry.", "error");
    scheduleAllManualSlotChecks();
    return;
  }

  const draft = {
    first_name,
    middle_name,
    last_name,
    contact_no,
    reservation_type,
    guest_count,
    entrance_type,
    note: customerNote,
    items,
    saved_at: new Date().toISOString(),
  };

  sessionStorage.setItem(ADMIN_WALKIN_DRAFT_KEY, JSON.stringify(draft));

  window.location.href = "admin-walkin-payment.html";
}

function addBookingItem(preselectedId = null) {
  const wrap = document.getElementById("bookingItemsWrap");
  if (!wrap) return;

  bookingItemCounter += 1;

  const itemId = bookingItemCounter;
  const today = getPhilippineTodayInputDate();

  const card = document.createElement("div");
  card.className = "booking-item-card";
  card.dataset.itemId = itemId;

  card.innerHTML = `
    <div class="booking-item-header">
      <div class="booking-item-title">Accommodation Item ${itemId}</div>

      ${
        bookingItemCounter > 1
          ? `<button type="button" class="remove-item-btn" data-remove-id="${itemId}">Remove</button>`
          : ""
      }
    </div>

    <div class="walkin-grid">
      <div class="walkin-group full-width">
        <label>Accommodation</label>

        <div class="custom-accommodation-picker" data-item-id="${itemId}">
          <input
            type="hidden"
            class="accommodation-value"
            data-item-id="${itemId}"
            value=""
          />

          <button
            type="button"
            class="accommodation-picker-button"
            data-item-id="${itemId}"
          >
            <span class="accommodation-picker-label">Select accommodation</span>
            <span class="accommodation-picker-arrow">▼</span>
          </button>

          <div class="accommodation-picker-panel" data-item-id="${itemId}">
            <input
              type="text"
              class="accommodation-search-input"
              data-item-id="${itemId}"
              placeholder="Search room, cottage, or function area..."
            />

            <div
              class="accommodation-options-list"
              data-item-id="${itemId}"
            ></div>
          </div>
        </div>
      </div>

      <div class="walkin-group">
        <label>Reservation Date</label>
        <input
          type="date"
          class="date-input"
          data-item-id="${itemId}"
          min="${today}"
          value="${today}"
        />
      </div>

      <div class="walkin-group">
        <label for="manualSlot-${itemId}">Time Slot</label>
        <select id="manualSlot-${itemId}" class="slot-select" data-item-id="${itemId}"
          aria-describedby="manualSlotStatus-${itemId}">
          <option value="">Select time slot</option>
        </select>
        <small class="manual-slot-status" id="manualSlotStatus-${itemId}"
          role="status" aria-live="polite" data-state="incomplete">
          Select an accommodation and date to check available slots.
        </small>
      </div>

      <div class="walkin-group">
        <label>Stay Duration</label>
        <select class="stay-duration-select" data-item-id="${itemId}">
          <option value="1">1 day only</option>
        </select>
        <small class="field-help">
          Day Tour and Night are fixed schedules. Day/Night 22 Hours or 23 Hours can be 1 to 5 days depending on category.
        </small>
      </div>

      <div class="walkin-group">
        <label>Maximum Capacity (display only)</label>
        <div class="manual-capacity-wrap">
          <input
            type="text"
            class="capacity-display"
            data-item-id="${itemId}"
            value="-"
            aria-label="Maximum capacity in guests"
            readonly disabled tabindex="-1"
          />
          <svg class="manual-capacity-lock" aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3.5" y="7" width="9" height="7" rx="1.5"/><path d="M5.5 7V4.5a2.5 2.5 0 0 1 5 0V7"/></svg>
        </div>
        <small class="field-help">Guests · capacity reference only</small>
      </div>
    </div>

    <div class="slot-preview" id="slotPreview-${itemId}">
      Select an accommodation and slot to preview its schedule and price.
    </div>
    <p class="manual-item-availability" role="status" aria-live="polite"
      data-state="incomplete">Choose a time slot to verify availability.</p>
    <div class="manual-item-footer">
      <button type="button" class="manual-add-item-btn"><span aria-hidden="true">+</span> Add Accommodation</button>
    </div>
  `;

  wrap.appendChild(card);
  card.querySelector(".manual-add-item-btn")?.addEventListener("click", addManualItemFromAction);

  const removeBtn = card.querySelector(".remove-item-btn");
  const slotSelect = card.querySelector(".slot-select");
  const stayDurationSelect = card.querySelector(".stay-duration-select");
  const dateInput = card.querySelector(".date-input");

  bindAccommodationPicker(card, itemId);

  if (removeBtn) {
    removeBtn.addEventListener("click", () => {
      cancelManualSlotRequest(card);
      card.remove();
      updateSummary();
      refreshTitles();
      scheduleAllManualSlotChecks();
    });
  }

  slotSelect.addEventListener("change", () => {
    populateStayDurationOptions(itemId, card);
    updateItemPreview(itemId, card);
    updateSummary();
    warnIfSelectedScheduleEnded(itemId);
    scheduleAllManualSlotChecks();
  });

  if (stayDurationSelect) {
    stayDurationSelect.addEventListener("change", () => {
      updateItemPreview(itemId, card);
      updateSummary();
      warnIfSelectedScheduleEnded(itemId);
      scheduleAllManualSlotChecks();
    });
  }

  dateInput.addEventListener("input", () => {
    updateItemPreview(itemId, card);
    updateSummary();
    scheduleAllManualSlotChecks();
  });

  dateInput.addEventListener("change", () => {
    updateItemPreview(itemId, card);
    updateSummary();
    warnIfSelectedScheduleEnded(itemId);
    scheduleAllManualSlotChecks();
  });

  if (preselectedId) {
    setAccommodationSelection(card, itemId, preselectedId);
  }

  populateSlotOptions(itemId, card);
  populateStayDurationOptions(itemId, card);
  updateItemPreview(itemId, card);
  refreshTitles();
  applyManualReservationDateRules();
  scheduleAllManualSlotChecks();
}

function bindAccommodationPicker(card, itemId) {
  const pickerButton = card.querySelector(".accommodation-picker-button");
  const pickerPanel = card.querySelector(".accommodation-picker-panel");
  const searchInput = card.querySelector(".accommodation-search-input");

  if (!pickerButton || !pickerPanel || !searchInput) return;

  renderAccommodationOptions(card, itemId, "");

  pickerButton.addEventListener("click", (event) => {
    event.stopPropagation();

    const isOpen = pickerPanel.classList.contains("show");
    closeAllAccommodationPickers();

    if (!isOpen) {
      pickerPanel.classList.add("show");
      searchInput.value = "";
      renderAccommodationOptions(card, itemId, "");

      setTimeout(() => {
        searchInput.focus();
      }, 50);
    }
  });

  pickerPanel.addEventListener("click", (event) => {
    event.stopPropagation();
  });

  searchInput.addEventListener("input", () => {
    renderAccommodationOptions(card, itemId, searchInput.value);
  });
}

function renderAccommodationOptions(card, itemId, searchText = "") {
  const list = card.querySelector(".accommodation-options-list");
  if (!list) return;

  const query = String(searchText || "").trim().toLowerCase();

  const filtered = availableAccommodations.filter((item) => {
    const haystack = [
      item.name,
      item.category_name,
      item.map_label,
      item.description,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(query);
  });

  if (!filtered.length) {
    list.innerHTML = `
      <div class="accommodation-empty-state">
        No accommodation found.
      </div>
    `;
    return;
  }

  list.innerHTML = filtered
    .map((item) => {
      const capacity = Number(item.max_capacity || 0);
      const category = item.category_name || "Accommodation";
      const mapLabel = item.map_label || "No map label";

      return `
        <button
          type="button"
          class="accommodation-option-btn"
          data-accommodation-id="${escapeHtml(item.id)}"
        >
          <strong>${escapeHtml(item.name)}</strong>
          <span>
            ${escapeHtml(category)} • Capacity ${capacity} • ${escapeHtml(mapLabel)}
          </span>
        </button>
      `;
    })
    .join("");

  list.querySelectorAll(".accommodation-option-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const selectedId = Number(button.dataset.accommodationId);
      setAccommodationSelection(card, itemId, selectedId);
      closeAllAccommodationPickers();
    });
  });
}

function setAccommodationSelection(card, itemId, accommodationId) {
  const hiddenInput = card.querySelector(".accommodation-value");
  const label = card.querySelector(".accommodation-picker-label");

  const accommodation = getAccommodationById(accommodationId);

  if (!hiddenInput || !label) return;

  if (!accommodation) {
    hiddenInput.value = "";
    label.textContent = "Select accommodation";
  } else {
    hiddenInput.value = String(accommodation.id);
    label.textContent = `${accommodation.name} (${accommodation.category_name})`;
  }

  populateSlotOptions(itemId, card);
  updateItemPreview(itemId, card);
  updateSummary();
  scheduleAllManualSlotChecks();
}

function closeAllAccommodationPickers() {
  document.querySelectorAll(".accommodation-picker-panel").forEach((panel) => {
    panel.classList.remove("show");
  });
}

function setupGlobalPickerClose() {
  document.addEventListener("click", () => {
    closeAllAccommodationPickers();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeAllAccommodationPickers();
    }
  });
}

function refreshAllAccommodationPickers() {
  document.querySelectorAll(".booking-item-card").forEach((card) => {
    const itemId = Number(card.dataset.itemId || 0);
    if (!itemId) return;

    renderAccommodationOptions(card, itemId, "");
    populateSlotOptions(itemId, card);
    updateItemPreview(itemId, card);
  });
}

function prepareManualReservationDraft() {
  const cameFromPaymentPage = document.referrer.includes(
    "admin-walkin-payment.html"
  );

  const forceReset =
    sessionStorage.getItem(ADMIN_WALKIN_SUCCESS_RESET_KEY) === "1";

  if (forceReset) {
    sessionStorage.removeItem(ADMIN_WALKIN_DRAFT_KEY);
    sessionStorage.removeItem(ADMIN_WALKIN_SUCCESS_RESET_KEY);
    return;
  }

  if (!cameFromPaymentPage) {
    sessionStorage.removeItem(ADMIN_WALKIN_DRAFT_KEY);
  }
}

function shouldRestoreManualDraft() {
  const cameFromPaymentPage = document.referrer.includes(
    "admin-walkin-payment.html"
  );

  return cameFromPaymentPage && Boolean(sessionStorage.getItem(ADMIN_WALKIN_DRAFT_KEY));
}

function forceClearManualForm() {
  const form = document.getElementById("walkInForm");

  if (form) {
    form.setAttribute("autocomplete", "off");
    form.reset();
  }

  const fieldsToClear = [
    "firstName",
    "middleName",
    "lastName",
    "contactNo",
    "customerNote",
  ];

  fieldsToClear.forEach((id) => {
    const field = document.getElementById(id);
    if (field) {
      field.value = "";
      field.setAttribute("autocomplete", "off");
    }
  });

  const reservationType = document.getElementById("manualReservationType");
  if (reservationType) {
    reservationType.value = "walkin";
  }

  const guestCount = document.getElementById("guestCount");
  if (guestCount) {
    guestCount.value = "1";
    guestCount.setAttribute("autocomplete", "off");
  }

  const entranceType = document.getElementById("entranceType");
  if (entranceType) {
    entranceType.value = "pool_beach";
  }

  const wrap = document.getElementById("bookingItemsWrap");
  if (wrap) {
    wrap.innerHTML = "";
  }

  bookingItemCounter = 0;
}

function ensureAtLeastOneBookingItem() {
  const wrap = document.getElementById("bookingItemsWrap");
  if (!wrap) return;

  if (!wrap.querySelector(".booking-item-card")) {
    addBookingItem();
  }
}

function restoreDraftIfAny() {
  const raw = sessionStorage.getItem(ADMIN_WALKIN_DRAFT_KEY);
  if (!raw) return;

  try {
    const draft = JSON.parse(raw);

    if (draft.first_name) document.getElementById("firstName").value = draft.first_name;
    if (draft.middle_name) document.getElementById("middleName").value = draft.middle_name;
    if (draft.last_name) document.getElementById("lastName").value = draft.last_name;
    if (draft.contact_no) document.getElementById("contactNo").value = draft.contact_no;
    if (draft.reservation_type && document.getElementById("manualReservationType")) {
      document.getElementById("manualReservationType").value = draft.reservation_type;
    }
    if (draft.entrance_type) document.getElementById("entranceType").value = draft.entrance_type;
    if (draft.note) document.getElementById("customerNote").value = draft.note;

    if (Array.isArray(draft.items) && draft.items.length) {
      const wrap = document.getElementById("bookingItemsWrap");
      wrap.innerHTML = "";
      bookingItemCounter = 0;

      draft.items.forEach((item, index) => {
        addBookingItem(Number(item.accommodation_id) || null);

        const card = wrap.children[index];
        if (!card) return;

        const slotSelect = card.querySelector(".slot-select");
        const dateInput = card.querySelector(".date-input");

        setAccommodationSelection(card, Number(card.dataset.itemId), Number(item.accommodation_id) || null);

        slotSelect.value = item.slot_type || "";
        populateStayDurationOptions(Number(card.dataset.itemId), card);
        const stayDurationSelect = card.querySelector(".stay-duration-select");
        if (stayDurationSelect) stayDurationSelect.value = String(item.stay_duration || 1);
        dateInput.value = item.check_in_date || dateInput.value;

        updateItemPreview(Number(card.dataset.itemId), card);
      });
    }

    applyManualReservationDateRules();
    if (draft.guest_count) document.getElementById("guestCount").value = draft.guest_count;
    updateSummary();
  } catch (error) {
    console.error("restoreDraftIfAny error:", error);
  }
}

function refreshTitles() {
  // Cards keep stable internal IDs even when their displayed order changes.
  // Rewriting data-item-id would invalidate event handlers that captured the
  // original ID, causing a newly added card's slots/capacity not to update.
  document.querySelectorAll(".booking-item-card").forEach((card, index) => {
    const title = card.querySelector(".booking-item-title");
    if (title) title.textContent = `Accommodation Item ${index + 1}`;
  });
}

function getAccommodationById(id) {
  return (
    availableAccommodations.find((item) => Number(item.id) === Number(id)) ||
    null
  );
}

function getSlotOptions(accommodation) {
  if (!accommodation) return [];

  const category = String(accommodation.category_name || "").toLowerCase();

  const isRoom = category.includes("room");
  const isCottage =
    category.includes("cottage") ||
    category.includes("shade") ||
    category.includes("hut");
  const isFunction =
    category.includes("function") ||
    category.includes("pavilion");

  let dayStart = "08:00:00";
  let dayEnd = "18:00:00";
  let nightStart = "20:00:00";
  let nightEnd = "06:00:00";
  let dayExtendedEnd = "06:00:00";
  let nightExtendedEnd = "18:00:00";
  let extendedLabel = "23 Hours";

  if (isRoom) {
    dayStart = "07:00:00";
    dayEnd = "17:00:00";
    nightStart = "19:00:00";
    nightEnd = "05:00:00";
    dayExtendedEnd = "05:00:00";
    nightExtendedEnd = "17:00:00";
    extendedLabel = "22 Hours";
  } else if (isCottage) {
    dayStart = "06:00:00";
    dayEnd = "17:00:00";
    nightStart = "18:00:00";
    nightEnd = "05:00:00";
    dayExtendedEnd = "05:00:00";
    nightExtendedEnd = "17:00:00";
    extendedLabel = "23 Hours";
  } else if (isFunction) {
    dayStart = "08:00:00";
    dayEnd = "18:00:00";
    nightStart = "20:00:00";
    nightEnd = "06:00:00";
    dayExtendedEnd = "06:00:00";
    nightExtendedEnd = "18:00:00";
    extendedLabel = "23 Hours";
  }

  return [
    {
      value: "day_tour",
      label: "Day Tour",
      price: Number(accommodation.day_price || 0),
      start: dayStart,
      end: dayEnd,
    },
    {
      value: "night",
      label: "Night",
      price: Number(accommodation.overnight_price || 0),
      start: nightStart,
      end: nightEnd,
    },
    {
      value: "day_extended",
      label: `Day ${extendedLabel}`,
      price: Number(accommodation.extended_price || 0),
      start: dayStart,
      end: dayExtendedEnd,
    },
    {
      value: "night_extended",
      label: `Night ${extendedLabel}`,
      price: Number(accommodation.extended_price || 0),
      start: nightStart,
      end: nightExtendedEnd,
    },
  ];
}

function getStayDuration(item) {
  return Math.max(1, Math.min(5, Number(item?.stay_duration || 1)));
}

function getAllowedStayDurations(slotType) {
  return ["day_extended", "night_extended"].includes(slotType)
    ? [1, 2, 3, 4, 5]
    : [1];
}

function populateStayDurationOptions(itemId, cardOverride = null) {
  const card = cardOverride || document.querySelector(`.booking-item-card[data-item-id="${itemId}"]`);
  if (!card) return;

  const slotType = card.querySelector(".slot-select")?.value || "";
  const staySelect = card.querySelector(".stay-duration-select");
  if (!staySelect) return;

  const previousValue = Number(staySelect.value || 1);
  const allowed = getAllowedStayDurations(slotType);
  const canExtendStay = ["day_extended", "night_extended"].includes(slotType);

  staySelect.innerHTML = allowed
    .map((days) => {
      const label = canExtendStay
        ? `${days} ${days === 1 ? "day" : "days"}`
        : "1 day/night only";

      return `<option value="${days}">${label}</option>`;
    })
    .join("");

  staySelect.value = allowed.includes(previousValue) ? String(previousValue) : "1";
  staySelect.disabled = !canExtendStay;
}

function populateSlotOptions(itemId, cardOverride = null) {
  // Prefer the actual card that triggered selection; never accidentally
  // populate another item after add/remove/reorder.
  const card = cardOverride || document.querySelector(`.booking-item-card[data-item-id="${itemId}"]`);
  if (!card) return;

  const accommodationValue = card.querySelector(".accommodation-value");
  const slotSelect = card.querySelector(".slot-select");
  const capacityDisplay = card.querySelector(".capacity-display");

  if (!slotSelect || !capacityDisplay) return;
  const accommodation = getAccommodationById(accommodationValue?.value);

  if (!accommodation) {
    slotSelect.innerHTML = `<option value="">Select time slot</option>`;
    capacityDisplay.value = "-";
    populateStayDurationOptions(itemId, card);
    return;
  }

  capacityDisplay.value = accommodation.max_capacity || 0;

  const options = getSlotOptions(accommodation);

  slotSelect.innerHTML = `
    <option value="">Select time slot</option>

    ${options
      .map(
        (slot) => `
          <option value="${slot.value}">
            ${slot.label} (${formatTimeDisplay(slot.start)} - ${formatTimeDisplay(slot.end)})
          </option>
        `
      )
      .join("")}
  `;

  populateStayDurationOptions(itemId, card);
}

function updateItemPreview(itemId, cardOverride = null) {
  const card = cardOverride || document.querySelector(
    `.booking-item-card[data-item-id="${itemId}"]`
  );

  if (!card) return;

  const accommodationValue = card.querySelector(".accommodation-value");
  const slotSelect = card.querySelector(".slot-select");
  const stayDurationSelect = card.querySelector(".stay-duration-select");
  const dateInput = card.querySelector(".date-input");
  // Scope preview updates to this card (global ID lookup is fragile).
  const preview = card.querySelector(".slot-preview");

  const accommodation = getAccommodationById(accommodationValue?.value);

  if (!preview) return;

  if (!accommodation) {
    preview.innerHTML = `
      Select an accommodation and slot to preview its schedule and price.
    `;
    return;
  }

  const slot = getSlotOptions(accommodation).find(
    (item) => item.value === slotSelect.value
  );

  if (!slot) {
    preview.innerHTML = `
      <strong>${escapeHtml(accommodation.name)}</strong><br>
      Category: ${escapeHtml(accommodation.category_name)}<br>
      Map Label: ${escapeHtml(accommodation.map_label || "Not set")}<br>
      Select a slot to continue.
    `;
    return;
  }

  const isLongStaySlot = ["day_extended", "night_extended"].includes(slot.value);
  const stayDuration = isLongStaySlot
    ? Number(stayDurationSelect?.value || 1)
    : 1;

  const checkOutDate = calculateCheckOutDate(
    dateInput.value,
    slot.start,
    slot.end,
    stayDuration
  );

  const totalPrice = Number(slot.price || 0) * stayDuration;
  const durationLabel = isLongStaySlot
    ? `${stayDuration} ${stayDuration === 1 ? "day" : "days"}`
    : "Fixed schedule only";

  preview.innerHTML = `
    <strong>${escapeHtml(accommodation.name)}</strong>
    <div class="manual-preview-meta">Category: ${escapeHtml(accommodation.category_name)} · Map Label: ${escapeHtml(accommodation.map_label || "Not set")}</div>
    <div class="manual-schedule-grid">
      <div><small>Check-in</small><strong>${formatDateDisplay(dateInput.value)} · ${formatTimeDisplay(slot.start)}</strong></div>
      <div><small>Check-out</small><strong>${formatDateDisplay(checkOutDate)} · ${formatTimeDisplay(slot.end)}</strong></div>
      <div><small>Price</small><strong>₱${formatMoney(slot.price)}${isLongStaySlot ? ` × ${stayDuration} = ₱${formatMoney(totalPrice)}` : ""}</strong></div>
    </div>
    <div class="manual-preview-meta">Schedule: ${escapeHtml(slot.label)} · Stay Duration: ${escapeHtml(durationLabel)}</div>
  `;

  // Inline, persistent warning complements the existing centered toast.
  // Do not disable the whole form: staff can still select a valid slot.
  const scheduleCheck = validateSelectedItemSchedule(itemId);
  if (!scheduleCheck.valid) {
    preview.innerHTML += `<p role="alert" style="color:#b91c1c;font-weight:600;margin-top:10px;">
      ${escapeHtml(scheduleCheck.message)}
    </p>`;
  }
}

function collectBookingItems() {
  const cards = [...document.querySelectorAll(".booking-item-card")];
  const items = [];

  for (const card of cards) {
    const accommodationId = card.querySelector(".accommodation-value")?.value;
    const slotType = card.querySelector(".slot-select")?.value;
    const checkInDate = card.querySelector(".date-input")?.value;
    const stayDuration = Number(card.querySelector(".stay-duration-select")?.value || 1);

    if (!accommodationId || !slotType || !checkInDate) {
      continue;
    }

    items.push({
      accommodation_id: Number(accommodationId),
      slot_type: slotType,
      check_in_date: checkInDate,
      stay_duration: ["day_extended", "night_extended"].includes(slotType)
        ? Math.max(1, Math.min(5, stayDuration))
        : 1,
    });
  }

  return items;
}

function calculateCheckOutDate(checkInDate, startTime, endTime, stayDuration = 1) {
  if (!checkInDate || !startTime || !endTime) return checkInDate || "-";

  const startParts = String(startTime).split(":");
  const endParts = String(endTime).split(":");

  if (startParts.length < 2 || endParts.length < 2) return checkInDate;

  const startMinutes = Number(startParts[0]) * 60 + Number(startParts[1]);
  const endMinutes = Number(endParts[0]) * 60 + Number(endParts[1]);
  const cleanDuration = Math.max(1, Math.min(5, Number(stayDuration || 1)));
  const daysToAdd = cleanDuration > 1 ? cleanDuration : endMinutes <= startMinutes ? 1 : 0;

  if (daysToAdd > 0) {
    const date = new Date(`${checkInDate}T00:00:00`);
    date.setDate(date.getDate() + daysToAdd);
    return toInputDateValue(date);
  }

  return checkInDate;
}

function toInputDateValue(dateValue) {
  const date =
    dateValue instanceof Date
      ? dateValue
      : new Date(dateValue);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getTotalFreeEntrancePax(items, guestCount) {
  let total = 0;

  items.forEach((item) => {
    const accommodation = getAccommodationById(item.accommodation_id);
    if (!accommodation) return;

    total += Number(accommodation.free_entrance_pax || 0);
  });

  return Math.min(total, Number(guestCount || 0));
}

function getEstimatedEntranceFee() {
  const guestCount = Number(document.getElementById("guestCount").value || 0);
  const entranceType = document.getElementById("entranceType").value;

  const items = collectBookingItems();

  const hasOvernightStyle = items.some(
    (item) => item.slot_type === "night" || item.slot_type === "day_extended" || item.slot_type === "night_extended"
  );

  const totalFreeEntrancePax = getTotalFreeEntrancePax(items, guestCount);
  const chargeableGuests = Math.max(guestCount - totalFreeEntrancePax, 0);

  const rate =
    entranceType === "beach_only"
      ? hasOvernightStyle
        ? 200
        : 150
      : hasOvernightStyle
        ? 300
        : 250;

  return chargeableGuests * rate;
}

// REV-05: count each selected physical accommodation once, regardless of stay duration.
function getSelectedGuestCapacity() {
  const ids = new Set(Array.from(document.querySelectorAll(".booking-item-card"), card => Number(card.querySelector(".accommodation-value")?.value)).filter(id => Number.isSafeInteger(id) && id > 0));
  let capacity = 0;
  for (const id of ids) {
    const max = Number(getAccommodationById(id)?.max_capacity);
    if (!Number.isSafeInteger(max) || max <= 0) return 0;
    capacity += max;
  }
  return capacity;
}

function syncGuestCapacityLimit() {
  const field = document.getElementById("guestCount");
  const capacity = getSelectedGuestCapacity();
  if (!field) return capacity;
  if (capacity > 0) {
    field.max = String(capacity);
    if (field.value !== "" && Number.isFinite(Number(field.value))) {
      field.value = String(Math.min(capacity, Math.max(1, Math.trunc(Number(field.value)))));
    }
  } else {
    field.removeAttribute("max");
  }
  return capacity;
}

function updateSummary() {
  syncGuestCapacityLimit();
  const items = collectBookingItems();

  let accommodationTotal = 0;

  items.forEach((item) => {
    const accommodation = getAccommodationById(item.accommodation_id);
    if (!accommodation) return;

    const slot = getSlotOptions(accommodation).find((slotItem) => {
      return slotItem.value === item.slot_type;
    });

    if (!slot) return;

    accommodationTotal += Number(slot.price || 0) * getStayDuration(item);
  });

  // UI-34: Payment screen already enforces FULL accommodation payment for
  // walk-ins. The preview must not falsely promise a 50% option. Facebook/
  // Messenger still supports the 50% deposit or full payment at checkout.
  const isWalkIn = getManualReservationType() === "walkin";
  const requiredDownpayment = accommodationTotal * 0.5;
  const requiredPayment = isWalkIn ? accommodationTotal : requiredDownpayment;
  const remainingBalance = Math.max(0, accommodationTotal - requiredPayment);
  const estimatedEntranceFee = getEstimatedEntranceFee();

  document.getElementById("summaryItemCount").textContent = `${items.length} item(s)`;
  document.getElementById("estimatedEntranceFee").textContent = `₱${formatMoney(estimatedEntranceFee)}`;
  document.getElementById("accommodationTotal").textContent = `₱${formatMoney(accommodationTotal)}`;
  document.getElementById("requiredPaymentLabel").textContent = isWalkIn
    ? "Full Accommodation Payment (Due Now)" : "Required Down Payment (50%)";
  document.getElementById("requiredDownpayment").textContent = `₱${formatMoney(requiredPayment)}`;

  // Walk-ins already pay the full accommodation total; avoid repeating it or a zero balance.
  document.getElementById("previewAccommodationRow").hidden = isWalkIn;
  document.getElementById("previewBalanceRow").hidden = isWalkIn;
  document.getElementById("previewOtherNote").hidden = isWalkIn;
  document.getElementById("highlightRemainingBalance").textContent = `₱${formatMoney(remainingBalance)}`;
}

function formatMoney(value) {
  return Number(value || 0).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function formatTimeDisplay(timeValue) {
  if (!timeValue) return "N/A";

  const timeText = String(timeValue).trim();
  const parts = timeText.split(":");

  if (parts.length < 2) return timeText;

  let hours = Number(parts[0]);
  const minutes = parts[1];

  if (Number.isNaN(hours)) return timeText;

  const suffix = hours >= 12 ? "PM" : "AM";

  hours = hours % 12;

  if (hours === 0) {
    hours = 12;
  }

  return `${hours}:${minutes} ${suffix}`;
}

function formatDateDisplay(dateValue) {
  if (!dateValue) return "N/A";

  const date = /^\d{4}-\d{2}-\d{2}$/.test(String(dateValue))
    ? new Date(`${dateValue}T00:00:00`)
    : new Date(dateValue);

  if (Number.isNaN(date.getTime())) return dateValue;

  return date.toLocaleDateString();
}

function showMessage(message, type = "success") {
  const messageEl = document.getElementById("walkInMessage");

  if (messageEl) {
    messageEl.textContent = message;
    messageEl.style.color = type === "error" ? "red" : "green";
  }

  if (typeof showToast === "function") {
    showToast(message, type);
  }
}

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
