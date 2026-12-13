// ============================================================
// CUSTOMER BOOKING RECEIPT SCRIPT
// File: frontend/customerJS/booking-receipt.js
// Purpose:
// - Check customer access
// - Load a minimalist customer receipt
// - Show final payment details conditionally after check-in/completion
// - Include paid/unpaid Front Desk booking charges in receipt totals
// - Use actual entrance collection after Front Desk finalization
// - Prevent duplicate Extra Bed counting across legacy/new charge records
// - Display Philippine time accurately
// ============================================================

const RESORT_INFO = {
  name: "Arvic Seaside Beach Resort and Hotel",
  shortName: "ARVIC SEASIDE",
  address: "17 Mahogany Street, Brgy. Bagong Karsada, Naic, Cavite",
  contact: "0956-912-5625 / 0967-817-0662",
  email: "resortarvicseaside@gmail.com",
  facebook: "https://www.facebook.com/share/1E1kZLtrV4/?mibextid=wwXIfr",
  tiktok: "https://www.tiktok.com/@arvicseaside?_r=1&_t=ZS-9780VTxjMxB",
  operatingHours: "Open 24 hours, Monday to Sunday",
};

document.addEventListener("DOMContentLoaded", () => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user || !sessionStorage.getItem("customerToken")) {
    const id=Number(new URLSearchParams(window.location.search).get("id"));
    const query=Number.isSafeInteger(id)&&id>0?"?receipt_id="+id:"";
    window.location.href = "../authHTML/login.html"+query;
    return;
  }

  if (user.role === "admin" || user.role === "staff") {
    window.location.href = "../adminHTML/admin.html";
    return;
  }

  setupLogout();
  document.getElementById("printReceiptBtn")?.addEventListener("click",()=>{
    if(!receiptLoading&&document.querySelector("#receiptBox .minimal-receipt"))window.print();
  });
  loadReceipt();
});

// ============================================================
// SECTION 1: Logout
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
// SECTION 2: Load receipt
// ============================================================

let receiptLoading=false;
async function loadReceipt() {
  const receiptBox = document.getElementById("receiptBox");
  const params = new URLSearchParams(window.location.search);
  const bookingId = params.get("id");

  if (!receiptBox || receiptLoading) return;
  const printButton=document.getElementById("printReceiptBtn");if(printButton)printButton.disabled=true;

  if (!bookingId) {
    receiptBox.innerHTML = renderReceiptError("Booking ID is missing.");
    return;
  }

  receiptLoading=true;receiptBox.setAttribute("aria-busy","true");
  try {
    receiptBox.innerHTML = `<div class="receipt-loading-box action-loading-status" role="status" aria-busy="true">Loading your receipt...</div>`;

    const receiptToken = sessionStorage.getItem("customerToken");
    if (!receiptToken) {
      throw new Error("Your receipt session has expired. Please log in again.");
    }
    const {response,data}=await window.ArvicLoading.requestJson(`${API_BASE}/bookings/${bookingId}/receipt`, {
      headers: { Authorization: "Bearer " + receiptToken },
    });

    if(response.status===401){window.location.replace("../authHTML/login.html?receipt_id="+encodeURIComponent(bookingId));return;}
    if (!response.ok) {
      throw new Error(data.message || "Failed to load receipt.");
    }

    const booking = data.booking || data;
    const items = Array.isArray(booking.items) ? booking.items : [];

    const status = String(booking.status || "pending").toLowerCase();
    const paymentStatus = String(booking.payment_status || "pending").toLowerCase();

    const guestName = booking.fullname || buildFullName(booking) || "N/A";
    const totalGuests = Number(booking.guests || booking.guest_count || 0);

    const accommodationTotal = Number(booking.accommodation_total || 0);
    const paidAmount = Number(booking.paid_amount || 0);
    const remainingBalance = Number(booking.remaining_balance || 0);
    const estimatedEntranceFee = Number(booking.estimated_entrance_fee || 0);

    const entranceFeeCollected = Number(booking.entrance_fee_collected || 0);
    const entranceFeePaid = isTruthy(booking.entrance_fee_paid) || entranceFeeCollected > 0;

    const entranceAdjustments = getEntranceAdjustments(booking);
    const entranceAdjustmentTotal = getEntranceAdjustmentTotal(
      booking,
      entranceAdjustments,
    );
    const adjustedEntranceFee = Math.max(
      estimatedEntranceFee - entranceAdjustmentTotal,
      0,
    );

    const extraBedCount = Number(booking.extra_bed_count || 0);
    const extraBedFee = Number(booking.extra_bed_fee || 0);
    const extraBedPaid = isTruthy(booking.extra_bed_paid);

    /*
      Front Desk onsite charges are stored in booking_charges and returned
      by GET /api/bookings/:id/receipt as additional_charges.
      This includes Extra Guest, Extra Bed, Damage, Missing Item, Service,
      Custom, and other onsite charges.
    */
    const additionalCharges = Array.isArray(booking.additional_charges)
      ? booking.additional_charges
      : [];

    const additionalChargesTotal = Number(
      booking.additional_charges_total || 0,
    );
    const paidAdditionalChargesTotal = getPaidBookingChargesTotal(
      booking,
      additionalCharges,
    );
    const unpaidAdditionalChargesTotal = getUnpaidBookingChargesTotal(
      booking,
      additionalCharges,
    );

    const hasExtraBedBookingCharge = additionalCharges.some(
      isExtraBedBookingCharge,
    );

    /*
      Legacy compatibility:
      Older reservations may only use reservations.extra_bed_fee /
      reservations.extra_bed_paid. Newer Front Desk flows can also store
      Extra Bed in booking_charges. Never count both sources together.
    */
    const legacyExtraBedPaidFallback =
      extraBedPaid && !hasExtraBedBookingCharge ? extraBedFee : 0;

    const legacyExtraBedUnpaidFallback =
      !extraBedPaid && extraBedFee > 0 && !hasExtraBedBookingCharge
        ? extraBedFee
        : 0;

    const isCheckedIn = isTruthy(booking.is_checked_in);
    const isCompleted = status === "completed";

    // Conditional final receipt:
    // - Before check-in/completion: keep receipt simple.
    // - After check-in/completion or when onsite charges exist: show final payment details.
    const shouldShowFinalDetails =
      isCompleted ||
      isCheckedIn ||
      entranceFeePaid ||
      extraBedCount > 0 ||
      extraBedFee > 0 ||
      entranceAdjustments.length > 0 ||
      entranceAdjustmentTotal > 0 ||
      additionalCharges.length > 0 ||
      additionalChargesTotal > 0 ||
      paidAdditionalChargesTotal > 0 ||
      unpaidAdditionalChargesTotal > 0 ||
      paymentStatus === "paid";

    /*
      Once Front Desk records entrance collection, entrance_fee_collected
      is the actual collected amount and becomes the receipt source of truth.
      Before collection, adjustedEntranceFee is only the current amount due.
    */
    const finalEntranceFee = entranceFeePaid
      ? entranceFeeCollected
      : adjustedEntranceFee;

    const entranceToCollect = entranceFeePaid
      ? 0
      : Math.max(adjustedEntranceFee - entranceFeeCollected, 0);

    const simpleOnsiteReminder = Math.max(
      remainingBalance +
        adjustedEntranceFee +
        unpaidAdditionalChargesTotal +
        legacyExtraBedUnpaidFallback,
      0,
    );

    /*
      Final Total Collected must represent money that was actually recorded:
      accommodation paid_amount
      + actual entrance_fee_collected
      + paid booking_charges
      + legacy Extra Bed only when no matching booking_charge exists.
    */
    const finalTotalCollected =
      paidAmount +
      entranceFeeCollected +
      paidAdditionalChargesTotal +
      legacyExtraBedPaidFallback;

    const finalOnsiteReminder = Math.max(
      remainingBalance +
        entranceToCollect +
        unpaidAdditionalChargesTotal +
        legacyExtraBedUnpaidFallback,
      0,
    );

    receiptBox.innerHTML = `
      <article class="minimal-receipt">
        <header class="receipt-hero">
          <div class="receipt-title">
            <h1>${isCompleted ? "Final Receipt" : "Reservation Receipt"}</h1>

            <p>
              <strong>${escapeHtml(RESORT_INFO.name)}</strong><br>
              ${escapeHtml(RESORT_INFO.address)}<br>
              Contact: ${escapeHtml(RESORT_INFO.contact)}<br>
              Email: ${escapeHtml(RESORT_INFO.email)}<br>
              ${escapeHtml(RESORT_INFO.operatingHours)}
            </p>

            <p>
              ${
                isCompleted
                  ? "Final customer copy after front-desk processing."
                  : "Customer copy for front-desk verification."
              }
            </p>
          </div>

          <div class="receipt-code-box">
            <div class="receipt-code-label">Reservation Code</div>
            <div class="receipt-code-value">
              ${escapeHtml(booking.reservation_code || `#${booking.id}`)}
            </div>
          </div>
        </header>

        <div class="receipt-content">
          <section class="receipt-section">
            <h3>Reservation Details</h3>

            <div class="info-list">
              ${infoRow("Guest Name", escapeHtml(guestName))}
              ${infoRow("Contact No.", escapeHtml(booking.phone || booking.contact_no || "N/A"))}
              ${infoRow("Guest Count", escapeHtml(totalGuests))}
              ${infoRow("Reserved At", escapeHtml(formatPhilippineDateTime(booking.reserved_at || booking.created_at)))}
              ${
                booking.checked_in_at
                  ? infoRow("Checked In", escapeHtml(formatPhilippineDateTime(booking.checked_in_at)))
                  : ""
              }
              ${infoRow(
                "Status",
                `<span class="status-pill status-${escapeAttribute(status)}">${escapeHtml(capitalize(status))}</span>`
              )}
              ${infoRow(
                "Payment",
                `<span class="status-pill status-${escapeAttribute(paymentStatus)}">${escapeHtml(formatPaymentStatus(paymentStatus))}</span>`
              )}
            </div>
          </section>

          <section class="receipt-section">
            <h3>Accommodation</h3>

            <div class="items-list">
              ${
                items.length
                  ? items.map(renderAccommodationItem).join("")
                  : `<div class="receipt-item">No accommodation items found.</div>`
              }
            </div>
          </section>

          ${
            shouldShowFinalDetails
              ? renderFinalPaymentSummary({
                  accommodationTotal,
                  paidAmount,
                  remainingBalance,
                  estimatedEntranceFee,
                  adjustedEntranceFee,
                  entranceAdjustments,
                  entranceAdjustmentTotal,
                  entranceFeePaid,
                  entranceFeeCollected,
                  finalEntranceFee,
                  extraBedCount,
                  extraBedFee,
                  extraBedPaid,
                  extraBedPaidAt: booking.extra_bed_paid_at,
                  hasExtraBedBookingCharge,
                  additionalCharges,
                  additionalChargesTotal,
                  paidAdditionalChargesTotal,
                  unpaidAdditionalChargesTotal,
                  finalTotalCollected,
                  finalOnsiteReminder,
                })
              : renderSimplePaymentSummary({
                  accommodationTotal,
                  paidAmount,
                  remainingBalance,
                  estimatedEntranceFee,
                  adjustedEntranceFee,
                  entranceAdjustments,
                  entranceAdjustmentTotal,
                  simpleOnsiteReminder,
                })
          }

          <section class="receipt-reminder">
            <strong>Cancellation &amp; Refund Policy:</strong><br>
            Cancellation is allowed within 24 hours of booking and before scheduled check-in begins, provided you have not checked in. After the window closes, the downpayment is non-refundable. Eligible verified payments are recorded as pending refunds and returned manually. Guest no-shows are non-refundable.
            ${renderReceiptRefund(booking)}
          </section>
          <section class="receipt-reminder">
            <strong>Reminder:</strong>
            ${
              shouldShowFinalDetails
                ? "This receipt reflects the latest recorded payment details. Please contact the front desk for any questions."
                : "Present this reservation code at the front desk. Remaining balance, entrance fee, and valid discounts are finalized onsite."
            }
            <br><br>
            Facebook: <a href="${RESORT_INFO.facebook}" target="_blank" rel="noopener noreferrer">Arvic Seaside Beach Resort and Hotel</a><br>
            TikTok: <a href="${RESORT_INFO.tiktok}" target="_blank" rel="noopener noreferrer">@arvicseaside</a>
          </section>
        </div>
      </article>
    `;
    if(printButton)printButton.disabled=false;
  } catch (error) {
    console.error("loadReceipt error:", error);
    receiptBox.innerHTML = renderReceiptError(
      escapeHtml(error.message || "Failed to load receipt.")
    );
  } finally {receiptLoading=false;receiptBox.removeAttribute("aria-busy");}
}

function getEntranceAdjustments(booking) {
  if (Array.isArray(booking.entrance_adjustments)) {
    return booking.entrance_adjustments;
  }

  if (Array.isArray(booking.discounts)) {
    return booking.discounts;
  }

  if (booking.discount) {
    return [booking.discount];
  }

  return [];
}

function getEntranceAdjustmentTotal(booking, adjustments) {
  const backendTotal = Number(
    booking.entrance_adjustment_total ??
      booking.front_desk_discount_total ??
      booking.discount_total ??
      0,
  );

  if (backendTotal > 0) {
    return backendTotal;
  }

  return adjustments.reduce(
    (sum, adjustment) => sum + Number(adjustment.discount_amount || 0),
    0,
  );
}

function formatEntranceAdjustmentLabel(type) {
  const value = String(type || "").toLowerCase();

  if (value === "senior") return "Senior Entrance Discount";
  if (value === "pwd") return "PWD Entrance Discount";
  if (value === "kid_free") return "Free Kid Entrance";

  return "Entrance Adjustment";
}

function renderEntranceAdjustmentRows(adjustments) {
  if (!adjustments.length) {
    return "";
  }

  return adjustments
    .map((adjustment) =>
      amountRow(
        `${formatEntranceAdjustmentLabel(adjustment.discount_type)} (${Number(
          adjustment.qualified_pax || 0,
        )} pax)`,
        -Number(adjustment.discount_amount || 0),
      ),
    )
    .join("");
}

function isExtraBedBookingCharge(charge) {
  const name = String(charge?.charge_name || "")
    .trim()
    .toLowerCase();

  return name.includes("extra bed");
}

function getPaidBookingChargesTotal(booking, charges) {
  if (
    booking.paid_additional_charges_total !== undefined &&
    booking.paid_additional_charges_total !== null
  ) {
    return Number(booking.paid_additional_charges_total || 0);
  }

  return charges
    .filter((charge) => isTruthy(charge.is_paid))
    .reduce((sum, charge) => sum + Number(charge.charge_amount || 0), 0);
}

function getUnpaidBookingChargesTotal(booking, charges) {
  if (
    booking.unpaid_additional_charges_total !== undefined &&
    booking.unpaid_additional_charges_total !== null
  ) {
    return Number(booking.unpaid_additional_charges_total || 0);
  }

  return charges
    .filter((charge) => !isTruthy(charge.is_paid))
    .reduce((sum, charge) => sum + Number(charge.charge_amount || 0), 0);
}

function renderAdditionalChargeRows(charges) {
  if (!charges.length) {
    return "";
  }

  return charges
    .map((charge) => {
      const paid = isTruthy(charge.is_paid);
      const note = String(charge.charge_note || "").trim();

      return `
        <div class="receipt-item">
          <strong>${escapeHtml(charge.charge_name || "Onsite Charge")}</strong><br>
          Amount: ₱${formatMoney(charge.charge_amount)}<br>
          Status: ${paid ? "Paid" : "To collect onsite"}
          ${
            note
              ? `<br>Note: ${escapeHtml(note)}`
              : ""
          }
        </div>
      `;
    })
    .join("");
}

// ============================================================
// SECTION 3: Receipt sections
// ============================================================

function renderAccommodationItem(item) {
  return `
    <div class="receipt-item">
      <strong>${escapeHtml(item.accommodation_name || "Accommodation")}</strong>
      ${escapeHtml(item.category_name || "-")} • ${escapeHtml(item.slot_label || "-")}<br>
      Check-in: ${escapeHtml(formatDateOnly(item.check_in_date))} • ${escapeHtml(formatTime(item.check_in_time))}<br>
      Check-out: ${escapeHtml(formatDateOnly(item.check_out_date))} • ${escapeHtml(formatTime(item.check_out_time))}<br>
      Stay Duration: ${escapeHtml(formatItemStayDuration(item))}<br>
      Price: ₱${formatMoney(item.item_price)}
    </div>
  `;
}

function formatItemStayDuration(item) {
  const duration = Number(item.stay_duration || 1);
  const slotLabel = String(item.slot_label || "").toLowerCase();

  if (slotLabel.includes("22") || slotLabel.includes("23")) {
    return `${duration} ${duration === 1 ? "day" : "days"}`;
  }

  if (slotLabel.includes("overnight")) {
    return `${duration} ${duration === 1 ? "night" : "nights"}`;
  }

  return "1 day only";
}

function renderSimplePaymentSummary(data) {
  return `
    <section class="payment-summary">
      <h3>Payment Summary</h3>

      ${amountRow("Accommodation Total", data.accommodationTotal)}
      ${amountRow("Downpayment Paid", data.paidAmount)}
      ${amountRow("Remaining Balance", data.remainingBalance)}
      ${amountRow("Entrance Fee Estimate", data.estimatedEntranceFee)}
      ${renderEntranceAdjustmentRows(data.entranceAdjustments || [])}
      ${
        data.entranceAdjustmentTotal > 0
          ? amountRow("Adjusted Entrance Fee", data.adjustedEntranceFee)
          : ""
      }
      ${amountRow("Estimated Onsite Payment", data.simpleOnsiteReminder)}
    </section>
  `;
}

function renderFinalPaymentSummary(data) {
  return `
    <section class="payment-summary">
      <h3>Final Payment Details</h3>

      ${amountRow("Accommodation Total", data.accommodationTotal)}
      ${amountRow("Accommodation Paid", data.paidAmount)}
      ${amountRow("Remaining Balance", data.remainingBalance)}

      ${
        data.entranceFeePaid
          ? amountRow("Final Entrance Fee", data.finalEntranceFee)
          : `
            ${amountRow("Entrance Fee Estimate", data.estimatedEntranceFee)}
            ${renderEntranceAdjustmentRows(data.entranceAdjustments || [])}
            ${
              data.entranceAdjustmentTotal > 0
                ? amountRow("Adjusted Entrance Fee", data.adjustedEntranceFee)
                : ""
            }
          `
      }

      ${amountRow("Entrance Fee Collected", data.entranceFeeCollected)}
      ${textRow(
        "Entrance Fee Status",
        data.entranceFeePaid ? "Collected" : "To collect onsite",
      )}

      ${
        !data.hasExtraBedBookingCharge &&
        (data.extraBedCount > 0 || data.extraBedFee > 0)
          ? `
            ${textRow("Extra Bed", `${data.extraBedCount} bed(s)`)}
            ${amountRow("Extra Bed Fee", data.extraBedFee)}
            ${textRow(
              "Extra Bed Status",
              data.extraBedPaid ? "Paid" : "To collect onsite",
            )}
            ${
              data.extraBedPaid && data.extraBedPaidAt
                ? textRow(
                    "Extra Bed Paid At",
                    formatPhilippineDateTime(data.extraBedPaidAt),
                  )
                : ""
            }
          `
          : data.extraBedCount > 0
            ? textRow("Extra Bed Count", `${data.extraBedCount} bed(s)`)
            : ""
      }

      ${
        data.additionalCharges.length
          ? `
            <div class="receipt-section-subtitle">
              <strong>Onsite Booking Charges</strong>
            </div>

            ${renderAdditionalChargeRows(data.additionalCharges)}

            ${amountRow("Onsite Charges Total", data.additionalChargesTotal)}
            ${amountRow(
              "Paid Onsite Charges",
              data.paidAdditionalChargesTotal,
            )}
            ${amountRow(
              "Unpaid Onsite Charges",
              data.unpaidAdditionalChargesTotal,
            )}
          `
          : ""
      }

      ${amountRow("Total Collected", data.finalTotalCollected)}
      ${amountRow("Remaining To Collect Onsite", data.finalOnsiteReminder)}
    </section>
  `;
}

// ============================================================
// SECTION 4: UI helpers
// ============================================================

function renderReceiptError(message) {
  return `<div class="receipt-error-box">${message}</div>`;
}

function infoRow(label, value) {
  return `
    <div class="info-row">
      <div class="info-label">${escapeHtml(label)}</div>
      <div>${value}</div>
    </div>
  `;
}

function amountRow(label, value) {
  const amount = Number(value || 0);
  const prefix = amount < 0 ? "-₱" : "₱";

  return `
    <div class="amount-row">
      <span>${escapeHtml(label)}</span>
      <strong>${prefix}${formatMoney(Math.abs(amount))}</strong>
    </div>
  `;
}

function textRow(label, value) {
  return `
    <div class="amount-row">
      <span>${escapeHtml(label)}</span>
      <strong>${escapeHtml(value)}</strong>
    </div>
  `;
}

function buildFullName(booking) {
  return [booking.first_name, booking.middle_name, booking.last_name]
    .filter(Boolean)
    .join(" ");
}

// ============================================================
// SECTION 5: Philippine time helpers
// ============================================================

function parseBackendDateTimeAsUtc(value) {
  if (!value) return null;

  const raw = String(value).trim();
  if (!raw) return null;

  if (raw.endsWith("Z") || /[+-]\d{2}:\d{2}$/.test(raw)) {
    const existingDate = new Date(raw);
    return Number.isNaN(existingDate.getTime()) ? null : existingDate;
  }

  const normalized = raw.replace(" ", "T");
  const utcDate = new Date(`${normalized}Z`);

  if (!Number.isNaN(utcDate.getTime())) {
    return utcDate;
  }

  const fallbackDate = new Date(raw);
  return Number.isNaN(fallbackDate.getTime()) ? null : fallbackDate;
}

function formatPhilippineDateTime(value) {
  const date = parseBackendDateTimeAsUtc(value);
  if (!date) return "N/A";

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

// ============================================================
// SECTION 6: Format helpers
// ============================================================

function formatDateOnly(dateValue) {
  if (!dateValue) return "N/A";

  const raw = String(dateValue).slice(0, 10);
  const parts = raw.split("-");

  if (parts.length === 3) {
    return `${Number(parts[1])}/${Number(parts[2])}/${parts[0]}`;
  }

  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return String(dateValue);

  return date.toLocaleDateString("en-PH");
}

function formatTime(timeValue) {
  if (!timeValue) return "N/A";

  const timeText = String(timeValue).trim();
  const parts = timeText.split(":");

  if (parts.length < 2) return timeText;

  let hours = Number(parts[0]);
  const minutes = parts[1];

  if (Number.isNaN(hours)) return timeText;

  const suffix = hours >= 12 ? "PM" : "AM";

  hours = hours % 12;
  if (hours === 0) hours = 12;

  return `${hours}:${minutes} ${suffix}`;
}

function isTruthy(value) {
  return (
    Number(value || 0) === 1 ||
    String(value || "").toLowerCase() === "true" ||
    String(value || "").toLowerCase() === "yes"
  );
}

function formatMoney(value) {
  const num = Number(value || 0);

  return num.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function formatPaymentStatus(status) {
  const value = String(status || "").toLowerCase();

  if (value === "pending") return "Pending";
  if (value === "paid") return "Paid";
  if (value === "partially_paid") return "Partially Paid";
  if (value === "rejected") return "Rejected";
  if (value === "unpaid") return "Unpaid";

  return capitalize(value.replaceAll("_", " "));
}

function capitalize(text) {
  if (!text) return "";

  const value = String(text);
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function escapeAttribute(value) {
  return String(value || "")
    .replace(/[^a-zA-Z0-9_-]/g, "")
    .toLowerCase();
}

function renderReceiptRefund(booking){
  const labels={pending:"Pending Refund",refunded:"Refunded",non_refundable:"Non-refundable",no_refund_due:"No refund due",requires_review:"Requires review"};
  const key=booking.refund_display_status;
  if(!Object.prototype.hasOwnProperty.call(labels,key))return "";
  const amount=booking.refund_amount;
  const amountText=["pending","refunded"].includes(key)&&amount!=null&&Number.isFinite(Number(amount))?" · ₱"+Number(amount).toLocaleString("en-PH",{minimumFractionDigits:2,maximumFractionDigits:2}):"";
  return "<br><strong>Refund status: "+escapeHtml(labels[key]+amountText)+"</strong><br>Original payment history is retained; refund records are tracked separately.";
}
