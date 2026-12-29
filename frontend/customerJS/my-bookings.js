// ============================================================
// CUSTOMER MY BOOKINGS SCRIPT
// File: frontend/customerJS/my-bookings.js
// Purpose:
// - Check customer access
// - Load customer bookings
// - View receipt
// - Cancel reservation within 24 hours of booking and before check-in begins
// - Customer can view receipt and cancel reservation when allowed
// - Works from frontend/customerHTML/my-bookings.html
// ============================================================

let currentUser = null;
let cancellationTimer = null;
let paymentHoldTimer=null;
let paymentBookings=new Map();
const cancellingReservations = new Set();
let selectedCancellationId = null;

const BACKEND_ORIGIN =
  typeof API_BASE !== "undefined"
    ? API_BASE.replace(/\/api\/?$/, "")
    : "http://127.0.0.1:5000";

// ============================================================
// SECTION 1: Page startup
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  currentUser = JSON.parse(localStorage.getItem("user"));

  if (!currentUser) {
    alert("Please login first.");
    window.location.href = "../authHTML/login.html";
    return;
  }

  if (currentUser.role === "admin" || currentUser.role === "staff") {
    window.location.href = "../adminHTML/admin.html";
    return;
  }

  setupLogout();
  setupCancellationDialog();
  setupPaymentRecoveryDialog();
  loadMyBookings(currentUser.id);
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
      sessionStorage.removeItem("customerToken");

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
// SECTION 3: Load bookings
// ============================================================

// Fetch the signed-in Customer's reservations using their authenticated session token.
// A browser-supplied user ID alone must never grant access to someone else's reservations.
let bookingsLoading=false;
async function loadMyBookings(userId) {
  const container = document.getElementById("myBookingsContainer");
  if (!container || bookingsLoading) return;
  bookingsLoading=true;
  container.setAttribute("aria-busy","true");
  try {
    clearTimeout(cancellationTimer);
    clearInterval(paymentHoldTimer);
    container.innerHTML = getLoadingBox();

    const customerToken = sessionStorage.getItem("customerToken");
    if (!customerToken) {
      alert("Please log in again to access your bookings securely.");
      window.location.href = "../authHTML/login.html";
      return;
    }

    const requestedAt=Date.now();
    const {response,data}=await window.ArvicLoading.requestJson(`${API_BASE}/bookings/user/${userId}`, {
      headers: { Authorization: "Bearer " + customerToken },
    });

    if (!response.ok) {
      throw new Error(data.message || "Failed to load reservations.");
    }

    const bookings = Array.isArray(data) ? data : data.bookings || [];
    const receivedAt = Date.now();
    paymentBookings=new Map();
    for (const booking of bookings) {
      booking.cancelDeadline = receivedAt + Math.max(0, Number(booking.cancellation_seconds_remaining) || 0) * 1000;
      booking.holdDeadline=booking.payment_hold_seconds_remaining!=null&&Number.isFinite(Number(booking.payment_hold_seconds_remaining))?requestedAt+Math.max(0,Number(booking.payment_hold_seconds_remaining))*1000:null;
      paymentBookings.set(Number(booking.id),booking);
    }

    if (!bookings.length) {
      container.innerHTML = getEmptyBox("You do not have any reservations yet.");
      return;
    }

    container.innerHTML = `
      <div class="mb-release-grid" style="
        display:grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 20px;
      ">
        ${bookings.map((booking) => renderBookingCard(booking)).join("")}
      </div>
    `;
    // Reuse the Resort Map's per-photo loading indicator and safe fallback.
    // The ordinary src/onerror still works if the shared script fails to load.
    window.ArvicAccommodationImages?.enhance(container);
    refreshCancellationButtons();
    refreshPaymentHoldTimers();
    paymentHoldTimer=setInterval(refreshPaymentHoldTimers,1000);
  } catch (error) {
    console.error("loadMyBookings error:", error);
    container.innerHTML = getErrorBox(
      "Something went wrong while loading your reservations. Refresh the page to try again."
    );
  } finally {bookingsLoading=false;container.removeAttribute("aria-busy");}
}

// ============================================================
// SECTION 4: Render booking card
// ============================================================

function renderBookingCard(booking) {
  const status = String(booking.status || "pending").toLowerCase();
  const paymentMethod = String(booking.payment_method || "gcash").toLowerCase();
  const paymentStatus = String(booking.payment_status || "pending").toLowerCase();

   const canCancelReservation = isCancellationAllowed(booking);
  const recoverable=canRecoverPayment(booking);
  // Historical approved-but-unverified PayPal rows must not look paid.
  const awaitingPayment=status==="approved"&&recoverable;
  const badgeStatus=awaitingPayment?"pending":status;
  const id=Number(booking.id);

  return `
    <div class="customer-booking-history-card" style="
      background: rgba(255,255,255,0.96);
      border-radius: 26px;
      overflow: hidden;
      box-shadow: 0 16px 36px rgba(15,23,42,0.08);
      border: 1px solid rgba(219,231,239,0.92);
    ">
      <div class="mb-release-photo" style="position:relative;">
        ${renderAccommodationPhotos(booking)}

        <div style="
          position:absolute;
          top:14px;
          left:14px;
          background: rgba(15, 23, 42, 0.82);
          color:white;
          padding:8px 12px;
          border-radius:999px;
          font-size:0.82rem;
          font-weight:700;
          backdrop-filter: blur(8px);
        ">
          ${escapeHtml(booking.reservation_code || `#${booking.id}`)}
        </div>
      </div>

      <div class="mb-release-body" style="padding:20px;">
        <div class="mb-release-title" style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start;margin-bottom:10px;">
          <h3 class="customer-booking-history-title" style="margin:0;color:#0f172a;font-size:1.22rem;">
            ${escapeHtml(booking.room_name || "Accommodation")}
          </h3>

          <span class="customer-booking-history-status" data-status="${escapeHtml(badgeStatus)}" style="
            white-space:nowrap;
            padding:8px 12px;
            border-radius:999px;
            font-size:0.82rem;
            font-weight:800;
            ${getStatusBadgeStyles(badgeStatus)}
          ">
            ${booking.payment_hold_expired?"Hold Expired":awaitingPayment?"Payment Verification":formatReservationStatus(status)}
          </span>
        </div>

        <div class="mb-release-details" style="
          display:grid;
          grid-template-columns: 1fr 1fr;
          gap:10px;
          margin:14px 0;
        ">
          <div class="customer-booking-detail" style="${detailBoxStyle()}">
            <strong>Check In</strong><br>
            ${formatDate(booking.check_in)}<br>
            ${formatTime(booking.check_in_time)}
          </div>

          <div class="customer-booking-detail" style="${detailBoxStyle()}">
            <strong>Check Out</strong><br>
            ${formatDate(booking.check_out)}<br>
            ${formatTime(booking.check_out_time)}
          </div>

          <div class="customer-booking-detail" style="${detailBoxStyle()}">
            <strong>Guests</strong><br>
            ${booking.guests || 0}
          </div>

          <div class="customer-booking-detail" style="${detailBoxStyle()}">
            <strong>Stay Duration</strong><br>
            ${formatStayDuration(booking)}
          </div>

          <div class="customer-booking-detail" style="${detailBoxStyle()}">
            <strong>Created</strong><br>
            ${formatDateTime(booking.created_at)}
          </div>
        </div>

        <div class="customer-booking-payment-summary" style="
          background: linear-gradient(180deg, #fcfeff 0%, #f4fbfc 100%);
          border: 1px solid #dbe7ef;
          border-radius: 16px;
          padding: 14px 16px;
          margin-bottom: 14px;
          color: #334155;
          line-height: 1.6;
          font-size: 0.93rem;
        ">
          <div><strong>Payment Method:</strong> ${formatPaymentMethod(paymentMethod)}</div>
          <div><strong>Payment Status:</strong> ${recoverable?"Pending verification":formatPaymentStatus(paymentStatus)}</div>
          <div><strong>Accommodation Total:</strong> ₱${formatMoney(booking.accommodation_total)}</div>
          <div><strong>${booking.online_payment_type==="full"?"Required Full Payment":"Required Down Payment"}:</strong> ₱${formatMoney(booking.online_payment_type==="full"?Number(booking.online_accommodation_amount||0)+Number(booking.online_entrance_amount||0):booking.required_downpayment)}</div>
          <div><strong>Recorded Accommodation Payment:</strong> ₱${formatMoney(booking.paid_amount)}</div>
          ${booking.online_payment_type==="full"?`<div><strong>Initial Entrance Payment:</strong> ₱${formatMoney(booking.entrance_fee_collected)}</div>`:""}
          ${Number(booking.online_demo_capture)===1?'<div><strong>Demo booking:</strong> simulated workflow credit, not a full real payment.</div>':""}
          <div><strong>Remaining Accommodation Balance:</strong> ₱${formatMoney(booking.remaining_balance)}</div>
        </div>

        ${recoverable&&booking.holdDeadline!=null?`<p class="mb-hold-note" data-payment-hold="${id}">${escapeHtml(paymentHoldText(booking))}</p>`:""}
        ${booking.payment_hold_expired?'<p class="mb-hold-note">Unpaid hold released. Make a new reservation if the accommodation is available.</p>':""}
        <div class="mb-release-actions" style="display:flex;gap:10px;flex-wrap:wrap;">
          <a
            href="booking-receipt.html?id=${booking.id}"
            class="btn-primary mb-release-receipt"
            style="flex:1;text-align:center;"
          >
            View Receipt
          </a>

          ${
            canCancelReservation
              ? `
                <button
                  class="btn-secondary mb-release-cancel"
                  style="flex:1;"
                  data-cancel-until="${Number(booking.cancelDeadline)}"
                  onclick="cancelBooking(${booking.id})"
                >
                  Cancel Reservation
                </button>
              `
              : ""
          }
        </div>
        ${recoverable?`<button type="button" class="btn-primary mb-payment-action${paymentHoldEnded(booking)?" mb-check-payment":""}" data-payment-recovery="${id}" style="width:100%;margin-top:6px;">${paymentHoldEnded(booking)?"Check Payment Status":"Continue Payment"}</button>`:""}
        ${["pending", "approved"].includes(status) && !Number(booking.is_checked_in) && !booking.checked_in_at ? `<p class="customer-cancellation-note" style="margin:10px 0 0;font-size:.82rem;line-height:1.5;">${canCancelReservation ? "Cancellation is allowed within 24 hours of booking and before check-in begins." : "Online cancellation is no longer available."}</p>` : ""}
        ${status === "cancelled" && !booking.payment_hold_expired ? `<p style="margin:10px 0 0;font-size:.82rem;line-height:1.5;">For refund requests, message the official resort Facebook page or call 0956-912-5625 / 0967-817-0662. Refunds are not automatic.</p>` : ""}
      </div>
    </div>
  `;
}

// ============================================================
// SECTION 7: Cancel booking
// ============================================================

// Ask for confirmation before requesting Customer cancellation of an eligible reservation.
// The server must check ownership and cancellation timing even if the UI displays a Cancel button.
function setupCancellationDialog() {
  const dialog = document.getElementById("customerCancelDialog");
  const keep = document.getElementById("keepCustomerBooking");
  const confirm = document.getElementById("confirmCustomerCancellation");
  keep.addEventListener("click", () => { if (!confirm.disabled) dialog.close(); });
  dialog.addEventListener("cancel", event => { if (confirm.disabled) event.preventDefault(); });
  dialog.addEventListener("close", () => { selectedCancellationId = null; });
  confirm.addEventListener("click", submitCustomerCancellation);
}

function cancelBooking(bookingId) {
  const dialog = document.getElementById("customerCancelDialog");
  const source = document.querySelector(`button[onclick="cancelBooking(${bookingId})"]`);
  if (!source || source.disabled || !Number.isSafeInteger(bookingId) ||
      Date.now() >= Number(source.dataset.cancelUntil) || dialog.open ||
      cancellingReservations.size) return;
  selectedCancellationId = bookingId;
  const error = document.getElementById("customerCancelError");
  error.hidden = true;
  error.textContent = "";
  dialog.showModal();
  document.getElementById("keepCustomerBooking").focus();
}

async function submitCustomerCancellation() {
  const bookingId = selectedCancellationId;
  const dialog = document.getElementById("customerCancelDialog");
  const confirm = document.getElementById("confirmCustomerCancellation");
  const keep = document.getElementById("keepCustomerBooking");
  const error = document.getElementById("customerCancelError");
  const source = document.querySelector(`button[onclick="cancelBooking(${bookingId})"]`);
  if (!dialog.open || !Number.isSafeInteger(bookingId) || cancellingReservations.size) return;
  const customerToken = sessionStorage.getItem("customerToken");
  if (!currentUser || !customerToken) {
    error.textContent = "Your session has expired. Please log in again.";
    error.hidden = false;
    return;
  }
  if (!source || Date.now() >= Number(source.dataset.cancelUntil)) {
    error.textContent = "The cancellation window has closed. Your reservation has not been cancelled.";
    error.hidden = false;
    return;
  }
  cancellingReservations.add(bookingId);
  confirm.disabled = keep.disabled = source.disabled = true;
  confirm.textContent = "Cancelling...";
  confirm.setAttribute("aria-busy", "true");
  error.hidden = true;
  try {
    const response = await fetch(`${API_BASE}/bookings/${bookingId}/cancel`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + customerToken },
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to cancel reservation.");
    dialog.close();
    if (typeof showToast === "function") showToast(data.message || "Reservation cancelled successfully.", "success");
    await loadMyBookings(currentUser.id);
  } catch (err) {
    console.error("cancelBooking error:", err);
    error.textContent = err.message || "Unable to confirm cancellation. Refresh My Bookings to check your reservation status.";
    error.hidden = false;
  } finally {
    cancellingReservations.delete(bookingId);
    confirm.disabled = keep.disabled = false;
    source.disabled = false;
    confirm.textContent = "Yes, Cancel Reservation";
    confirm.removeAttribute("aria-busy");
    refreshCancellationButtons();
  }
}

// ============================================================
// SECTION 8: Booking rules
// ============================================================

// Server owns eligibility; the local deadline only hides expired controls without a reload.
function isCancellationAllowed(booking) {
  return booking.can_cancel === true &&
    Number.isFinite(booking.cancelDeadline) && Date.now() < booking.cancelDeadline;
}
function refreshCancellationButtons() {
  clearTimeout(cancellationTimer);
  let next = Infinity;
  for (const button of document.querySelectorAll("[data-cancel-until]")) {
    const deadline = Number(button.dataset.cancelUntil);
    if (!Number.isFinite(deadline) || Date.now() >= deadline) {
      const note = button.parentElement?.nextElementSibling;
      if (note?.classList.contains("customer-cancellation-note")) note.textContent = "Online cancellation is no longer available.";
      button.remove();
    } else next = Math.min(next, deadline);
  }
  if (Number.isFinite(next)) cancellationTimer = setTimeout(refreshCancellationButtons, Math.max(1, next - Date.now()));
}

// ============================================================
// SECTION 9: Style helpers for dynamic cards
// ============================================================

function detailBoxStyle() {
  return `
    background: linear-gradient(180deg, #fcfeff 0%, #f4fbfc 100%);
    border: 1px solid #dbe7ef;
    border-radius: 14px;
    padding: 12px 14px;
    color: #334155;
    line-height: 1.55;
    font-size: 0.9rem;
  `;
}

function modalLabelStyle() {
  return `
    display:block;
    margin-bottom:7px;
    color:#0f172a;
    font-weight:800;
    font-size:0.9rem;
  `;
}

function modalInputStyle() {
  return `
    width:100%;
    border:1px solid #cbd5e1;
    border-radius:14px;
    padding:12px 13px;
    outline:none;
    font-size:0.95rem;
  `;
}

function getStatusBadgeStyles(status) {
  if (status === "approved") {
    return "background:#dcfce7;color:#166534;border:1px solid #bbf7d0;";
  }

  if (status === "rejected") {
    return "background:#fee2e2;color:#991b1b;border:1px solid #fecaca;";
  }

  if (status === "cancelled" || status === "no_show") {
    return "background:#e5e7eb;color:#374151;border:1px solid #d1d5db;";
  }

  if (status === "completed") {
    return "background:#dbeafe;color:#1d4ed8;border:1px solid #bfdbfe;";
  }

  return "background:#fef3c7;color:#92400e;border:1px solid #fde68a;";
}

// ============================================================
// SECTION 10: Message box helpers
// ============================================================

function getLoadingBox() {
  return `
    <div class="customer-booking-feedback action-loading-status" role="status" aria-busy="true" style="
      background: rgba(255,255,255,0.95);
      border: 1px solid rgba(219,231,239,0.92);
      border-radius: 22px;
      padding: 24px;
      text-align: center;
      color: #475569;
      box-shadow: 0 12px 28px rgba(15,23,42,0.08);
    ">
      Loading your reservations...
    </div>
  `;
}

function getEmptyBox(message) {
  return `
    <div class="customer-booking-feedback" style="
      background: rgba(255,255,255,0.95);
      border: 1px solid rgba(219,231,239,0.92);
      border-radius: 22px;
      padding: 28px;
      text-align: center;
      color: #475569;
      box-shadow: 0 12px 28px rgba(15,23,42,0.08);
    ">
      ${escapeHtml(message)}
    </div>
  `;
}

function getErrorBox(message) {
  return `
    <div class="customer-booking-feedback customer-booking-feedback-error" style="
      background: rgba(255,255,255,0.95);
      border: 1px solid #fecaca;
      border-radius: 22px;
      padding: 24px;
      text-align: center;
      color: #991b1b;
      box-shadow: 0 12px 28px rgba(15,23,42,0.08);
    ">
      ${escapeHtml(message)}
    </div>
  `;
}

// ============================================================
// SECTION 11: Image path resolver
// Fixes image paths because my-bookings.html is now inside customerHTML.
// ============================================================

// Keep one reservation card, with one tile per booked accommodation.
// The public media endpoint is on the backend, even when the page is hosted by Vercel.
function renderAccommodationPhotos(booking) {
  const photos = Array.isArray(booking.accommodation_photos) && booking.accommodation_photos.length
    ? booking.accommodation_photos
    : [{ name: booking.room_name, image: booking.image }];
  return `<div class="mb-accommodation-photos${photos.length > 1 ? " mb-accommodation-photos-multiple" : ""}"${photos.length > 2 ? ' tabindex="0" role="region" aria-label="Booked accommodation photos (scroll horizontally for more)"' : ""}>
    ${photos.map(photo => {
      const name = String(photo?.name || "Accommodation");
      const src = resolveImagePath(photo?.image);
      return `<div class="mb-accommodation-photo-tile" title="${escapeHtml(name)}">
        <span class="mb-accommodation-photo-placeholder">${escapeHtml(name)}<br>Photo unavailable</span>
        ${src ? `<img src="${escapeHtml(src)}" data-accommodation-src="${escapeHtml(src)}" alt="${escapeHtml(name)}" loading="lazy" decoding="async" onerror="this.remove()" />` : ""}
      </div>`;
    }).join("")}
  </div>`;
}

function resolveImagePath(value) {
  const imagePath = String(value || "").trim();
  if (!imagePath) return "";
  if (/^https?:\/\//i.test(imagePath) || /^data:image\/(?:jpeg|jpg|png|webp|gif|svg\+xml)[;,]/i.test(imagePath)) {
    return imagePath;
  }
  const cleanPath = imagePath.replace(/^(?:(?:\.\.?\/)|\/)+/, "");
  if (/^api\/rooms\/media\/[1-9]\d*$/.test(cleanPath) || cleanPath.startsWith("uploads/")) {
    return `${BACKEND_ORIGIN}/${cleanPath}`;
  }
  if (cleanPath.startsWith("frontend/images/")) {
    return `../${cleanPath.slice("frontend/".length)}`;
  }
  if (cleanPath.startsWith("images/")) return `../${cleanPath}`;
  if (/^[\w.-]+\.(?:jpg|jpeg|png|webp|gif)$/i.test(cleanPath)) return `../images/${cleanPath}`;
  return "";
}

// ============================================================
// SECTION 12: Format helpers
// ============================================================

function formatDate(dateValue) {
  if (!dateValue) return "N/A";

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) {
    return "N/A";
  }

  return date.toLocaleDateString("en-PH", {
    timeZone: "Asia/Manila",
  });
}

function formatTime(timeValue) {
  if (!timeValue) return "N/A";

  const timeText = String(timeValue).trim();
  if (!timeText) return "N/A";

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

function formatDateTime(dateValue) {
  if (!dateValue) return "N/A";

  const rawValue = String(dateValue).trim();

  /*
    Aiven/MySQL can return created_at as UTC while the browser may read
    MySQL DATETIME text as local time. If there is no timezone marker,
    treat it as UTC, then display it in Philippine time.
  */
  const hasTimezone =
    /z$/i.test(rawValue) || /[+-]\d{2}:?\d{2}$/.test(rawValue);

  const normalizedValue = hasTimezone
    ? rawValue
    : rawValue.replace(" ", "T") + "Z";

  const date = new Date(normalizedValue);

  if (Number.isNaN(date.getTime())) {
    return "N/A";
  }

  return date.toLocaleString("en-PH", {
    timeZone: "Asia/Manila",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
}

function formatStayDuration(booking) {
  const duration = Number(booking.stay_duration || 1);
  const slotLabel = String(booking.slot_label || "").toLowerCase();

  if (slotLabel.includes("22") || slotLabel.includes("23")) {
    return `${duration} ${duration === 1 ? "day" : "days"}`;
  }

  if (slotLabel.includes("overnight")) {
    return `${duration} ${duration === 1 ? "night" : "nights"}`;
  }

  return "1 day only";
}

function formatPaymentMethod(method) {
  const value = String(method || "").toLowerCase();

  if (value === "gcash") return "GCash";
  if (value === "paymaya") return "PayMaya / Maya";
  if (value === "cash") return "Cash";

  return capitalize(value.replaceAll("_", " "));
}


function formatReservationStatus(status) {
  const value = String(status || "").toLowerCase();

  if (value === "approved") return "Reservation Confirmed";
  if (value === "pending") return "Pending";
  if (value === "cancelled") return "Cancelled";
  if (value === "completed") return "Completed";
  if (value === "rejected") return "Rejected";
  if (value === "no_show") return "No-Show";

  return capitalize(value.replaceAll("_", " "));
}

function formatPaymentStatus(status) {
  const value = String(status || "").toLowerCase();

  if (value === "pending") return "Pending admin review";
  if (value === "unpaid") return "Unpaid";
  if (value === "paid") return "Paid";
  if (value === "partially_paid") return "Partially Paid";
  if (value === "rejected") return "Rejected";

  return capitalize(value.replaceAll("_", " "));
}

function formatMoney(value) {
  const num = Number(value || 0);

  return num.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function capitalize(text) {
  if (!text) return "";

  return String(text)
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
// Batch B — recovery is separate from receipt and cancellation; never submit a new reservation.
function canRecoverPayment(b){
 return b?.booking_source==="online"&&String(b.payment_method||"").toLowerCase()==="paypal"&&["pending","approved"].includes(String(b.status||"").toLowerCase())&&["pending","unpaid"].includes(String(b.payment_status||"").toLowerCase())&&b.paid_amount!=null&&Number(b.paid_amount)===0&&!Number(b.is_checked_in)&&!b.checked_in_at&&Number.isSafeInteger(Number(b.id))&&Number(b.id)>0;
}
function paymentHoldEnded(b){return b?.holdDeadline!=null&&Date.now()>=b.holdDeadline;}
function paymentHoldText(b){
 const left=Math.max(0,Math.ceil((b.holdDeadline-Date.now())/1000));
 return left?"Payment hold: "+Math.floor(left/60)+":"+String(left%60).padStart(2,"0")+" remaining":"Payment hold ended. Check your existing payment before booking again.";
}
function refreshPaymentHoldTimers(){
 for(const el of document.querySelectorAll("[data-payment-hold]")){
  const b=paymentBookings.get(Number(el.dataset.paymentHold));if(b)el.textContent=paymentHoldText(b);
 }
 for(const el of document.querySelectorAll("[data-payment-recovery]")){
  const b=paymentBookings.get(Number(el.dataset.paymentRecovery));
  if(b&&paymentHoldEnded(b)){el.textContent="Check Payment Status";el.classList.add("mb-check-payment");}
 }
 const d=document.getElementById("mbPaymentDialog");
 if(d?.open&&!paymentRecoveryBusy){
  const b=paymentBookings.get(paymentRecoveryId);
  if(b&&paymentHoldEnded(b)){d.querySelector("#mbPaymentContinue").hidden=true;d.querySelector("#mbPaymentAckRow").hidden=true;d.querySelector("#mbPaymentTitle").textContent="Check Payment Status";}
 }
}
let paymentRecoveryId=null,paymentRecoveryBusy=false,paymentRecoveryConfirmed=false;
function setupPaymentRecoveryDialog(){
 const d=document.getElementById("mbPaymentDialog"),container=document.getElementById("myBookingsContainer");
 if(!d||!container||typeof d.showModal!=="function")return;
 const ack=d.querySelector("#mbPaymentAck"),go=d.querySelector("#mbPaymentContinue"),check=d.querySelector("#mbPaymentCheck"),close=d.querySelector("#mbPaymentClose"),feedback=d.querySelector("#mbPaymentFeedback");
 container.addEventListener("click",e=>{
  const button=e.target.closest("[data-payment-recovery]");if(!button||d.open)return;
  const id=Number(button.dataset.paymentRecovery),b=paymentBookings.get(id);if(!canRecoverPayment(b))return;
  paymentRecoveryId=id;paymentRecoveryConfirmed=false;ack.checked=false;go.disabled=true;close.disabled=false;check.disabled=false;check.hidden=false;
  d.querySelector("#mbPaymentTitle").textContent=paymentHoldEnded(b)?"Check Payment Status":"Continue Payment";
  d.querySelector("#mbPaymentReference").textContent="Reservation "+String(b.reservation_code||"#"+id)+(b.online_payment_type==="full"?" • Required full payment: ₱":" • Required 50% downpayment: ₱")+formatMoney(b.online_payment_type==="full"?Number(b.online_accommodation_amount||0)+Number(b.online_entrance_amount||0):b.required_downpayment);
  go.hidden=paymentHoldEnded(b);d.querySelector("#mbPaymentAckRow").hidden=go.hidden;feedback.textContent="";
  d.showModal();
 });
 ack.addEventListener("change",()=>{go.disabled=!ack.checked||paymentRecoveryBusy||paymentRecoveryConfirmed;});
 d.addEventListener("cancel",e=>{if(paymentRecoveryBusy)e.preventDefault();});
 d.addEventListener("close",()=>{paymentRecoveryId=null;if(paymentRecoveryConfirmed&&currentUser?.id)loadMyBookings(currentUser.id);});
 close.addEventListener("click",()=>{if(!paymentRecoveryBusy)d.close();});
 go.addEventListener("click",()=>{
  const b=paymentBookings.get(paymentRecoveryId);
  if(paymentRecoveryBusy||paymentRecoveryConfirmed||!ack.checked||!canRecoverPayment(b)||paymentHoldEnded(b))return;
  location.href="resume-payment.html?id="+paymentRecoveryId;
 });
 check.addEventListener("click",async()=>{
  const id=paymentRecoveryId,b=paymentBookings.get(id),token=sessionStorage.getItem("customerToken");
  if(paymentRecoveryBusy||!canRecoverPayment(b)||!token)return;
  paymentRecoveryBusy=true;go.disabled=close.disabled=check.disabled=true;ack.disabled=true;feedback.textContent="Checking the existing PayPal payment…";d.setAttribute("aria-busy","true");
  try{
   const started=Date.now();
   const {response,data}=await window.ArvicPayPalRetry.retryBusy(
    ()=>fetch(API_BASE+"/paypal/reservations/"+id+"/recover",{method:"POST",cache:"no-store",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},body:JSON.stringify({action:"status"})}),
    {onBusy:()=>{feedback.textContent="Verifying your existing PayPal payment… Please wait. Do not pay again.";}}
   );
   if(!response.ok||!data.success)throw Error(data.message||"Unable to verify payment. Do not pay again.");
   feedback.textContent=data.message||"Payment status checked.";
   if(data.paymentHoldSecondsRemaining!=null&&Number.isFinite(Number(data.paymentHoldSecondsRemaining)))b.holdDeadline=started+Math.max(0,Number(data.paymentHoldSecondsRemaining))*1000;
   if(data.state==="confirmed"||data.state==="closed"||data.state==="review"){
    paymentRecoveryConfirmed=true;go.hidden=true;d.querySelector("#mbPaymentAckRow").hidden=true;check.hidden=data.state==="confirmed";
   }else if(data.state==="ready"||data.state==="approved"){
    paymentRecoveryConfirmed=false;go.hidden=paymentHoldEnded(b);d.querySelector("#mbPaymentAckRow").hidden=go.hidden;
   }
  }catch(error){feedback.textContent=error.message||"Unable to verify payment. Do not pay again.";ack.checked=false;go.disabled=true;paymentRecoveryConfirmed=true;go.hidden=true;d.querySelector("#mbPaymentAckRow").hidden=true;}
  finally{paymentRecoveryBusy=false;close.disabled=check.disabled=ack.disabled=false;go.disabled=!ack.checked||paymentRecoveryConfirmed;d.removeAttribute("aria-busy");refreshPaymentHoldTimers();}
 });
}

