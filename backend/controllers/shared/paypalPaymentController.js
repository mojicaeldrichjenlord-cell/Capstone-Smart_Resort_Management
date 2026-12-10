// ============================================================
// SMART RESORT BOOKING SYSTEM
// Phase 2 - PayPal Sandbox Payment Controller
// Target file: backend/controllers/shared/paypalPaymentController.js
//
// PHASE 2 scope:
// - Expose the public PayPal Client ID to the frontend.
// - Create/reuse a PayPal Sandbox Order for an EXISTING reservation.
// - Customer-account online reservations: PayPal 50% accommodation downpayment.
// - Front Desk Facebook/Messenger PayPal: 50% or full accommodation payment,
//   based on the reservation intent saved by bookingController.
// - Front Desk Walk-in PayPal: full accommodation payment.
// - The backend, not the browser, determines the official amount.
// - Capture only after PayPal reports APPROVED/COMPLETED.
// - Walk-in PayPal is checked in only AFTER successful capture.
// - Entrance fee and later onsite/additional charges remain outside this
//   initial-reservation PayPal controller.
// - Front Desk remaining-balance PayPal collection will use a separate
//   collection flow so initial-reservation logic stays auditable.
// ============================================================

const db = require("../../config/db");

const {
  createPayPalOrder,
  capturePayPalOrder,
  getPayPalOrder,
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
    Number(reservation?.user_id || 0) ===
    PAYPAL_DEMO_USER_ID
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
        entrance_fee_collected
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
    // Only accept the intent in the server-generated note header, never in customer free text.
    const full = /^Entrance Type: (?:Beach Only|Pool & Beach) \| Free Entrance Included: \d+ pax \| Chargeable Entrance Guests: \d+ \| Discount reminder: Senior\/PWD\/Kids discount will be verified at the front desk\. \| Online Payment Method: PayPal \| Online Payment Intent: full \|/i.test(String(reservation.note || ""));
    if (full) return {
      flow: "customer_online_full", label: "Customer Online - Full Payment", amount: accommodationTotal,
      description: `Full accommodation payment for ${reservation.reservation_code}`,
      paymentStatusAfterCapture: "paid", reservationStatusAfterCapture: "approved",
      paidAmountAfterCapture: accommodationTotal, remainingBalanceAfterCapture: 0, shouldCheckInAfterCapture: false,
    };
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
  } catch (_) {
    throw paymentConflict("Previous PayPal order could not be verified. Do not pay again until its status is confirmed.");
  }
  const paypalStatus = normalizeStatus(paypalOrder?.status);
  if (paypalOrder?.id !== transaction.paypal_order_id) {
    throw paymentConflict("Previous PayPal order identity could not be verified.");
  }
  if (paypalStatus === "voided") {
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
function paymentConflict(message) {
  const error = new Error(message);
  error.status = 409;
  return error;
}
function reply(status, body) { return {status, body}; }
function lockedPaymentOperation(operation) {
  return async (req, res) => {
    const id = Number(req.params.reservationId);
    if (!Number.isSafeInteger(id) || id <= 0) return res.status(400).json({success:false,message:"Invalid reservation ID."});
    if (activePayPalReservations.has(id) || activePayPalReservations.size >= 3) {
      return res.status(409).json({success:false,message:"A payment operation is already processing or checkout is busy. Review the existing payment before trying again."});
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
      console.error("PayPal reservation operation failed:", error.message);
      const status = Number(error.status);
      return res.status(Number.isInteger(status) && status >= 400 && status <= 599 ? status : 503).json({
        success:false,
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
       AND LOWER(COALESCE(paypal_order_status, '')) <> 'voided'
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

    const paymentPlan =
      validateReservationForPayPalOrder(reservation);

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
      return reply(200, {
        success: true,
        reused: true,
        reservationId,
        reservationCode: reservation.reservation_code,
        transactionId: reusableOrder.transactionId,
        orderId: reusableOrder.paypalOrder.id,
        orderStatus: reusableOrder.paypalOrder.status,
        amount: officialPaymentAmount.toFixed(2),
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
      reservationId,
      reservationCode: reservation.reservation_code,
      transactionId,
      orderId: paypalOrder.id,
      orderStatus: paypalOrder.status,
      amount: officialPaymentAmount.toFixed(2),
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
            paid_at = COALESCE(paid_at, CURRENT_TIMESTAMP),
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
          SET note = CASE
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
exports.captureOrderForReservation = lockedPaymentOperation(async (req, reservation, connection) => {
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
      ["customer_online_downpayment", "customer_online_full"].includes(result.paymentFlow)
        ? "PayPal payment captured successfully. Reservation is confirmed."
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
});
