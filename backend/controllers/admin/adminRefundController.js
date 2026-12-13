"use strict";
const db=require("../../config/db");
const {cents}=require("../../utils/reservationRefunds");
const validId=n=>Number.isSafeInteger(n)&&n>0;
const methods=new Set(["paypal","cash","other"]);
// Pending queue is independent of booking dates. Completed history uses pages.
exports.listRefunds=async(req,res)=>{
  const status=String(req.query.status||"pending");
  const cursor=Number(req.query.before||0);
  if(!["pending","refunded"].includes(status)||!Number.isSafeInteger(cursor)||cursor<0)
    return res.status(400).json({message:"Invalid refund filter."});
  try{
    const [rows]=await db.promise().query(
      `SELECT f.reservation_id,r.reservation_code,f.amount,f.status,f.requested_at_utc,
        f.refunded_at_utc,f.refunded_by_admin_name,f.refund_method,f.refund_reference,
        CASE WHEN p.status='paid' AND p.provider='paypal' AND p.payment_purpose='reservation_payment'
          AND p.currency='PHP' AND p.paypal_capture_status='COMPLETED'
          AND NULLIF(TRIM(p.paypal_capture_id),'') IS NOT NULL AND p.paid_at IS NOT NULL
          THEN p.amount ELSE NULL END AS verified_downpayment,
        DATE_FORMAT(f.requested_at_utc,'%Y-%m-%dT%H:%i:%sZ') AS requested_at_iso,
        DATE_FORMAT(f.refunded_at_utc,'%Y-%m-%dT%H:%i:%sZ') AS refunded_at_iso
       FROM reservation_refunds f JOIN reservations r ON r.id=f.reservation_id
       LEFT JOIN payment_transactions p ON p.id=f.payment_transaction_id AND p.reservation_id=f.reservation_id
       WHERE f.status=? AND (?=0 OR f.reservation_id<?)
       ORDER BY f.reservation_id DESC LIMIT 101`,[status,cursor,cursor]);
    const page=rows.slice(0,100);
    return res.json({success:true,refunds:page,next_before:rows.length>100?page[99].reservation_id:null});
  }catch(e){
    console.error("Refund list failed:",e.code||e.name);
    return res.status(e.code==="ER_NO_SUCH_TABLE"?503:500).json({message:"Refund records unavailable."});
  }
};
// Admin attests that money has ALREADY been returned outside this system.
// Never call the payment provider or alter the original receipt.
exports.completeRefund=async(req,res)=>{
  const id=Number(req.params.id),adminId=Number(req.adminUser?.id);
  const method=String(req.body?.method||"").trim().toLowerCase();
  const reference=typeof req.body?.reference==="string"?req.body.reference.trim():"";
  if(!validId(adminId))return res.status(403).json({message:"Administrator authorization required."});
  if(!validId(id)||!methods.has(method)||!reference||reference.length>120||
     /[\x00-\x1f\x7f]/.test(reference)||req.body?.confirmed!==true)
    return res.status(400).json({message:"Provide the refund method, unique transaction reference and confirmation that money was returned."});
  let c;
  try{
    c=await db.promise().getConnection();await c.beginTransaction();
    const [[booking]]=await c.query("SELECT id,reservation_status FROM reservations WHERE id=? FOR UPDATE",[id]);
    const [[refund]]=await c.query("SELECT reservation_id,payment_transaction_id,amount,status FROM reservation_refunds WHERE reservation_id=? FOR UPDATE",[id]);
    if(!booking||!refund){await c.rollback();return res.status(404).json({message:"Refund record not found."});}
    if(booking.reservation_status!=="cancelled"||refund.status!=="pending"){
      await c.rollback();return res.status(409).json({message:"Only a pending refund for a cancelled reservation can be recorded."});
    }
    const [[receipt]]=await c.query(
      `SELECT amount FROM payment_transactions WHERE id=? AND reservation_id=? AND status='paid'
        AND provider='paypal' AND payment_purpose='reservation_payment' AND currency='PHP'
        AND paypal_capture_status='COMPLETED' AND NULLIF(TRIM(paypal_capture_id),'') IS NOT NULL AND paid_at IS NOT NULL FOR UPDATE`,
      [refund.payment_transaction_id,id]);
    if(!receipt||cents(refund.amount)<=0||cents(refund.amount)!==cents(receipt.amount)){
      await c.rollback();return res.status(409).json({message:"Original payment requires reconciliation before refund confirmation."});
    }
    const [[admin]]=await c.query("SELECT fullname FROM users WHERE id=? AND role='admin' LIMIT 1",[adminId]);
    if(!admin){await c.rollback();return res.status(403).json({message:"Administrator account unavailable."});}
    const [changed]=await c.query(
      `UPDATE reservation_refunds SET status='refunded',refunded_at_utc=UTC_TIMESTAMP(),
       refunded_by_admin_id=?,refunded_by_admin_name=?,refund_method=?,refund_reference=?
       WHERE reservation_id=? AND status='pending'`,
      [adminId,String(admin.fullname||"Admin #"+adminId).slice(0,255),method,reference,id]);
    if(changed.affectedRows!==1){await c.rollback();return res.status(409).json({message:"Refund has already been recorded."});}
    await c.commit();return res.json({success:true,status:"refunded",amount:cents(refund.amount)/100});
  }catch(e){
    if(c)await c.rollback().catch(()=>{});
    if(e.code==="ER_DUP_ENTRY")return res.status(409).json({message:"Refund reference has already been used."});
    console.error("Refund confirmation failed:",e.code||e.name);
    return res.status(e.code==="ER_NO_SUCH_TABLE"?503:500).json({message:"Unable to record refund safely."});
  }finally{c?.release();}
};
