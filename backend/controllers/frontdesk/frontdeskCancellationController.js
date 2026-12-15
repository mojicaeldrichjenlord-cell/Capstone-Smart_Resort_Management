"use strict";
const db=require("../../config/db");
const {cancellationSecondsSql}=require("../../utils/customerCancellationWindow");
const {createStaffRefund}=require("../../utils/reservationRefunds");
const REASONS=new Set(["Guest no-show","Emergency","Reservation error","Customer Request","Other"]);
// One audited operational action with reason-based refund eligibility.
exports.cancelBeforeCheckIn=async(req,res)=>{
 const id=Number(req.params.id),staff=Number(req.frontDeskUser?.id||req.adminUser?.id);
 const role=req.adminUser?"admin":"frontdesk";
 const reason=typeof req.body?.reason==="string"?req.body.reason.trim():"";
 const detail=typeof req.body?.detail==="string"?req.body.detail.trim():"";
 if(!Number.isSafeInteger(id)||id<=0||!Number.isSafeInteger(staff)||staff<=0)return res.status(400).json({message:"Invalid reservation or staff session."});
 if(!REASONS.has(reason)||detail.length>300||(reason==="Other"&&!detail)||req.body?.confirmed!==true)return res.status(400).json({message:"Select a valid operational reason, confirm the cancellation, and explain Other cancellations."});
 let c;
 try{
  c=await db.promise().getConnection();await c.beginTransaction();
  const [rows]=await c.query("SELECT id,reservation_status,is_checked_in,checked_in_at,user_id,booking_source,payment_method,payment_status,paid_amount,required_downpayment,note,("+cancellationSecondsSql("reservations")+") AS cancellation_seconds_remaining FROM reservations WHERE id=? FOR UPDATE",[id]);
  const r=rows[0];
  const reject=async(code,message)=>{await c.rollback();return res.status(code).json({message});};
  if(!r)return await reject(404,"Reservation not found.");
  const previous=String(r.reservation_status).toLowerCase();
  if(!["approved","pending"].includes(previous)||Number(r.is_checked_in)||r.checked_in_at)return await reject(409,"Only active reservations that were never checked in can be cancelled.");
  if(previous==="pending"){
   const [orders]=await c.query("SELECT id FROM payment_transactions WHERE reservation_id=? AND provider='paypal' AND (LOWER(COALESCE(paypal_order_status,'')) <> 'voided' OR paypal_capture_id IS NOT NULL OR paypal_capture_status IS NOT NULL OR paid_at IS NOT NULL OR LOWER(COALESCE(status,'')) NOT IN ('pending','unpaid','failed','cancelled','rejected') OR COALESCE(paypal_order_id,'')='') LIMIT 1 FOR UPDATE",[id]);
   if(orders.length){
    // Same reservation transaction as cancellation. Never initiate a charge.
    const result=await require("../shared/paypalPaymentController").reconcileForStaffCancellation(id,c);
    if(result==="confirmed"){
     await c.commit();
     return res.status(409).json({code:"PAYPAL_PAYMENT_RECONCILED",message:"PayPal payment was verified and recorded. No cancellation has occurred. Refresh and confirm the cancellation again if needed; any refund is handled separately."});
    }
    if(result!=="safe")return await reject(409,"Pending PayPal payment needs reconciliation before cancellation. The accommodation remains reserved for safety. Check the original PayPal order or contact the Administrator; do not accept another payment until resolved.");
   }
  }
  const [[schedule]]=await c.query("SELECT MIN(DATE_FORMAT(TIMESTAMP(check_in_date,check_in_time),'%Y-%m-%d %H:%i:%s')) AS first_checkin, SUM(CASE WHEN check_in_date IS NULL OR check_in_time IS NULL THEN 1 ELSE 0 END) AS incomplete, DATE_FORMAT(DATE_ADD(UTC_TIMESTAMP(), INTERVAL 8 HOUR),'%Y-%m-%d %H:%i:%s') AS now_ph FROM reservation_items WHERE reservation_id=?",[id]);
  const first=String(schedule?.first_checkin||""),now=String(schedule?.now_ph||"");
  if(!/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(first)||Number(schedule.incomplete)||!now)return await reject(409,"Reservation schedule is incomplete. Review the reservation before cancellation.");
  if(reason==="Guest no-show"&&first>now)return await reject(409,"No-Show is available only once the scheduled check-in has started and staff have confirmed non-arrival.");
  const [[actor]]=await c.query("SELECT id,fullname FROM users WHERE id=? AND LOWER(role) IN (?,?) LIMIT 1",[staff,role,role==="admin"?"admin":"staff"]);
  if(!actor)return await reject(403,"Authorized staff account no longer available.");
  const staffName=String(actor.fullname||"").trim()||"Staff #"+staff;
  const next=reason==="Guest no-show"?"no_show":"cancelled";
  const refund=await createStaffRefund(c,r,reason);
  const [changed]=await c.query("UPDATE reservations SET reservation_status=? WHERE id=? AND reservation_status=? AND COALESCE(is_checked_in,0)=0 AND checked_in_at IS NULL",[next,id,previous]);
  if(changed.affectedRows!==1)return await reject(409,"Reservation changed. Refresh and try again.");
  await c.query("INSERT INTO reservation_cancellation_audit (reservation_id,staff_id,staff_name,staff_role,previous_status,reason,detail,cancelled_at,refund_decision) VALUES (?,?,?,?,?,?,?,UTC_TIMESTAMP(),?)",[id,staff,staffName,role,previous,reason,detail||null,refund.decision]);
  await c.commit();
  return res.json({success:true,status:next,refund_decision:refund.decision,refund_amount:refund.amount,message:next==="no_show"?"Reservation marked No-Show. Accommodation released; payments retained.":refund.decision==="pending"?"Reservation cancelled. Pending Refund recorded for Admin processing. No money has been transferred.":refund.decision==="requires_review"?"Reservation cancelled. Refund eligibility requires Admin review. No money has been transferred.":refund.decision==="non_refundable"?"Reservation cancelled. Recorded payment is non-refundable under the cancellation policy.":"Reservation cancelled. No payment received; no refund due."});
 }catch(e){if(c)await c.rollback().catch(()=>{});if(e.status===409)return res.status(409).json({message:e.message});console.error("Staff cancellation failed:",e.code||e.name);return res.status(e.code==="ER_NO_SUCH_TABLE"?503:500).json({message:"Unable to cancel safely. No cancellation was committed."});}
 finally{c?.release();}
};
exports.readCancellation=async(req,res)=>{
 const id=Number(req.params.id);
 if(!Number.isSafeInteger(id)||id<=0)return res.status(400).json({message:"Invalid reservation ID."});
 try{
 const [rows]=await db.promise().query("SELECT a.staff_id,a.staff_name,a.staff_role,a.previous_status,a.reason,a.detail,COALESCE(f.status,a.refund_decision) AS refund_decision,r.reservation_status AS status,DATE_FORMAT(CONVERT_TZ(a.cancelled_at,'+00:00','+08:00'),'%Y-%m-%d %H:%i:%s') AS cancelled_at_ph FROM reservation_cancellation_audit a INNER JOIN reservations r ON r.id=a.reservation_id AND r.reservation_status IN ('cancelled','no_show') LEFT JOIN reservation_refunds f ON f.reservation_id=a.reservation_id WHERE a.reservation_id=? LIMIT 1",[id]);
 return res.json({success:true,cancellation:rows[0]||null});
 }catch(e){console.error("Cancellation read failed:",e.code||e.name);return res.status(500).json({message:"Cancellation information is unavailable."});}
};
