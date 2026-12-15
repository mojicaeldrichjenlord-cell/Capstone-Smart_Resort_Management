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
let paymentHoldTimer = null;
const cancellingReservations = new Set();
let selectedCancellationId = null;
let cancellationBookingRecords = new Map();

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
  setupBookingActionDialog();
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

    const requestedAt = Date.now();
    const {response,data}=await window.ArvicLoading.requestJson(`${API_BASE}/bookings/user/${userId}`, {
      headers: { Authorization: "Bearer " + customerToken },
    });

    if (!response.ok) {
      throw new Error(data.message || "Failed to load reservations.");
    }

    const bookings = Array.isArray(data) ? data : data.bookings || [];
    cancellationBookingRecords = new Map();
    for (const booking of bookings) {
      // Use request start as the conservative local timer; the server is authoritative.
      booking.cancelDeadline = requestedAt + Math.max(0, Number(booking.cancellation_seconds_remaining) || 0) * 1000;
      booking.holdDeadline=booking.payment_hold_seconds_remaining!=null&&Number.isFinite(Number(booking.payment_hold_seconds_remaining))?requestedAt+Math.max(0,Number(booking.payment_hold_seconds_remaining))*1000:null;
      cancellationBookingRecords.set(Number(booking.id),booking);
    }

    if (!bookings.length) {
      container.innerHTML = getEmptyBox("You do not have any reservations yet.");
      return;
    }

    container.innerHTML = `
      <div class="mb-card-grid">
        ${bookings.map((booking) => renderBookingCard(booking)).join("")}
      </div>
    `;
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

  const coverImage = escapeHtml(
    resolveImagePath(booking.image || "images/no-image.jpg")
  );

  const canCancelReservation = isCancellationAllowed(booking);
  const recoverable = canRecoverPayment(booking);
  const id=Number(booking.id);
  if(!Number.isSafeInteger(id)||id<=0)return "";
  const cancelNote=bookingCancellationNote(booking);
  return `
    <div class="customer-booking-history-card mb-card">
      <div class="mb-photo">
        <img src="${coverImage}" alt="${escapeHtml(booking.room_name || "Accommodation")}" onerror="this.src='../images/no-image.jpg'" />
        <span class="mb-reference">${escapeHtml(booking.reservation_code || "#"+id)}</span>
      </div>
      <div class="mb-body">
        <div class="mb-title-row">
          <h3 class="customer-booking-history-title">${escapeHtml(booking.room_name || "Accommodation")}</h3>
          <span class="customer-booking-history-status" data-status="${escapeHtml(status)}" style="${getStatusBadgeStyles(status)}">${escapeHtml(booking.payment_hold_expired?"Hold Expired":formatReservationStatus(status))}</span>
        </div>
        <div class="mb-details">
          <div class="customer-booking-detail"><strong>Check In</strong><br>${escapeHtml(formatDate(booking.check_in))}<br>${escapeHtml(formatTime(booking.check_in_time))}</div>
          <div class="customer-booking-detail"><strong>Check Out</strong><br>${escapeHtml(formatDate(booking.check_out))}<br>${escapeHtml(formatTime(booking.check_out_time))}</div>
          <div class="customer-booking-detail"><strong>Guests</strong><br>${escapeHtml(String(booking.guests || 0))}</div>
          <div class="customer-booking-detail"><strong>Stay Duration</strong><br>${escapeHtml(formatStayDuration(booking))}</div>
        </div>
        <div class="mb-created">Created: ${escapeHtml(formatDateTime(booking.created_at))}</div>
        ${bookingPaymentSummary(booking)}
        ${booking.holdDeadline!=null?`<p class="mb-hold" data-mb-hold="${id}">${escapeHtml(paymentHoldText(booking))}</p>`:""}
        ${booking.payment_hold_expired?'<p class="mb-hold">Unpaid hold released. Create a new reservation to book again.</p>':""}
        <div class="mb-actions${canCancelReservation?"":" mb-actions-single"}">
          <button type="button" class="mb-btn mb-green" onclick="openBookingAction('receipt',${id})">View Receipt</button>
          ${canCancelReservation?`<button type="button" class="mb-btn mb-red" data-cancel-until="${Number(booking.cancelDeadline)}" onclick="cancelBooking(${id})">Cancel Reservation</button>`:""}
          ${recoverable?`<button type="button" class="mb-btn mb-green mb-continue" data-mb-hold-action="${id}" onclick="openBookingAction('continue',${id})">${paymentHoldEnded(booking)?"Check Payment":"Continue Payment"}</button>`:""}
        </div>
        ${cancelNote?`<p class="customer-cancellation-note customer-cancellation-deadline-note mb-deadline">${canCancelReservation?"Cancel before "+escapeHtml(policyDate(booking.cancellation_deadline_iso))+" (PH time).":"Online cancellation unavailable."}</p>`:""}
        ${renderRefundStatus(booking,true)}
      </div>
    </div>`;
}

function paymentHoldEnded(booking){return booking?.holdDeadline!=null&&Date.now()>=booking.holdDeadline;}
function paymentHoldText(booking){
  const left=Math.max(0,Math.ceil((booking.holdDeadline-Date.now())/1000));
  return left?"Payment hold: "+Math.floor(left/60)+":"+String(left%60).padStart(2,"0")+" remaining":"Payment hold ended. Check existing payment; release requires verification.";
}
function refreshPaymentHoldTimers(){
  if(!document.querySelectorAll)return;
  for(const el of document.querySelectorAll("[data-mb-hold]")){
    const b=cancellationBookingRecords.get(Number(el.dataset.mbHold));
    if(b)el.textContent=paymentHoldText(b);
  }
  for(const el of document.querySelectorAll("[data-mb-hold-action]")){
    const b=cancellationBookingRecords.get(Number(el.dataset.mbHoldAction));
    if(b&&paymentHoldEnded(b)){el.textContent="Check Payment";el.classList.remove("mb-green");el.classList.add("mb-orange");}
  }
  if(activeBookingAction?.type==="continue"&&!bookingActionBusy){
    const b=cancellationBookingRecords.get(activeBookingAction.id);
    if(paymentHoldEnded(b))showBookingAction("check",activeBookingAction.id);
  }
}
function canRecoverPayment(booking){
  return booking.booking_source === "online" && String(booking.payment_method||"").toLowerCase()==="paypal" && ["pending","approved"].includes(String(booking.status||"pending").toLowerCase()) && ["pending","unpaid"].includes(String(booking.payment_status||"pending").toLowerCase()) && Number(booking.paid_amount||0)===0 && !Number(booking.is_checked_in) && !booking.checked_in_at && Number.isSafeInteger(Number(booking.id)) && Number(booking.id)>0;
}
function bookingPaymentSummary(booking){
  const paymentMethod=String(booking.payment_method||"gcash").toLowerCase();
  const paymentStatus=String(booking.payment_status||"pending").toLowerCase();
  const label=paymentStatus==="pending"&&paymentMethod==="paypal"&&booking.booking_source==="online"?"Pending verification":formatPaymentStatus(paymentStatus);
  return `<div class="customer-booking-payment-summary mb-payment"><strong class="mb-payment-heading">Payment Summary</strong><dl>
    <dt>Payment Method</dt><dd>${escapeHtml(formatPaymentMethod(paymentMethod))}</dd>
    <dt>Payment Status</dt><dd>${escapeHtml(label)}</dd>
    <dt>Accommodation Total</dt><dd>₱${formatMoney(booking.accommodation_total)}</dd>
    <dt>Required Down Payment</dt><dd>₱${formatMoney(booking.required_downpayment)}</dd>
    ${booking.paid_amount!=null&&Number.isFinite(Number(booking.paid_amount))?`<dt>Recorded Paid Amount</dt><dd>${policyMoney(booking.paid_amount)}</dd>`:""}
    ${booking.remaining_balance!=null&&Number.isFinite(Number(booking.remaining_balance))?`<dt>Remaining Balance</dt><dd>${policyMoney(booking.remaining_balance)}</dd>`:""}
  </dl></div>`;
}
function bookingCancellationNote(booking){
  if(!["pending","approved"].includes(String(booking.status||"pending").toLowerCase())||Number(booking.is_checked_in)||booking.checked_in_at)return "";
  return isCancellationAllowed(booking)?"Cancel before "+policyDate(booking.cancellation_deadline_iso)+" (PH time). Eligible refunds are processed manually.":"Online cancellation is no longer available. Downpayments are non-refundable after the cancellation window.";
}

let activeBookingAction=null;
let bookingActionBusy=false;
function setupBookingActionDialog(){
  const dialog=document.getElementById("customerBookingActionDialog");
  if(!dialog)return;
  dialog.addEventListener("cancel",e=>{if(bookingActionBusy)e.preventDefault();});
  dialog.addEventListener("close",()=>{activeBookingAction=null;});
  dialog.addEventListener("change",e=>{if(e.target.matches("[data-mb-ack]")&&activeBookingAction?.type==="continue")dialog.querySelector("[data-mb-confirm]").disabled=!e.target.checked;});
  dialog.querySelector("[data-mb-close]").addEventListener("click",()=>{if(!bookingActionBusy)dialog.close();});
  dialog.querySelector("[data-mb-secondary]").addEventListener("click",()=>{if(bookingActionBusy||!activeBookingAction)return;const {type,id}=activeBookingAction;if(type==="continue")showBookingAction("check",id);else if(type==="check")showBookingAction("continue",id);});
  dialog.querySelector("[data-mb-confirm]").addEventListener("click",async()=>{
    if(!activeBookingAction||bookingActionBusy)return;
    const {type,id}=activeBookingAction, booking=cancellationBookingRecords.get(id);
    if(!booking)return;
    if(type==="receipt"){window.location.href="booking-receipt.html?id="+id;return;}
    if(!canRecoverPayment(booking)){dialog.querySelector("[data-mb-feedback]").textContent="Payment is no longer eligible for recovery. Refresh My Bookings.";return;}
    if(type==="continue"){if(paymentHoldEnded(booking)){showBookingAction("check",id);return;}if(!dialog.querySelector("[data-mb-ack]")?.checked)return;window.location.href="resume-payment.html?id="+id;return;}
    const button=dialog.querySelector("[data-mb-confirm]"),close=dialog.querySelector("[data-mb-close]"),secondary=dialog.querySelector("[data-mb-secondary]");
    bookingActionBusy=true;close.disabled=secondary.disabled=true;
    try{const result=await checkExistingPayment(id,button,dialog.querySelector("[data-mb-feedback]"));
      if(result?.state==="confirmed"){
        button.disabled=true;secondary.hidden=true;
        const fresh=cancellationBookingRecords.get(id);
        if(fresh&&!canRecoverPayment(fresh))dialog.querySelector("[data-mb-content]").innerHTML=bookingPaymentSummary(fresh)+renderRefundStatus(fresh);
        dialog.querySelector("[data-mb-feedback]").textContent=result.message||"Payment verified. Check the updated reservation status.";
      }
    }finally{bookingActionBusy=false;close.disabled=secondary.disabled=false;}
  });
}
function openBookingAction(type,id){
  const dialog=document.getElementById("customerBookingActionDialog");
  if(!dialog||dialog.open||bookingActionBusy||document.getElementById("customerCancelDialog")?.open)return;
  showBookingAction(type,id);
}
function showBookingAction(type,id){
  if(!["receipt","continue","check"].includes(type)||!Number.isSafeInteger(id)||bookingActionBusy)return;
  const booking=cancellationBookingRecords.get(id);
  if(!booking||(type!=="receipt"&&!canRecoverPayment(booking)))return;
  if(type==="continue"&&paymentHoldEnded(booking))type="check";
  const dialog=document.getElementById("customerBookingActionDialog");
  const title=dialog.querySelector("h2"),ref=dialog.querySelector("[data-mb-reference]"),content=dialog.querySelector("[data-mb-content]"),confirm=dialog.querySelector("[data-mb-confirm]"),secondary=dialog.querySelector("[data-mb-secondary]");
  const titles={receipt:"Reservation Receipt",continue:"Continue Payment",check:"Check Payment Status"};
  activeBookingAction={type,id};dialog.dataset.action=type;title.textContent=titles[type];
  ref.textContent=(booking.reservation_code||"#"+id)+" · "+(booking.room_name||"Accommodation");
  const reminder='<div class="mb-modal-note mb-warning"><strong>Payment reminder</strong><p>Already approved or charged by PayPal? Check the existing payment first. Do not pay twice.</p></div>';
  const note=bookingCancellationNote(booking);
  content.innerHTML=bookingPaymentSummary(booking)+(type==="receipt"?`<div class="mb-modal-note"><strong>Receipt information</strong><p>Booking status: ${escapeHtml(formatReservationStatus(booking.status))}. Open the printable receipt for the complete reservation and recorded payment details.</p></div>${note?`<div class="mb-modal-note"><strong>Cancellation policy</strong><p>${escapeHtml(note)}</p></div>`:""}${renderRefundStatus(booking)}`:reminder+(type==="continue"?'<div class="mb-modal-note"><strong>Payment details</strong><p>Pay the 50% accommodation downpayment through PayPal using this existing reservation. The remaining accommodation balance is payable in cash at the Front Desk. Entrance fees are settled onsite.</p></div><label class="mb-ack"><input type="checkbox" data-mb-ack> I understand the payment instructions and will check existing payments first.</label>':'<div class="mb-modal-note"><strong>Payment verification</strong><p>Check the existing PayPal transaction. The reservation is confirmed only after verified payment.</p></div>')+renderRefundStatus(booking));
  if(booking.holdDeadline!=null)content.innerHTML+=`<div class="mb-modal-note mb-warning">${escapeHtml(paymentHoldText(booking))}</div>`;
  dialog.querySelector("[data-mb-feedback]").textContent="";
  confirm.textContent=type==="receipt"?"Open Printable Receipt":type==="continue"?"Proceed to Payment":"Check Status";
  confirm.className="mb-btn "+(type==="check"?"mb-orange":"mb-green");confirm.disabled=type==="continue";
  secondary.hidden=type==="receipt"||(type==="check"&&paymentHoldEnded(booking));secondary.disabled=false;
  secondary.textContent=type==="check"?"Back to Payment":"Check Payment First";
  secondary.className="mb-btn "+(type==="check"?"mb-neutral":"mb-orange");
  if(!dialog.open)dialog.showModal();dialog.querySelector("[data-mb-close]").focus();
}

// ============================================================
// SECTION 7: Cancel booking
// ============================================================

// Ask for confirmation before requesting Customer cancellation of an eligible reservation.
// The server must check ownership and cancellation timing even if the UI displays a Cancel button.

// REV-14: render only server-provided refund evidence; never calculate from price.
function policyDate(value) {
  if (!value) return "Unavailable";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Unavailable" : date.toLocaleString("en-PH", {timeZone:"Asia/Manila",year:"numeric",month:"short",day:"numeric",hour:"numeric",minute:"2-digit",second:"2-digit"});
}
function policyMoney(value) {
  if (value==null||value===""||!Number.isFinite(Number(value))||Number(value)<0) return "Requires review";
  return "₱"+formatMoney(value);
}
function renderRefundStatus(booking, compact=false) {
  const labels={pending:"Pending Refund",refunded:"Refunded",non_refundable:"Non-refundable",no_refund_due:"No refund due",requires_review:"Requires review"};
  const key=booking.refund_display_status;
  if (!Object.prototype.hasOwnProperty.call(labels,key)) return "";
  const amount=["pending","refunded"].includes(key)?" · "+policyMoney(booking.refund_amount):"";
  if(compact)return `<div class="mb-refund" data-refund="${escapeHtml(key)}"><strong>Refund status:</strong> ${escapeHtml(labels[key]+amount)}</div>`;
  const advice=key==="pending"?"Money is returned manually by the resort.":key==="requires_review"?"Contact the resort to reconcile the payment.":key==="refunded"?"Refund completion is recorded by the resort.":"";
  return `<div class="customer-cancellation-note mb-modal-note" ><strong>Refund status: ${escapeHtml(labels[key]+amount)}</strong>${advice?"<br>"+escapeHtml(advice):""}${["pending","requires_review"].includes(key)?"<br>Contact the official resort Facebook page or 0956-912-5625 / 0967-817-0662.":""}</div>`;
}

function setupCancellationDialog() {
  const dialog = document.getElementById("customerCancelDialog");
  const keep = document.getElementById("keepCustomerBooking");
  const confirm = document.getElementById("confirmCustomerCancellation");
  const ack=dialog.querySelector?.("[data-mb-cancel-ack]");
  if(ack)ack.addEventListener("change",()=>{const booking=cancellationBookingRecords.get(selectedCancellationId);confirm.disabled=!ack.checked||!booking||!isCancellationAllowed(booking)||booking.refundable_amount==null||cancellingReservations.size>0;});
  keep.addEventListener("click", () => { if (!cancellingReservations.size) dialog.close(); });
  dialog.addEventListener("cancel", event => { if (cancellingReservations.size) event.preventDefault(); });
  dialog.addEventListener("close", () => { selectedCancellationId = null; });
  confirm.addEventListener("click", submitCustomerCancellation);
}

function cancelBooking(bookingId) {
  const dialog = document.getElementById("customerCancelDialog");
  const source = document.querySelector(`button[onclick="cancelBooking(${bookingId})"]`);
  if (!source || source.disabled || !Number.isSafeInteger(bookingId) ||
      Date.now() >= Number(source.dataset.cancelUntil) || dialog.open ||
      cancellingReservations.size) return;
  const booking=cancellationBookingRecords.get(bookingId);
  if (!booking || !isCancellationAllowed(booking)) return;
  selectedCancellationId = bookingId;
  const set=(id,value)=>{const el=document.getElementById(id);if(el)el.textContent=value;};
  set("customerCancelReference",booking.reservation_code||"#"+booking.id);
  set("customerCancelBookedAt",policyDate(booking.booking_time_iso));
  set("customerCancelDeadline",policyDate(booking.cancellation_deadline_iso));
  set("customerCancelPaid",booking.verified_downpayment_amount==null&&booking.refundable_amount===0?"₱0.00":policyMoney(booking.verified_downpayment_amount));
  set("customerCancelRefundable",policyMoney(booking.refundable_amount));
  const ack=dialog.querySelector?.("[data-mb-cancel-ack]");if(ack)ack.checked=false;
  document.getElementById("confirmCustomerCancellation").disabled=booking.refundable_amount==null||Boolean(ack);
  const error = document.getElementById("customerCancelError");
  error.hidden = true;
  error.textContent = "";
  if(booking.refundable_amount==null){error.textContent="Payment records require review before cancellation. Contact the resort.";error.hidden=false;}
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
  if (!dialog.open || !Number.isSafeInteger(bookingId) || cancellingReservations.size || confirm.disabled || dialog.querySelector?.("[data-mb-cancel-ack]")?.checked===false) return;
  const customerToken = sessionStorage.getItem("customerToken");
  if (!currentUser || !customerToken) {
    error.textContent = "Your session has expired. Please log in again.";
    error.hidden = false;
    return;
  }
  if (!source || Date.now() >= Number(source.dataset.cancelUntil)) {
    confirm.disabled = true;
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
    keep.disabled = false;
    confirm.disabled = dialog.open && (!source.isConnected || Date.now() >= Number(source.dataset.cancelUntil));
    source.disabled = false;
    if (confirm.disabled) {
      error.textContent = "The cancellation window has closed. Refresh My Bookings to verify your reservation status.";
      error.hidden = false;
    }
    confirm.textContent = "Confirm Cancellation";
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
      const note = button.closest(".customer-booking-history-card")?.querySelector(".customer-cancellation-deadline-note");
      if (note?.classList.contains("customer-cancellation-note")) note.textContent = "Online cancellation unavailable.";
      if (selectedCancellationId!=null && button.getAttribute("onclick")===`cancelBooking(${selectedCancellationId})` && !cancellingReservations.size) {
        const dialog=document.getElementById("customerCancelDialog");
        if(dialog?.open){
          const confirm=document.getElementById("confirmCustomerCancellation"),error=document.getElementById("customerCancelError");
          confirm.disabled=true;error.textContent="The cancellation window has closed. Your reservation has not been cancelled.";error.hidden=false;
        }
      }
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

function resolveImagePath(value) {
  const imagePath = String(value || "").trim();

  if (!imagePath) {
    return "../images/no-image.jpg";
  }

  if (
    imagePath.startsWith("http://") ||
    imagePath.startsWith("https://") ||
    imagePath.startsWith("data:") ||
    imagePath.startsWith("blob:")
  ) {
    return imagePath;
  }

  if (imagePath.startsWith("../")) {
    return imagePath;
  }

  if (imagePath.startsWith("/uploads/")) {
    return `${BACKEND_ORIGIN}${imagePath}`;
  }

  if (imagePath.startsWith("uploads/")) {
    return `${BACKEND_ORIGIN}/${imagePath}`;
  }

  return `../${imagePath}`;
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
// REV-15: reconcile the existing signed reservation without creating a new order.
async function checkExistingPayment(id,button,feedback=null){
  if(!Number.isSafeInteger(id)||id<=0||button.disabled)return;
  const token=sessionStorage.getItem("customerToken");
  if(!token){alert("Please log in again.");return;}
  const original=button.textContent;
  button.disabled=true;button.textContent="Checking payment…";button.setAttribute("aria-busy","true");
  try{
    const response=await fetch(API_BASE+"/paypal/reservations/"+id+"/recover",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},body:JSON.stringify({action:"status"})});
    const data=await response.json();
    if(!response.ok||!data.success)throw Error(data.message||"Payment could not be verified. Do not pay again.");
    if(typeof showToast==="function")showToast(data.message,data.state==="confirmed"?"success":"info");else alert(data.message);
    if(feedback)feedback.textContent=data.message||"Payment verification returned a response.";
    if(data.state==="confirmed"||data.state==="closed")await loadMyBookings(currentUser.id);
    return data;
  }catch(error){
    if(feedback)feedback.textContent=error.message||"Payment status is unresolved. Do not pay again.";
    if(typeof showToast==="function")showToast(error.message||"Payment status is unresolved. Do not pay again.","error");else alert(error.message);
  }finally{button.disabled=false;button.textContent=original;button.removeAttribute("aria-busy");}
}
