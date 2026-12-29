"use strict";
// No network requests, real payments, live database or real email.
const {test}=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const read=p=>fs.readFileSync(path.resolve(__dirname,"../..",p),"utf8");
const ctx={window:{},setTimeout};
vm.runInNewContext(read("frontend/sharedJS/paypal-existing-payment-retry.js"),ctx);
const {retryBusy}=ctx.window.ArvicPayPalRetry;
const busy={success:false,code:"PAYMENT_OPERATION_BUSY"};
const response=(status,data)=>({status,ok:status>=200&&status<300,json:async()=>data});
test("busy capture retries only the same reservation/order and accepts recorded success",async()=>{
 const identities=[],waits=[],id="/paypal/reservations/75/capture",body=JSON.stringify({orderId:"SAME-ORDER"});
 let i=0;
 const result=await retryBusy(async()=>{identities.push([id,body]);return ++i===3?response(200,{success:true,reservationCode:"QA"}):response(409,busy);},{sleep:async ms=>waits.push(ms)});
 assert.equal(result.data.reservationCode,"QA");assert.equal(identities.length,3);assert.ok(identities.every(x=>x[0]===id&&x[1]===body));assert.deepEqual(waits,[500,1000]);
});
test("legacy busy from previous backend is recognized but other 409/422/503 and network errors are not retried",async()=>{
 const legacy={message:"A payment operation is already processing or checkout is busy. Review the existing payment before trying again."};
 let i=0;assert.equal((await retryBusy(async()=>++i===1?response(409,legacy):response(200,{success:true}),{sleep:async()=>{}})).response.status,200);
 for(const [status,data] of [[409,{code:"PAYMENT_ORDER_UNVERIFIED"}],[409,{message:"Other conflict"}],[422,busy],[503,busy]]){
  let calls=0;const result=await retryBusy(async()=>{calls++;return response(status,data);},{sleep:async()=>assert.fail("must not retry")});assert.equal(result.response.status,status);assert.equal(calls,1);
 }
 await assert.rejects(retryBusy(async()=>{throw Error("network unavailable");},{sleep:async()=>assert.fail("must not retry")}),/network unavailable/);
});
test("persistent busy is bounded and never creates a new order",async()=>{
 const delays=[];let calls=0;
 const result=await retryBusy(async()=>{calls++;return response(409,busy);},{sleep:async ms=>delays.push(ms)});
 assert.equal(result.data.code,busy.code);assert.equal(calls,9);assert.equal(delays.reduce((a,b)=>a+b,0),23000);
});
test("backend lock serializes browser and webhook, typed busy does not run a second operation",async()=>{
 const source=read("backend/controllers/shared/paypalPaymentController.js"),start=source.indexOf("function lockedPaymentOperation(operation)"),end=source.indexOf("async function findRecordedPayPalCapture",start);
 let connections=0,commits=0,recorded=false,captures=0,releases=0,unblock,entered;
 const hold=new Promise(r=>unblock=r),inside=new Promise(r=>entered=r);
 const context={activePayPalReservations:new Set(),db:{promise:()=>({getConnection:async()=>{connections++;return {beginTransaction:async()=>{},commit:async()=>{commits++;},rollback:async()=>{},release:()=>{releases++;}};}})},getReservationForPayPal:async()=>({id:75}),console};
 vm.runInNewContext(source.slice(start,end),context);
 const handler=context.lockedPaymentOperation(async()=>{if(!recorded){captures++;entered();await hold;recorded=true;}return {status:200,body:{success:true}};});
 const req={params:{reservationId:75}},res=()=>({status(code){this.code=code;return this;},json(body){this.body=body;return this;}});
 const webhook=res(),browser=res();const first=handler(req,webhook);await inside;await handler(req,browser);
 assert.equal(browser.code,409);assert.equal(browser.body.code,busy.code);assert.equal(connections,1);assert.equal(captures,1);
 unblock();await first;assert.equal(webhook.code,200);
 const retry=res();await handler(req,retry);assert.equal(retry.code,200);assert.equal(captures,1);assert.equal(commits,2);assert.equal(releases,2);
});
test("all payment pages load the shared retry first and approved checkout cannot be restarted by SDK callbacks",()=>{
 for(const file of ["booking-payment","resume-payment","my-bookings"]){
  const html=read("frontend/customerHTML/"+file+".html");
  assert.ok(html.indexOf("paypal-existing-payment-retry.js?v=20261229-race")>=0);
  assert.ok(html.indexOf("paypal-existing-payment-retry.js")<html.indexOf(file+".js?v="));
 }
 const checkout=read("frontend/customerJS/booking-payment.js");
 assert.match(checkout,/async onApprove\(data\)\s*\{\s*if \(paypalApprovalObserved\) return;\s*paypalApprovalObserved = true/);
 assert.match(checkout,/onCancel\(\)\s*\{\s*if \(paypalApprovalObserved\) return/);
 assert.match(checkout,/onError\(error\)\s*\{\s*if \(paypalApprovalObserved\) return/);
 const failure=checkout.slice(checkout.indexOf("PayPal onApprove verification pending:"),checkout.indexOf("onCancel()",checkout.indexOf("PayPal onApprove verification pending:")));
 assert.match(failure,/Do not pay again/);assert.doesNotMatch(failure,/setCheckoutBusy\(false\)|clearPendingPayPalReservation/);
});
function emailFixture(){
 const source=read("backend/services/reservationEmailService.js"),module={exports:{}};
 const context={module,require:name=>name==="../utils/paypalDemoAccounts"?require(name):({}),process:{env:{}},console,Date,setInterval};
 vm.runInNewContext(source,context);
 return {context,config:module.exports.readConfig};
}
const env={BOOKING_EMAIL_ENABLED:"true",BOOKING_EMAIL_ACTIVATE_AT_UTC:"2026-12-22T00:00:00Z",BOOKING_EMAIL_MODE:"production",BOOKING_EMAIL_RELEASE_APPROVED:"true",DB_NAME:"defaultdb",BREVO_API_KEY:"fake",EMAIL_FROM:"qa@example.invalid",PAYPAL_DEMO_MODE:"true",PAYPAL_DEMO_USER_ID:"9",PAYPAL_DEMO_AMOUNT:"1"};
test("production demo email defaults off, requires a specific new-booking cutoff when opted in",()=>{
 const {config}=emailFixture();assert.equal(config(env).demoUserId,null);
 assert.throws(()=>config({...env,BOOKING_EMAIL_INCLUDE_DEMO:"true"}),/DEMO_ACTIVATE_AT_UTC/);
 for(const cutoff of ["2026-12-29","2026-02-30T00:00:00Z","2026-12-29T12:00:00+08:00"])assert.throws(()=>config({...env,BOOKING_EMAIL_INCLUDE_DEMO:"true",BOOKING_EMAIL_DEMO_ACTIVATE_AT_UTC:cutoff}),/DEMO_ACTIVATE_AT_UTC/);
 const c=config({...env,BOOKING_EMAIL_INCLUDE_DEMO:"true",BOOKING_EMAIL_DEMO_ACTIVATE_AT_UTC:"2026-12-29T04:30:00Z"});assert.equal(c.demoUserId,9);assert.equal(c.demoActivation,"2026-12-29 04:30:00");assert.equal(c.activation,"2026-12-22 00:00:00");
});
test("separate demo cutoff applies to confirmation and reminders, preserves real-payment and cancellation scope",()=>{
 const {context,config}=emailFixture(),c=config({...env,BOOKING_EMAIL_INCLUDE_DEMO:"true",BOOKING_EMAIL_DEMO_ACTIVATE_AT_UTC:"2026-12-29T04:30:00Z"});
 for(const kind of ["confirmation","checkin_reminder"]){
  const s=context.scope(kind,c);assert.match(s.eligible,/OR \(r.online_demo_capture=1.*r.user_id=\? AND v.capture_amount=1.00 AND TIMESTAMPADD.*v.paid_at\)>=CAST\(\? AS DATETIME\)\)/);
  assert.deepEqual(Array.from(s.params),[9,"2026-12-29 04:30:00"]);assert.match(s.eligible,/ABS\(v.capture_amount-/);
 }
 const cancelled=context.scope("cancellation",c);assert.deepEqual(Array.from(cancelled.params),[]);assert.match(cancelled.eligible,/COALESCE\(r.online_demo_capture,0\)=0/);assert.doesNotMatch(cancelled.eligible,/v.paid_at/);
});
test("Production multi-account demo email config keeps existing cutoff and validates additional account activation",()=>{
 const {config}=emailFixture();
 const both={...env,BOOKING_EMAIL_INCLUDE_DEMO:"true",BOOKING_EMAIL_DEMO_ACTIVATE_AT_UTC:"2026-12-29T04:30:00Z",PAYPAL_DEMO_USER_IDS:"9,11",PAYPAL_DEMO_ADDITIONAL_ACTIVATE_AT_UTC:"2026-12-29T05:00:00Z"};
 const c=config(both);
 assert.equal(c.demoUserId,9);assert.deepEqual(Array.from(c.demoAdditionalUserIds),[11]);
 assert.equal(c.demoActivation,"2026-12-29 04:30:00");assert.equal(c.demoAdditionalActivation,"2026-12-29 05:00:00");
 assert.throws(()=>config({...both,PAYPAL_DEMO_ADDITIONAL_ACTIVATE_AT_UTC:""}),/ACTIVATE_AT_UTC/);
 assert.throws(()=>config({...both,PAYPAL_DEMO_USER_IDS:"9,*"}),/PAYPAL_DEMO_USER_IDS/);
 assert.deepEqual(Array.from(config({...both,BOOKING_EMAIL_INCLUDE_DEMO:"false"}).demoAdditionalUserIds),[]);
});
