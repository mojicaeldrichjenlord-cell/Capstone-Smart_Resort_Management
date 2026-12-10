// ============================================================
// CUSTOMER BOOKING SCRIPT
// File: frontend/customerJS/booking.js
// Purpose:
// - Check customer access
// - Load accommodations
// - Build multi-accommodation booking draft
// - Searchable accommodation picker
// - Calculate entrance estimate and 50% downpayment
// - Move user to payment page
// - Works from frontend/customerHTML/booking.html
// ============================================================

const BOOKING_DRAFT_KEY = "smartresort_booking_draft_v2";
// Release policy: customers must reserve at least two calendar days ahead.
// Front Desk walk-ins and Facebook/Messenger bookings have separate rules.
const CUSTOMER_MIN_BOOKING_DAYS_AHEAD = 2;

let availableAccommodations = [];
let bookingItemCounter = 0;

// Stage 95-J: each accommodation card receives an availability status and
// its own cancellable, debounced server request. Never trust a cached result
// as a reservation guarantee: the server rechecks during booking creation.
const customerAvailabilityRequests = new WeakMap();
// Stage Booking-16: availability state for ALL time slots, keyed by room/date/duration.
// Separate from the existing selected-item/final-payment verification requests.
const customerSlotAvailabilityRequests = new WeakMap();
let customerBookingSubmissionChecking = false;

const bookingForm = document.getElementById("bookingForm");
const bookingMessage = document.getElementById("bookingMessage");
const bookingItemsWrap = document.getElementById("bookingItemsWrap");
const addItemBtn = document.getElementById("addItemBtn");

const params = new URLSearchParams(window.location.search);
const selectedRoomIdFromUrl = Number(params.get("room_id")) || null;

// ============================================================
// SECTION 1: Page startup
// ============================================================

document.addEventListener("DOMContentLoaded", async () => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    alert("Please login first.");
    window.location.href = "../authHTML/login.html";
    return;
  }

  if (user.role === "admin" || user.role === "staff") {
    window.location.href = "../adminHTML/admin.html";
    return;
  }

  setupLogout();
  setupPricingGuideModal();
  setupContactNumberGuard();
  setupGlobalPickerClose();
  await loadAccommodations();
  prefillUserInfo(user);
  setupBookingForm(user);

  if (selectedRoomIdFromUrl) {
    sessionStorage.removeItem(BOOKING_DRAFT_KEY);
  } else {
    restoreDraftIfAny();
  }
});

// ============================================================
// SECTION 2: Logout
// ============================================================

function setupLogout() {
  const logoutBtns = [
    document.getElementById("logoutBtn"),
    document.getElementById("mobileLogoutBtn"),
  ].filter(Boolean);

  logoutBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();

      localStorage.removeItem("user");
      sessionStorage.removeItem("customerToken"); // Clear signed session on confirmed logout.

      if (typeof showToast === "function") {
        showToast("Logged out successfully.", "success");
      } else {
        alert("Logged out successfully.");
      }

      setTimeout(() => {
        window.location.href = "../authHTML/login.html";
      }, 700);
    });
  });
}

// ============================================================
// SECTION 3: Pricing guide modal
// ============================================================

function setupPricingGuideModal() {
  const openPricingGuideBtn = document.getElementById("openPricingGuideBtn");
  const closePricingGuideBtn = document.getElementById("closePricingGuideBtn");
  const pricingModal = document.getElementById("pricingModal");

  if (openPricingGuideBtn && pricingModal) {
    openPricingGuideBtn.addEventListener("click", () => {
      pricingModal.classList.add("show");
    });
  }

  if (closePricingGuideBtn && pricingModal) {
    closePricingGuideBtn.addEventListener("click", () => {
      pricingModal.classList.remove("show");
    });
  }

  if (pricingModal) {
    pricingModal.addEventListener("click", (e) => {
      if (e.target === pricingModal) {
        pricingModal.classList.remove("show");
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && pricingModal) {
      pricingModal.classList.remove("show");
    }

    if (e.key === "Escape") {
      closeAllAccommodationPickers();
    }
  });
}

// ============================================================
// SECTION 4: Contact number guard
// Keeps customer contact number numeric, 11 digits max, and PH mobile format.
// ============================================================

function setupContactNumberGuard() {
  const contactInput = document.getElementById("contactNo");
  if (!contactInput) return;

  contactInput.setAttribute("inputmode", "numeric");
  contactInput.setAttribute("maxlength", "11");
  contactInput.setAttribute("autocomplete", "tel");
  contactInput.setAttribute("placeholder", "Example: 09123456789");

  contactInput.addEventListener("input", () => {
    contactInput.value = normalizeContactNumber(contactInput.value);
  });

  contactInput.addEventListener("paste", () => {
    setTimeout(() => {
      contactInput.value = normalizeContactNumber(contactInput.value);
    }, 0);
  });
}

function normalizeContactNumber(value) {
  return String(value || "")
    .replace(/\D/g, "")
    .slice(0, 11);
}

function isValidPhilippineMobileNumber(value) {
  return /^09\d{9}$/.test(normalizeContactNumber(value));
}

// ============================================================
// SECTION 4: Prefill user information
// ============================================================

function prefillUserInfo(user) {
  const fullname = String(user.fullname || "").trim();

  if (fullname) {
    const parts = fullname.split(" ");

    if (parts.length >= 1) {
      document.getElementById("firstName").value = parts[0] || "";
    }

    if (parts.length >= 2) {
      document.getElementById("lastName").value =
        parts[parts.length - 1] || "";
    }

    if (parts.length > 2) {
      document.getElementById("middleName").value = parts.slice(1, -1).join(" ");
    }
  }

  if (user.phone) {
    document.getElementById("contactNo").value = normalizeContactNumber(user.phone);
  }
}

// ============================================================
// SECTION 5: Load accommodations
// ============================================================

async function loadAccommodations() {
  const loading = document.getElementById("bookingCatalogLoading");
  if (loading) { loading.hidden = false; loading.setAttribute("aria-busy", "true"); }
  if (addItemBtn) addItemBtn.disabled = true;
  try {
    const { response, data } = await window.ArvicLoading.requestJson(`${API_BASE}/rooms/available`);

    if (!response.ok) {
      throw new Error(data.message || "Failed to load accommodations.");
    }

    availableAccommodations = Array.isArray(data) ? data : data.rooms || [];

    if (!availableAccommodations.length) {
      showMessage("No available accommodations found.", "error");
      return;
    }

    addBookingItem(selectedRoomIdFromUrl);
    if(selectedRoomIdFromUrl) applyAiBookingSelection();
    updateSummary();
  } catch (error) {
    console.error("loadAccommodations error:", error);
    showMessage(error.message || "Failed to load accommodations.", "error");
  } finally {
    if (loading) { loading.hidden = true; loading.removeAttribute("aria-busy"); }
    if (addItemBtn) addItemBtn.disabled = false;
  }
}

// ============================================================
// SECTION 6: Booking form setup
// ============================================================

// AI-105: URL values are suggestions only. Existing form validation and
// availability requests remain authoritative; never prefill a payment amount.
function applyAiBookingSelection(){
  const card=bookingItemsWrap?.querySelector(".booking-item-card");
  if(!card||Number(card.querySelector(".accommodation-value")?.value)!==selectedRoomIdFromUrl)return;
  const date=card.querySelector(".date-input"),slot=card.querySelector(".slot-select"),duration=card.querySelector(".stay-duration-select");
  const requestedDate=params.get("check_in"),requestedSlot=params.get("slot_type");
  if(date&&/^\d{4}-\d{2}-\d{2}$/.test(requestedDate||"")&&requestedDate>=getCustomerEarliestBookingDate())date.value=requestedDate;
  if(slot&&["day_tour","night","day_extended","night_extended"].includes(requestedSlot)&&Array.from(slot.options).some(o=>o.value===requestedSlot)){
    slot.value=requestedSlot;
    populateStayDurationOptions(Number(card.dataset.itemId),card);
    const days=Number(params.get("stay_duration"));
    if(duration&&getAllowedStayDurations(requestedSlot).includes(days))duration.value=String(days);
  }
  const guests=Number(params.get("guests")),guestInput=document.getElementById("guestCount");
  if(guestInput&&Number.isSafeInteger(guests)&&guests>=1&&guests<=200)guestInput.value=String(guests);
  updateItemPreview(Number(card.dataset.itemId),card);
  scheduleAllCustomerAvailabilityChecks();
}

// UI-149F.2: the header and each card use the same append-and-scroll action.
function addAnotherBookingItem() {
  if (customerBookingSubmissionChecking || addItemBtn?.disabled) return;
  addBookingItem();
  scrollToLatestBookingItem();
}

function setupBookingForm(user) {
  if (addItemBtn) {
    addItemBtn.addEventListener("click", addAnotherBookingItem);
  }

  [
    document.getElementById("onlinePaymentType"),
    document.getElementById("guestCount"),
    document.getElementById("entranceType"),
    document.getElementById("customerNote"),
    document.getElementById("firstName"),
    document.getElementById("middleName"),
    document.getElementById("lastName"),
    document.getElementById("contactNo"),
  ].forEach((el) => {
    if (el) {
      el.addEventListener("input", updateSummary);
      el.addEventListener("change", updateSummary);
    }
  });

  bookingForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (customerBookingSubmissionChecking) return;

    const first_name = document.getElementById("firstName").value.trim();
    const middle_name = document.getElementById("middleName").value.trim();
    const last_name = document.getElementById("lastName").value.trim();
    const contactInput = document.getElementById("contactNo");
    const contact_no = normalizeContactNumber(contactInput.value);
    contactInput.value = contact_no;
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
      showMessage(
        "Contact number must be exactly 11 digits and start with 09.",
        "error"
      );
      contactInput.focus();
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

    const earliestDate = getCustomerEarliestBookingDate();

    const hasInvalidDate = items.some((item) => {
      return isDateBefore(item.check_in_date, earliestDate);
    });

    if (hasInvalidDate) {
      showMessage(
        `Customer reservations must be booked at least ${CUSTOMER_MIN_BOOKING_DAYS_AHEAD} days ahead. Earliest available date is ${formatDateDisplay(earliestDate)}.`,
        "error"
      );
      resetInvalidDateInputs();
      return;
    }

    // Stage 95-J: block the payment page until every selected accommodation
    // has been rechecked with the real backend (no mock availability).
    if (customerBookingSubmissionChecking) return;
    const finish = window.ArvicLoading.begin(bookingForm, document.getElementById("nextToPaymentBtn"), "Proceeding to Payment...");
    if (!finish) return;
    customerBookingSubmissionChecking = true;
    const release = () => {
      finish();
      customerBookingSubmissionChecking = false;
      updateCustomerPaymentNavigationState();
    };
    updateCustomerPaymentNavigationState();
    let schedulesAvailable = false;
    try {
      schedulesAvailable = await verifyCustomerAvailabilityBeforePayment();
    } catch (error) {
      console.error("Final customer availability verification failed:", error);
      showMessage("Unable to verify selected schedules. Please retry.", "error");
    }

    if (!schedulesAvailable) { release(); return; }

    const draft = {
      user_id: user.id,
      first_name,
      middle_name,
      last_name,
      contact_no,
      guest_count,
      entrance_type,
      note: customerNote,
      payment_type: document.querySelector?.('input[name="onlinePaymentType"]:checked')?.value === "full" ? "full" : "downpayment",
      items,
      saved_at: new Date().toISOString(),
    };

    try {
      sessionStorage.setItem(BOOKING_DRAFT_KEY, JSON.stringify(draft));
      window.addEventListener("pageshow", event => {
        if (event.persisted) release();
      }, { once: true });
      window.location.href = "booking-payment.html";
    } catch (error) {
      release();
      showMessage("Unable to open payment. Please try again.", "error");
    }
  });
}

// ============================================================
// SECTION 7: Add booking item card
// ============================================================

function addBookingItem(preselectedId = null) {
  if (!bookingItemsWrap) return;

  bookingItemCounter += 1;

  const itemId = bookingItemCounter;
  const earliestBookingDate = getCustomerEarliestBookingDate();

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

    <div class="booking-form-grid">
      <div class="booking-form-group full-width">
        <label>Accommodation</label>

        <div class="custom-accommodation-picker" data-item-id="${itemId}" style="position:relative;">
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
            style="
              width:100%;
              min-height:48px;
              padding:12px 44px 12px 14px;
              border:1px solid #cbd5e1;
              border-radius:14px;
              background:#ffffff;
              color:#0f172a;
              text-align:left;
              cursor:pointer;
              font-size:0.95rem;
              line-height:1.4;
              position:relative;
            "
          >
            <span class="accommodation-picker-label">Select accommodation</span>
            <span style="
              position:absolute;
              right:14px;
              top:50%;
              transform:translateY(-50%);
              color:#64748b;
              font-size:0.85rem;
            ">▼</span>
          </button>

          <div
            class="accommodation-picker-panel"
            data-item-id="${itemId}"
            style="
              display:none;
              position:absolute;
              left:0;
              right:0;
              top:calc(100% + 8px);
              z-index:1000;
              background:#ffffff;
              border:1px solid #cbd5e1;
              border-radius:18px;
              box-shadow:0 18px 45px rgba(15,23,42,0.18);
              padding:10px;
            "
          >
            <input
              type="text"
              class="accommodation-search-input"
              data-item-id="${itemId}"
              placeholder="Search room, cottage, or function area..."
              style="
                width:100%;
                border:1px solid #dbe7ef;
                border-radius:12px;
                padding:11px 12px;
                outline:none;
                font-size:0.92rem;
                margin-bottom:8px;
              "
            />

            <div
              class="accommodation-options-list"
              data-item-id="${itemId}"
              style="
                max-height:260px;
                overflow-y:auto;
                display:flex;
                flex-direction:column;
                gap:6px;
                padding-right:4px;
              "
            ></div>
          </div>
        </div>
      </div>

      <div class="booking-form-group">
        <label>Reservation Date</label>
        <input
          type="date"
          class="date-input"
          data-item-id="${itemId}"
          min="${earliestBookingDate}"
          value="${earliestBookingDate}"
        />
        <small class="field-help">
          Customer online reservations must be booked at least ${CUSTOMER_MIN_BOOKING_DAYS_AHEAD} days ahead.
        </small>
      </div>

      <div class="booking-form-group">
        <label for="slotSelect-${itemId}">Time Slot</label>
        <select id="slotSelect-${itemId}" class="slot-select" data-item-id="${itemId}"
          aria-describedby="slotStatus-${itemId}">
          <option value="">Select time slot</option>
        </select>
        <small class="booking-slot-status" id="slotStatus-${itemId}" role="status"
          aria-live="polite" data-state="incomplete">
          Select an accommodation and date to check all time slots.
        </small>
      </div>

      <div class="booking-form-group">
        <label>Stay Duration</label>
        <select class="stay-duration-select" data-item-id="${itemId}">
          <option value="1">1 day only</option>
        </select>
        <small class="field-help">
          Day Tour and Night are fixed schedules. Day/Night 22 Hours or 23 Hours can be 1 to 5 days depending on category.
        </small>
      </div>

      <div class="booking-form-group">
        <label>Maximum Capacity (display only)</label>
        <div class="booking-capacity-wrap">
          <input
            type="text"
            class="capacity-display"
            data-item-id="${itemId}"
            value="-"
            aria-label="Maximum capacity in guests"
            readonly disabled tabindex="-1"
          />
          <svg class="booking-capacity-lock" aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3.5" y="7" width="9" height="7" rx="1.5"/><path d="M5.5 7V4.5a2.5 2.5 0 0 1 5 0V7"/></svg>
        </div>
        <small class="field-help">Guests · capacity reference only</small>
      </div>
    </div>

    <div class="slot-preview" id="slotPreview-${itemId}">
      Select an accommodation and slot to preview its schedule and price.
    </div>
    <p class="booking-availability-note" role="status" aria-live="polite" data-state="incomplete">
      Select accommodation, date, and slot to check availability.
    </p>
    <div class="booking-item-footer">
      <button type="button" class="booking-add-item-btn">
        <span aria-hidden="true">+</span> Add Accommodation
      </button>
    </div>
  `;

  bookingItemsWrap.appendChild(card);
  card.querySelector(".booking-add-item-btn")?.addEventListener("click", addAnotherBookingItem);

  const removeBtn = card.querySelector(".remove-item-btn");
  const slotSelect = card.querySelector(".slot-select");
  const stayDurationSelect = card.querySelector(".stay-duration-select");
  const dateInput = card.querySelector(".date-input");

  bindAccommodationPicker(card, itemId);

  if (removeBtn) {
    removeBtn.addEventListener("click", () => {
      cancelCustomerAvailabilityRequest(card);
      cancelCustomerSlotAvailabilityRequest(card);
      card.remove();
      updateSummary();
      refreshTitles();
      scheduleAllCustomerAvailabilityChecks();
    });
  }

  slotSelect.addEventListener("change", () => {
    // QA-16H: refresh the exact card that fired the event, even if visible
    // item numbers changed after adding/removing other accommodations.
    populateStayDurationOptions(itemId, card);
    updateItemPreview(itemId, card);
    updateSummary();
    scheduleAllCustomerAvailabilityChecks();
  });

  if (stayDurationSelect) {
    stayDurationSelect.addEventListener("change", () => {
      updateItemPreview(itemId, card);
      updateSummary();
      scheduleAllCustomerAvailabilityChecks();
    });
  }

  dateInput.addEventListener("input", () => {
    enforceDateInputMinimum(dateInput);
    updateItemPreview(itemId, card);
    updateSummary();
    scheduleAllCustomerAvailabilityChecks();
  });

  dateInput.addEventListener("change", () => {
    enforceDateInputMinimum(dateInput);
    updateItemPreview(itemId, card);
    updateSummary();
    scheduleAllCustomerAvailabilityChecks();
  });

  if (preselectedId) {
    setAccommodationSelection(card, itemId, preselectedId);
  }

  populateSlotOptions(itemId, card);
  populateStayDurationOptions(itemId, card);
  updateItemPreview(itemId, card);
  refreshTitles();
  scheduleAllCustomerAvailabilityChecks();
}


function scrollToLatestBookingItem() {
  const cards = document.querySelectorAll(".booking-item-card");
  const latestCard = cards[cards.length - 1];

  if (!latestCard) return;

  setTimeout(() => {
    latestCard.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    latestCard.classList.add("new-booking-item-highlight");

    setTimeout(() => {
      latestCard.classList.remove("new-booking-item-highlight");
    }, 1400);
  }, 80);
}

// ============================================================
// SECTION 8: Searchable accommodation picker
// ============================================================

function bindAccommodationPicker(card, itemId) {
  const pickerButton = card.querySelector(".accommodation-picker-button");
  const pickerPanel = card.querySelector(".accommodation-picker-panel");
  const searchInput = card.querySelector(".accommodation-search-input");

  if (!pickerButton || !pickerPanel || !searchInput) return;

  renderAccommodationOptions(card, itemId, "");

  pickerButton.addEventListener("click", (event) => {
    event.stopPropagation();

    const isOpen = pickerPanel.style.display === "block";
    closeAllAccommodationPickers();

    if (!isOpen) {
      pickerPanel.style.display = "block";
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
      <div style="
        padding:14px;
        text-align:center;
        color:#64748b;
        background:#f8fafc;
        border-radius:12px;
        font-size:0.9rem;
      ">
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
          style="
            width:100%;
            border:none;
            border-radius:13px;
            background:#f8fafc;
            color:#0f172a;
            padding:11px 12px;
            text-align:left;
            cursor:pointer;
            line-height:1.4;
          "
          onmouseover="this.style.background='#e0f2fe'"
          onmouseout="this.style.background='#f8fafc'"
        >
          <strong style="display:block;font-size:0.95rem;">
            ${escapeHtml(item.name)}
          </strong>

          <span style="display:block;color:#475569;font-size:0.84rem;">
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
  scheduleAllCustomerAvailabilityChecks();
}

function closeAllAccommodationPickers() {
  document.querySelectorAll(".accommodation-picker-panel").forEach((panel) => {
    panel.style.display = "none";
  });
}

function setupGlobalPickerClose() {
  document.addEventListener("click", () => {
    closeAllAccommodationPickers();
  });
}

// ============================================================
// SECTION 9: Restore booking draft
// ============================================================

// Restores unfinished booking form values from this browser tab's sessionStorage.
// This improves convenience only; the backend revalidates details when a reservation is submitted.
function restoreDraftIfAny() {
  const raw = sessionStorage.getItem(BOOKING_DRAFT_KEY);
  if (!raw) return;

  try {
    const draft = JSON.parse(raw);

    if (draft.first_name) document.getElementById("firstName").value = draft.first_name;
    if (draft.middle_name) document.getElementById("middleName").value = draft.middle_name;
    if (draft.last_name) document.getElementById("lastName").value = draft.last_name;
    if (draft.contact_no) document.getElementById("contactNo").value = draft.contact_no;
    if (draft.entrance_type) document.getElementById("entranceType").value = draft.entrance_type;
    if (draft.note) document.getElementById("customerNote").value = draft.note;
    const paymentOption = document.querySelector('input[name="onlinePaymentType"][value="' + (draft.payment_type === "full" ? "full" : "downpayment") + '"]');
    if (paymentOption) paymentOption.checked = true;

    if (Array.isArray(draft.items) && draft.items.length) {
      bookingItemsWrap.innerHTML = "";
      bookingItemCounter = 0;

      draft.items.forEach((item, index) => {
        addBookingItem(Number(item.accommodation_id) || null);

        const card = bookingItemsWrap.children[index];
        if (!card) return;

        const slotSelect = card.querySelector(".slot-select");
        const dateInput = card.querySelector(".date-input");

        setAccommodationSelection(card, index + 1, Number(item.accommodation_id) || null);

        slotSelect.value = item.slot_type || "";
        populateStayDurationOptions(index + 1);
        const stayDurationSelect = card.querySelector(".stay-duration-select");
        if (stayDurationSelect) stayDurationSelect.value = String(item.stay_duration || 1);

        const earliestBookingDate = getCustomerEarliestBookingDate();

        if (item.check_in_date && !isDateBefore(item.check_in_date, earliestBookingDate)) {
          dateInput.value = item.check_in_date;
        } else {
          dateInput.value = earliestBookingDate;
        }

        dateInput.min = earliestBookingDate;

        updateItemPreview(index + 1);
      });
    }

    if (draft.guest_count) document.getElementById("guestCount").value = draft.guest_count;
    updateSummary();
    scheduleAllCustomerAvailabilityChecks();
  } catch (error) {
    console.error("restoreDraftIfAny error:", error);
  }
}

// ============================================================
// SECTION 10: Item helpers
// ============================================================

function refreshTitles() {
  const cards = [...document.querySelectorAll(".booking-item-card")];

  cards.forEach((card, index) => {
    const newItemId = index + 1;

    const title = card.querySelector(".booking-item-title");

    if (title) {
      title.textContent = `Accommodation Item ${newItemId}`;
    }

    card.dataset.itemId = String(newItemId);

    card.querySelectorAll("[data-item-id]").forEach((element) => {
      element.dataset.itemId = String(newItemId);
    });

    const preview = card.querySelector(".slot-preview");

    if (preview) {
      preview.id = `slotPreview-${newItemId}`;
    }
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
  // Reuse the exact selected card when available; do not accidentally update
  // a different booking item during multi-accommodation changes.
  const card = cardOverride ||
    document.querySelector(`.booking-item-card[data-item-id="${itemId}"]`);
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
  // The picker already knows which card was clicked. Using that same DOM
  // reference avoids a stale/mismatched global item-ID lookup.
  const card = cardOverride || document.querySelector(
    `.booking-item-card[data-item-id="${itemId}"]`
  );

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
  // Always use the preview INSIDE the selected booking card. Looking it up
  // globally by item number can miss the correct node after a card renumber.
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
    <div class="booking-preview-meta">Category: ${escapeHtml(accommodation.category_name)} · Map Label: ${escapeHtml(accommodation.map_label || "Not set")}</div>
    <div class="booking-schedule-grid">
      <div><small>Check-in</small><strong>${formatDateDisplay(dateInput.value)} · ${formatTimeDisplay(slot.start)}</strong></div>
      <div><small>Check-out</small><strong>${formatDateDisplay(checkOutDate)} · ${formatTimeDisplay(slot.end)}</strong></div>
      <div><small>Price</small><strong>₱${formatMoney(slot.price)}${isLongStaySlot ? ` × ${stayDuration} = ₱${formatMoney(totalPrice)}` : ""}</strong></div>
    </div>
    <div class="booking-preview-meta">Schedule: ${escapeHtml(slot.label)} · Stay Duration: ${escapeHtml(durationLabel)}</div>
  `;
}

// Reads completed accommodation cards and converts them into the item list sent at checkout.
// Skips incomplete cards and bounds extended-stay duration to the supported range.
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

// ============================================================
// STAGE 95-J: CUSTOMER LIVE AVAILABILITY BEFORE PAYMENT
// ============================================================
// The existing server availability API returns only available/message, not
// other guests' identities. Checks are debounced and cancelled when customers
// change their choices. Payment page navigation remains blocked on conflicts.
let lastCustomerAvailabilityWarning = "";

// Shared candidate builder for both selected-item checks and pre-checking
// other time slots. Use the same cross-midnight/extended stay calculation.
function buildCustomerSlotCandidate(accommodation, date, slotType, duration = 1) {
  const slot = getSlotOptions(accommodation).find((option) => option.value === slotType);
  if (!accommodation || !slot || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  const stayDuration = ["day_extended", "night_extended"].includes(slotType)
    ? Math.max(1, Math.min(5, Number(duration) || 1))
    : 1;
  const checkOutDate = calculateCheckOutDate(date, slot.start, slot.end, stayDuration);
  return {
    accommodation_id: Number(accommodation.id),
    accommodation_name: accommodation.name,
    slot_type: slotType,
    check_in_date: date,
    stay_duration: stayDuration,
    start: `${date} ${slot.start}`,
    end: `${checkOutDate} ${slot.end}`,
  };
}
function getCustomerCardSelection(card) {
  const accommodation = getAccommodationById(
    Number(card.querySelector(".accommodation-value")?.value || 0)
  );
  const date = String(card.querySelector(".date-input")?.value || "");
  const slotType = String(card.querySelector(".slot-select")?.value || "");
  const duration = card.querySelector(".stay-duration-select")?.value || 1;
  return buildCustomerSlotCandidate(accommodation, date, slotType, duration);
}

function getCustomerLocalConflict(card, selection) {
  if (!selection) return "";
  for (const other of document.querySelectorAll(".booking-item-card")) {
    if (other === card) continue;
    const otherSelection = getCustomerCardSelection(other);
    if (otherSelection &&
        otherSelection.accommodation_id === selection.accommodation_id &&
        selection.start < otherSelection.end &&
        otherSelection.start < selection.end) {
      return `${selection.accommodation_name} has overlapping schedules in your selected accommodation items. Please change one date, slot, or accommodation.`;
    }
  }
  return "";
}

function setCustomerCardAvailability(card, state, message, selectionKey = "") {
  if (!card.isConnected) return;
  card.dataset.availabilityStatus = state;
  const note = card.querySelector(".booking-availability-note");
  if (note) {
    note.dataset.state = state;
    note.textContent = message;
  }
  if (state === "unavailable" && selectionKey &&
      lastCustomerAvailabilityWarning !== selectionKey) {
    lastCustomerAvailabilityWarning = selectionKey;
    // Existing centered toast is visible beside the specific card message.
    if (typeof showToast === "function") showToast(message, "error");
  }
  updateCustomerPaymentNavigationState();
}

function updateCustomerPaymentNavigationState() {
  const cards = [...document.querySelectorAll(".booking-item-card")];
  const statuses = cards.map((card) => card.dataset.availabilityStatus || "incomplete");
  const ready = cards.length > 0 && statuses.every((status) => status === "available");
  const nextBtn = document.getElementById("nextToPaymentBtn");
  const statusText = document.getElementById("bookingAvailabilitySummary");
  const disabled = !ready || customerBookingSubmissionChecking;
  if (nextBtn) {
    nextBtn.disabled = disabled;
    nextBtn.title = disabled ? "Complete and verify all accommodation schedules first." : "";
  }
  if (statusText) {
    statusText.textContent = customerBookingSubmissionChecking
      ? "Rechecking the selected schedules before payment..."
      : statuses.includes("unavailable")
        ? "Unavailable: change the highlighted accommodation schedule before payment."
        : statuses.includes("error")
          ? "Availability could not be verified. Retry or change the selection."
          : ready
            ? "All selected schedules are currently available. Final availability is checked again when the reservation is submitted."
            : statuses.includes("checking")
              ? "Checking selected accommodation schedules..."
              : "Select accommodation, date and time slot for every item to check availability.";
    statusText.dataset.state = customerBookingSubmissionChecking || statuses.includes("checking") ? "checking" : ready ? "available" : "pending";
  }
}

function cancelCustomerAvailabilityRequest(card) {
  const request = customerAvailabilityRequests.get(card);
  if (request?.timer) clearTimeout(request.timer);
  if (request?.controller) request.controller.abort();
  customerAvailabilityRequests.delete(card);
}

async function requestCustomerItemAvailability(selection, signal) {
  // Read-only check: time out this request without changing a superseding request.
  const controller = new AbortController();
  const abort = () => controller.abort();
  if (signal?.aborted) abort();
  else signal?.addEventListener("abort", abort, { once: true });
  const timer = setTimeout(abort, 45000);
  try {
  const response = await fetch(`${API_BASE}/bookings/check-item-availability`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      mode: "add",
      accommodation_id: selection.accommodation_id,
      slot_type: selection.slot_type,
      check_in_date: selection.check_in_date,
      stay_duration: selection.stay_duration,
    }),
    cache: "no-store",
    signal: controller.signal,
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data?.message || "Could not verify accommodation availability.");
  }
  return {
    available: data.available === true,
    message: String(data.message || "This schedule is not available."),
  };
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener("abort", abort);
  }
}

// Stage Booking-16: preview ALL four slots for the chosen room/date, using
// the existing read-only conflict API. This preview is not a booking hold.
function cancelCustomerSlotAvailabilityRequest(card) {
  const active = customerSlotAvailabilityRequests.get(card);
  if (active?.timer) clearTimeout(active.timer);
  if (active?.controller) active.controller.abort();
  customerSlotAvailabilityRequests.delete(card);
}

// "Unavailable" covers booked, ended and overlapping schedules without
// disclosing other guests' details.
function getCustomerSlotStateLabel(state) {
  if (state === "available") return "Available";
  if (state === "unavailable") return "Unavailable";
  if (state === "error") return "Unable to verify";
  return "Checking...";
}

function renderCustomerSlotAvailability(card, request = null) {
  if (!card?.isConnected) return false;
  const slotSelect = card.querySelector(".slot-select");
  const note = card.querySelector(".booking-slot-status");
  const accommodation = getAccommodationById(
    Number(card.querySelector(".accommodation-value")?.value || 0)
  );
  const date = String(card.querySelector(".date-input")?.value || "");
  const duration = getStayDuration({
    stay_duration: card.querySelector(".stay-duration-select")?.value || 1,
  });
  if (!slotSelect || !note) return false;

  // QA-16E: Recover any card whose accommodation label/hidden ID loaded
  // but whose native Time Slot options were not populated. In particular,
  // additional booking items must not show "0 of 4" with only a placeholder.
  // This is a UI-only repair: never infer server availability from it.
  if (accommodation) {
    const expectedSlots = getSlotOptions(accommodation);
    const presentValues = [...slotSelect.options].map((option) => option.value);
    const missingOptions = expectedSlots.some((slot) => !presentValues.includes(slot.value));
    if (missingOptions) {
      const itemId = Number(card.dataset.itemId);
      populateSlotOptions(itemId, card);
      updateItemPreview(itemId, card);
    }
  }

  if (!accommodation || !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      isDateBefore(date, getCustomerEarliestBookingDate())) {
    for (const slot of getSlotOptions(accommodation)) {
      const option = [...slotSelect.options].find((item) => item.value === slot.value);
      if (!option) continue;
      option.textContent = slot.label + " (" +
        formatTimeDisplay(slot.start) + " - " + formatTimeDisplay(slot.end) + ")";
      option.disabled = false;
    }
    note.dataset.state = "incomplete";
    note.textContent = "Select an accommodation and valid date to check available time slots.";
    return false;
  }

  let available = 0, unavailable = 0, errors = 0, pending = 0;
  for (const slot of getSlotOptions(accommodation)) {
    const option = [...slotSelect.options].find((item) => item.value === slot.value);
    if (!option) continue;
    const candidate = buildCustomerSlotCandidate(accommodation, date, slot.value, duration);
    const localConflict = candidate && getCustomerLocalConflict(card, candidate);
    const state = localConflict ? "unavailable" :
      (request?.results?.[slot.value] || "checking");
    option.textContent = slot.label + " (" +
      formatTimeDisplay(slot.start) + " - " + formatTimeDisplay(slot.end) + ") — " +
      getCustomerSlotStateLabel(state);
    option.disabled = state === "unavailable";
    if (state === "available") available++;
    else if (state === "unavailable") unavailable++;
    else if (state === "error") errors++;
    else pending++;
  }

  note.dataset.state = pending ? "checking" : errors ? "error" :
    unavailable ? "mixed" : "available";
  if (pending) {
    note.textContent = "Checking time slots for this date... You can choose a slot while we check.";
  } else if (errors === getSlotOptions(accommodation).length) {
    // A service outage is not the same as four booked slots.
    note.textContent = "Time-slot availability could not be verified. You may select a slot to retry; payment remains blocked until verification succeeds.";
  } else {
    const durationNote = duration > 1 ? " Extended slots checked for " + duration + " days." : "";
    note.textContent = available + " of 4 time slots currently show available." + durationNote +
      (errors ? " Some slots could not be verified; please retry before payment." : "") +
      " Availability is rechecked before payment and booking.";
  }

  // If an occupied/ended slot was selected before the server replied, clear
  // only that invalid slot rather than allowing an unavailable selection.
  const chosen = [...slotSelect.options].find((item) => item.value === slotSelect.value);
  if (slotSelect.value && chosen?.disabled) {
    slotSelect.value = "";
    const itemId = Number(card.dataset.itemId);
    populateStayDurationOptions(itemId);
    updateItemPreview(itemId);
    updateSummary();
    setCustomerCardAvailability(card, "incomplete",
      "That time slot is unavailable. Please select another slot or date.");
    return true;
  }
  return false;
}

function scheduleCustomerSlotAvailabilityCheck(card) {
  if (!card?.isConnected) return;
  const accommodation = getAccommodationById(
    Number(card.querySelector(".accommodation-value")?.value || 0)
  );
  const date = String(card.querySelector(".date-input")?.value || "");
  const duration = getStayDuration({
    stay_duration: card.querySelector(".stay-duration-select")?.value || 1,
  });
  if (!accommodation || !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      isDateBefore(date, getCustomerEarliestBookingDate())) {
    cancelCustomerSlotAvailabilityRequest(card);
    renderCustomerSlotAvailability(card);
    return;
  }

  const key = JSON.stringify({ accommodation_id: Number(accommodation.id), date, duration });
  const active = customerSlotAvailabilityRequests.get(card);
  // Short UI cache avoids 4 extra requests when merely switching slots;
  // selected-item/final-payment checks are never cached.
  if (active?.key === key && Date.now() - active.createdAt < 20000) {
    const cleared = renderCustomerSlotAvailability(card, active);
    if (cleared) scheduleAllCustomerAvailabilityChecks();
    return;
  }

  cancelCustomerSlotAvailabilityRequest(card);
  const controller = new AbortController();
  const request = { key, controller, createdAt: Date.now(), timer: null, results: null };
  customerSlotAvailabilityRequests.set(card, request);
  renderCustomerSlotAvailability(card, request);

  request.timer = setTimeout(async () => {
    const slots = getSlotOptions(accommodation);
    const checks = await Promise.allSettled(slots.map(async (slot) => {
      const candidate = buildCustomerSlotCandidate(accommodation, date, slot.value, duration);
      const result = await requestCustomerItemAvailability(candidate, controller.signal);
      return result.available ? "available" : "unavailable";
    }));
    if (controller.signal.aborted || !card.isConnected ||
        customerSlotAvailabilityRequests.get(card) !== request) return;

    request.results = {};
    slots.forEach((slot, index) => {
      const result = checks[index];
      request.results[slot.value] = result.status === "fulfilled" ? result.value : "error";
    });
    const cleared = renderCustomerSlotAvailability(card, request);
    if (cleared) scheduleAllCustomerAvailabilityChecks();
  }, 350);
}

function scheduleAllCustomerAvailabilityChecks() {
  for (const card of document.querySelectorAll(".booking-item-card")) {
    cancelCustomerAvailabilityRequest(card);
    // Availability labels are pre-checked even before a time slot is picked.
    // This has a separate debounce/AbortController and short UI cache.
    scheduleCustomerSlotAvailabilityCheck(card);
    const selection = getCustomerCardSelection(card);
    if (!selection) {
      setCustomerCardAvailability(card, "incomplete", "Select an accommodation, date, and time slot.");
      continue;
    }
    const key = JSON.stringify(selection);
    const conflict = getCustomerLocalConflict(card, selection);
    if (conflict) {
      setCustomerCardAvailability(card, "unavailable", conflict, key + ":local");
      continue;
    }

    setCustomerCardAvailability(card, "checking", "Checking this date and time...");
    const controller = new AbortController();
    const request = { controller, timer: null };
    customerAvailabilityRequests.set(card, request);
    request.timer = setTimeout(async () => {
      try {
        const result = await requestCustomerItemAvailability(selection, controller.signal);
        if (controller.signal.aborted || !card.isConnected ||
            customerAvailabilityRequests.get(card) !== request ||
            JSON.stringify(getCustomerCardSelection(card)) !== key) return;
        setCustomerCardAvailability(
          card,
          result.available ? "available" : "unavailable",
          result.message,
          result.available ? "" : key,
        );
      } catch (error) {
        if (controller.signal.aborted || !card.isConnected) return;
        if (customerAvailabilityRequests.get(card) !== request) return;
        setCustomerCardAvailability(card, "error",
          "Unable to check availability right now. Change the selection to retry.");
        console.error("Customer availability check failed:", error.message);
      }
    }, 280);
  }
}

// Recheck EVERY item on Next to Payment; earlier green availability badges
// cannot guarantee the dates are still open after another guest books.
async function verifyCustomerAvailabilityBeforePayment() {
  const cards = [...document.querySelectorAll(".booking-item-card")];
  const selections = cards.map(getCustomerCardSelection);
  if (!cards.length || selections.some((item) => !item)) {
    showMessage("Please complete the accommodation, slot, and date for every item.", "error");
    return false;
  }

  for (let index = 0; index < cards.length; index += 1) {
    const conflict = getCustomerLocalConflict(cards[index], selections[index]);
    if (conflict) {
      setCustomerCardAvailability(cards[index], "unavailable", conflict,
        JSON.stringify(selections[index]) + ":local");
      showMessage(conflict, "error");
      return false;
    }
  }

  // Prevent stale debounced responses from replacing our final recheck result.
  cards.forEach(cancelCustomerAvailabilityRequest);
  cards.forEach((card) => setCustomerCardAvailability(card, "checking",
    "Final availability check before payment..."));

  const expectedSelections = JSON.stringify(selections);
  const results = await Promise.allSettled(
    selections.map((selection) => requestCustomerItemAvailability(selection)),
  );
  if (expectedSelections !== JSON.stringify(cards.map(getCustomerCardSelection))) {
    showMessage("Your accommodation selection changed. Please check again.", "error");
    scheduleAllCustomerAvailabilityChecks();
    return false;
  }

  let allAvailable = true;
  results.forEach((result, index) => {
    const selected = selections[index];
    const key = JSON.stringify(selected);
    if (result.status === "rejected") {
      allAvailable = false;
      setCustomerCardAvailability(cards[index], "error",
        "Could not verify availability. Please retry before proceeding.");
      return;
    }
    const reply = result.value;
    setCustomerCardAvailability(cards[index], reply.available ? "available" : "unavailable",
      reply.message, reply.available ? "" : key);
    if (!reply.available) allAvailable = false;
  });

  if (!allAvailable) {
    showMessage("One or more schedules are unavailable or could not be verified. Please review the accommodation items.", "error");
  }
  return allAvailable;
}

// ============================================================
// SECTION 11: Date and entrance fee calculations
// ============================================================

// Provides the earliest date allowed by the current Customer booking UI settings.
// The server remains responsible for enforcing its own booking-date rules.
function getCustomerEarliestBookingDate() {
  // Match the server's resort calendar, even for customers overseas.
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Manila", year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
  return new Date(Date.UTC(Number(values.year), Number(values.month) - 1,
    Number(values.day) + CUSTOMER_MIN_BOOKING_DAYS_AHEAD)).toISOString().slice(0, 10);
}

function getDateOnlyLocal() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function toInputDateValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function isDateBefore(dateValue, minimumDateValue) {
  if (!dateValue || !minimumDateValue) return false;

  const date = new Date(`${dateValue}T00:00:00`);
  const minimumDate = new Date(`${minimumDateValue}T00:00:00`);

  if (Number.isNaN(date.getTime()) || Number.isNaN(minimumDate.getTime())) {
    return false;
  }

  return date < minimumDate;
}

function enforceDateInputMinimum(dateInput) {
  if (!dateInput) return;

  const earliestBookingDate = getCustomerEarliestBookingDate();

  dateInput.min = earliestBookingDate;

  if (!dateInput.value || isDateBefore(dateInput.value, earliestBookingDate)) {
    dateInput.value = earliestBookingDate;

    showMessage(
      `Earliest available customer booking date is ${formatDateDisplay(earliestBookingDate)}.`,
      "error"
    );
  }
}

function resetInvalidDateInputs() {
  const dateInputs = [...document.querySelectorAll(".date-input")];

  dateInputs.forEach((dateInput) => {
    enforceDateInputMinimum(dateInput);
  });
}

// Calculates the displayed departure date when a stay crosses midnight or covers extra days.
// This preview is informational; booking validation still happens on the backend.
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

  const hasOvernightStyle = items.some((item) => {
    return item.slot_type === "night" || item.slot_type === "day_extended" || item.slot_type === "night_extended";
  });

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

// Recalculates the visible accommodation total, estimated entrance fee and 50% deposit.
// These are draft estimates, not the final authoritative values saved by the server.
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

    const slot = getSlotOptions(accommodation).find((s) => {
      return s.value === item.slot_type;
    });

    if (!slot) return;

    accommodationTotal += Number(slot.price || 0) * getStayDuration(item);
  });

  const fullPayment = document.querySelector?.('input[name="onlinePaymentType"]:checked')?.value === "full";
  const requiredDownpayment = fullPayment ? accommodationTotal : Math.round(accommodationTotal * 0.5 * 100) / 100;
  const remainingBalance = accommodationTotal - requiredDownpayment;
  const estimatedEntranceFee = getEstimatedEntranceFee();

  document.getElementById("summaryItemCount").textContent = `${items.length} item(s)`;
  document.getElementById("estimatedEntranceFee").textContent = `₱${formatMoney(estimatedEntranceFee)}`;
  document.getElementById("accommodationTotal").textContent = `₱${formatMoney(accommodationTotal)}`;
  document.getElementById("requiredDownpayment").textContent = `₱${formatMoney(requiredDownpayment)}`;

  document.getElementById("highlightRemainingBalance").textContent = `₱${formatMoney(remainingBalance)}`;
  const paymentLabel = document.getElementById("onlinePaymentLabel");
  if (paymentLabel) paymentLabel.textContent = fullPayment ? "Required Full Payment (100%)" : "Required Down Payment (50%)";
  const onsite = document.getElementById("estimatedOnsiteCash");
  if (onsite) onsite.textContent = `₱${formatMoney(remainingBalance + estimatedEntranceFee)}`;
}

// ============================================================
// SECTION 12: Format and message helpers
// ============================================================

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

  const date = new Date(`${dateValue}T00:00:00`);

  if (Number.isNaN(date.getTime())) return dateValue;

  return date.toLocaleDateString();
}

function showMessage(message, type = "success") {
  if (bookingMessage) {
    bookingMessage.textContent = message;
    bookingMessage.style.color = type === "error" ? "red" : "green";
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