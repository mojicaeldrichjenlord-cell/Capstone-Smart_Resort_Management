"use strict";
const db=require("../../config/db");
const {cents,createPendingCustomerRefund}=require("../../utils/reservationRefunds");
const {demoNominalAmount}=require("../../utils/demoReporting");
const validId=n=>Number.isSafeInteger(n)&&n>0;
const methods=new Set(["paypal","cash","other"]);
// Pending queue is independent of booking dates. Completed history uses pages.
exports.listRefunds=async(req,res)=>{
  const status=String(req.query.status||"pending");
  const cursor=Number(req.query.before||0);
  if(!["pending","refunded","review","exceptions"].includes(status)||!Number.isSafeInteger(cursor)||cursor<0)
    return res.status(400).json({message:"Invalid refund filter."});
  try{
    if(["review","exceptions"].includes(status)){
      const [rows]=await db.promise().query(`SELECT a.reservation_id,r.reservation_code,r.paid_amount AS amount,
        a.reason,a.detail,a.refund_decision,r.booking_source,r.payment_method,
        DATE_FORMAT(a.cancelled_at,'%Y-%m-%dT%H:%i:%sZ') AS requested_at_iso
        FROM reservation_cancellation_audit a JOIN reservations r ON r.id=a.reservation_id
        LEFT JOIN reservation_refunds f ON f.reservation_id=a.reservation_id
        WHERE r.reservation_status='cancelled' AND f.reservation_id IS NULL AND r.paid_amount>0
        AND ((?='review' AND a.refund_decision='requires_review') OR (?='exceptions' AND a.refund_decision='non_refundable' AND a.reason='Customer Request'))
        AND (?=0 OR a.reservation_id<?) ORDER BY a.reservation_id DESC LIMIT 101`,[status,status,cursor,cursor]);
      const page=rows.slice(0,100).map(row=>({...row,status}));
      return res.json({success:true,refunds:page,next_before:rows.length>100?page[99].reservation_id:null});
    }
    const [rows]=await db.promise().query(
      `SELECT f.reservation_id,r.reservation_code,f.amount,f.status,f.requested_at_utc,
        f.refunded_at_utc,f.refunded_by_admin_name,f.refund_method,f.refund_reference,f.refund_basis,f.approved_by_admin_id,f.approval_note,
        r.user_id,r.booking_source,r.note,r.required_downpayment,sca.reason AS cancellation_reason,
        p.amount AS actual_capture,
        (SELECT COUNT(*) FROM payment_transactions cp WHERE cp.reservation_id=r.id AND cp.provider='paypal' AND cp.payment_purpose='reservation_payment' AND cp.status='paid' AND cp.currency='PHP' AND cp.paypal_capture_status='COMPLETED' AND NULLIF(TRIM(cp.paypal_capture_id),'') IS NOT NULL AND cp.paid_at IS NOT NULL) AS capture_count,
        CASE WHEN f.refund_basis='manual_verified' AND f.approved_by_admin_id IS NOT NULL AND r.booking_source='manual' AND r.paid_amount=f.amount THEN f.amount WHEN p.status='paid' AND p.provider='paypal' AND p.payment_purpose='reservation_payment'
          AND p.currency='PHP' AND p.paypal_capture_status='COMPLETED'
          AND NULLIF(TRIM(p.paypal_capture_id),'') IS NOT NULL AND p.paid_at IS NOT NULL
          THEN p.amount ELSE NULL END AS verified_downpayment,
        DATE_FORMAT(f.requested_at_utc,'%Y-%m-%dT%H:%i:%sZ') AS requested_at_iso,
        DATE_FORMAT(f.refunded_at_utc,'%Y-%m-%dT%H:%i:%sZ') AS refunded_at_iso
       FROM reservation_refunds f JOIN reservations r ON r.id=f.reservation_id
       LEFT JOIN payment_transactions p ON p.id=f.payment_transaction_id AND p.reservation_id=f.reservation_id
       LEFT JOIN reservation_cancellation_audit sca ON sca.reservation_id=f.reservation_id
       WHERE f.status=? AND (?=0 OR f.reservation_id<?)
       ORDER BY f.reservation_id DESC LIMIT 101`,[status,cursor,cursor]);
    const page=rows.slice(0,100).map(row=>{const nominal=Number(row.verified_downpayment)>0&&Number(row.amount)===Number(row.verified_downpayment)?demoNominalAmount(row):null;const {note,user_id,actual_capture,capture_count,required_downpayment,...safe}=row;return {...safe,simulated_refund_amount:nominal};});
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
    const [[refund]]=await c.query("SELECT reservation_id,payment_transaction_id,amount,status,refund_basis FROM reservation_refunds WHERE reservation_id=? FOR UPDATE",[id]);
    if(!booking||!refund){await c.rollback();return res.status(404).json({message:"Refund record not found."});}
    if(booking.reservation_status!=="cancelled"||refund.status!=="pending"){
      await c.rollback();return res.status(409).json({message:"Only a pending refund for a cancelled reservation can be recorded."});
    }
    const [[receipt]]=refund.refund_basis==="manual_verified" ? await c.query("SELECT f.amount FROM reservation_refunds f JOIN reservation_cancellation_audit a ON a.reservation_id=f.reservation_id JOIN reservations r ON r.id=f.reservation_id WHERE f.reservation_id=? AND f.approved_by_admin_id IS NOT NULL AND a.refund_decision='pending' AND r.booking_source='manual' AND r.paid_amount=f.amount FOR UPDATE",[id]) : await c.query(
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

 // REV-22: reviewed eligibility; only Admin may approve or deny. All
 // amounts come from verified stored records, not the browser. No transfer.
 exports.reviewRefund=async(req,res)=>{
  const id=Number(req.params.id),adminId=Number(req.adminUser?.id);
  const decision=req.body?.decision,note=typeof req.body?.note==="string"?req.body.note.trim():"";
  if(!validId(adminId))return res.status(403).json({message:"Administrator authorization required."});
  if(!validId(id)||!["approve","deny"].includes(decision)||!note||note.length>300||req.body?.confirmed!==true)
   return res.status(400).json({message:"Confirm the review and supply a reason (up to 300 characters)."});
  let c;
  try{
   c=await db.promise().getConnection();await c.beginTransaction();
   const reject=async(code,message)=>{await c.rollback();return res.status(code).json({message});};
   const [[booking]]=await c.query("SELECT id,user_id,booking_source,payment_method,payment_status,paid_amount,accommodation_total,required_downpayment,note,reservation_status,is_checked_in,checked_in_at,created_by FROM reservations WHERE id=? FOR UPDATE",[id]);
   const [[audit]]=await c.query("SELECT reason,refund_decision FROM reservation_cancellation_audit WHERE reservation_id=? FOR UPDATE",[id]);
   if(!booking||!audit||booking.reservation_status!=="cancelled"||Number(booking.is_checked_in)||booking.checked_in_at)return await reject(409,"Only an eligible staff-cancelled reservation can be reviewed.");
   const exception=audit.refund_decision==="non_refundable"&&audit.reason==="Customer Request";
   if(audit.refund_decision!=="requires_review"&&!exception)return await reject(409,"Refund has already been decided or is not eligible for review.");
   if(exception&&decision==="approve"&&req.body?.ownerAuthorized!==true)return await reject(400,"Confirm owner authorization for this policy exception.");
   const reviewNote=exception&&decision==="approve"?"[Owner authorization attested] "+note.slice(0,270):note;
   const [[existing]]=await c.query("SELECT reservation_id FROM reservation_refunds WHERE reservation_id=? FOR UPDATE",[id]);
   if(existing)return await reject(409,"Refund is already recorded.");
   if(decision==="deny"){
    await c.query("UPDATE reservation_cancellation_audit SET refund_decision='review_denied',refund_reviewed_by=?,refund_review_note=?,refund_reviewed_at=UTC_TIMESTAMP() WHERE reservation_id=?",[adminId,reviewNote,id]);
    await c.commit();return res.json({success:true,status:"review_denied"});
   }
   let amount;
   if(booking.booking_source==="online"&&String(booking.payment_method).toLowerCase()==="paypal"){
    const refund=await createPendingCustomerRefund(c,booking,Number(booking.user_id));
    if(!refund)return await reject(409,"No verified payment to refund.");
    amount=refund.amount;
    await c.query("UPDATE reservation_refunds SET approved_by_admin_id=?,approval_note=? WHERE reservation_id=?",[adminId,reviewNote,id]);
   } else if(booking.booking_source==="manual"&&["gcash","maya","paymaya"].includes(String(booking.payment_method).toLowerCase())&&["paid","partially_paid"].includes(booking.payment_status)&&Number(booking.created_by)>0&&cents(booking.paid_amount)>0&&cents(booking.paid_amount)<=cents(booking.accommodation_total)){
    const [[proof]]=await c.query("SELECT EXISTS(SELECT 1 FROM reservation_payment_proofs WHERE reservation_id=?) AS has_proof",[id]);
    const [ledger]=await c.query("SELECT id FROM payment_transactions WHERE reservation_id=? FOR UPDATE",[id]);
    if(!Number(proof?.has_proof)||!String(booking.note||"").match(/Reference Number:\s*[^|\s]+/i)||ledger.length)
      return await reject(409,"Manual payment evidence or ledger requires financial reconciliation. Do not record a refund until verified.");
    amount=cents(booking.paid_amount)/100;
    await c.query("INSERT INTO reservation_refunds (reservation_id,payment_transaction_id,requested_by_customer_id,amount,status,requested_at_utc,refund_basis,approved_by_admin_id,approval_note) VALUES (?,NULL,NULL,?,'pending',UTC_TIMESTAMP(),'manual_verified',?,?)",[id,amount,adminId,reviewNote]);
   }else return await reject(409,"Original payment requires financial reconciliation. No refund was created.");
   await c.query("UPDATE reservation_cancellation_audit SET refund_decision='pending',refund_reviewed_by=?,refund_review_note=?,refund_reviewed_at=UTC_TIMESTAMP() WHERE reservation_id=?",[adminId,reviewNote,id]);
   await c.commit();return res.json({success:true,status:"pending",amount});
  }catch(e){if(c)await c.rollback().catch(()=>{});console.error("Refund review failed:",e.code||e.name);return res.status(e.status===409||e.code==="ER_DUP_ENTRY"?409:500).json({message:e.status===409?e.message:"Unable to record refund review safely."});}
  finally{c?.release();}
 };
