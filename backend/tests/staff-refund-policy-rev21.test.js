"use strict";
const test=require("node:test"),assert=require("node:assert/strict");
const {staffRefundPolicy,createStaffRefund,customerRefundView}=require("../utils/reservationRefunds");
const r={id:1,user_id:2,booking_source:"online",payment_method:"paypal",paid_amount:4000,required_downpayment:4000,cancellation_seconds_remaining:1};
test("REV-21 reason based refund eligibility uses server window",()=>{
 for(const reason of ["Emergency","Reservation error","Customer Request"])assert.equal(staffRefundPolicy(reason,r),"eligible");
 assert.equal(staffRefundPolicy("Customer Request",{...r,cancellation_seconds_remaining:0}),"non_refundable");
 assert.equal(staffRefundPolicy("Guest no-show",r),"non_refundable");
 assert.equal(staffRefundPolicy("Other",r),"requires_review");
 assert.equal(staffRefundPolicy("Emergency",{...r,booking_source:"manual",payment_method:"gcash"}),"requires_review");
 assert.equal(staffRefundPolicy("Emergency",{...r,paid_amount:0}),"no_refund_due");
});
test("REV-22 eligible staff cancellation creates one pending verified refund, not transfer",async()=>{
 const writes=[];const c={async query(sql,args){if(sql.includes("SELECT id,amount"))return [[{id:9,amount:4000}]];writes.push([sql,args]);return [{affectedRows:1}];}};
 const result=await createStaffRefund(c,r,"Emergency");assert.equal(result.decision,"pending");assert.equal(result.amount,4000);assert.equal(writes.length,1);assert.match(writes[0][0],/INSERT INTO reservation_refunds/);assert.deepEqual(writes[0][1],[1,9,2,4000]);
 await assert.rejects(createStaffRefund({query:async()=>[[{id:9,amount:1000}]]},r,"Reservation error"),/reconciliation/);
 assert.equal((await createStaffRefund({query(){throw Error("must not write")}},r,"Guest no-show")).decision,"non_refundable");
});
test("REV-21 customer display preserves historical payments and shows staff decision",()=>{
 assert.equal(customerRefundView({status:"cancelled",paid_amount:4000,staff_refund_decision:"non_refundable"}).refund_display_status,"non_refundable");
 assert.equal(customerRefundView({status:"cancelled",paid_amount:4000,refund_status:"pending",refund_amount:4000}).refundable_amount,4000);
 assert.equal(customerRefundView({status:"cancelled",paid_amount:4000,staff_refund_decision:"requires_review"}).refund_display_status,"requires_review");
});
