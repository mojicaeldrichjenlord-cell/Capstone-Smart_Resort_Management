"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const {customerRefundView}=require("../utils/reservationRefunds");
const {getPolicyReply,matchGeneralPolicyQuestion,policyPromptLines}=require("../controllers/ai/resortPolicyKnowledge");
const read=p=>fs.readFileSync(path.join(__dirname,"../..",p),"utf8");
const base={status:"approved",booking_source:"online",paid_amount:4000,required_downpayment:4000,verified_downpayment_amount:4000,verified_payment_count:1,is_checked_in:0,checked_in_at:null};
test("REV-14: refundable preview uses verified amount, not booking price",()=>{
 assert.deepEqual(customerRefundView(base,true),{refund_display_status:null,refundable_amount:4000});
 assert.equal(customerRefundView({...base,verified_downpayment_amount:1,note:"[PAYPAL DEMO] Actual PayPal capture: PHP 1.00; workflow credited official reservation payment: PHP 4000.00."},true).refundable_amount,1);
 assert.deepEqual(customerRefundView({...base,verified_downpayment_amount:null},true),{refund_display_status:"requires_review",refundable_amount:null});
 assert.deepEqual(customerRefundView({...base,paid_amount:0,verified_downpayment_amount:null,verified_payment_count:0,unresolved_paypal_payment:1},true),{refund_display_status:"requires_review",refundable_amount:null});
 assert.deepEqual(customerRefundView({...base,paid_amount:0,verified_downpayment_amount:null,verified_payment_count:0},true),{refund_display_status:"no_refund_due",refundable_amount:0});
});
test("REV-14: pending, refunded, expired, no-show and staff cancellation are distinct",()=>{
 assert.deepEqual(customerRefundView({...base,status:"cancelled",refund_status:"pending",refund_amount:4000}),{refund_display_status:"pending",refundable_amount:4000});
 assert.deepEqual(customerRefundView({...base,status:"cancelled",refund_status:"refunded",refund_amount:4000}),{refund_display_status:"refunded",refundable_amount:0});
 assert.deepEqual(customerRefundView(base,false),{refund_display_status:"non_refundable",refundable_amount:0});
 assert.deepEqual(customerRefundView({...base,status:"no_show"}),{refund_display_status:"non_refundable",refundable_amount:0});
 assert.deepEqual(customerRefundView({...base,status:"cancelled"}),{refund_display_status:"requires_review",refundable_amount:null});
 assert.equal(customerRefundView({...base,status:"completed"}).refund_display_status,null);
});
test("REV-14: customer pages warn before checkout and display exact server deadline",()=>{
 for(const page of ["landing.html","index.html","booking.html","booking-payment.html"]){
  const h=read("frontend/customerHTML/"+page);
  assert.match(h,/within 24 hours of booking and before scheduled check-in begins/);
  assert.match(h,/Guest no-shows are non-refundable/);
  if(page==="booking-payment.html")assert.ok(h.indexOf("Cancellation &amp; Refund Policy")<h.indexOf('id="bookingTermsAccepted"'));
 }
 const h=read("frontend/customerHTML/my-bookings.html"),j=read("frontend/customerJS/my-bookings.js");
 for(const id of ["customerCancelReference","customerCancelBookedAt","customerCancelDeadline","customerCancelPaid","customerCancelRefundable"])assert.match(h,new RegExp('id="'+id+'"'));
 assert.match(j,/booking\.cancellation_deadline_iso/);assert.match(j,/booking\.refundable_amount/);
 assert.match(j,/confirm\.disabled=true;error\.textContent="The cancellation window has closed/);
 assert.match(read("backend/controllers/shared/bookingController.js"),/AS cancellation_deadline_iso/);
 assert.match(read("frontend/customerJS/booking-receipt.js"),/renderReceiptRefund\(booking\)/);
 assert.doesNotThrow(()=>new vm.Script(j));
});
test("REV-14: Gemini FAQ and offline assistant apply same refund policy",()=>{
 for(const kind of ["refund","cancellation","cancellationRefund"]){
  const en=getPolicyReply(kind,"english"),tl=getPolicyReply(kind,"taglish");
  assert.match(en,/within 24 hours/);assert.match(en,/non-refundable/);assert.match(en,/Pending Refund/);
  assert.match(en,/manually/);assert.match(tl,/Pending Refund/);assert.match(tl,/non-refundable/);
 }
 assert.equal(matchGeneralPolicyQuestion("Can I get a refund after 24 hours?"),"refund");
 assert.equal(matchGeneralPolicyQuestion("Is a no-show refundable?"),"cancellationRefund");
 assert.match(policyPromptLines(),/staff cancellations do not automatically generate a refund/i);
 const s=read("frontend/js/ai-chat.js");
 const i=s.indexOf("function offlineCancellationReply("),j=s.indexOf("function getEnglishFallbackReply(",i);
 const ctx={OFFICIAL_RESORT_FACEBOOK_URL:"https://example.invalid",OFFICIAL_RESORT_PHONE_PRIMARY:"1",OFFICIAL_RESORT_PHONE_ALTERNATIVE:"2"};
 vm.runInNewContext(s.slice(i,j),ctx);
 for(const locale of ["english","tagalog","taglish"]){
  const answer=ctx.offlineCancellationReply("refund",{},locale).reply;
  assert.match(answer,/Pending Refund/);assert.match(answer,/non-refundable|hindi na refundable/);assert.match(answer,/My Bookings/);
 }
});
