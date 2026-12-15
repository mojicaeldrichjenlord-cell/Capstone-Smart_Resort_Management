"use strict";
// REV-20: use existing UTC consent timestamp, written in the reservation
// creation transaction, as the start of the new-policy 30-minute hold.
// Pre-v5 reservations are never automatically expired by this rule.
const PAYMENT_HOLD_TERMS_VERSION="booking-2026-12-15-v5";
const HOLD_MINUTES=30;
const EXPIRATION_MARKER="[SYSTEM REV-20] Unpaid online reservation hold expired.";
function holdDueSql(alias="r"){
 if(!["r","reservations"].includes(alias))throw Error("Unexpected reservation alias");
 return `(${alias}.booking_terms_version = '${PAYMENT_HOLD_TERMS_VERSION}' AND
   (${alias}.booking_terms_accepted_at IS NULL OR
    ${alias}.booking_terms_accepted_at > UTC_TIMESTAMP() OR
    DATE_ADD(${alias}.booking_terms_accepted_at, INTERVAL ${HOLD_MINUTES} MINUTE) <= UTC_TIMESTAMP()))`;
}
function holdSecondsSql(alias="r"){
 if(!["r","reservations"].includes(alias))throw Error("Unexpected reservation alias");
 return `CASE WHEN ${alias}.booking_source='online' AND ${alias}.payment_method='paypal'
   AND ${alias}.reservation_status IN ('pending','approved')
   AND ${alias}.payment_status IN ('pending','unpaid') AND ${alias}.paid_amount=0
   AND ${alias}.booking_terms_version='${PAYMENT_HOLD_TERMS_VERSION}'
   THEN CASE WHEN ${holdDueSql(alias)} THEN 0 ELSE GREATEST(0,TIMESTAMPDIFF(SECOND,UTC_TIMESTAMP(),
   DATE_ADD(${alias}.booking_terms_accepted_at, INTERVAL ${HOLD_MINUTES} MINUTE))) END ELSE NULL END`;
}
function isNewPolicy(row){return row?.booking_source==="online"&&row?.booking_terms_version===PAYMENT_HOLD_TERMS_VERSION;}
function isUnpaidHold(row){
 return isNewPolicy(row)&&row.payment_method==="paypal"&&row.reservation_status==="pending"&&
  ["pending","unpaid"].includes(row.payment_status)&&row.paid_amount!=null&&Number(row.paid_amount)===0&&
  Number(row.is_checked_in||0)===0&&!row.checked_in_at;
}
function isSafelyVoidedTransaction(row){
 return row.provider==="paypal"&&["pending","unpaid","failed","cancelled","rejected"].includes(String(row.status||"").toLowerCase())&&
  String(row.paypal_order_status||"").toLowerCase()==="voided"&&Boolean(String(row.paypal_order_id||"").trim())&&
  !String(row.paypal_capture_id||"").trim()&&!String(row.paypal_capture_status||"").trim()&&!row.paid_at;
}
function canReleaseHold(row,transactions){return isUnpaidHold(row)&&Number(row.payment_hold_due)===1&&Number(row.hold_start_valid)===1&&Array.isArray(transactions)&&transactions.every(isSafelyVoidedTransaction);}
function isExpiredHistory(row){return isNewPolicy(row)&&String(row.status||row.reservation_status)==="cancelled"&&Number(row.paid_amount)===0&&String(row.note||"").endsWith(EXPIRATION_MARKER);}
module.exports={PAYMENT_HOLD_TERMS_VERSION,HOLD_MINUTES,EXPIRATION_MARKER,holdDueSql,holdSecondsSql,isNewPolicy,isUnpaidHold,isSafelyVoidedTransaction,canReleaseHold,isExpiredHistory};
