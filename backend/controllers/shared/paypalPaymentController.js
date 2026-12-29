// ============================================================
// SMART RESORT BOOKING SYSTEM
// Phase 2 - PayPal Sandbox Payment Controller
// Target file: backend/controllers/shared/paypalPaymentController.js
//
// PHASE 2 scope:
// - Expose the public PayPal Client ID to the frontend.
// - Create/reuse a PayPal Sandbox Order for an EXISTING reservation.
// - Customer-account online reservations: 50% accommodation downpayment or 100% accommodation + saved initial entrance.
// - Front Desk Facebook/Messenger PayPal: 50% or full accommodation payment,
//   based on the reservation intent saved by bookingController.
// - Front Desk Walk-in PayPal: full accommodation payment.
// - The backend, not the browser, determines the official amount.
// - Capture only after PayPal reports APPROVED/COMPLETED.
// - Walk-in PayPal is checked in only AFTER successful capture.
// - Only full online payment includes the frozen initial entrance allocation.
//   Later onsite changes and additional charges remain separate.
// - Front Desk remaining-balance PayPal collection will use a separate
//   collection flow so initial-reservation logic stays auditable.
// ============================================================

const db = require("../../config/db");
const {EXPIRATION_MARKER,holdDueSql,holdSecondsSql,isNewPolicy,isUnpaidHold,isSafelyVoidedTransaction,isSafelyDeclinedTransaction,isSafelyUnpaidTransaction,canReleaseHold,isExpiredHistory}=require("../../utils/reservationPaymentHold");

const {
  createPayPalOrder,
  capturePayPalOrder,
  getPayPalOrder,
  getPayPalCapture,
  verifyPayPalWebhookSignature,
} = require("../../services/paypalService");

const PAYPAL_CURRENCY = "PHP";

const PAYPAL_DEMO_MODE = ["1", "true", "yes", "on"].includes(
  String(process.env.PAYPAL_DEMO_MODE || "")
    .trim()
    .toLowerCase(),
);

const configuredPayPalDemoAmount = Number(
  process.env.PAYPAL_DEMO_AMOUNT || 1,
);

const PAYPAL_DEMO_AMOUNT =
  Number.isFinite(configuredPayPalDemoAmount) &&
  configuredPayPalDemoAmount > 0
    ? Math.round(
        (configuredPayPalDemoAmount + Number.EPSILON) * 100,
      ) / 100
    : 1;

const PAYPAL_DEMO_USER_ID = Number(
  process.env.PAYPAL_DEMO_USER_ID || 0,
);

function toMoney(value) {
  const number = Number(value || 0);
  return Math.round((number + Number.EPSILON) * 100) / 100;
}

function normalizeStatus(value) {
  return String(value || "").trim().toLowerCase();
}

function isPayPalDemoReservation(reservation) {
  if (!PAYPAL_DEMO_MODE) {
    return false;
  }

  if (
    !Number.isInteger(PAYPAL_DEMO_USER_ID) ||
    PAYPAL_DEMO_USER_ID <= 0
  ) {
    return false;
  }

  return (
    normalizeStatus(reservation?.booking_source) === "online" &&
    Number(reservation?.user_id || 0) === PAYPAL_DEMO_USER_ID
  );
}

function getPayPalChargeAmount(
  paymentPlan,
  reservation,
) {
  const officialAmount = toMoney(paymentPlan?.amount);

  return isPayPalDemoReservation(reservation)
    ? PAYPAL_DEMO_AMOUNT
    : officialAmount;
}

function buildCreateRequestId(reservationId, attemptNumber) {
  return `arvic-paypal-create-${reservationId}-${attemptNumber}`;
}

async function getReservationForPayPal(reservationId, connection) {
  const [rows] = await connection.query(
    `
      SELECT
        id,
        reservation_code,
        user_id,
        created_by,
        booking_source,
        accommodation_total,
        required_downpayment,
        paid_amount,
        remaining_balance,
        payment_method,
        payment_status,
        reservation_status,
        note,
        is_checked_in,
        checked_in_at,
        entrance_fee_paid,
        entrance_fee_collected,
        online_payment_type,
        online_accommodation_amount,
        online_entrance_amount,
        online_demo_capture,
        booking_terms_version, booking_terms_accepted_at,
        (booking_terms_accepted_at IS NOT NULL AND booking_terms_accepted_at<=UTC_TIMESTAMP()) AS hold_start_valid,
        ${holdDueSql("reservations")} AS payment_hold_due,
        ${holdSecondsSql("reservations")} AS payment_hold_seconds_remaining
      FROM reservations
      WHERE id = ?
      LIMIT 1 FOR UPDATE
    `,
    [reservationId],
  );

  return rows[0] || null;
}

function getManualReservationType(reservation) {
  const note = String(reservation?.note || "").toLowerCase();

  if (note.includes("manual reservation type: walk-in guest")) {
    return "walkin";
  }

  if (note.includes("manual reservation type: facebook / messenger reservation")) {
    return "facebook";
  }

  return "";
}

function getManualPayPalIntent(reservation) {
  const note = String(reservation?.note || "").toLowerCase();

  if (note.includes("paypal intended payment type: full payment")) {
    return "full";
  }

  if (note.includes("paypal intended payment type: 50% down payment")) {
    return "downpayment";
  }

  return "";
}

function calculateRequiredDownpayment(reservation) {
  // Required downpayment stays the official 50% accommodation baseline.
  // Entrance fee and later onsite/additional charges are excluded.
  return toMoney(
    toMoney(reservation.accommodation_total) * 0.5,
  );
}

// Decides the official PayPal amount and post-payment statuses from saved reservation data.
// Online Customers pay an accommodation downpayment; manual booking intent can require full payment.
// The browser is not allowed to choose the authoritative payable amount.
function buildPayPalPaymentPlan(reservation) {
  const bookingSource = normalizeStatus(reservation?.booking_source);
  const accommodationTotal = toMoney(reservation?.accommodation_total);
  const requiredDownpayment = calculateRequiredDownpayment(reservation);

  if (bookingSource === "online") {
    // Old rows predate explicit checkout intent and retain the 50% plan.
    const onlineType = reservation.online_payment_type ?? "downpayment";
    if (onlineType === "full") {
      const entranceAmount = Number(reservation.online_entrance_amount);
      const originalAccommodationAmount = Number(reservation.online_accommodation_amount);
      if (reservation.online_accommodation_amount == null ||
          !Number.isFinite(originalAccommodationAmount) || originalAccommodationAmount <= 0 ||
          Math.abs(originalAccommodationAmount - toMoney(originalAccommodationAmount)) > 0.000001 ||
          reservation.online_entrance_amount == null ||
          String(reservation.online_entrance_amount).trim() === "" ||
          !Number.isFinite(entranceAmount) || entranceAmount < 0 ||
          !Number.isFinite(accommodationTotal) || accommodationTotal <= 0 ||
          Math.abs(entranceAmount - toMoney(entranceAmount)) > 0.000001) {
        throw paymentConflict("The saved full-payment entrance allocation is invalid. Contact Front Desk.");
      }
      return {
        flow: "customer_online_full",
        label: "Customer Online - 100% Payment",
        amount: toMoney(originalAccommodationAmount + entranceAmount),
        description: `Full accommodation and initial entrance payment for ${reservation.reservation_code}`,
        paymentStatusAfterCapture: "paid",
        reservationStatusAfterCapture: "approved",
        paidAmountAfterCapture: originalAccommodationAmount,
        remainingBalanceAfterCapture: 0,
        entranceAmountAfterCapture: toMoney(entranceAmount),
        shouldCheckInAfterCapture: false,
      };
    }
    if (onlineType !== "downpayment" || Number(reservation.online_entrance_amount || 0) !== 0) {
      throw paymentConflict("The saved checkout intent is invalid. Contact Front Desk.");
    }
    return {
      flow: "customer_online_downpayment",
      label: "Customer Online - 50% Downpayment",
      amount: requiredDownpayment,
      description: `50% accommodation downpayment for ${reservation.reservation_code}`,
      paymentStatusAfterCapture:
        accommodationTotal - requiredDownpayment <= 0
          ? "paid"
          : "partially_paid",
      reservationStatusAfterCapture: "approved",
      paidAmountAfterCapture: requiredDownpayment,
      remainingBalanceAfterCapture: toMoney(
        Math.max(accommodationTotal - requiredDownpayment, 0),
      ),
      shouldCheckInAfterCapture: false,
    };
  }

  if (bookingSource === "manual") {
    const manualType = getManualReservationType(reservation);
    const paypalIntent = getManualPayPalIntent(reservation);

    if (manualType === "walkin") {
      return {
        flow: "frontdesk_walkin_full",
        label: "Front Desk Walk-in - Full PayPal Payment",
        amount: accommodationTotal,
        description: `Walk-in full accommodation payment for ${reservation.reservation_code}`,
        paymentStatusAfterCapture: "paid",
        reservationStatusAfterCapture: "approved",
        paidAmountAfterCapture: accommodationTotal,
        remainingBalanceAfterCapture: 0,
        shouldCheckInAfterCapture: true,
      };
    }

    if (manualType === "facebook") {
      if (paypalIntent === "full") {
        return {
          flow: "frontdesk_facebook_full",
          label: "Front Desk Facebook/Messenger - Full PayPal Payment",
          amount: accommodationTotal,
          description: `Facebook/Messenger full accommodation payment for ${reservation.reservation_code}`,
          paymentStatusAfterCapture: "paid",
          reservationStatusAfterCapture: "approved",
          paidAmountAfterCapture: accommodationTotal,
          remainingBalanceAfterCapture: 0,
          shouldCheckInAfterCapture: false,
        };
      }

      if (paypalIntent === "downpayment") {
        return {
          flow: "frontdesk_facebook_downpayment",
          label: "Front Desk Facebook/Messenger - 50% PayPal Downpayment",
          amount: requiredDownpayment,
          description: `Facebook/Messenger 50% accommodation downpayment for ${reservation.reservation_code}`,
          paymentStatusAfterCapture:
            accommodationTotal - requiredDownpayment <= 0
              ? "paid"
              : "partially_paid",
          reservationStatusAfterCapture: "approved",
          paidAmountAfterCapture: requiredDownpayment,
          remainingBalanceAfterCapture: toMoney(
            Math.max(accommodationTotal - requiredDownpayment, 0),
          ),
          shouldCheckInAfterCapture: false,
        };
      }

      const error = new Error(
        "Facebook/Messenger PayPal reservation is missing its intended payment type.",
      );
      error.status = 409;
      throw error;
    }

    const error = new Error(
      "Manual PayPal reservation type could not be identified.",
    );
    error.status = 409;
    throw error;
  }

  const error = new Error(
    "This reservation source is not supported by the PayPal reservation-payment flow.",
  );
  error.status = 400;
  throw error;
}

// Rejects reservations that are not eligible to start an initial PayPal payment.
// Validates booking source, payment method and existing reservation state before any order is created.
function validateReservationForPayPalOrder(reservation) {
  if (!reservation) {
    const error = new Error("Reservation not found.");
    error.status = 404;
    throw error;
  }

  const bookingSource = normalizeStatus(reservation.booking_source);

  if (!["online", "manual"].includes(bookingSource)) {
    const error = new Error(
      "This reservation source is not supported by PayPal checkout.",
    );
    error.status = 400;
    throw error;
  }

  if (normalizeStatus(reservation.payment_method) !== "paypal") {
    const error = new Error(
      "This reservation is not configured for PayPal payment.",
    );
    error.status = 400;
    throw error;
  }

  const reservationStatus = normalizeStatus(
    reservation.reservation_status,
  );

  if (
    !["pending", "approved"].includes(reservationStatus)
  ) {
    const error = new Error(
      `PayPal checkout cannot continue because the reservation is ${reservationStatus}.`,
    );
    error.status = 409;
    throw error;
  }

  const paymentStatus = normalizeStatus(reservation.payment_status);
  const paidAmount = toMoney(reservation.paid_amount);

  if (Number(reservation.is_checked_in || 0) !== 0 || reservation.checked_in_at) {
    throw paymentConflict("This reservation has already checked in. Contact Front Desk.");
  }
  if (!["pending", "unpaid"].includes(paymentStatus) && paymentStatus !== "paid" && paymentStatus !== "partially_paid") {
    throw paymentConflict("This reservation payment is not eligible for initial checkout.");
  }
  if (paymentStatus === "paid") {
    const error = new Error("This reservation is already fully paid.");
    error.status = 409;
    throw error;
  }

  /*
    This controller handles the INITIAL reservation PayPal payment only.

    If a reservation already has a recorded partial payment, the later
    Front Desk remaining-balance PayPal collection must use the dedicated
    remaining-balance collection flow instead of creating another initial
    reservation order.
  */
  if (!Number.isFinite(paidAmount) || paidAmount < 0) {
    throw paymentConflict("Recorded payment amount is invalid. Contact Front Desk.");
  }
  if (paymentStatus === "partially_paid" || paidAmount > 0) {
    const error = new Error(
      "The initial PayPal reservation payment has already been recorded. Use the Front Desk remaining-balance collection flow for any outstanding balance.",
    );
    error.status = 409;
    throw error;
  }

  const accommodationTotal = toMoney(
    reservation.accommodation_total,
  );

  if (!Number.isFinite(accommodationTotal) || accommodationTotal <= 0) {
    const error = new Error(
      "Reservation accommodation total must be greater than zero before PayPal checkout.",
    );
    error.status = 400;
    throw error;
  }

  const paymentPlan = buildPayPalPaymentPlan(reservation);
  if (paymentPlan.flow === "customer_online_full" &&
      Math.abs(accommodationTotal - paymentPlan.paidAmountAfterCapture) > 0.009) {
    throw paymentConflict("Accommodation amount changed after checkout was created. Contact Front Desk.");
  }
  if (paymentPlan.flow === "customer_online_full" &&
      (Number(reservation.entrance_fee_collected || 0) !== 0 || Number(reservation.entrance_fee_paid || 0) !== 0)) {
    throw paymentConflict("Entrance payment already exists. Contact Front Desk instead of paying again.");
  }

  if (!Number.isFinite(paymentPlan.amount) || paymentPlan.amount <= 0) {
    const error = new Error(
      "The calculated PayPal payment amount must be greater than zero.",
    );
    error.status = 400;
    throw error;
  }

  return paymentPlan;
}

async function findLatestPayPalTransaction(reservationId, connection) {
  const [rows] = await connection.query(
    `
      SELECT
        id,
        paypal_order_id,
        paypal_order_status,
        paypal_capture_id,
        paypal_capture_status,
        amount,
        currency,
        status,
        paid_at,
        created_at
      FROM payment_transactions
      WHERE reservation_id = ?
        AND provider = 'paypal'
      ORDER BY id DESC
      LIMIT 1
    `,
    [reservationId],
  );

  return rows[0] || null;
}

async function countPayPalTransactions(reservationId, connection) {
  const [rows] = await connection.query(
    `
      SELECT COUNT(*) AS total
      FROM payment_transactions
      WHERE reservation_id = ?
        AND provider = 'paypal'
    `,
    [reservationId],
  );

  return Number(rows[0]?.total || 0);
}

// Avoids unnecessary duplicate checkout orders when an earlier compatible order exists.
// Only reuse an order after checking its actual PayPal status and expected amount.
async function tryReuseExistingOrder(transaction, expectedAmount, connection) {
  if (!transaction?.paypal_order_id) {
    return null;
  }

  const localCaptureStatus = normalizeStatus(
    transaction.paypal_capture_status,
  );

  if (localCaptureStatus === "completed" || transaction.paypal_capture_id) {
    throw paymentConflict("An existing PayPal capture needs review. Do not pay again.");
  }
  // Do not create a replacement when the provider lookup fails or the
  // preceding order is in an unknown, approved, or completed state.
  let paypalOrder;
  try {
    paypalOrder = await getPayPalOrder(transaction.paypal_order_id);
  } catch (error) {
    logPayPalProviderError("reuse", error);
    throw paymentConflict("Previous PayPal order could not be verified. Do not pay again until its status is confirmed.","PAYMENT_ORDER_UNVERIFIED");
  }
  const paypalStatus = normalizeStatus(paypalOrder?.status);
  if (paypalOrder?.id !== transaction.paypal_order_id) {
    throw paymentConflict("Previous PayPal order identity could not be verified.");
  }
  if (paypalStatus === "voided") {
    assertPayPalOrder(expectedAmount,paypalOrder,transaction.paypal_order_id);
    if (hasProviderPaymentEvidence(paypalOrder) || !isSafelyVoidedTransaction({...transaction,provider:"paypal",paypal_order_status:paypalOrder.status}) || !Number.isFinite(Number(transaction.amount)) || Math.abs(Number(transaction.amount)-expectedAmount)>0.009 || String(transaction.currency||"").toUpperCase()!==PAYPAL_CURRENCY) throw paymentConflict("Previous order has unresolved payment evidence; do not pay again.");
    await connection.query(
      `UPDATE payment_transactions SET paypal_order_status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
      [paypalOrder.status, transaction.id],
    );
    return null;
  }
  if (paypalStatus === "completed") {
    throw paymentConflict("Your previous PayPal order is completed. Do not pay again. Contact Front Desk to reconcile the payment.");
  }
  if (!["created", "payer_action_required", "approved"].includes(paypalStatus)) {
    throw paymentConflict("Previous PayPal order is not ready for a replacement. Contact Front Desk.");
  }
  assertPayPalOrder(expectedAmount, paypalOrder, transaction.paypal_order_id);
  if (hasProviderPaymentEvidence(paypalOrder)) throw paymentConflict("Previous PayPal payment needs reconciliation. Check Payment Status before paying again.");
  if (!Number.isFinite(Number(transaction.amount)) ||
      Math.abs(toMoney(transaction.amount) - expectedAmount) > 0.009 ||
      String(transaction.currency || "").toUpperCase() !== PAYPAL_CURRENCY) {
    throw paymentConflict("Previous PayPal order amount or currency changed. Contact Front Desk.");
  }
  await connection.query(
    `UPDATE payment_transactions SET paypal_order_status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
    [paypalOrder.status, transaction.id],
  );
  return { transactionId: transaction.id, paypalOrder };
}

// ============================================================
// GET /api/paypal/config
//
// The Client ID is public by design and is required by the
// PayPal JavaScript SDK. The Client Secret is NEVER returned.
// ============================================================
exports.getPayPalClientConfig = async (req, res) => {
  const clientId = String(process.env.PAYPAL_CLIENT_ID || "").trim();

  if (!clientId) {
    return res.status(500).json({
      success: false,
      message: "PayPal Client ID is not configured on the backend.",
    });
  }

  return res.status(200).json({
    success: true,
    clientId,
    currency: PAYPAL_CURRENCY,
    environment:
      String(
        process.env.PAYPAL_BASE_URL ||
          "https://api-m.sandbox.paypal.com",
      ).includes("sandbox")
        ? "sandbox"
        : "live",
    demoMode: PAYPAL_DEMO_MODE,
    demoAmount: PAYPAL_DEMO_MODE
      ? PAYPAL_DEMO_AMOUNT.toFixed(2)
      : null,
    demoAccountConfigured:
      Number.isInteger(PAYPAL_DEMO_USER_ID) &&
      PAYPAL_DEMO_USER_ID > 0,
  });
};

// ============================================================
// POST /api/paypal/reservations/:reservationId/order
//
// No amount is accepted from the browser.
// The backend computes the official amount from the reservation:
// - Customer online: 50% accommodation downpayment.
// - Facebook/Messenger: saved 50% or full PayPal intent.
// - Walk-in: full accommodation payment.
// ============================================================
// Creates or reuses a PayPal order for an existing reservation.
// Derives the charge from the server-side payment plan; never accepts a browser-provided price.
// Lock reservation before inspecting any payment state. Both order and capture
// use the SAME connection, including all SQL and finalization. Keep a bounded
// number of network-bound transactions so the other pool slots remain usable.
const activePayPalReservations = new Set();
function paymentConflict(message,clientCode) {
  const error = new Error(message);
  error.status = 409;
  if(clientCode)error.clientCode=clientCode;
  return error;
}
// Provider failures never establish a void or a failed capture. Log only
// stable diagnostic codes, not the provider payload, payer data or credentials.
function isMissingPayPalOrder(error) {
  return Number(error?.status) === 404 && (error?.paypal?.name === "RESOURCE_NOT_FOUND" ||
    (Array.isArray(error?.paypal?.details) && error.paypal.details.some(d => d?.issue === "INVALID_RESOURCE_ID")));
}
function safeDiagnostic(value) {
  return typeof value === "string" && /^[A-Za-z0-9_-]{1,100}$/.test(value) ? value : undefined;
}
function logPayPalProviderError(operation, error, reservationId) {
  if (!error?.paypal) return;
  const details = Array.isArray(error.paypal.details) ? error.paypal.details : [];
  console.error("PayPal provider diagnostic:", JSON.stringify({
    operation, reservationId, status: Number(error.status) || undefined,
    name: safeDiagnostic(error.paypal.name),
    issue: safeDiagnostic(details[0]?.issue),
    debugId: safeDiagnostic(error.paypal.debug_id)
  }));
}
function reply(status, body) { return {status, body}; }
function lockedPaymentOperation(operation) {
  return async (req, res) => {
    const id = Number(req.params.reservationId);
    if (!Number.isSafeInteger(id) || id <= 0) return res.status(400).json({success:false,message:"Invalid reservation ID."});
    if (activePayPalReservations.has(id) || activePayPalReservations.size >= 3) {
      return res.status(409).json({success:false,code:"PAYMENT_OPERATION_BUSY",message:"Your existing payment is being verified. Do not pay again. Check Payment Status in My Bookings."});
    }
    activePayPalReservations.add(id);
    let connection, started = false;
    try {
      connection = await db.promise().getConnection();
      await connection.beginTransaction();
      started = true;
      const reservation = await getReservationForPayPal(id, connection);
      const result = await operation(req, reservation, connection);
      if (result.status >= 400) await connection.rollback();
      else await connection.commit();
      started = false;
      return res.status(result.status).json(result.body);
    } catch (error) {
      if (started) {
        try { await connection.rollback(); } catch (_) { connection.destroy(); connection = null; }
      }
      logPayPalProviderError("checkout", error, id);
      console.error("PayPal reservation operation failed:", error.paypal ? "Provider request failed" : error.message);
      if (isMissingPayPalOrder(error)) return res.status(409).json({
        success:false,code:"PAYMENT_ORDER_UNVERIFIED",
        message:"PayPal could not verify the existing order. Do not pay again. Contact Front Desk with your reservation reference for payment review."
      });
      if (error.paypal && Number(error.status) === 422) return res.status(422).json({
        success:false,code:"PAYMENT_PROVIDER_REJECTED",
        message:"PayPal could not complete this payment. Check Payment Status in My Bookings before retrying, and contact Front Desk if the issue persists."
      });
      const status = Number(error.status);
      return res.status(Number.isInteger(status) && status >= 400 && status <= 599 ? status : 503).json({
        success:false,
        ...(error.clientCode?{code:error.clientCode}:{}),
        message:error.status ? error.message : "Payment status could not be confirmed. Do not pay again until the existing order is checked."
      });
    } finally {
      connection?.release();
      activePayPalReservations.delete(id);
    }
  };
}
async function findRecordedPayPalCapture(reservationId, connection) {
  const [rows] = await connection.query(
    `SELECT id FROM payment_transactions WHERE reservation_id = ? AND provider = 'paypal'
       AND (LOWER(COALESCE(paypal_capture_status, '')) = 'completed' OR NULLIF(TRIM(paypal_capture_id), '') IS NOT NULL)
       LIMIT 1 FOR UPDATE`, [reservationId]);
  return rows[0] || null;
}
async function assertNoUnresolvedOlderOrders(reservationId, latestId, connection) {
  if (!latestId) return;
  const [rows] = await connection.query(
    `SELECT id FROM payment_transactions
       WHERE reservation_id = ? AND provider = 'paypal' AND id < ?
       AND (LOWER(COALESCE(paypal_order_status, '')) <> 'voided'
         OR NULLIF(TRIM(paypal_capture_id), '') IS NOT NULL OR NULLIF(TRIM(paypal_capture_status), '') IS NOT NULL OR paid_at IS NOT NULL)
       LIMIT 1 FOR UPDATE`, [reservationId, latestId]);
  if (rows.length) {
    throw paymentConflict("An older PayPal checkout needs reconciliation. Do not pay again until Front Desk reviews the payment history.");
  }
}
function assertPayPalOrder(expectedAmount, order, orderId) {
  if (order?.id !== orderId || !Array.isArray(order.purchase_units) || order.purchase_units.length !== 1 ||
      !Number.isFinite(expectedAmount) || expectedAmount <= 0 ||
      !Number.isFinite(getOrderAmount(order)) || Math.abs(getOrderAmount(order)-expectedAmount)>0.009 ||
      getOrderCurrency(order) !== PAYPAL_CURRENCY) {
    throw paymentConflict("PayPal order identity, amount or currency does not match the reservation.");
  }
}

exports.createOrderForReservation = lockedPaymentOperation(async (req, reservation, connection) => {
  try {
    const reservationId = Number(req.params.reservationId);

    if (!Number.isInteger(reservationId) || reservationId <= 0) {
      return reply(400, {
        success: false,
        message: "Invalid reservation ID.",
      });
    }

    if(isExpiredHistory(reservation))return reply(409,{success:false,code:"PAYMENT_HOLD_EXPIRED",message:"Your unpaid reservation hold has been released. Return to My Bookings and make a new reservation if the accommodation is available."});
    const paymentPlan =
      validateReservationForPayPalOrder(reservation);

    if(normalizeStatus(reservation.booking_source)==="online" && !await canContinueOnlineCheckout(reservationId,connection,reservation))
      throw paymentConflict("Scheduled check-in has begun or the payment hold has expired. Check your existing payment before booking again.","PAYMENT_CHECKOUT_CLOSED");
    const officialPaymentAmount =
      toMoney(paymentPlan.amount);

    const isDemoPayment =
      isPayPalDemoReservation(reservation);

    const paypalChargeAmount =
      getPayPalChargeAmount(
        paymentPlan,
        reservation,
      );

    const requiredDownpayment =
      calculateRequiredDownpayment(reservation);

    // Keep required_downpayment aligned with the official 50% baseline.
    // A Walk-in or Facebook FULL PayPal payment can be larger than this
    // baseline, but required_downpayment must still mean 50%.
    if (
      Math.abs(
        toMoney(reservation.required_downpayment) -
          requiredDownpayment,
      ) > 0.009
    ) {
      await connection.query(
        `
          UPDATE reservations
          SET required_downpayment = ?
          WHERE id = ?
        `,
        [requiredDownpayment, reservationId],
      );
    }

    if (await findRecordedPayPalCapture(reservationId, connection)) {
      throw paymentConflict("A PayPal capture already exists. Do not pay again.");
    }
    const latestTransaction =
      await findLatestPayPalTransaction(reservationId, connection);

    await assertNoUnresolvedOlderOrders(reservationId, latestTransaction?.id, connection);
    const reusableOrder =
      await tryReuseExistingOrder(
        latestTransaction,
        paypalChargeAmount,
        connection,
      );

    if (reusableOrder) {
      if(isNewPolicy(reservation)&&!await canContinueOnlineCheckout(reservationId,connection,reservation))throw paymentConflict("The payment hold has expired. Check your existing payment.","PAYMENT_CHECKOUT_CLOSED");
      return reply(200, {
        success: true,
        reused: true,
        paymentHoldSecondsRemaining: reservation.payment_hold_seconds_remaining ?? null,
        reservationId,
        reservationCode: reservation.reservation_code,
        transactionId: reusableOrder.transactionId,
        orderId: reusableOrder.paypalOrder.id,
        orderStatus: reusableOrder.paypalOrder.status,
        amount: officialPaymentAmount.toFixed(2),
        chargeAmount: paypalChargeAmount.toFixed(2),
        demoPayment: isDemoPayment,
        currency: PAYPAL_CURRENCY,
        paymentFlow: paymentPlan.flow,
        paymentLabel: paymentPlan.label,
      });
    }

    // Manual PayPal checkout was retired. Existing compatible orders may
    // be reused/reconciled above, but no new or replacement order is allowed.
    if (normalizeStatus(reservation.booking_source) === "manual") {
      throw paymentConflict("New manual PayPal orders are no longer supported. Contact Front Desk to review any existing payment before collecting again.");
    }

    const existingAttempts =
      await countPayPalTransactions(reservationId, connection);

    const attemptNumber = existingAttempts + 1;

    const requestId = buildCreateRequestId(
      reservationId,
      attemptNumber,
    );

    if(normalizeStatus(reservation.booking_source)==="online" && isNewPolicy(reservation) && !await canContinueOnlineCheckout(reservationId,connection,reservation))
      throw paymentConflict("The payment hold has expired. Do not start a new checkout.","PAYMENT_CHECKOUT_CLOSED");
    const paypalOrder = await createPayPalOrder({
      amount: paypalChargeAmount,
      currency: PAYPAL_CURRENCY,
      reservationCode: reservation.reservation_code,
      description: isDemoPayment
        ? `${paymentPlan.description} (Capstone demo charge)`
        : paymentPlan.description,
      requestId,
    });

    if (!paypalOrder?.id) {
      return reply(502, {
        success: false,
        message: "PayPal did not return an order ID.",
      });
    }

    assertPayPalOrder(paypalChargeAmount, paypalOrder, paypalOrder.id);
    if (!["created", "payer_action_required", "approved"].includes(normalizeStatus(paypalOrder.status))) {
      throw paymentConflict("PayPal returned an unexpected checkout status. Contact Front Desk before paying again.");
    }
    let transactionId = null;

    try {
      const [insertResult] = await connection.query(
        `
          INSERT INTO payment_transactions (
            reservation_id,
            provider,
            paypal_order_id,
            paypal_order_status,
            amount,
            currency,
            payment_method,
            status
          )
          VALUES (?, 'paypal', ?, ?, ?, ?, 'paypal', 'pending')
        `,
        [
          reservationId,
          paypalOrder.id,
          paypalOrder.status || null,
          paypalChargeAmount,
          PAYPAL_CURRENCY,
        ],
      );

      transactionId = insertResult.insertId;
    } catch (databaseError) {
      if (databaseError?.code === "ER_DUP_ENTRY") {
        const [duplicateRows] = await connection.query(
          `
            SELECT id
            FROM payment_transactions
            WHERE paypal_order_id = ? AND reservation_id = ? AND provider = 'paypal'
            LIMIT 1
          `,
          [paypalOrder.id, reservationId],
        );

        if (duplicateRows.length > 0) {
          transactionId = duplicateRows[0].id;
        } else {
          throw databaseError;
        }
      } else {
        throw databaseError;
      }
    }

    return reply(201, {
      success: true,
      reused: false,
      paymentHoldSecondsRemaining: reservation.payment_hold_seconds_remaining ?? null,
      reservationId,
      reservationCode: reservation.reservation_code,
      transactionId,
      orderId: paypalOrder.id,
      orderStatus: paypalOrder.status,
      amount: officialPaymentAmount.toFixed(2),
      chargeAmount: paypalChargeAmount.toFixed(2),
      demoPayment: isDemoPayment,
      currency: PAYPAL_CURRENCY,
      paymentFlow: paymentPlan.flow,
      paymentLabel: paymentPlan.label,
    });
  } catch (error) {
    throw error;
  }
});

// ============================================================
// PAYPAL CAPTURE HELPERS
// ============================================================

function buildCaptureRequestId(reservationId, transactionId) {
  return `arvic-paypal-capture-${reservationId}-${transactionId}`;
}

async function findPayPalTransactionByOrder(
  reservationId,
  paypalOrderId,
  connection,
) {
  const [rows] = await connection.query(
    `
      SELECT
        id,
        reservation_id,
        provider,
        paypal_order_id,
        paypal_order_status,
        paypal_capture_id,
        paypal_capture_status,
        paypal_payer_id,
        amount,
        currency,
        payment_method,
        status,
        paid_at
      FROM payment_transactions
      WHERE reservation_id = ?
        AND provider = 'paypal'
        AND paypal_order_id = ?
      LIMIT 1
    `,
    [reservationId, paypalOrderId],
  );

  return rows[0] || null;
}

function getCompletedCaptureFromOrder(paypalOrder) {
  const purchaseUnits = Array.isArray(paypalOrder?.purchase_units)
    ? paypalOrder.purchase_units
    : [];

  for (const unit of purchaseUnits) {
    const captures = Array.isArray(unit?.payments?.captures)
      ? unit.payments.captures
      : [];

    const completedCapture = captures.find(
      (capture) =>
        normalizeStatus(capture?.status) === "completed",
    );

    if (completedCapture) {
      return completedCapture;
    }
  }

  return null;
}

function getOrderAmount(paypalOrder) {
  const purchaseUnits = Array.isArray(paypalOrder?.purchase_units)
    ? paypalOrder.purchase_units
    : [];

  const value =
    purchaseUnits[0]?.amount?.value ??
    purchaseUnits[0]?.payments?.captures?.[0]?.amount?.value ??
    0;

  return toMoney(value);
}

function getOrderCurrency(paypalOrder) {
  const purchaseUnits = Array.isArray(paypalOrder?.purchase_units)
    ? paypalOrder.purchase_units
    : [];

  return String(
    purchaseUnits[0]?.amount?.currency_code ||
      purchaseUnits[0]?.payments?.captures?.[0]?.amount?.currency_code ||
      "",
  )
    .trim()
    .toUpperCase();
}

function getCaptureAmount(capture) {
  return toMoney(capture?.amount?.value || 0);
}

function getCaptureCurrency(capture) {
  return String(capture?.amount?.currency_code || "")
    .trim()
    .toUpperCase();
}

// Checks BOTH PayPal's order and capture against the official expected amount and currency.
// Stops local payment finalization when PayPal's financial details do not match.
function assertPayPalAmountAndCurrency({
  expectedAmount,
  paypalOrder,
  capture,
}) {
  const orderAmount = getOrderAmount(paypalOrder);
  const orderCurrency = getOrderCurrency(paypalOrder);
  const captureAmount = getCaptureAmount(capture);
  const captureCurrency = getCaptureCurrency(capture);

  if (
    !Number.isFinite(orderAmount) || !Number.isFinite(captureAmount) || !Number.isFinite(expectedAmount) ||
    Math.abs(orderAmount - expectedAmount) > 0.009 ||
    Math.abs(captureAmount - expectedAmount) > 0.009
  ) {
    const error = new Error(
      "PayPal captured amount does not match the reservation's official server-calculated payment amount.",
    );
    error.status = 409;
    throw error;
  }

  if (
    orderCurrency !== PAYPAL_CURRENCY ||
    captureCurrency !== PAYPAL_CURRENCY
  ) {
    const error = new Error(
      `PayPal payment currency must be ${PAYPAL_CURRENCY}.`,
    );
    error.status = 409;
    throw error;
  }
}

// After a confirmed capture, saves the payment transaction and updates reservation balances.
// Rechecks PayPal capture details to avoid recording an incorrect or duplicate payment.
async function finalizeSuccessfulPayPalCapture({
  reservation,
  transaction,
  paypalOrder,
  capture,
  connection,
}) {
  const paymentPlan = buildPayPalPaymentPlan(reservation);
  const officialPaymentAmount =
    toMoney(paymentPlan.amount);
  const isDemoPayment =
    isPayPalDemoReservation(reservation);
  const expectedAmount =
    getPayPalChargeAmount(
      paymentPlan,
      reservation,
    );

  assertPayPalAmountAndCurrency({
    expectedAmount,
    paypalOrder,
    capture,
  });

  // Use the provider's completed-capture clock when available. This keeps
  // delayed recovery in the original financial reporting period.
  const captureTime=String(capture?.update_time||capture?.create_time||"");
  const captureDate=/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/i.test(captureTime)?new Date(captureTime):null;
  const captureUtc=captureDate&&Number.isFinite(captureDate.getTime())?captureDate.toISOString().slice(0,19).replace("T"," "):null;
  const captureId = String(capture?.id || "").trim();

  if (!captureId) {
    const error = new Error(
      "PayPal did not return a capture ID.",
    );
    error.status = 502;
    throw error;
  }

  const payerId = String(
    paypalOrder?.payer?.payer_id || "",
  ).trim();

  const requiredDownpayment =
    calculateRequiredDownpayment(reservation);

  const [lockedRows] = await connection.query(
      `
        SELECT
          id,
          paypal_capture_id,
          paypal_capture_status,
          status
        FROM payment_transactions
        WHERE id = ?
        FOR UPDATE
      `,
      [transaction.id],
    );

    if (!lockedRows.length) {
      const error = new Error(
        "PayPal transaction record was not found.",
      );
      error.status = 404;
      throw error;
    }

    const lockedTransaction = lockedRows[0];

    const alreadyCompleted =
      normalizeStatus(
        lockedTransaction.paypal_capture_status,
      ) === "completed" &&
      Boolean(lockedTransaction.paypal_capture_id);

    if (!alreadyCompleted) {
      await connection.query(
        `
          UPDATE payment_transactions
          SET
            paypal_capture_id = ?,
            paypal_payer_id = ?,
            paypal_order_status = ?,
            paypal_capture_status = ?,
            amount = ?,
            currency = ?,
            payment_method = 'paypal',
            status = 'paid',
            paid_at = COALESCE(paid_at, TIMESTAMPADD(SECOND,TIMESTAMPDIFF(SECOND,UTC_TIMESTAMP(),NOW()),CAST(? AS DATETIME)), CURRENT_TIMESTAMP),
            updated_at = CURRENT_TIMESTAMP
          WHERE id = ?
        `,
        [
          captureId,
          payerId || null,
          paypalOrder.status || "COMPLETED",
          capture.status || "COMPLETED",
          expectedAmount,
          PAYPAL_CURRENCY,
          captureUtc,
          transaction.id,
        ],
      );

      if (paymentPlan.shouldCheckInAfterCapture) {
        /*
          Walk-in + PayPal:
          The guest is physically onsite, but must NOT be checked in until
          PayPal capture succeeds. Entrance is still NOT collected here.
        */
        await connection.query(
          `
            UPDATE reservations
            SET
              required_downpayment = ?,
              paid_amount = ?,
              remaining_balance = ?,
              payment_method = 'paypal',
              payment_status = ?,
              reservation_status = ?,
              is_checked_in = 1,
              checked_in_at = COALESCE(checked_in_at, CURRENT_TIMESTAMP),
              entrance_fee_paid = COALESCE(entrance_fee_paid, 0),
              entrance_fee_collected = COALESCE(entrance_fee_collected, 0)
            WHERE id = ?
          `,
          [
            requiredDownpayment,
            paymentPlan.paidAmountAfterCapture,
            paymentPlan.remainingBalanceAfterCapture,
            paymentPlan.paymentStatusAfterCapture,
            paymentPlan.reservationStatusAfterCapture,
            reservation.id,
          ],
        );
      } else if (paymentPlan.flow === "customer_online_full") {
        // One verified capture; two internal allocations. Keep paid_amount as
        // accommodation money and entrance_fee_collected as entrance money.
        // The existing transaction stores actual provider capture, including
        // a clearly marked designated-account demo capture when enabled.
        await connection.query(
          `UPDATE reservations
           SET required_downpayment = ?, paid_amount = ?, remaining_balance = ?,
               payment_method = 'paypal', payment_status = ?, reservation_status = ?,
               entrance_fee_collected = ?, entrance_fee_paid = 1
           WHERE id = ?`,
          [requiredDownpayment, paymentPlan.paidAmountAfterCapture,
           paymentPlan.remainingBalanceAfterCapture, paymentPlan.paymentStatusAfterCapture,
           paymentPlan.reservationStatusAfterCapture, paymentPlan.entranceAmountAfterCapture, reservation.id],
        );
      } else {
        /*
          Customer online and Facebook/Messenger:
          Approve after successful capture, but do not check the guest in.
        */
        await connection.query(
          `
            UPDATE reservations
            SET
              required_downpayment = ?,
              paid_amount = ?,
              remaining_balance = ?,
              payment_method = 'paypal',
              payment_status = ?,
              reservation_status = ?
            WHERE id = ?
          `,
          [
            requiredDownpayment,
            paymentPlan.paidAmountAfterCapture,
            paymentPlan.remainingBalanceAfterCapture,
            paymentPlan.paymentStatusAfterCapture,
            paymentPlan.reservationStatusAfterCapture,
            reservation.id,
          ],
        );
      }
    }

    if (isDemoPayment) {
      const demoAuditNote =
        `[PAYPAL DEMO] Actual PayPal capture: PHP ${expectedAmount.toFixed(
          2,
        )}; workflow credited official reservation payment: PHP ${officialPaymentAmount.toFixed(
          2,
        )}.`;

      await connection.query(
        `
          UPDATE reservations
          SET online_demo_capture = 1,
              note = CASE
            WHEN note LIKE '%[PAYPAL DEMO]%'
              THEN note
            ELSE CONCAT_WS(
              ' | ',
              NULLIF(note, ''),
              ?
            )
          END
          WHERE id = ?
        `,
        [demoAuditNote, reservation.id],
      );
    }

    return {
      reservationId: reservation.id,
      reservationCode: reservation.reservation_code,
      transactionId: transaction.id,
      orderId: paypalOrder.id,
      orderStatus: paypalOrder.status,
      captureId:
        lockedTransaction.paypal_capture_id || captureId,
      captureStatus:
        lockedTransaction.paypal_capture_status ||
        capture.status ||
        "COMPLETED",
      amount: officialPaymentAmount.toFixed(2),
      capturedAmount: expectedAmount.toFixed(2),
      demoPayment: isDemoPayment,
      currency: PAYPAL_CURRENCY,
      paymentFlow: paymentPlan.flow,
      paymentLabel: paymentPlan.label,
      paymentStatus: paymentPlan.paymentStatusAfterCapture,
      reservationStatus:
        paymentPlan.reservationStatusAfterCapture,
      remainingBalance:
        paymentPlan.remainingBalanceAfterCapture.toFixed(2),
      checkedIn: Boolean(
        paymentPlan.shouldCheckInAfterCapture ||
          Number(reservation.is_checked_in || 0) === 1
      ),
      alreadyRecorded: alreadyCompleted,
    };
}

// ============================================================
// POST /api/paypal/reservations/:reservationId/capture
//
// Body:
// {
//   "orderId": "PAYPAL_ORDER_ID"
// }
//
// Important:
// - Browser sends ONLY the order ID.
// - Backend reloads reservation + transaction from MySQL.
// - Backend re-computes the official payment plan and verifies
//   both amount and PHP currency.
// - Reservation becomes approved only after PayPal reports a
//   COMPLETED capture.
// - Walk-in is checked in only after successful capture.
// ============================================================
// Validates the requested PayPal order and captures it through the backend.
// A successful capture must be verified before the reservation payment status is finalized.
async function captureExistingOrder(req, reservation, connection) {
  try {
    const reservationId = Number(req.params.reservationId);
    const orderId = String(req.body?.orderId || "").trim();

    if (!Number.isInteger(reservationId) || reservationId <= 0) {
      return reply(400, {
        success: false,
        message: "Invalid reservation ID.",
      });
    }

    if (!orderId) {
      return reply(400, {
        success: false,
        message: "PayPal order ID is required.",
      });
    }

    if (!reservation) {
      return reply(404, {
        success: false,
        message: "Reservation not found.",
      });
    }

    const bookingSource = normalizeStatus(
      reservation.booking_source,
    );

    if (!["online", "manual"].includes(bookingSource)) {
      return reply(400, {
        success: false,
        message:
          "This reservation source is not supported by PayPal capture.",
      });
    }

    if (normalizeStatus(reservation.payment_method) !== "paypal") {
      return reply(400, {
        success: false,
        message:
          "This reservation is not configured for PayPal payment.",
      });
    }

    const reservationStatus = normalizeStatus(
      reservation.reservation_status,
    );

    if (
      !["pending", "approved"].includes(reservationStatus)
    ) {
      return reply(409, {
        success: false,
        message: `PayPal capture cannot continue because the reservation is ${reservationStatus}.`,
      });
    }

    const paymentPlan = buildPayPalPaymentPlan(reservation);
    const isDemoPayment =
      isPayPalDemoReservation(reservation);
    const paypalChargeAmount =
      getPayPalChargeAmount(
        paymentPlan,
        reservation,
      );

    const transaction = await findPayPalTransactionByOrder(
      reservationId,
      orderId,
      connection,
    );

    if (!transaction) {
      return reply(404, {
        success: false,
        message:
          "No PayPal transaction was found for this reservation and order ID.",
      });
    }

    if (
      !Number.isFinite(Number(transaction.amount)) ||
      String(transaction.currency || "").toUpperCase() !== PAYPAL_CURRENCY ||
      Math.abs(
        toMoney(transaction.amount) -
          toMoney(paypalChargeAmount),
      ) > 0.009
    ) {
      return reply(409, {
        success: false,
        message:
          "Stored PayPal transaction amount does not match the reservation's official payment amount.",
      });
    }

    // Local idempotency: once this exact PayPal capture is recorded,
    // return success without charging again.
    if (
      normalizeStatus(transaction.paypal_capture_status) ===
        "completed" &&
      transaction.paypal_capture_id
    ) {
      return reply(200, {
        success: true,
        alreadyCaptured: true,
        reservationId,
        reservationCode: reservation.reservation_code,
        transactionId: transaction.id,
        orderId,
        captureId: transaction.paypal_capture_id,
        captureStatus: transaction.paypal_capture_status,
        amount: toMoney(paymentPlan.amount).toFixed(2),
        capturedAmount: toMoney(transaction.amount).toFixed(2),
        demoPayment: isDemoPayment,
        currency: PAYPAL_CURRENCY,
        paymentFlow: paymentPlan.flow,
        paymentLabel: paymentPlan.label,
        paymentStatus: reservation.payment_status,
        reservationStatus: reservation.reservation_status,
        remainingBalance: toMoney(reservation.remaining_balance).toFixed(2),
        checkedIn: Number(reservation.is_checked_in || 0) === 1,
      });
    }

    validateReservationForPayPalOrder(reservation);
    if (await findRecordedPayPalCapture(reservationId, connection)) {
      throw paymentConflict("Another PayPal capture is already recorded. Do not pay again.");
    }
    const latest = await findLatestPayPalTransaction(reservationId, connection);
    if (!latest || Number(latest.id) !== Number(transaction.id)) {
      throw paymentConflict("This PayPal order is no longer the current checkout. Contact Front Desk if money was deducted.");
    }
    await assertNoUnresolvedOlderOrders(reservationId, latest.id, connection);
    let paypalOrder = await getPayPalOrder(orderId);
    assertPayPalOrder(paypalChargeAmount, paypalOrder, orderId);
    let capture = getCompletedCaptureFromOrder(paypalOrder);
    if (normalizeStatus(paypalOrder?.status) !== "completed" && hasProviderPaymentEvidence(paypalOrder))
      throw paymentConflict("An existing PayPal capture or authorization needs verification. Do not pay again.");
    if(req.body?.eventType==="PAYMENT.CAPTURE.COMPLETED" && normalizeStatus(paypalOrder?.status)!=="completed")
      return reply(409,{success:false,message:"Completed webhook has not yet been confirmed by PayPal."});

    if (
      normalizeStatus(paypalOrder?.status) === "completed"
    ) {
      if (!capture) {
        return reply(502, {
          success: false,
          message:
            "PayPal order is completed but no completed capture record was returned.",
        });
      }
    } else {
      if (
        normalizeStatus(paypalOrder?.status) !== "approved"
      ) {
        return reply(409, {
          success: false,
          message:
            "PayPal order is not approved yet. Complete the PayPal approval first.",
          orderStatus: paypalOrder?.status || null,
        });
      }

      if(normalizeStatus(reservation.booking_source)==="online" && !await canContinueOnlineCheckout(reservationId,connection,reservation))
        throw paymentConflict("Scheduled check-in has begun or the payment hold has expired. Check your existing payment before booking again.","PAYMENT_CHECKOUT_CLOSED");
      const requestId = buildCaptureRequestId(
        reservationId,
        transaction.id,
      );

      paypalOrder = await capturePayPalOrder(
        orderId,
        requestId,
      );

      assertPayPalOrder(paypalChargeAmount, paypalOrder, orderId);
      capture = getCompletedCaptureFromOrder(paypalOrder);
    }

    if (
      normalizeStatus(paypalOrder?.status) !== "completed" ||
      !capture ||
      normalizeStatus(capture?.status) !== "completed"
    ) {
      return reply(502, {
        success: false,
        message:
          "PayPal capture did not complete successfully.",
        orderStatus: paypalOrder?.status || null,
        captureStatus: capture?.status || null,
      });
    }

    const result = await finalizeSuccessfulPayPalCapture({
      reservation,
      transaction,
      paypalOrder,
      capture,
      connection,
    });

    const successMessage =
      result.paymentFlow === "customer_online_downpayment"
        ? "PayPal downpayment captured successfully. Reservation is confirmed."
        : result.paymentFlow === "customer_online_full"
          ? "PayPal full payment captured successfully. Reservation is confirmed."
          : result.paymentFlow === "frontdesk_walkin_full"
            ? "Walk-in PayPal payment captured successfully. Reservation is approved and the guest is checked in."
            : "Front Desk PayPal payment captured successfully. Reservation is approved.";

    return reply(200, {
      success: true,
      alreadyCaptured: Boolean(result.alreadyRecorded),
      ...result,
      message: successMessage,
    });
  } catch (error) {
    throw error;
  }
}

// REV-15: all recovery/capture paths use the same reservation lock and verified
// provider order, never a client-supplied amount or a fresh booking.
exports.captureOrderForReservation = lockedPaymentOperation(captureExistingOrder);
async function canContinueOnlineCheckout(reservationId,connection,reservation) {
  // Read the database clock again immediately before new order/capture, even if a provider request was slow.
  if(isNewPolicy(reservation)){
    const [[hold]]=await connection.query(`SELECT ${holdDueSql("reservations")} AS payment_hold_due FROM reservations WHERE id=?`,[reservationId]);
    if(!hold||Number(hold.payment_hold_due)!==0)return false;
  }
  const [[row]]=await connection.query(
    "SELECT COUNT(*) AS item_count, SUM(CASE WHEN check_in_date IS NULL OR check_in_time IS NULL OR TIMESTAMP(check_in_date,check_in_time)<=DATE_ADD(UTC_TIMESTAMP(),INTERVAL 8 HOUR) THEN 1 ELSE 0 END) AS expired_items FROM reservation_items WHERE reservation_id=?",
    [reservationId]);
  return Number(row?.item_count)>0 && Number(row?.expired_items)===0;
}
function validOrderId(value){return typeof value==="string"&&/^[A-Za-z0-9_-]{1,128}$/.test(value);}
// Unknown/malformed payment collections are evidence requiring review.
function hasProviderPaymentEvidence(order){
 return order.purchase_units.some(unit=>{
   const payments=unit.payments;
   return payments!=null&&(typeof payments!=="object"||Array.isArray(payments)||["captures","authorizations","refunds"].some(key=>
     payments[key]!=null&&(!Array.isArray(payments[key])||payments[key].length>0)));
 });
}
// Strictly limited to online unpaid reservations, a single full-amount FINAL
// DECLINED capture, and no other payment resources. The observed live provider
// response omitted order.status and returned links:[]; do not invent an order
// status in that case. Require a second authenticated GET of the capture.
async function verifyFinalDecline(reservation,transaction,order,expected){
 if(!reservation||reservation.booking_source!=="online"||reservation.payment_method!=="paypal"||
   !["pending","approved"].includes(reservation.reservation_status)||
   !["pending","unpaid"].includes(reservation.payment_status)||reservation.paid_amount==null||Number(reservation.paid_amount)!==0||
   Number(reservation.is_checked_in||0)!==0||reservation.checked_in_at||
   transaction.paid_at||!["pending","unpaid","failed"].includes(normalizeStatus(transaction.status))||
   (transaction.provider!=null&&transaction.provider!=="paypal")||!validOrderId(transaction.paypal_order_id)||
   !Number.isFinite(Number(transaction.amount))||Math.abs(Number(transaction.amount)-expected)>0.009||String(transaction.currency||"").toUpperCase()!==PAYPAL_CURRENCY)return null;
 assertPayPalOrder(expected,order,transaction.paypal_order_id);
 const orderState=normalizeStatus(order.status);
 if(order.intent!=="CAPTURE"||!(orderState==="completed"||(order.status==null&&Array.isArray(order.links)&&order.links.length===0)))return null;
 if(Array.isArray(order.links)&&order.links.some(link=>["approve","payer-action","capture","authorize"].includes(normalizeStatus(link?.rel))))return null;
 const unit=order.purchase_units[0],payments=unit.payments;
 if(unit.reference_id!==reservation.reservation_code||!payments||!Array.isArray(payments.captures)||payments.captures.length!==1||
   ["authorizations","refunds"].some(key=>payments[key]!=null&&(!Array.isArray(payments[key])||payments[key].length>0)))return null;
 const capture=payments.captures[0];
 const matchingDecline=value=>value&&validOrderId(value.id)&&normalizeStatus(value.status)==="declined"&&
   value.amount?.value!=null&&Number.isFinite(Number(value.amount.value))&&Math.abs(Number(value.amount.value)-expected)<=0.009&&value.amount.currency_code===PAYPAL_CURRENCY;
 if(!matchingDecline(capture)||capture.final_capture!==true||
   (transaction.paypal_capture_id&&transaction.paypal_capture_id!==capture.id)||
   (transaction.paypal_capture_status&&normalizeStatus(transaction.paypal_capture_status)!=="declined"))return null;
 const verified=await getPayPalCapture(capture.id);
 const relatedOrder=verified?.supplementary_data?.related_ids?.order_id;
 if(!matchingDecline(verified)||verified.id!==capture.id||verified.final_capture===false||(relatedOrder&&relatedOrder!==order.id))return null;
 return {captureId:capture.id,orderStatus:orderState==="completed"?order.status:null};
}
async function recordFinalDecline(transaction,proof,connection){
 const [result]=await connection.query(`UPDATE payment_transactions
   SET paypal_order_status=?,paypal_capture_id=?,paypal_capture_status='DECLINED',status='failed',updated_at=CURRENT_TIMESTAMP
   WHERE id=? AND provider='paypal' AND paid_at IS NULL AND status IN ('pending','unpaid','failed')
   AND paypal_order_id=? AND amount=? AND currency=?
   AND (paypal_capture_id IS NULL OR paypal_capture_id=?) AND (paypal_capture_status IS NULL OR LOWER(paypal_capture_status)='declined')`,
   [proof.orderStatus,proof.captureId,transaction.id,transaction.paypal_order_id,transaction.amount,transaction.currency,proof.captureId]);
 if(result.affectedRows!==1)throw paymentConflict("Payment evidence changed. Contact Front Desk for review.");
 Object.assign(transaction,{paypal_order_status:proof.orderStatus,paypal_capture_id:proof.captureId,paypal_capture_status:"DECLINED",status:"failed"});
}
async function markDeclinedReservationUnpaid(id,connection){
 const [rows]=await connection.query("SELECT provider,status,paypal_order_id,paypal_order_status,paypal_capture_id,paypal_capture_status,paid_at FROM payment_transactions WHERE reservation_id=? FOR UPDATE",[id]);
 if(!rows.length||!rows.every(isSafelyUnpaidTransaction))throw paymentConflict("Other payment evidence needs review. Contact Front Desk.");
 await connection.query("UPDATE reservations SET payment_status='unpaid' WHERE id=? AND booking_source='online' AND payment_method='paypal' AND payment_status IN ('pending','unpaid') AND paid_amount=0 AND COALESCE(is_checked_in,0)=0 AND checked_in_at IS NULL",[id]);
}
const recoveryOperation=lockedPaymentOperation(async(req,reservation,connection)=>{
  if(!reservation || normalizeStatus(reservation.booking_source)!=="online" || normalizeStatus(reservation.payment_method)!=="paypal")
    return reply(404,{success:false,message:"Online PayPal reservation not found."});
  if(req.receiptViewer?.role!=="customer"||Number(reservation.user_id)!==Number(req.receiptViewer.id))
    return reply(404,{success:false,message:"Reservation not found."});
  const action=req.body?.action;
  if(!["status","continue"].includes(action))return reply(400,{success:false,message:"Invalid recovery action."});
  const id=Number(reservation.id), base={success:true,reservationId:id,reservationCode:reservation.reservation_code,amount:toMoney(buildPayPalPaymentPlan(reservation).amount).toFixed(2),paymentFlow:buildPayPalPaymentPlan(reservation).flow,currency:PAYPAL_CURRENCY,paymentHoldSecondsRemaining:reservation.payment_hold_seconds_remaining??null};
  if(!["pending","approved"].includes(normalizeStatus(reservation.reservation_status))||Number(reservation.is_checked_in)||reservation.checked_in_at)
    return reply(200,{...base,state:"closed",message:"This reservation is no longer eligible for online payment. Contact Front Desk for assistance."});
  const latest=await findLatestPayPalTransaction(id,connection);
  if(latest)await assertNoUnresolvedOlderOrders(id,latest.id,connection);
  if(latest && normalizeStatus(latest.paypal_capture_status)==="completed" && latest.paypal_capture_id){
    if(normalizeStatus(latest.status)!=="paid"||toMoney(reservation.paid_amount)<=0||!["paid","partially_paid"].includes(normalizeStatus(reservation.payment_status)))
      throw paymentConflict("Recorded capture needs reconciliation. Do not pay again.");
    return reply(200,{...base,state:"confirmed",message:"Your payment has already been recorded. Do not pay again."});
  }
  if(latest&&isSafelyDeclinedTransaction({...latest,provider:"paypal"})&&reservation.paid_amount!=null&&Number(reservation.paid_amount)===0&&["pending","unpaid"].includes(normalizeStatus(reservation.payment_status))){
    await markDeclinedReservationUnpaid(id,connection);
    return reply(200,{...base,state:"closed",message:"PayPal verified that this payment was declined. No downpayment was recorded. Cancel this reservation if eligible, or wait for the expired hold to be released. Do not retry this order."});
  }
  if(await findRecordedPayPalCapture(id,connection))throw paymentConflict("An existing capture needs review. Do not pay again.");
  validateReservationForPayPalOrder(reservation);
  const checkoutOpen=await canContinueOnlineCheckout(id,connection,reservation);
  if(!latest){
    if(!checkoutOpen)return reply(200,{...base,state:"closed",message:"The payment hold has expired or scheduled check-in has begun. Do not start another payment. Refresh My Bookings or contact the resort."});
    return reply(200,{...base,state:"ready",message:"No previous PayPal order is recorded. Continue only if you have not already paid."});
  }
  if(!validOrderId(latest.paypal_order_id))throw paymentConflict("Previous payment order is unresolved. Do not pay again.");
  let order;
  try {
    order=await getPayPalOrder(latest.paypal_order_id);
  } catch (error) {
    if (!isMissingPayPalOrder(error)) throw error;
    logPayPalProviderError("recovery", error, id);
    return reply(200,{...base,state:"review",message:"PayPal could not locate or verify this order. Your reservation needs payment review. Do not pay again or create another booking for this payment. Contact Front Desk with your reservation reference."});
  }
  const expected=getPayPalChargeAmount(buildPayPalPaymentPlan(reservation),reservation);
  assertPayPalOrder(expected,order,latest.paypal_order_id);
  if(!Number.isFinite(Number(latest.amount))||Math.abs(Number(latest.amount)-expected)>0.009||String(latest.currency||"").toUpperCase()!==PAYPAL_CURRENCY)
    throw paymentConflict("Stored checkout amount or currency needs review.");
  const state=normalizeStatus(order.status);
  const declined=await verifyFinalDecline(reservation,latest,order,expected);
  if(declined){
    await recordFinalDecline(latest,declined,connection);
    await markDeclinedReservationUnpaid(id,connection);
    return reply(200,{...base,state:"closed",message:"PayPal verified that this payment was declined. No downpayment was recorded. Cancel this reservation if eligible, or wait for the expired hold to be released. Do not retry this order."});
  }
  if(state!=="completed"&&hasProviderPaymentEvidence(order))throw paymentConflict("An existing PayPal payment needs review. Do not pay again.");
  if(state==="completed" || (state==="approved" && action==="continue" && checkoutOpen)){
    const result=await captureExistingOrder({...req,body:{orderId:order.id}},reservation,connection);
    if(result.status>=400)return result;
    return reply(200,{...base,state:"confirmed",message:result.body.message||"Payment confirmed."});
  }
  // A terminal void may be verified even after checkout closes; never
  // restart checkout or capture an expired approval. Preserve all evidence.
  if(state==="voided"){
    if(hasProviderPaymentEvidence(order) ||
       !isSafelyVoidedTransaction({...latest,provider:"paypal",paypal_order_status:order.status}))
      throw paymentConflict("Existing voided order has unresolved payment evidence.");
    await connection.query("UPDATE payment_transactions SET paypal_order_status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?",[order.status,latest.id]);
    if(!checkoutOpen)return reply(200,{...base,state:"closed",message:"PayPal verified that the previous order was voided. Refresh My Bookings; an eligible expired hold can now be released. Do not restart this checkout."});
  }
  if(!checkoutOpen)return reply(200,{...base,state:"closed",message:"The payment hold has expired or scheduled check-in has begun. Any unresolved PayPal order must be reconciled before the accommodation is released."});
  if(state==="approved")return reply(200,{...base,state:"approved",message:"PayPal approval exists. Continue to finalize this same payment, not a new order."});
  if(["created","payer_action_required","voided"].includes(state))return reply(200,{...base,state:"ready",message:state==="voided"?"Previous order was voided. Continue checkout using the same reservation.":"Previous order is unpaid. Continue checkout using the same reservation."});
  throw paymentConflict("PayPal status is unresolved. Do not pay again until it is verified.");
});
exports.recoverPayment = recoveryOperation;

// Webhooks are untrusted until PayPal verifies the signature for this app's
// webhook ID. Only a locally mapped order can enter the shared locked capture.
const reconcileWebhookOrder=lockedPaymentOperation(async(req,reservation,connection)=>{
  if(!reservation || normalizeStatus(reservation.booking_source)!=="online")return reply(404,{success:false,message:"Online checkout not found."});
  const orderId=req.body.orderId;
  // Shared capture path checks the cutoff before a new charge, but permits
  // verified completed-payment reconciliation and duplicate event replay.
  return captureExistingOrder(req,reservation,connection);
});
exports.handlePayPalWebhook=async(req,res)=>{
  try{
    if(!process.env.PAYPAL_WEBHOOK_ID)return res.status(503).json({success:false,message:"Webhook verification is not configured."});
    const event=req.body;
    if(!event||typeof event!=="object"||Array.isArray(event)||JSON.stringify(event).length>100000)
      return res.status(400).json({success:false,message:"Invalid webhook payload."});
    if(!await verifyPayPalWebhookSignature(req.headers,event))return res.status(401).json({success:false,message:"Invalid webhook signature."});
    const eventType=event.event_type;
    if(!["CHECKOUT.ORDER.APPROVED","PAYMENT.CAPTURE.COMPLETED"].includes(eventType))
      return res.status(200).json({success:true,ignored:true});
    const orderId=eventType==="CHECKOUT.ORDER.APPROVED"?event.resource?.id:event.resource?.supplementary_data?.related_ids?.order_id;
    if(!validOrderId(orderId))return res.status(400).json({success:false,message:"Missing webhook order identity."});
    const [rows]=await db.promise().query("SELECT DISTINCT p.reservation_id FROM payment_transactions p JOIN reservations r ON r.id=p.reservation_id WHERE p.provider='paypal' AND p.paypal_order_id=? AND r.booking_source='online' LIMIT 2",[orderId]);
    // Unknown events (other integration/app) cannot update any reservation.
    // Retry unknown mapped checkout failures rather than creating a booking.
    if(rows.length!==1)return res.status(409).json({success:false,message:"Webhook order mapping requires review."});
    return reconcileWebhookOrder({params:{reservationId:Number(rows[0].reservation_id)},body:{orderId,eventType}},res);
  }catch(error){
    console.error("PayPal webhook verification/reconciliation failed:",error.code||error.name);
    return res.status(503).json({success:false,message:"Payment webhook could not be verified; retry required."});
  }
};

/* REV-20 — expire abandoned online holds. Use the same reservation row lock
 * as checkout/capture. A provider timeout, unknown order, approval or any
 * ambiguous capture evidence keeps the accommodation blocked for reconciliation.
 * A completed order can only be recorded, never newly captured, by this worker.
 */
let holdSweepBusy=false,holdSweepCursor=0,holdSweepTimer=null;
async function expireOnePaymentHold(id){
  if(activePayPalReservations.has(id)||activePayPalReservations.size>=3)return "busy";
  activePayPalReservations.add(id);
  let connection,started=false;
  try{
    connection=await db.promise().getConnection();
    await connection.beginTransaction();started=true;
    const reservation=await getReservationForPayPal(id,connection);
    if(!isUnpaidHold(reservation)||Number(reservation.payment_hold_due)!==1||Number(reservation.hold_start_valid)!==1){
      await connection.rollback();started=false;return "unchanged";
    }
    const [transactions]=await connection.query(
      "SELECT id,provider,status,paypal_order_id,paypal_order_status,paypal_capture_id,paypal_capture_status,paid_at,amount,currency FROM payment_transactions WHERE reservation_id=? ORDER BY id ASC FOR UPDATE",[id]);
    // Only a verified terminal void or strictly verified final decline can be released.
    // Never treat missing/failed provider responses as evidence of no payment.
    for(const transaction of transactions){
      if(isSafelyUnpaidTransaction(transaction))continue;
      if(transaction.provider!=="paypal"||!validOrderId(transaction.paypal_order_id)||
        transaction.paid_at||String(transaction.paypal_capture_id||"").trim()||
        String(transaction.paypal_capture_status||"").trim()||
        !["pending","unpaid","failed","cancelled","rejected"].includes(normalizeStatus(transaction.status))){
        await connection.rollback();started=false;return "review";
      }
      const order=await getPayPalOrder(transaction.paypal_order_id);
      const expected=getPayPalChargeAmount(buildPayPalPaymentPlan(reservation),reservation);
      assertPayPalOrder(expected,order,transaction.paypal_order_id);
      if(!Number.isFinite(Number(transaction.amount))||Math.abs(Number(transaction.amount)-expected)>0.009||String(transaction.currency||"").toUpperCase()!==PAYPAL_CURRENCY)throw paymentConflict("Stored hold order needs review.");
      const status=normalizeStatus(order.status);
      const declined=await verifyFinalDecline(reservation,transaction,order,expected);
      if(declined){await recordFinalDecline(transaction,declined,connection);continue;}
      if(status==="completed"){
        // COMPLETED-only reconciliation guard prevents this worker initiating a new charge.
        const result=await captureExistingOrder({params:{reservationId:id},body:{orderId:order.id,eventType:"PAYMENT.CAPTURE.COMPLETED"}},reservation,connection);
        if(result.status>=400){await connection.rollback();started=false;return "review";}
        await connection.commit();started=false;return "confirmed";
      }
      if(status!=="voided"||hasProviderPaymentEvidence(order)){
        await connection.rollback();started=false;return "review";
      }
      await connection.query("UPDATE payment_transactions SET paypal_order_status=?,updated_at=CURRENT_TIMESTAMP WHERE id=?",[order.status,transaction.id]);
      transaction.paypal_order_status=order.status;
    }
    if(!canReleaseHold(reservation,transactions)){await connection.rollback();started=false;return "review";}
    const [result]=await connection.query(
      `UPDATE reservations SET reservation_status='cancelled',payment_status='unpaid',note=CONCAT_WS(' | ',NULLIF(note,''),?)
       WHERE id=? AND booking_source='online' AND payment_method='paypal'
       AND reservation_status IN ('pending','approved') AND payment_status IN ('pending','unpaid') AND paid_amount=0
       AND COALESCE(is_checked_in,0)=0 AND checked_in_at IS NULL
       AND ${holdDueSql("reservations")}`,[EXPIRATION_MARKER,id]);
    if(result.affectedRows!==1){await connection.rollback();started=false;return "unchanged";}
    await connection.commit();started=false;return "expired";
  }catch(error){
    if(started&&connection){try{await connection.rollback();}catch(_){connection.destroy();connection=null;}}
    logPayPalProviderError("expired hold", error, id);
    console.warn("REV-20 hold requires review:",id,error.code||error.name);
    return "review";
  }finally{connection?.release();activePayPalReservations.delete(id);}
}
async function sweepPaymentHolds(){
  if(holdSweepBusy)return;
  holdSweepBusy=true;
  try{
    // Round-robin cursor prevents one unresolved order starving other expired holds.
    const [rows]=await db.promise().query(
      `SELECT id FROM reservations r WHERE r.id>?
        AND r.booking_terms_accepted_at IS NOT NULL AND r.booking_terms_accepted_at<=UTC_TIMESTAMP()
        AND r.booking_source='online' AND r.payment_method='paypal' AND r.reservation_status IN ('pending','approved')
        AND r.payment_status IN ('pending','unpaid') AND r.paid_amount=0
        AND COALESCE(r.is_checked_in,0)=0 AND r.checked_in_at IS NULL
        AND ${holdDueSql("r")} ORDER BY r.id ASC LIMIT 10`,[holdSweepCursor]);
    for(const row of rows){holdSweepCursor=Number(row.id);await expireOnePaymentHold(holdSweepCursor);}
    if(rows.length<10)holdSweepCursor=0;
  }catch(error){console.warn("REV-20 hold sweep unavailable:",error.code||error.name);}
  finally{holdSweepBusy=false;}
}
exports.startPaymentHoldWorker=function(){
  if(holdSweepTimer||process.env.PAYMENT_HOLD_WORKER_ENABLED==="false")return;
  holdSweepTimer=setInterval(sweepPaymentHolds,60000);
  holdSweepTimer.unref?.();
  void sweepPaymentHolds();
};

