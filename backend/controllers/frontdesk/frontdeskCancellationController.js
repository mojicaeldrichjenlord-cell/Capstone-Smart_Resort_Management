"use strict";
const db=require("../../config/db");
const {assertCancellationPaymentSafe}=require("../../utils/reservationPaymentHold");
const REASONS=new Set(["Customer requested cancellation","Guest no-show","Emergency","Reservation error","Other"]);
exports.cancelBeforeCheckIn=async(req,res)=>{
 const id=Number(req.params.id),staff=Number(req.frontDeskUser?.id);
 const reason=typeof req.body?.reason==="string"?req.body.reason.trim():"";
 const detail=typeof req.body?.detail==="string"?req.body.detail.trim():"";
 if(!Number.isSafeInteger(id)||id<=0||!Number.isSafeInteger(staff)||staff<=0)return res.status(400).json({message:"Invalid reservation or staff session."});
 if(!REASONS.has(reason)||detail.length>300||(reason==="Other"&&!detail))return res.status(400).json({message:"Select a valid reason and explain Other cancellations."});
 let c;
 try{
  c=await db.promise().getConnection();await c.beginTransaction();
  const [rows]=await c.query("SELECT id,reservation_status,is_checked_in,checked_in_at,booking_source,payment_method,payment_status,paid_amount FROM reservations WHERE id=? FOR UPDATE",[id]);
  const r=rows[0];
  if(!r){await c.rollback();return res.status(404).json({message:"Reservation not found."});}
  if(String(r.reservation_status).toLowerCase()!=="approved"||Number(r.is_checked_in)||r.checked_in_at){await c.rollback();return res.status(409).json({message:"Only confirmed, not-yet-checked-in reservations can be cancelled."});}
  await assertCancellationPaymentSafe(r,c);
  const [[schedule]]=await c.query("SELECT MIN(check_in_date) AS first_date, SUM(CASE WHEN check_in_date IS NULL OR check_in_time IS NULL THEN 1 ELSE 0 END) AS incomplete, DATE(CONVERT_TZ(UTC_TIMESTAMP(),'+00:00','+08:00')) AS today FROM reservation_items WHERE reservation_id=?",[id]);
  if(!schedule.first_date||Number(schedule.incomplete)||String(schedule.first_date).slice(0,10)<String(schedule.today).slice(0,10)){await c.rollback();return res.status(409).json({message:"Only today's or upcoming reservations with complete schedules may be cancelled."});}
  const [[actor]]=await c.query("SELECT id,fullname FROM users WHERE id=? AND LOWER(role) IN ('frontdesk','staff') LIMIT 1",[staff]);
  if(!actor){await c.rollback();return res.status(403).json({message:"Front Desk account no longer available."});}
  const staffName=String(actor.fullname||"").trim()||"Staff #"+staff;
  const [changed]=await c.query("UPDATE reservations SET reservation_status='cancelled',explicit_cancelled_at_utc=UTC_TIMESTAMP() WHERE id=? AND reservation_status='approved' AND COALESCE(is_checked_in,0)=0 AND checked_in_at IS NULL",[id]);
  if(changed.affectedRows!==1){await c.rollback();return res.status(409).json({message:"Reservation changed. Refresh and try again."});}
  await c.query("INSERT INTO reservation_cancellation_audit (reservation_id,staff_id,staff_name,staff_role,previous_status,reason,detail,cancelled_at) VALUES (?,?,?,'frontdesk','approved',?,?,UTC_TIMESTAMP())",[id,staff,staffName,reason,detail||null]);
  await c.commit();
  return res.json({success:true,message:"Reservation cancelled. Original payment records are preserved; refunds are handled manually."});
 }catch(e){if(c)await c.rollback().catch(()=>{});if(e.status===409)return res.status(409).json({message:e.message});console.error("Front Desk cancellation failed:",e.code||e.name);return res.status(500).json({message:"Unable to cancel safely. No cancellation was committed."});}
 finally{c?.release();}
};
exports.readCancellation=async(req,res)=>{
 const id=Number(req.params.id);
 if(!Number.isSafeInteger(id)||id<=0)return res.status(400).json({message:"Invalid reservation ID."});
 try{
 const [rows]=await db.promise().query("SELECT a.staff_id,a.staff_name,a.staff_role,a.previous_status,a.reason,a.detail,DATE_FORMAT(CONVERT_TZ(a.cancelled_at,'+00:00','+08:00'),'%Y-%m-%d %H:%i:%s') AS cancelled_at_ph FROM reservation_cancellation_audit a INNER JOIN reservations r ON r.id=a.reservation_id AND r.reservation_status='cancelled' WHERE a.reservation_id=? LIMIT 1",[id]);
 return res.json({success:true,cancellation:rows[0]||null});
 }catch(e){console.error("Cancellation read failed:",e.code||e.name);return res.status(500).json({message:"Cancellation information is unavailable."});}
};