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

test("QA-149E.1 actual reservation validation enforces supported payment method/type combinations before accommodation lookup",async()=>{
 const source=read("backend/controllers/shared/bookingController.js");
 const a=source.indexOf("async function createReservation("),b=source.indexOf("  const accommodationMap = await getAccommodationsMapByIds(",a);
 assert.ok(a>=0&&b>a);
 const scope={hasConsent:()=>true,BOOKING_TERMS_VERSION:"test",hasValidNameParts:()=>true,normalizeText:v=>String(v??"").trim(),normalizeNullableText:v=>v?String(v).trim():null,normalizeContactNumber:v=>v,isValidPhilippineMobileNumber:()=>true,validateManualReservationCreator:async()=>9,normalizeReferenceNumber:v=>String(v??"").trim(),validateReferenceNumberByMethod:()=>({valid:true}),toNumber:v=>Number(v)};
 const fn=vm.runInNewContext(source.slice(a,b)+"return true;};createReservation",scope);
 const base={first_name:"Test",last_name:"Guest",contact_no:"09123456789",guest_count:2,items:[{accommodation_id:1}],proof_reference:"1234567890123",proof_image_data:"synthetic"};
 for(const [kind,method,type,expected] of [
  ["walkin","cash","full",true],["walkin","gcash","full",true],["walkin","paymaya","full",true],
  ["walkin","paypal","full",false],["walkin","cash","downpayment",false],
  ["facebook","gcash","downpayment",true],["facebook","paymaya","full",true],
  ["facebook","paypal","downpayment",false],["facebook","cash","full",false],["facebook","gcash","unknown",false],
  ["online","paypal","downpayment",true],["online","gcash","downpayment",false]
 ]){
  const request={source:kind==="online"?"online":"manual",created_by:9,body:{...base,reservation_type:kind,payment_method:method,payment_type:type}};
  if(expected)assert.equal(await fn(request),true);
  else await assert.rejects(fn(request),e=>e.status===400);
 }
 for(const kind of ["walkin","facebook"])for(const patch of [{proof_reference:""},{proof_image_data:""}]){
  await assert.rejects(fn({source:"manual",created_by:9,body:{...base,reservation_type:kind,payment_method:"gcash",payment_type:"full",...patch}}),e=>e.status===400);
 }
});
