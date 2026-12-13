"use strict";
// REV-09: read dated collections independently of booking status or stay dates.
// Manual initial receipts historically live only in the reservation snapshot.
const db = require("../../config/db");
function parseDay(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const day = new Date(value + "T00:00:00Z");
  return Number.isFinite(day.getTime()) && day.toISOString().slice(0,10) === value ? day : null;
}
function money(value) {
  const n = Number(value ?? 0);
  if (!Number.isFinite(n) || n < 0) throw Error("Invalid collection aggregate.");
  return Math.round(n * 100) / 100;
}
exports.getAdminReportCollections = async (req, res) => {
  const from = parseDay(req.query.from), to = parseDay(req.query.to);
  if (!from || !to || from > to || (to-from)/86400000+1 > 366)
    return res.status(400).json({message:"Select a valid report range of 366 days or fewer."});
  // Manila midnight converted to UTC, then to the MySQL session clock used
  // when writing paid_at and other receipt timestamps.
  const start = new Date(from.getTime()-8*3600000).toISOString().slice(0,19).replace("T"," ");
  const end = new Date(to.getTime()+16*3600000).toISOString().slice(0,19).replace("T"," ");
  try {
    const [rows] = await db.promise().query(`
      WITH bounds AS (
        SELECT TIMESTAMPADD(SECOND,TIMESTAMPDIFF(SECOND,UTC_TIMESTAMP(),NOW()),CAST(? AS DATETIME)) AS start_at,
               TIMESTAMPADD(SECOND,TIMESTAMPDIFF(SECOND,UTC_TIMESTAMP(),NOW()),CAST(? AS DATETIME)) AS end_at
      ), ledger AS (
        SELECT p.reservation_id, SUM(p.amount) AS lifetime_paid,
          SUM(CASE WHEN p.paid_at >= b.start_at AND p.paid_at < b.end_at THEN p.amount ELSE 0 END) AS dated_paid
        FROM payment_transactions p CROSS JOIN bounds b
        WHERE p.status = 'paid' AND p.currency = 'PHP' AND p.amount > 0
          AND p.payment_purpose IN ('reservation_payment','accommodation_balance')
        GROUP BY p.reservation_id
      ), amounts AS (
        SELECT r.id AS booking_id,
          COALESCE(l.dated_paid,0) AS dated_payment_amount,
          CASE WHEN r.booking_source = 'manual' AND LOWER(COALESCE(r.payment_method,'')) IN ('cash','gcash','maya','paymaya','walk_in')
            AND r.created_at >= b.start_at AND r.created_at < b.end_at
            AND r.payment_status IN ('paid','partially_paid')
            THEN GREATEST(COALESCE(r.paid_amount,0)-COALESCE(l.lifetime_paid,0),0)
            ELSE 0 END AS legacy_manual_amount,
          CASE WHEN r.checked_in_at >= b.start_at AND r.checked_in_at < b.end_at
            THEN COALESCE(r.entrance_fee_collected,0) ELSE 0 END AS entrance_amount,
          CASE WHEN r.extra_bed_paid = 1 AND r.extra_bed_paid_at >= b.start_at AND r.extra_bed_paid_at < b.end_at
            THEN COALESCE(r.extra_bed_fee,0) ELSE 0 END AS legacy_bed_amount
        FROM reservations r CROSS JOIN bounds b LEFT JOIN ledger l ON l.reservation_id = r.id
      )
      SELECT x.*, a.name AS room_name, c.name AS category
      FROM amounts x
      LEFT JOIN reservation_items ri ON ri.id = (SELECT MIN(i.id) FROM reservation_items i WHERE i.reservation_id = x.booking_id)
      LEFT JOIN accommodations a ON a.id = ri.accommodation_id
      LEFT JOIN accommodation_categories c ON c.id = a.category_id
      WHERE x.dated_payment_amount > 0 OR x.legacy_manual_amount > 0 OR x.entrance_amount > 0 OR x.legacy_bed_amount > 0
      ORDER BY x.booking_id
    `, [start,end]);
    const collections = rows.map(row => {
      const dated = money(row.dated_payment_amount), manual = money(row.legacy_manual_amount);
      const entrance = money(row.entrance_amount), bed = money(row.legacy_bed_amount);
      return {id:Number(row.booking_id),room_name:String(row.room_name||""),category:String(row.category||""),
        dated_payment_amount:dated,legacy_manual_amount:manual,entrance_amount:entrance,legacy_bed_amount:bed,
        collection_amount:money(dated+manual+entrance+bed)};
    });
    return res.json({success:true,collections});
  } catch (error) {
    console.error("Admin collection report failed:",error.code||error.name);
    return res.status(500).json({message:"Unable to verify booking collections."});
  }
};
