const db = require("../../config/db");

/* ======================================================
   GET BOOKING / RESERVATION CHARGES
====================================================== */
// Load additional charge rows associated with a booking for operational review.
// The charge name, amount, note and paid status are stored separately from base accommodation pricing.
const getBookingCharges = (req, res) => {
  const bookingId = Number(req.params.id);

  if (!bookingId) {
    return res.status(400).json({ message: "Invalid booking ID." });
  }

  const sql = `
    SELECT
      id,
      booking_id,
      charge_name,
      charge_amount,
      charge_note,
      COALESCE(is_paid, 0) AS is_paid,
      paid_at,
      created_at
    FROM booking_charges
    WHERE booking_id = ?
    ORDER BY created_at DESC, id DESC
  `;

  db.query(sql, [bookingId], (err, rows) => {
    if (err) {
      console.error("getBookingCharges error:", err);
      return res.status(500).json({ message: "Failed to load charges." });
    }

    const total = rows.reduce(
      (sum, item) => sum + Number(item.charge_amount || 0),
      0,
    );

    const unpaidTotal = rows.reduce((sum, item) => {
      return Number(item.is_paid || 0) === 1
        ? sum
        : sum + Number(item.charge_amount || 0);
    }, 0);

    return res.json({
      charges: rows,
      total,
      unpaidTotal,
      paid: rows.length > 0 && unpaidTotal <= 0,
    });
  });
};

// FDA-03B: The old generic mutation endpoints bypass the dedicated
// operational checks and can alter financial history. Keep the authenticated
// route names for stale clients, but reject all legacy writes.
const rejectLegacyChargeWrite = (_req,res) => res.status(410).json({
  success:false,
  code:"LEGACY_CHARGE_WRITE_RETIRED",
  message:"Use the Front Desk Additional Charges, Guest Adjustment, Extra Bed, or Collect Unpaid Charges module."
});
const addBookingCharge = rejectLegacyChargeWrite;
const markBookingChargesPaid = rejectLegacyChargeWrite;
const deleteBookingCharge = rejectLegacyChargeWrite;

module.exports = {
  getBookingCharges,
  addBookingCharge,
  markBookingChargesPaid,
  deleteBookingCharge,
};
