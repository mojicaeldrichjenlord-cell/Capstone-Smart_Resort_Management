// Read-only, Admin-only report on charges marked paid within selected dates.
// Separate from reservations.paid_amount, which is a cumulative snapshot.
"use strict";
const db = require("../../config/db");

// Prevent invalid dates and unbounded reporting queries.
function parseDay(input) {
  if (typeof input !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(input)) return null;
  const day = new Date(input + "T00:00:00.000Z");
  return Number.isFinite(day.getTime()) && day.toISOString().slice(0, 10) === input
    ? day : null;
}

function checkedAmount(value){
  const amount=Number(value);
  if(value==null||!Number.isFinite(amount)||amount<0)throw Error("Invalid paid charge aggregate.");
  return Math.round(amount*100)/100;
}

exports.getAdminReportPaidCharges = async (req, res) => {
  const from = parseDay(req.query.from);
  const to = parseDay(req.query.to);
  if (!from || !to || from > to) {
    return res.status(400).json({
      message: "Provide valid chronological from and to dates (YYYY-MM-DD).",
    });
  }
  if ((to - from) / 86400000 + 1 > 366) {
    return res.status(400).json({ message: "Report range must be 366 days or less." });
  }
  // Same Asia/Manila day boundaries and MySQL session clock as collections.
  const start = new Date(from.getTime()-8*3600000).toISOString().slice(0,19).replace("T"," ");
  const endExclusive = new Date(to.getTime()+16*3600000).toISOString().slice(0,19).replace("T"," ");
  const sessionBound = "TIMESTAMPADD(SECOND,TIMESTAMPDIFF(SECOND,UTC_TIMESTAMP(),NOW()),CAST(? AS DATETIME))";
  try {
    // Charge payment date, not reservation creation date, determines the range.
    // Group records without exposing guest PII or charge notes.
    const [rows] = await db.promise().query(
      "SELECT booking_id, LOWER(TRIM(charge_name)) AS charge_name, " +
      "COALESCE(SUM(charge_amount),0) AS amount " +
      "FROM booking_charges WHERE COALESCE(is_paid,0) = 1 " +
      "AND paid_at >= " + sessionBound + " AND paid_at < " + sessionBound + " " +
      "GROUP BY booking_id, LOWER(TRIM(charge_name)) ORDER BY booking_id",
      [start, endExclusive],
    );
    // Entrance-fee overpayment history is separate from onsite charges.
    // 'refund' means value returned; 'correction' voids an erroneous receipt.
    // These events are dated independently of the original reservation.
    const [reconciliationRows] = await db.promise().query(
      "SELECT LOWER(TRIM(reconciliation_type)) AS reconciliation_type, " +
      "COALESCE(SUM(amount),0) AS amount " +
      "FROM entrance_fee_reconciliations " +
      "WHERE LOWER(TRIM(reconciliation_type)) IN ('refund','correction') " +
      "AND created_at >= " + sessionBound + " AND created_at < " + sessionBound + " " +
      "GROUP BY LOWER(TRIM(reconciliation_type))",
      [start, endExclusive],
    );
    const entranceReconciliations = { refunds: 0, corrections: 0 };
    for (const row of reconciliationRows) {
      const kind = String(row.reconciliation_type || "").toLowerCase();
      const amount = Number(row.amount);
      if (!Number.isFinite(amount) || amount < 0) {
        throw new Error("Invalid entrance reconciliation aggregate.");
      }
      if (kind === "refund") entranceReconciliations.refunds += amount;
      if (kind === "correction") entranceReconciliations.corrections += amount;
    }
    return res.json({
      success: true,
      entrance_reconciliations: entranceReconciliations,
      charges: rows.map(row => ({
        booking_id: Number(row.booking_id),
        charge_name: String(row.charge_name || ""),
        amount: checkedAmount(row.amount),
      })),
    });
  } catch (error) {
    console.error("getAdminReportPaidCharges failed:", error.message);
    return res.status(500).json({ message: "Unable to load paid onsite charges." });
  }
};
