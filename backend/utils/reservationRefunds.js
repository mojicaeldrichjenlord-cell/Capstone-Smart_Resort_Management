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
  if (!payments.length && paid===0) return null;
  // Do not guess the amount from accommodation price or required payment.
  // Conflicting/legacy paid records need reconciliation, not an invented refund.
  if (payments.length!==1||cents(payments[0].amount)!==paid||paid===0||
      paid>cents(reservation.required_downpayment))
    throw conflict("Payment records require Admin reconciliation before cancellation. Please contact the resort.");
  const amount=paid/100;
  await connection.query(
    `INSERT INTO reservation_refunds
       (reservation_id,payment_transaction_id,requested_by_customer_id,amount,status,requested_at_utc)
     VALUES (?,?,?,?,'pending',UTC_TIMESTAMP())`,
    [id,Number(payments[0].id),customerId,amount]);
  return {status:"pending",amount};
}
module.exports={createPendingCustomerRefund,cents};
