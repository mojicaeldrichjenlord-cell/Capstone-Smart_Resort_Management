"use strict";
// REV-20: use existing UTC consent timestamp, written in the reservation
// creation transaction, as the start of the new-policy 30-minute hold.
// Only reservations that accepted a hold-enabled version are subject to this rule.
// Retain every previously accepted hold-enabled version when terms are revised.
const {BOOKING_TERMS_VERSION:PAYMENT_HOLD_TERMS_VERSION}=require("./termsConsent");
const PAYMENT_HOLD_TERMS_VERSIONS=Object.freeze([...new Set(["booking-2026-12-16-hold-v1","booking-2026-12-19-no-reschedule-v1",PAYMENT_HOLD_TERMS_VERSION])]);
const HOLD_MINUTES=30;
function holdVersionSql(alias="r"){
 if(!["r","reservations"].includes(alias))throw Error("Unexpected reservation alias");
 return `${alias}.booking_terms_version IN (${PAYMENT_HOLD_TERMS_VERSIONS.map(v=>"'"+v+"'").join(", ")})`;
}
const EXPIRATION_MARKER="[SYSTEM REV-20] Unpaid online reservation hold expired.";
function holdDueSql(alias="r"){
 if(!["r","reservations"].includes(alias))throw Error("Unexpected reservation alias");
 return `(${holdVersionSql(alias)} AND
   (${alias}.booking_terms_accepted_at IS NULL OR
    ${alias}.booking_terms_accepted_at > UTC_TIMESTAMP() OR
    DATE_ADD(${alias}.booking_terms_accepted_at, INTERVAL ${HOLD_MINUTES} MINUTE) <= UTC_TIMESTAMP()))`;
}
function holdSecondsSql(alias="r"){
 if(!["r","reservations"].includes(alias))throw Error("Unexpected reservation alias");
 return `CASE WHEN ${alias}.booking_source='online' AND ${alias}.payment_method='paypal'
   AND ${alias}.reservation_status IN ('pending','approved')
   AND ${alias}.payment_status IN ('pending','unpaid') AND ${alias}.paid_amount=0
   AND ${holdVersionSql(alias)}
   THEN CASE WHEN ${holdDueSql(alias)} THEN 0 ELSE GREATEST(0,TIMESTAMPDIFF(SECOND,UTC_TIMESTAMP(),
   DATE_ADD(${alias}.booking_terms_accepted_at, INTERVAL ${HOLD_MINUTES} MINUTE))) END ELSE NULL END`;
}
function isNewPolicy(row){return row?.booking_source==="online"&&PAYMENT_HOLD_TERMS_VERSIONS.includes(row?.booking_terms_version);}
// Include historical staff-approved unpaid holds; the same terminal-void
// and zero-payment checks still apply before any availability is released.
function isUnpaidHold(row){
 return isNewPolicy(row)&&row.payment_method==="paypal"&&["pending","approved"].includes(row.reservation_status)&&
  ["pending","unpaid"].includes(row.payment_status)&&row.paid_amount!=null&&Number(row.paid_amount)===0&&
  Number(row.is_checked_in||0)===0&&!row.checked_in_at;
}
function isSafelyVoidedTransaction(row){
 return row.provider==="paypal"&&["pending","unpaid","failed","cancelled","rejected"].includes(String(row.status||"").toLowerCase())&&
  String(row.paypal_order_status||"").toLowerCase()==="voided"&&Boolean(String(row.paypal_order_id||"").trim())&&
  !String(row.paypal_capture_id||"").trim()&&!String(row.paypal_capture_status||"").trim()&&!row.paid_at;
}
// Only the reconciliation path writes this exact failed-capture combination
// after verifying a terminal decline directly with PayPal. A capture ID alone
// is NEVER proof of payment or proof of a safe failure.
function isSafelyDeclinedTransaction(row){
 const orderStatus=String(row.paypal_order_status||"").trim().toLowerCase();
 return row.provider==="paypal"&&String(row.status||"").toLowerCase()==="failed"&&
  (orderStatus==="completed"||row.paypal_order_status===null)&&
  /^[A-Za-z0-9_-]{1,128}$/.test(String(row.paypal_order_id||""))&&
  /^[A-Za-z0-9_-]{1,128}$/.test(String(row.paypal_capture_id||""))&&
  String(row.paypal_capture_status||"").trim().toLowerCase()==="declined"&&!row.paid_at;
}
function isSafelyUnpaidTransaction(row){return isSafelyVoidedTransaction(row)||isSafelyDeclinedTransaction(row);}
function canReleaseHold(row,transactions){return isUnpaidHold(row)&&Number(row.payment_hold_due)===1&&Number(row.hold_start_valid)===1&&Array.isArray(transactions)&&transactions.every(isSafelyUnpaidTransaction);}
function isExpiredHistory(row){return isNewPolicy(row)&&String(row.status||row.reservation_status)==="cancelled"&&Number(row.paid_amount)===0&&String(row.note||"").endsWith(EXPIRATION_MARKER);}
// Only a merchant-captured, fresh CREATED order may be abandoned locally.
// Never infer a void, decline or refund from a missing/ambiguous provider response.
function isVerifiedUnapprovedOrder(row,transaction,order){
 const unit=Array.isArray(order?.purchase_units)&&order.purchase_units.length===1?order.purchase_units[0]:null;
 const amount=Number(transaction.amount),providerAmount=Number(unit?.amount?.value);
 const payments=unit?.payments;
 const noProviderPayments=payments==null||(typeof payments==="object"&&!Array.isArray(payments)&&
   Object.entries(payments).every(([key,values])=>["captures","authorizations","refunds"].includes(key)&&Array.isArray(values)&&values.length===0));
 return row.reservation_status==="pending"&&typeof row.reservation_code==="string"&&row.reservation_code.length>0&&
   transaction.provider==="paypal"&&transaction.payment_purpose==="reservation_payment"&&transaction.status==="pending"&&
   transaction.paypal_order_status==="CREATED"&&/^[A-Za-z0-9_-]{1,128}$/.test(String(transaction.paypal_order_id||""))&&
   !String(transaction.paypal_capture_id||"").trim()&&!String(transaction.paypal_capture_status||"").trim()&&!transaction.paid_at&&
   order?.id===transaction.paypal_order_id&&order.intent==="CAPTURE"&&order.status==="CREATED"&&
   unit?.reference_id===row.reservation_code&&transaction.currency==="PHP"&&unit?.amount?.currency_code==="PHP"&&
   transaction.amount!=null&&String(transaction.amount).trim()!==""&&unit?.amount?.value!=null&&String(unit.amount.value).trim()!==""&&
   Number.isFinite(amount)&&amount>0&&Number.isFinite(providerAmount)&&Math.abs(providerAmount-amount)<0.001&&noProviderPayments;
}
function verificationConflict(){
 const error=Error("An existing PayPal payment needs verification before cancellation. Check My Bookings or contact Front Desk.");error.status=409;return error;
}
// Call only after acquiring the reservation row lock in the caller's transaction.
// The customer-only opt-in shares the row lock with PayPal order creation,
// browser capture and webhook capture. After the cancellation commits, the
// terminal reservation state rejects later approvals/capture attempts.
async function assertCancellationPaymentSafe(row,connection,{allowCreatedCheckout=false,getOrder}={}){
 if(String(row.booking_source||"").toLowerCase()!=="online"||String(row.payment_method||"").toLowerCase()!=="paypal")return;
 const status=String(row.payment_status||"").toLowerCase();
 if(["paid","partially_paid"].includes(status)&&Number(row.paid_amount)>0)return;
 if(!["pending","unpaid"].includes(status)||row.paid_amount==null||Number(row.paid_amount)!==0){
  const error=Error("Payment records require verification before cancellation.");error.status=409;throw error;
 }
 const [transactions]=await connection.query("SELECT provider,status,paypal_order_id,paypal_order_status,paypal_capture_id,paypal_capture_status,paid_at,amount,currency,payment_purpose FROM payment_transactions WHERE reservation_id=? FOR UPDATE",[row.id]);
 const unresolved=transactions.filter(t=>!isSafelyUnpaidTransaction(t));
 if(!unresolved.length)return;
 // One unresolved CREATED order only. Do not relax staff or automatic expiry
 // rules or allow canceling a paid/approved/unverified checkout.
 if(!allowCreatedCheckout||row.reservation_status!=="pending"||Number(row.is_checked_in||0)!==0||
   row.checked_in_at||unresolved.length!==1)throw verificationConflict();
 const t=unresolved[0];
 // Avoid network calls for any stored evidence of payment or unknown orders.
 if(t.provider!=="paypal"||t.payment_purpose!=="reservation_payment"||t.status!=="pending"||
    t.paypal_order_status!=="CREATED"||! /^[A-Za-z0-9_-]{1,128}$/.test(String(t.paypal_order_id||""))||
    String(t.paypal_capture_id||"").trim()||String(t.paypal_capture_status||"").trim()||t.paid_at)throw verificationConflict();
 let order;
 try{order=await (getOrder||require("../services/paypalService").getPayPalOrder)(t.paypal_order_id);}
 catch(_){throw verificationConflict();}
 if(!isVerifiedUnapprovedOrder(row,t,order))throw verificationConflict();
 return {verifiedCreatedCheckout:true};
}
module.exports={assertCancellationPaymentSafe,PAYMENT_HOLD_TERMS_VERSION,PAYMENT_HOLD_TERMS_VERSIONS,HOLD_MINUTES,EXPIRATION_MARKER,holdDueSql,holdSecondsSql,isNewPolicy,isUnpaidHold,isSafelyVoidedTransaction,isSafelyDeclinedTransaction,isSafelyUnpaidTransaction,canReleaseHold,isExpiredHistory};

