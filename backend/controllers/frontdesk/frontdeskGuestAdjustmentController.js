const db = require("../../config/db");

// Signed Front Desk staff may enter a rate for this reservation only.
function parseGuestAdjustmentRate(value) {
  if (typeof value !== "number" && typeof value !== "string") return null;
  const text = String(value).trim();
  if (!/^\d+(?:\.\d{1,2})?$/.test(text)) return null;
  const rate = Number(text);
  return Number.isFinite(rate) && rate >= 0 && rate <= 100000 ? rate : null;
}

// ============================================================
// FRONT DESK GUEST ADJUSTMENT CONTROLLER
//
// File:
// backend/controllers/frontdesk/frontdeskGuestAdjustmentController.js
//
// Purpose:
// - Preserve original booked guest count.
// - Save verified actual onsite guest count.
// - Preserve all already-paid Extra Guest Charge history.
// - Create/update only the CURRENT unpaid difference.
// - Prevent duplicate unpaid structured Extra Guest Charge rows.
// - STEP 3F-B3: if the verified actual guest count changes after
//   an entrance fee was already reviewed/collected, reopen the
//   entrance payment flag so Front Desk must recalculate the
//   entrance balance before checkout.
// ============================================================

function normalizeValue(value) {
  return String(value || "")
    .trim()
    .toLowerCase();
}

function toInteger(value, fallback = 0) {
  if (typeof value !== "number" && typeof value !== "string") return fallback;
  if (typeof value === "string" && !/^\d+$/.test(value.trim())) return fallback;
  const num = Number(value);
  return Number.isSafeInteger(num) ? num : fallback;
}

function toMoney(value) {
  const num = Number(value || 0);

  return Number.isFinite(num)
    ? Math.max(num, 0)
    : 0;
}

// ============================================================
// UPDATE GUEST ADJUSTMENT
//
// Endpoint:
// PUT /api/admin/bookings/:id/guest-adjustment
//
// Example:
// Booked guests = 6
//
// First adjustment:
// Actual = 8
// Rate = 250 (Front Desk selected)
// Target extra guest total = 500
// Paid before = 0
// Current unpaid due = 500
//
// After that ₱500 is marked PAID:
//
// Second adjustment:
// Actual = 10
// Rate = 250
// Target extra guest total = 1,000
// Previously paid = 500
// New additional amount due = 500
//
// The previous ₱500 paid row stays untouched.
// ============================================================

// Save the verified actual guest count while keeping the original booked count as history.
// Preserve already-paid extra-guest charges and recalculate only the unpaid difference.
// Reopen entrance-fee review if guest changes invalidate previously reviewed entrance amounts.
const updateGuestAdjustment = async (req, res) => {
  const connection =
    await db.promise().getConnection();

  try {
    const reservationId =
      Number(req.params.id);

    const actualGuestCount =
      toInteger(
        req.body.actual_guest_count,
        -1,
      );

    if (
      !reservationId ||
      Number.isNaN(reservationId)
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid reservation ID.",
      });
    }

    if (actualGuestCount < 1) {
      return res.status(400).json({
        success: false,
        message:
          "Actual guest count must be at least 1.",
      });
    }

    const extraGuestRate = parseGuestAdjustmentRate(req.body.extra_guest_rate);
    if (extraGuestRate === null) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid extra guest rate from ₱0 to ₱100,000, up to two decimal places.",
      });
    }

    await connection.beginTransaction();

    // --------------------------------------------------------
    // Lock reservation while the whole adjustment is processed.
    // --------------------------------------------------------
    const [reservationRows] =
      await connection.query(
        `
        SELECT
          id,
          guest_count,
          actual_guest_count,
          reservation_status,
          is_checked_in,
          entrance_fee_paid,
          entrance_fee_collected
        FROM reservations
        WHERE id = ?
        LIMIT 1
        FOR UPDATE
        `,
        [reservationId],
      );

    if (!reservationRows.length) {
      await connection.rollback();

      return res.status(404).json({
        success: false,
        message:
          "Reservation not found.",
      });
    }

    const reservation =
      reservationRows[0];

    const reservationStatus =
      normalizeValue(
        reservation.reservation_status,
      );

    if (
      [
        "cancelled",
        "rejected",
        "completed",
        "no_show",
      ].includes(reservationStatus)
    ) {
      await connection.rollback();

      return res.status(400).json({
        success: false,
        message:
          "Guest adjustment is not allowed for cancelled, rejected, completed, or No-Show reservations.",
      });
    }

    if (
      Number(
        reservation.is_checked_in || 0,
      ) !== 1
    ) {
      await connection.rollback();

      return res.status(400).json({
        success: false,
        message:
          "Guest adjustment is only available after the guest is checked in.",
      });
    }

    // FDA-02: capacity must be physically available now, not a future/expired slot.
    // The reservation lock also serializes onsite add-ons and guest adjustments.
    const [capacityRows] = await connection.query(
      `SELECT DISTINCT a.id AS accommodation_id, a.max_capacity
       FROM reservation_items ri JOIN accommodations a ON a.id=ri.accommodation_id
       WHERE ri.reservation_id=?
         AND TIMESTAMP(ri.check_in_date,ri.check_in_time) <= DATE_ADD(UTC_TIMESTAMP(),INTERVAL 8 HOUR)
         AND TIMESTAMP(ri.check_out_date,ri.check_out_time) > DATE_ADD(UTC_TIMESTAMP(),INTERVAL 8 HOUR)`,
      [reservationId],
    );
    const capacities = new Map();
    for (const row of capacityRows) {
      const id = Number(row.accommodation_id), capacity = Number(row.max_capacity);
      if (!Number.isSafeInteger(id) || id <= 0 || !Number.isSafeInteger(capacity) || capacity <= 0) {
        await connection.rollback();
        return res.status(409).json({success:false,code:"CAPACITY_UNAVAILABLE",message:"Accommodation capacity cannot be verified. Ask Front Desk to review the reservation."});
      }
      capacities.set(id,capacity);
    }
    const combinedCapacity = [...capacities.values()].reduce((sum,n)=>sum+n,0);
    if (actualGuestCount > combinedCapacity) {
      await connection.rollback();
      return res.status(409).json({success:false,code:"GUEST_CAPACITY_EXCEEDED",max_capacity:combinedCapacity,additional_capacity_required:actualGuestCount-combinedCapacity,
        message:"Current accommodation capacity is "+combinedCapacity+" pax. Add an available accommodation with enough capacity for the current schedule before adjusting guests."});
    }

    const bookedGuestCount =
      Number(
        reservation.guest_count || 0,
      );

    const previousActualGuestCount =
      reservation.actual_guest_count === null ||
      reservation.actual_guest_count === undefined
        ? null
        : Number(
            reservation.actual_guest_count,
          );

    const actualGuestCountChanged =
      previousActualGuestCount === null ||
      previousActualGuestCount !== actualGuestCount;

    const entranceFeeCollected =
      toMoney(
        reservation.entrance_fee_collected,
      );

    const extraGuestCount =
      Math.max(
        actualGuestCount -
          bookedGuestCount,
        0,
      );

    // Recompute the total on the server from the authorized rate and locked reservation.
    const targetCents = extraGuestCount * Math.round(extraGuestRate * 100);
    const targetExtraGuestTotal = targetCents / 100;
    if (!Number.isSafeInteger(targetCents) || targetExtraGuestTotal > 99999999.99) {
      await connection.rollback();
      return res.status(400).json({ success: false, message: "Extra guest charge exceeds the supported amount." });
    }

    // --------------------------------------------------------
    // Load ALL structured Extra Guest Charge rows.
    //
    // Paid rows represent historical money already collected.
    // They must never be rewritten.
    // --------------------------------------------------------
    const [chargeRows] =
      await connection.query(
        `
        SELECT
          id,
          charge_amount,
          charge_note,
          COALESCE(is_paid, 0) AS is_paid,
          paid_at
        FROM booking_charges
        WHERE booking_id = ?
          AND LOWER(TRIM(charge_name)) =
              'extra guest charge'
        ORDER BY id ASC
        FOR UPDATE
        `,
        [reservationId],
      );

    const paidChargeRows =
      chargeRows.filter(
        (charge) =>
          Number(charge.is_paid || 0) ===
          1,
      );

    const unpaidChargeRows =
      chargeRows.filter(
        (charge) =>
          Number(charge.is_paid || 0) !==
          1,
      );

    const paidExtraGuestTotal =
      paidChargeRows.reduce(
        (sum, charge) =>
          sum +
          toMoney(
            charge.charge_amount,
          ),
        0,
      );

    // --------------------------------------------------------
    // Current unpaid difference only.
    //
    // Never ask staff to collect historical paid money again.
    // --------------------------------------------------------
    const additionalAmountDue =
      Math.max(
        Math.round((targetExtraGuestTotal - paidExtraGuestTotal) * 100) / 100,
        0,
      );

    const overpaidAmount =
      Math.max(
        Math.round((paidExtraGuestTotal - targetExtraGuestTotal) * 100) / 100,
        0,
      );

    // --------------------------------------------------------
    // Save verified actual guest count.
    // Original guest_count remains unchanged.
    //
    // STEP 3F-B3:
    // If actual guest count changed, entrance fee must be
    // recalculated using that new verified count. Preserve the
    // amount already collected, but reopen entrance_fee_paid=0.
    // The Entrance Adjustment/Collection backend will decide if
    // more is due or if an overpayment exists.
    // --------------------------------------------------------
    await connection.query(
      `
      UPDATE reservations
      SET
        actual_guest_count = ?,
        entrance_fee_paid = CASE
          WHEN ? = 1 THEN 0
          ELSE entrance_fee_paid
        END
      WHERE id = ?
      `,
      [
        actualGuestCount,
        actualGuestCountChanged ? 1 : 0,
        reservationId,
      ],
    );

    const primaryUnpaidCharge =
      unpaidChargeRows[0] || null;

    const duplicateUnpaidCharges =
      unpaidChargeRows.slice(1);

    // --------------------------------------------------------
    // Keep at most ONE current unpaid structured charge.
    // --------------------------------------------------------
    if (additionalAmountDue > 0) {
      const chargeNote =
        `${extraGuestCount} total additional guest${
          extraGuestCount === 1
            ? ""
            : "s"
        } above the booked guest count of ${bookedGuestCount}. ` +
        `Current rate: ₱${extraGuestRate.toFixed(
          2,
        )} per extra guest. ` +
        `Calculated extra guest total: ₱${targetExtraGuestTotal.toFixed(
          2,
        )}. ` +
        `Previously paid Extra Guest Charges: ₱${paidExtraGuestTotal.toFixed(
          2,
        )}. ` +
        `Additional amount due now: ₱${additionalAmountDue.toFixed(
          2,
        )}.`;

      if (primaryUnpaidCharge) {
        await connection.query(
          `
          UPDATE booking_charges
          SET
            charge_amount = ?,
            charge_note = ?,
            is_paid = 0,
            paid_at = NULL
          WHERE id = ?
          `,
          [
            additionalAmountDue,
            chargeNote,
            Number(
              primaryUnpaidCharge.id,
            ),
          ],
        );
      } else {
        await connection.query(
          `
          INSERT INTO booking_charges (
            booking_id,
            charge_name,
            charge_amount,
            charge_note,
            is_paid,
            paid_at
          )
          VALUES (
            ?,
            'Extra Guest Charge',
            ?,
            ?,
            0,
            NULL
          )
          `,
          [
            reservationId,
            additionalAmountDue,
            chargeNote,
          ],
        );
      }

      // Remove only duplicate UNPAID structured rows.
      // Paid historical rows are preserved.
      for (
        const duplicateCharge
        of duplicateUnpaidCharges
      ) {
        await connection.query(
          `
          DELETE FROM booking_charges
          WHERE id = ?
            AND COALESCE(is_paid, 0) = 0
          `,
          [
            Number(
              duplicateCharge.id,
            ),
          ],
        );
      }
    } else {
      // No current amount is due.
      // Remove any stale unpaid structured Extra Guest Charge rows.
      for (
        const unpaidCharge
        of unpaidChargeRows
      ) {
        await connection.query(
          `
          DELETE FROM booking_charges
          WHERE id = ?
            AND COALESCE(is_paid, 0) = 0
          `,
          [
            Number(
              unpaidCharge.id,
            ),
          ],
        );
      }
    }

    await connection.commit();

    let message =
      "Guest adjustment saved successfully.";

    if (
      additionalAmountDue > 0 &&
      paidExtraGuestTotal > 0
    ) {
      message =
        `Guest adjustment saved. Previous paid Extra Guest Charges were preserved. ` +
        `Additional amount to collect: ₱${additionalAmountDue.toFixed(
          2,
        )}.`;
    } else if (
      additionalAmountDue > 0
    ) {
      message =
        `Guest adjustment saved. Extra Guest Charge to collect: ₱${additionalAmountDue.toFixed(
          2,
        )}.`;
    } else if (overpaidAmount > 0) {
      message =
        `Guest adjustment saved. No new Extra Guest Charge was created. ` +
        `Previously paid Extra Guest Charges exceed the current recalculated total by ₱${overpaidAmount.toFixed(
          2,
        )}; handle any refund or correction manually if needed.`;
    } else {
      message =
        "Guest adjustment saved. No additional Extra Guest Charge is required.";
    }

    if (
      actualGuestCountChanged &&
      entranceFeeCollected > 0
    ) {
      message +=
        " The actual guest count changed after an entrance payment was already collected. Reopen Entrance Adjustment and review the recalculated entrance balance before checkout.";
    }

    return res.status(200).json({
      success: true,
      message,

      booked_guest_count:
        bookedGuestCount,

      actual_guest_count:
        actualGuestCount,
      max_capacity: combinedCapacity,

      previous_actual_guest_count:
        previousActualGuestCount,

      actual_guest_count_changed:
        actualGuestCountChanged,

      entrance_fee_review_required:
        actualGuestCountChanged,

      entrance_fee_collected:
        entranceFeeCollected,

      extra_guest_count:
        extraGuestCount,

      extra_guest_rate:
        extraGuestRate,

      target_extra_guest_total:
        targetExtraGuestTotal,

      paid_extra_guest_total:
        paidExtraGuestTotal,

      additional_extra_guest_due:
        additionalAmountDue,

      overpaid_extra_guest_amount:
        overpaidAmount,
    });
  } catch (error) {
    try {
      await connection.rollback();
    } catch (rollbackError) {
      console.error(
        "frontdesk guest adjustment rollback error:",
        rollbackError,
      );
    }

    console.error(
      "frontdesk updateGuestAdjustment error:",
      error,
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to update guest adjustment.",
      error: error.message,
    });
  } finally {
    connection.release();
  }
};

module.exports = {
  updateGuestAdjustment,
};
