"use strict";
const test=require("node:test"),assert=require("node:assert/strict");
const {extractPesoAmounts,guardGroundedModelReply,unknownRecordReply}=require("../controllers/ai/aiGroundedResponseRules");
const records=[{room_name:"Family Room A",day_price:3500,overnight_price:4500},{room_name:"Family Room B",day_price:8000,overnight_price:8000}];
test("Common peso formats cannot bypass the monetary guard",()=>{
 assert.deepEqual(extractPesoAmounts("₱3,500, PHP4500, P8000, 5k pesos, 200 pesos"),[3500,4500,8000,5000,200]);
 for(const r of ["Rate is 9999 pesos.","Rate is P9999.","Rate is PHP9999.","Rate is ₱9.9k."])assert.equal(guardGroundedModelReply(r,{records}),unknownRecordReply(),r);
});
test("Named slot rate cannot borrow a different accommodation's price",()=>{
 for(const r of ["Family Room A overnight rate is ₱8,000.","Family Room A day tour is ₱4,500."])assert.equal(guardGroundedModelReply(r,{records}),unknownRecordReply(),r);
 for(const r of ["Family Room A overnight rate is ₱4,500.","Family Room B day tour is ₱8,000.","Family Room A downpayment is ₱1,750."])assert.equal(guardGroundedModelReply(r,{records}),r);
});
test("Reject false transaction success even if all numbers are grounded",()=>{
 for(const r of ["Your booking is confirmed.","We have successfully reserved your room.","Your payment has been received.","Confirmed na po ang booking.","Na-book na po kayo."])assert.equal(guardGroundedModelReply(r,{records}),unknownRecordReply(),r);
 for(const r of ["Your booking is not confirmed.","Once your booking is confirmed, check your receipt.","Please confirm your booking on the booking page."])assert.equal(guardGroundedModelReply(r,{records}),r);
});
test("Reject unsupported availability confirmations, keep qualified guidance",()=>{
 const r="Availability is confirmed.";
 assert.equal(guardGroundedModelReply(r,{records}),unknownRecordReply());
 assert.equal(guardGroundedModelReply(r,{records,verifiedAvailability:true}),r);
 for(const text of ["Availability is not confirmed.","No guaranteed availability. Please check the booking page.","These are listed rates, not date-specific availability."])assert.equal(guardGroundedModelReply(text,{records}),text);
});
