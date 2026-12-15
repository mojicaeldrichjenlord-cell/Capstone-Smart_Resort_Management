"use strict";
// REV-09: read dated collections independently of booking status or stay dates.
// Manual initial receipts historically live only in the reservation snapshot.
const db = require("../../config/db");
const {applyDemoAdjustments}=require("../../utils/demoReporting");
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
  const mode=req.query.mode||"actual";
  if(!["actual","demo"].includes(mode))return res.status(400).json({message:"Invalid reporting mode."});
  const demoAccountId=Number(process.env.PAYPAL_DEMO_USER_ID||0);
  if(mode==="demo"&&(!Number.isSafeInteger(demoAccountId)||demoAccountId<=0))return res.status(400).json({message:"Demo reporting requires the configured testing account."});
  if (!from || !to || from > to || (to-from)/86400000+1 > 366)
    return res.status(400).json({message:"Select a valid report range of 366 days or fewer."});
  // Manila midnight converted to UTC, then to the MySQL session clock used
  // when writing paid_at and other receipt timestamps.
  const start = new Date(from.getTime()-8*3600000).toISOString().slice(0,19).replace("T"," ");
  const end = new Date(to.getTime()+16*3600000).toISOString().slice(0,19).replace("T"," ");
  let connection;
  try {
    // The two demo reads must see the same committed snapshot, even if a
    // refund completes or a PayPal capture settles while the report loads.
    if(mode==="demo"){
      connection=await db.promise().getConnection();
      await connection.query("SET TRANSACTION ISOLATION LEVEL REPEATABLE READ");
      await connection.query("START TRANSACTION WITH CONSISTENT SNAPSHOT, READ ONLY");
    }
    const reader=connection||db.promise();
    const [rows] = await reader.query(`
      WITH utc_bounds AS (
        SELECT CAST(? AS DATETIME) AS start_utc, CAST(? AS DATETIME) AS end_utc
      ), bounds AS (
        SELECT start_utc,end_utc,
               TIMESTAMPADD(SECOND,TIMESTAMPDIFF(SECOND,UTC_TIMESTAMP(),NOW()),start_utc) AS start_at,
               TIMESTAMPADD(SECOND,TIMESTAMPDIFF(SECOND,UTC_TIMESTAMP(),NOW()),end_utc) AS end_at
        FROM utc_bounds
      ), ledger AS (
        SELECT p.reservation_id, SUM(p.amount) AS lifetime_paid,
          SUM(CASE WHEN p.paid_at >= b.start_at AND p.paid_at < b.end_at THEN p.amount ELSE 0 END) AS dated_paid
        FROM payment_transactions p CROSS JOIN bounds b
        WHERE p.status = 'paid' AND p.currency = 'PHP' AND p.amount > 0
          AND p.payment_purpose IN ('reservation_payment','accommodation_balance')
          AND (COALESCE(LOWER(p.provider),'') <> 'paypal' OR (
            p.paypal_capture_status='COMPLETED' AND NULLIF(TRIM(p.paypal_capture_id),'') IS NOT NULL
            AND p.paid_at IS NOT NULL))
        GROUP BY p.reservation_id
      ), refunds AS (
        SELECT f.reservation_id,
          SUM(CASE WHEN f.status='refunded' AND f.refunded_at_utc >= b.start_utc AND f.refunded_at_utc < b.end_utc THEN f.amount ELSE 0 END) AS completed_refund_amount,
          SUM(CASE WHEN f.status='pending' THEN f.amount ELSE 0 END) AS pending_refund_amount
        FROM reservation_refunds f CROSS JOIN bounds b
        GROUP BY f.reservation_id
      ), amounts AS (
        SELECT r.id AS booking_id,
          COALESCE(l.dated_paid,0) AS dated_payment_amount,
          COALESCE(f.completed_refund_amount,0) AS completed_refund_amount,
          COALESCE(f.pending_refund_amount,0) AS pending_refund_amount,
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
        LEFT JOIN refunds f ON f.reservation_id = r.id
      )
      SELECT x.*, a.name AS room_name, c.name AS category
      FROM amounts x
      LEFT JOIN reservation_items ri ON ri.id = (SELECT MIN(i.id) FROM reservation_items i WHERE i.reservation_id = x.booking_id)
      LEFT JOIN accommodations a ON a.id = ri.accommodation_id
      LEFT JOIN accommodation_categories c ON c.id = a.category_id
      WHERE x.dated_payment_amount > 0 OR x.legacy_manual_amount > 0 OR x.entrance_amount > 0 OR x.legacy_bed_amount > 0
         OR x.completed_refund_amount > 0 OR x.pending_refund_amount > 0
      ORDER BY x.booking_id
    `, [start,end]);
    const collections = rows.map(row => {
      const dated = money(row.dated_payment_amount), manual = money(row.legacy_manual_amount);
      const entrance = money(row.entrance_amount), bed = money(row.legacy_bed_amount);
      const gross=money(dated+manual+entrance+bed), refunded=money(row.completed_refund_amount);
      return {id:Number(row.booking_id),room_name:String(row.room_name||""),category:String(row.category||""),
        dated_payment_amount:dated,legacy_manual_amount:manual,entrance_amount:entrance,legacy_bed_amount:bed,
        gross_collection_amount:gross,completed_refund_amount:refunded,
        pending_refund_amount:money(row.pending_refund_amount),
        collection_amount:(Math.round(gross*100)-Math.round(refunded*100))/100};
    });
    if(mode==="demo"){
      const [demoRows]=await reader.query(`
        WITH bounds AS (SELECT CAST(? AS DATETIME) AS start_utc,CAST(? AS DATETIME) AS end_utc),
        captures AS (
          SELECT reservation_id,COUNT(*) AS capture_count,MAX(id) AS capture_id
          FROM payment_transactions
          WHERE provider='paypal' AND payment_purpose='reservation_payment' AND status='paid' AND currency='PHP'
          AND paypal_capture_status='COMPLETED' AND NULLIF(TRIM(paypal_capture_id),'') IS NOT NULL AND paid_at IS NOT NULL
          GROUP BY reservation_id HAVING COUNT(*)=1
        )
        SELECT r.id AS booking_id,r.user_id,r.booking_source,r.note,r.required_downpayment,k.capture_count,
          p.amount AS actual_capture,
          (p.paid_at>=TIMESTAMPADD(SECOND,TIMESTAMPDIFF(SECOND,UTC_TIMESTAMP(),NOW()),b.start_utc)
           AND p.paid_at<TIMESTAMPADD(SECOND,TIMESTAMPDIFF(SECOND,UTC_TIMESTAMP(),NOW()),b.end_utc)) AS capture_in_range,
          f.amount AS linked_refund_amount,f.status AS refund_status,
          (f.status='refunded' AND f.refunded_at_utc>=b.start_utc AND f.refunded_at_utc<b.end_utc) AS refund_in_range
        FROM reservations r JOIN captures k ON k.reservation_id=r.id
        JOIN payment_transactions p ON p.id=k.capture_id
        LEFT JOIN reservation_refunds f ON f.reservation_id=r.id AND f.payment_transaction_id=p.id
        CROSS JOIN bounds b
        WHERE r.booking_source='online' AND r.user_id=? AND r.note LIKE '%[PAYPAL DEMO]%'
      `,[start,end,demoAccountId]);
      applyDemoAdjustments(collections,demoRows,demoAccountId);
      await connection.commit();
    }
    const sum=key=>collections.reduce((total,row)=>total+Math.round(row[key]*100),0)/100;
    return res.json({success:true,reporting_mode:mode,collections,summary:{
      gross_collections:sum("gross_collection_amount"), completed_refunds:sum("completed_refund_amount"),
      pending_refunds_all_dates:sum("pending_refund_amount"), net_collections:sum("collection_amount")
    }});
  } catch (error) {
    if(connection)await connection.rollback().catch(()=>{});
    console.error("Admin collection report failed:",error.code||error.name);
    return res.status(error.code==="ER_NO_SUCH_TABLE"?503:500).json({message:"Unable to verify booking collections and refunds."});
  } finally { connection?.release(); }
};
