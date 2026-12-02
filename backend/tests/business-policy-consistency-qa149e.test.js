"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const read=p=>fs.readFileSync(path.join(__dirname,"../..",p),"utf8");
const {getPolicyReply,matchGeneralPolicyQuestion,policyPromptLines}=require("../controllers/ai/resortPolicyKnowledge");
test("QA-149E cancellation FAQ and refund FAQ use the same booking-time deadline in five languages",()=>{
 const patterns={english:/within 24 hours of (?:making the booking|booking).*before scheduled check-in/i,tagalog:/24 oras mula nang mag-book.*bago magsimula.*check-in/i,taglish:/24 hours of booking.*bago magsimula.*check-in/i,spanish:/24 horas posteriores a la reserva.*antes del inicio del check-in/i,mandarin:/预订后24小时内且在预定入住时间开始前/};
 for(const [language,re] of Object.entries(patterns))for(const kind of ["cancellation","cancellationRefund"]){const reply=getPolicyReply(kind,language);assert.match(reply,re);assert.doesNotMatch(reply,/at least 1 day before|at least one calendar day before/);}
 assert.equal(matchGeneralPolicyQuestion("Can I cancel within 24 hours?"),"cancellation");
 assert.equal(matchGeneralPolicyQuestion("Can I cancel booking code 123456?"),null);
 assert.match(policyPromptLines(),/within 24 hours of making the booking and before scheduled check-in begins/);
 assert.match(policyPromptLines(),/at least two calendar days ahead in Asia\/Manila/);
 assert.match(policyPromptLines(),/PayPal only/);
 assert.match(read("backend/utils/customerCancellationWindow.js"),/86400 - TIMESTAMPDIFF/);
});
test("QA-149E offline cancellation and cancellation/refund replies preserve rule and official contact",()=>{
 const ctx={window:{location:{hostname:"localhost"}},document:{addEventListener(){}}};
 vm.runInNewContext(read("frontend/js/ai-chat.js"),ctx);
 for(const [name,q,re] of [["English","can i cancel?",/24 hours.*before scheduled check-in/i],["Tagalog","paano magkansela?",/24 oras.*bago magsimula.*check-in/i],["Taglish","pwede mag-cancel?",/24 hours.*bago magsimula.*check-in/i]]){
   const fn=ctx["get"+name+"FallbackReply"];assert.match(fn(q,{}).reply,re);
   const combined=fn(q+" refund",{}).reply;assert.match(combined,re);assert.match(combined,/facebook\.com/);assert.match(combined,/0956-912-5625/);
 }
});
test("QA-149E earliest customer date matches backend Manila calendar across UTC day/year boundaries",()=>{
 const front=read("frontend/customerJS/booking.js"),back=read("backend/controllers/shared/bookingController.js");
 const a=front.indexOf("function getCustomerEarliestBookingDate()"),b=front.indexOf("function getDateOnlyLocal()",a);
 const c=back.indexOf("function getEarliestCustomerCheckInDateKey()"),d=back.indexOf("function getPhilippineNow()",c);
 assert.ok(a>=0&&b>a&&c>=0&&d>c);
 for(const [instant,expected] of [["2026-12-02T15:59:59Z","2026-12-04"],["2026-12-02T16:00:00Z","2026-12-05"],["2026-12-30T16:00:00Z","2027-01-02"]]){
  class FrozenDate extends Date{constructor(...args){super(...(args.length?args:[instant]));}}
  const scope={Date:FrozenDate,Intl,CUSTOMER_MIN_BOOKING_DAYS_AHEAD:2};
  assert.equal(vm.runInNewContext(front.slice(a,b)+";getCustomerEarliestBookingDate()",scope),expected);
  assert.equal(vm.runInNewContext(back.slice(c,d)+";getEarliestCustomerCheckInDateKey()",scope),expected);
 }
});
test("QA-149E staff page distinguishes PayPal from legacy proof and supports PayPal record filtering",()=>{
 const html=read("frontend/frontdeskHTML/frontdeskPayments.html"),js=read("frontend/frontdeskJS/frontdeskPayments.js");
 assert.match(html,/Current customer online reservations use PayPal only/);
 assert.match(html,/no proof upload or manual\s+verification is required/);
 assert.match(html,/historical online GCash\/Maya proofs/);
 assert.match(html,/<option value="paypal">PayPal<\/option>/);
 assert.match(js,/return bookingMethod === method/);
 const a=js.indexOf("function needsPaymentVerification("),b=js.indexOf("// SECTION 7:",a);
 const fn=vm.runInNewContext(js.slice(a,b)+";needsPaymentVerification",{getBookingSource:x=>x.source,getPaymentStatus:x=>x.payment,getReservationStatus:x=>x.status,getPaymentMethod:x=>x.method,getPaymentReference:x=>x.ref,getProofSource:()=>null});
 const booking={source:"online",payment:"pending",status:"pending",ref:"synthetic"};
 assert.equal(fn({...booking,method:"paypal"}),false);
 assert.equal(fn({...booking,method:"gcash"}),true);
});
