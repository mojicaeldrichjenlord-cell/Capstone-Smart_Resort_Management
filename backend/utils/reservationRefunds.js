"use strict";
// Called within the cancellation transaction AFTER locking the reservation.
// Never issue money transfers here; only snapshot a verified initial payment.
function cents(value) {
  const n=Number(value);
  if (!Number.isFinite(n)||n<0||!Number.isSafeInteger(Math.round(n*100))) throw Error("Invalid payment amount.");
  return Math.round(n*100);
}
function conflict(message) {return Object.assign(Error(message),{status:409});}
async function createPendingCustomerRefund(connection,reservation,customerId) {
  const id=Number(reservation.id);
  if (!Number.isSafeInteger(id)||id<=0||!Number.isSafeInteger(customerId)||customerId<=0||
      Number(reservation.user_id)!==customerId||reservation.booking_source!=="online")
    throw conflict("Refund tracking requires the customer's own online reservation.");
  const [payments]=await connection.query(
    `SELECT id,amount FROM payment_transactions
      WHERE reservation_id=? AND provider='paypal' AND payment_purpose='reservation_payment'
        AND status='paid' AND currency='PHP' AND paypal_capture_status='COMPLETED'
        AND NULLIF(TRIM(paypal_capture_id),'') IS NOT NULL AND paid_at IS NOT NULL
      FOR UPDATE`,[id]);
  const paid=cents(reservation.paid_amount);
  if (!payments.length && paid===0) {
    // A locally pending PayPal order might have been captured remotely if
    // an earlier request lost its response. Require reconciliation rather
    // than releasing a potentially paid reservation without a refund.
    const [unresolved]=await connection.query(
      "SELECT id FROM payment_transactions WHERE reservation_id=? AND provider='paypal' AND LOWER(COALESCE(paypal_order_status,'')) <> 'voided' AND status <> 'paid' LIMIT 1 FOR UPDATE",[id]);
    if (unresolved.length) throw conflict("An unresolved PayPal payment requires reconciliation. Please contact the resort before cancelling.");
    return null;
  }
  const amount=verifiedRefundAmount(reservation,payments);
  await connection.query(
    `INSERT INTO reservation_refunds
       (reservation_id,payment_transaction_id,requested_by_customer_id,amount,status,requested_at_utc)
     VALUES (?,?,?,?,'pending',UTC_TIMESTAMP())`,
    [id,Number(payments[0].id),customerId,amount]);
  return {status:"pending",amount};
}
// Same amount validation used by the read-only preview and locked cancellation.
function verifiedRefundAmount(reservation,payments) {
  const paid=cents(reservation.paid_amount);
  // Do not guess the amount from accommodation price or required payment.
  // Conflicting/legacy paid records need reconciliation, not an invented refund.
  const actual=payments.length===1?cents(payments[0].amount):0;
  // Demo mode can credit a nominal booking amount but only the real capture
  // is refundable. This is the exact audit format written by capture code.
  const demo=String(reservation.note||'').match(/\[PAYPAL DEMO\] Actual PayPal capture: PHP (\d+\.\d{2}); workflow credited official reservation payment: PHP (\d+\.\d{2})\./);
  const demoMatches=demo && cents(demo[1])===actual && cents(demo[2])===paid && actual<=paid;
  if (payments.length!==1||(!demoMatches&&actual!==paid)||actual===0||paid===0||
      paid>cents(reservation.required_downpayment))
    throw conflict("Payment records require Admin reconciliation before cancellation. Please contact the resort.");
  return actual/100;

}
// Read-only display guidance. Never infer a refund from booking price.
function customerRefundView(row,eligible=false) {
  const status=String(row.status||row.reservation_status||"").toLowerCase();
  if(row.refund_status==="pending"||row.refund_status==="refunded")
    return {refund_display_status:row.refund_status,refundable_amount:row.refund_status==="pending"?Number(row.refund_amount):0};
  const paid=Number(row.paid_amount||0), actual=row.verified_downpayment_amount;
  const hasEvidence=paid>0||Number(row.verified_payment_count||0)>0||Number(row.unresolved_paypal_payment||0)>0;
  if(status==="no_show")return {refund_display_status:hasEvidence?"non_refundable":"no_refund_due",refundable_amount:0};
  if(status==="cancelled"){
    if(["non_refundable","review_denied"].includes(row.staff_refund_decision))return {refund_display_status:"non_refundable",refundable_amount:0};
    return {refund_display_status:hasEvidence?"requires_review":"no_refund_due",refundable_amount:hasEvidence?null:0};
  }
  if(!["pending","approved"].includes(status)||Number(row.is_checked_in)||row.checked_in_at)
    return {refund_display_status:null,refundable_amount:null};
  if(!hasEvidence)return {refund_display_status:"no_refund_due",refundable_amount:0};
  try {
    if(row.booking_source!=="online"||actual==null)throw Error("Unverified payment");
    const amount=verifiedRefundAmount(row,[{amount:actual}]);
    return eligible ? {refund_display_status:null,refundable_amount:amount}
      : {refund_display_status:"non_refundable",refundable_amount:0};
  }catch(_){return {refund_display_status:"requires_review",refundable_amount:null};}
}
// REV-21: decide from locked reservation and database clock, never client amount.
function staffRefundPolicy(reason,reservation) {
  const paid=cents(reservation.paid_amount);
  if(paid===0) return "no_refund_due";
  if(reason==="Guest no-show") return "non_refundable";
  if(reason==="Customer Request" && !(Number(reservation.cancellation_seconds_remaining)>0)) return "non_refundable";
  if(reason==="Other") return "requires_review";
  if(!["Emergency","Reservation error","Customer Request"].includes(reason)) return "requires_review";
  return reservation.booking_source==="online" && String(reservation.payment_method).toLowerCase()==="paypal" ? "eligible" : "requires_review";
}
async function createStaffRefund(connection,reservation,reason) {
  const decision=staffRefundPolicy(reason,reservation);
  // A zero balance summary must not hide a paid PayPal capture.
  if(decision==="no_refund_due" && reservation.booking_source==="online" && String(reservation.payment_method).toLowerCase()==="paypal"){
    const refund=await createPendingCustomerRefund(connection,reservation,Number(reservation.user_id));
    if(refund)throw conflict("Payment summary requires reconciliation.");
  }
  if(decision!=="eligible") return {decision,amount:0};
  const refund=await createPendingCustomerRefund(connection,reservation,Number(reservation.user_id));
  return refund ? {decision:"pending",amount:refund.amount} : {decision:"no_refund_due",amount:0};
}
module.exports={createPendingCustomerRefund,cents,customerRefundView,staffRefundPolicy,createStaffRefund};
