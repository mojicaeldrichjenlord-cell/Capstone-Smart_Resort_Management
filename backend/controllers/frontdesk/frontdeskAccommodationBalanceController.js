const db = require("../../config/db");

// ============================================================
// PHASE 2 - STEP 2.11B
// FRONT DESK — ACCOMMODATION BALANCE COLLECTION
//
// Scope:
// - Accommodation balance only.
// - FDA-FIX-01: all onsite accommodation balances are cash only.
// - Historical wallet/PayPal transactions are retained; no new wallet balance collection.
// - Browser never sends the amount to collect.
// - Backend recalculates accommodation_total - paid_amount.
// - required_downpayment remains historical.
// - Entrance Fee and booking_charges remain separate.
// - Every new balance collection is written to payment_transactions
//   with payment_purpose = 'accommodation_balance'.
// ============================================================

const MONEY_EPSILON = 0.005;
const PAYPAL_CURRENCY = "PHP";
const PAYMENT_PURPOSE = "accommodation_balance";

function normalize(value) {
  return String(value || "").trim();
}

function normalizeLower(value) {
  return normalize(value).toLowerCase();
}

function toMoney(value) {
  const amount = Number(value || 0);

  if (!Number.isFinite(amount)) {
    return 0;
  }

  return Math.round((Math.max(amount, 0) + Number.EPSILON) * 100) / 100;
}

function sameMoney(left, right) {
  return Math.abs(toMoney(left) - toMoney(right)) <= MONEY_EPSILON;
}

async function getReservation(connection, reservationId, lock = false) {
  const lockSql = lock ? "FOR UPDATE" : "";

  const [rows] = await connection.query(
    `
    SELECT
      id,
      reservation_code,
      reservation_status,
      payment_status,
      payment_method,
      COALESCE(is_checked_in, 0) AS is_checked_in,
      COALESCE(accommodation_total, 0) AS accommodation_total,
      COALESCE(required_downpayment, 0) AS required_downpayment,
      COALESCE(paid_amount, 0) AS paid_amount,
      COALESCE(remaining_balance, 0) AS remaining_balance
    FROM reservations
    WHERE id = ?
    LIMIT 1
    ${lockSql}
    `,
    [reservationId],
  );

  return rows[0] || null;
}

function validateOperationalReservation(reservation) {
  const status = normalizeLower(reservation?.reservation_status);

  if (!reservation) {
    return "Reservation not found.";
  }

  if (["cancelled", "rejected", "completed"].includes(status)) {
    return "Accommodation balance cannot be collected for cancelled, rejected, or completed reservations.";
  }

  if (status !== "approved") {
    return "Only approved reservations can receive onsite accommodation balance collection.";
  }

  if (Number(reservation.is_checked_in || 0) !== 1) {
    return "Accommodation balance can only be collected after the guest is checked in.";
  }

  return null;
}

// Recalculate the remaining accommodation amount from total minus paid amount.
// Also flag a mismatch with the stored snapshot and any overpayment for staff review.
function buildBalanceSummary(reservation) {
  const accommodationTotal = toMoney(reservation.accommodation_total);
  const paidAmount = toMoney(reservation.paid_amount);
  const storedRemainingBalance = toMoney(reservation.remaining_balance);

  const calculatedRemainingBalance = toMoney(
    Math.max(accommodationTotal - paidAmount, 0),
  );

  const overpaidAmount = toMoney(
    Math.max(paidAmount - accommodationTotal, 0),
  );

  const balanceMismatch =
    Math.abs(storedRemainingBalance - calculatedRemainingBalance) >
    MONEY_EPSILON;

  return {
    reservation_id: Number(reservation.id),
    reservation_code: reservation.reservation_code,
    reservation_status: reservation.reservation_status,
    payment_status: reservation.payment_status,
    payment_method: reservation.payment_method,
    is_checked_in: Number(reservation.is_checked_in || 0),
    accommodation_total: accommodationTotal,
    required_downpayment: toMoney(reservation.required_downpayment),
    paid_amount: paidAmount,
    stored_remaining_balance: storedRemainingBalance,
    remaining_balance: calculatedRemainingBalance,
    overpaid_amount: overpaidAmount,
    balance_mismatch: balanceMismatch,
    settled:
      calculatedRemainingBalance <= MONEY_EPSILON &&
      overpaidAmount <= MONEY_EPSILON,
    payment_methods: ["cash"],
    collection_scope: {
      accommodation_balance_only: true,
      entrance_fee_included: false,
      booking_charges_included: false,
    },
    note:
      "This workflow collects accommodation balance only. Entrance Fee and onsite booking charges remain separate.",
  };
}

// Prevent another balance collection when the reservation is overpaid or already settled.
// This avoids recording unnecessary or duplicate financial transactions.
function validateBalanceCanBeCollected(summary) {
  if (summary.overpaid_amount > MONEY_EPSILON) {
    const error = new Error(
      "Paid accommodation amount is already above the accommodation total. Review the reservation before collecting more.",
    );
    error.status = 409;
    throw error;
  }

  if (summary.remaining_balance <= MONEY_EPSILON) {
    const error = new Error(
      "Accommodation balance is already fully settled.",
    );
    error.status = 409;
    error.alreadySettled = true;
    throw error;
  }
}

function normalizeManualPaymentMethod(value) {
  if (typeof value !== "string") return "";
  const method = normalizeLower(value);

  if (method === "cash") {
    return method;
  }

  return "";
}

function normalizeReferenceNumber(value) {
  return normalize(value).replace(/\s+/g, "");
}

async function insertManualBalanceTransaction(
  connection,
  {
    reservationId,
    paymentMethod,
    referenceNumber,
    amount,
  },
) {
  const [result] = await connection.query(
    `
    INSERT INTO payment_transactions (
      reservation_id,
      provider,
      reference_number,
      amount,
      currency,
      payment_method,
      payment_purpose,
      status,
      paid_at
    )
    VALUES (?, 'frontdesk', ?, ?, ?, ?, ?, 'paid', CURRENT_TIMESTAMP)
    `,
    [
      reservationId,
      referenceNumber || null,
      amount,
      PAYPAL_CURRENCY,
      paymentMethod,
      PAYMENT_PURPOSE,
    ],
  );

  return result.insertId;
}

// ============================================================
// GET /api/admin/bookings/:id/accommodation-balance
// ============================================================
// Read-only summary used by Front Desk to review the amount still due.
// The backend calculates this from stored reservation totals, not a browser-submitted price.
exports.getAccommodationBalanceSummary = async (req, res) => {
  const reservationId = Number(req.params.id);

  if (!Number.isSafeInteger(reservationId) || reservationId <= 0) {
    return res.status(400).json({
      success: false,
      message: "A valid reservation ID is required.",
    });
  }

  const connection = await db.promise().getConnection();

  try {
    const reservation = await getReservation(
      connection,
      reservationId,
      false,
    );

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: "Reservation not found.",
      });
    }

    const operationalError = validateOperationalReservation(reservation);

    if (operationalError) {
      return res.status(400).json({
        success: false,
        message: operationalError,
      });
    }

    return res.status(200).json({
      success: true,
      ...buildBalanceSummary(reservation),
    });
  } catch (error) {
    console.error("getAccommodationBalanceSummary error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to load accommodation balance.",
      error: error.message,
    });
  } finally {
    connection.release();
  }
};

// ============================================================
// PUT /api/admin/bookings/:id/accommodation-balance/collect
//
// Manual Front Desk collection only:
// Cash only; all wallet/PayPal balance methods are retired.
// ============================================================
// Record a staff-confirmed cash accommodation balance payment only.
exports.collectAccommodationBalance = async (req, res) => {
  const reservationId = Number(req.params.id);
  const paymentMethod = normalizeManualPaymentMethod(
    req.body?.payment_method,
  );
  const referenceNumber = null;
  const staffId = Number(req.frontDeskUser?.id);

  if (!Number.isSafeInteger(reservationId) || reservationId <= 0) {
    return res.status(400).json({
      success: false,
      message: "A valid reservation ID is required.",
    });
  }

  if (!paymentMethod) {
    return res.status(400).json({
      success: false,
      message:
        "Remaining accommodation balances must be paid in cash at the Front Desk.",
    });
  }

  if (!Number.isSafeInteger(staffId) || staffId <= 0) {
    return res.status(401).json({success:false,message:"A verified Front Desk session is required."});
  }
  if (req.body?.confirmed !== true) {
    return res.status(400).json({success:false,message:"Confirm that the actual cash payment was received."});
  }

  const connection = await db.promise().getConnection();

  try {
    await connection.beginTransaction();

    const reservation = await getReservation(
      connection,
      reservationId,
      true,
    );

    if (!reservation) {
      await connection.rollback();

      return res.status(404).json({
        success: false,
        message: "Reservation not found.",
      });
    }

    const operationalError = validateOperationalReservation(reservation);

    if (operationalError) {
      await connection.rollback();

      return res.status(400).json({
        success: false,
        message: operationalError,
      });
    }

    const before = buildBalanceSummary(reservation);

    if (before.overpaid_amount > MONEY_EPSILON) {
      await connection.rollback();

      return res.status(409).json({
        success: false,
        message:
          "Paid accommodation amount is already above the accommodation total. Review the reservation before collecting more.",
        ...before,
      });
    }

    if (before.balance_mismatch) {
      await connection.rollback();
      return res.status(409).json({ ...before, success:false,
        code:"ACCOMMODATION_BALANCE_REVIEW",
        message:"Stored balance does not match the calculated balance. Review payment records before collecting cash."
      });
    }

    // Check for unresolved legacy PayPal balance transactions before any collection/settlement write.
    const [legacyOrders] = await connection.query(
      "SELECT id FROM payment_transactions WHERE reservation_id = ? AND payment_purpose = 'accommodation_balance' AND provider = 'paypal' AND COALESCE(status, '') <> 'paid' AND NOT (LOWER(COALESCE(paypal_order_status, '')) = 'voided' AND NULLIF(TRIM(paypal_order_id), '') IS NOT NULL AND NULLIF(TRIM(paypal_capture_id), '') IS NULL AND NULLIF(TRIM(paypal_capture_status), '') IS NULL AND paid_at IS NULL) LIMIT 1 FOR UPDATE",
      [reservationId],
    );
    if (legacyOrders.length) {
      await connection.rollback();
      return res.status(409).json({success:false,code:"LEGACY_BALANCE_PAYMENT_REVIEW",message:"A previous PayPal balance attempt requires reconciliation before collecting cash. Ask the Admin to review the transaction."});
    }

    // Duplicate-safe: do not create a second transaction if already settled.
    if (before.remaining_balance <= MONEY_EPSILON) {
      if (normalizeLower(reservation.payment_status) !== "paid") {
        await connection.rollback();
        return res.status(409).json({ ...before, success:false, code:"ACCOMMODATION_BALANCE_REVIEW",
          message:"Balance is zero but payment status is not Paid. Review payment records first." });
      }
      await connection.commit();

      return res.status(200).json({
        success: true,
        message: "Accommodation balance is already fully settled.",
        collected_amount: 0,
        duplicate_collection_prevented: true,
        ...before,
        paid_amount: before.accommodation_total,
        remaining_balance: 0,
        payment_status: "paid",
        settled: true,
      });
    }

    const collectedAmount = before.remaining_balance;
    const newPaidAmount = before.accommodation_total;

    const transactionId = await insertManualBalanceTransaction(
      connection,
      {
        reservationId,
        paymentMethod,
        referenceNumber,
        amount: collectedAmount,
      },
    );

    await connection.query(
      `
      UPDATE reservations
      SET
        paid_amount = ?,
        remaining_balance = 0,
        payment_status = 'paid'
      WHERE id = ?
      `,
      [newPaidAmount, reservationId],
    );

    await connection.commit();

    return res.status(200).json({
      success: true,
      message: `Collected ₱${collectedAmount.toFixed(2)} accommodation balance via ${paymentMethod.toUpperCase()} successfully.`,
      reservation_id: reservationId,
      reservation_code: reservation.reservation_code,
      transaction_id: transactionId,
      payment_method: paymentMethod,
      payment_purpose: PAYMENT_PURPOSE,
      collected_amount: collectedAmount,
      accommodation_total: before.accommodation_total,
      required_downpayment: before.required_downpayment,
      previous_paid_amount: before.paid_amount,
      paid_amount: newPaidAmount,
      remaining_balance: 0,
      payment_status: "paid",
      duplicate_collection_prevented: false,
      settled: true,
      collection_scope: before.collection_scope,
    });
  } catch (error) {
    try {
      await connection.rollback();
    } catch {}

    console.error("collectAccommodationBalance error:", error);

    return res.status(error.status || 500).json({
      success: false,
      message:
        error.message || "Failed to collect accommodation balance.",
      error: error.message,
    });
  } finally {
    connection.release();
  }
};

// FDA-FIX-01: Keep old endpoint names so stale clients receive an explicit policy error.
// Never create or capture a new onsite PayPal payment. Existing transactions are unchanged.
function rejectNonCashBalance(req,res) {
  return res.status(410).json({success:false,code:"ACCOMMODATION_BALANCE_CASH_ONLY",message:"Remaining accommodation balances must be paid in cash at the Front Desk."});
}
exports.createAccommodationBalancePayPalOrder = rejectNonCashBalance;
exports.captureAccommodationBalancePayPalOrder = rejectNonCashBalance;
