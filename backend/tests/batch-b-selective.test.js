"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const read=p=>fs.readFileSync(path.join(__dirname,"../..",p),"utf8");
const hold=require("../utils/reservationPaymentHold");
const cancellation=require("../utils/customerCancellationWindow");
const bookingSource=read("backend/controllers/shared/bookingController.js");
const adminSource=read("backend/controllers/admin/adminBookingController.js");
const pending={id:17,user_id:9,booking_source:"online",payment_method:"paypal",payment_status:"pending",paid_amount:0,reservation_status:"pending",is_checked_in:0,checked_in_at:null,cancellation_seconds_remaining:200};
const unresolved={provider:"paypal",status:"pending",paypal_order_id:"ORDER-1",paypal_order_status:"CREATED",paid_at:null,paypal_capture_id:null,paypal_capture_status:null};
const safeVoid={...unresolved,paypal_order_status:"VOIDED"};
function dbFixture(row,tx=[],scope="customer"){
 const events=[];
 const connection={beginTransaction:async()=>{events.push("begin");},commit:async()=>events.push("commit"),rollback:async()=>events.push("rollback"),release:()=>events.push("release"),query:async(sql)=>{
  events.push(sql);
  if(sql.includes("FROM reservations")&&sql.includes("FOR UPDATE"))return [[row]];
  if(sql.includes("FROM payment_transactions"))return [tx];
  if(sql.includes("UPDATE reservations"))return [{affectedRows:1}];
  if(sql.includes("FROM reservation_items"))return [[{item_count:1,invalid_items:0,earliest_checkin:"2099-11-17 07:00:00"}]];
  throw Error("Unexpected SQL "+sql);
 }};
 const ctx={exports:{},console:{error(){}},require:n=>{
  if(n.endsWith("/config/db"))return {promise:()=>({getConnection:async()=>connection,query:connection.query})};
  if(n.endsWith("/reservationPaymentHold"))return hold;
  if(n.endsWith("/customerCancellationWindow"))return cancellation;
  if(n.endsWith("/checkInWindow"))return {getManilaDateTimeKey:()=>"2099-11-16 19:00:00"};
  return {};
 }};
 vm.runInNewContext(scope==="admin"?adminSource:bookingSource,ctx);
 const run=async(name,body={})=>{
  const res={status(code){this.code=code;return this;},json(data){this.data=data;return this;}};
  await ctx.exports[name]({params:{id:"17"},customerUser:{id:9},body},res);return res;
 };
 return {events,run};
}
test("Batch B cancellation of unresolved online payment blocked under same reservation lock",async()=>{
 for(const scope of ["customer","admin"]){
  const f=dbFixture(pending,[unresolved],scope);const r=await f.run(scope==="admin"?"updateAdminBookingStatus":"cancelBooking",{status:"cancelled"});
  assert.equal(r.code,409);assert.ok(f.events.some(s=>s.includes("FROM reservations")&&s.includes("FOR UPDATE")));assert.ok(f.events.includes("rollback"));assert.ok(!f.events.some(s=>s.includes("UPDATE reservations")));
 }
});
test("Batch B empty and safely voided holds preserve original cancellation window and no financial updates",async()=>{
 for(const scope of ["customer","admin"])for(const tx of [[],[safeVoid]]){
  const f=dbFixture(pending,tx,scope),r=await f.run(scope==="admin"?"updateAdminBookingStatus":"cancelBooking",{status:"cancelled"});
  assert.equal(r.code,200);assert.ok(f.events.includes("commit"));assert.ok(!f.events.includes("rollback"));assert.ok(f.events.some(x=>x.includes("UPDATE reservations SET reservation_status")));
 }
 const f=dbFixture({...pending,cancellation_seconds_remaining:0});assert.equal((await f.run("cancelBooking")).code,400);
});
test("Batch B verified paid customer cancellation and manual staff cancellation still work",async()=>{
 const paid=dbFixture({...pending,paid_amount:500,payment_status:"partially_paid",reservation_status:"approved"});
 assert.equal((await paid.run("cancelBooking")).code,200);
 const manual=dbFixture({...pending,booking_source:"manual",payment_method:"cash",reservation_status:"approved"},[],"admin");
 assert.equal((await manual.run("updateAdminBookingStatus",{status:"cancelled"})).code,200);
});
test("Batch B cannot manually approve an unpaid online PayPal reservation",async()=>{
 const f=dbFixture(pending,[],"admin");assert.equal((await f.run("updateAdminBookingStatus",{status:"approved"})).code,409);assert.ok(!f.events.some(s=>s.includes("UPDATE reservations")));
 const paySection=bookingSource.slice(bookingSource.indexOf("exports.updatePaymentStatus ="),bookingSource.indexOf("exports.checkInBooking ="));
 assert.match(paySection,/ONLINE_PAYMENT_VERIFICATION_REQUIRED/);assert.match(paySection,/AND NOT \(LOWER\(TRIM\(COALESCE\(booking_source/);
});
test("Batch B conflict check locks accommodation and blocks pending overlapping records; cancelled holds no longer block",async()=>{
 const start=bookingSource.indexOf("async function checkReservationConflicts("),end=bookingSource.indexOf("// ============================================================",start);
 const checker=vm.runInNewContext(bookingSource.slice(start,end)+"\ncheckReservationConflicts",{findOverlappingDraftItems:()=>null});
 const item={accommodation_id:5,check_in_date:"2099-12-20",check_in_time:"07:00:00",check_out_date:"2099-12-20",check_out_time:"17:00:00"};
 let blocked=true,queries=[];
 const connection={async query(sql){queries.push(sql);if(sql.includes("SELECT id FROM accommodations"))return [[{id:5}]];assert.match(sql,/NOT IN \('cancelled', 'rejected', 'completed', 'no_show'\)/);assert.match(sql,/LIMIT 1 FOR UPDATE/);return [blocked?[{accommodation_name:"Test Room"}]:[]];}};
 await assert.rejects(checker(connection,[item],null,true),e=>e.status===409);
 assert.ok(queries[0].includes("FOR UPDATE"));blocked=false;await checker(connection,[item],null,true);
});
test("Batch B hold version matches backend consent and customer terms",()=>{
 assert.equal(hold.PAYMENT_HOLD_TERMS_VERSION,require("../utils/termsConsent").BOOKING_TERMS_VERSION);
 assert.ok(read("frontend/customerJS/booking-payment.js").includes(hold.PAYMENT_HOLD_TERMS_VERSION));
 assert.ok(read("frontend/customerHTML/booking-payment.html").includes(hold.PAYMENT_HOLD_TERMS_VERSION));
 assert.match(read("backend/server.js"),/startPaymentHoldWorker\(\)/);
});
test("Batch B only unpaid online PayPal shows recovery; expiration changes action to status-only",()=>{
 const s=read("frontend/customerJS/my-bookings.js"),a=s.indexOf("function canRecoverPayment("),b=s.indexOf("function refreshPaymentHoldTimers(",a);
 const {canRecoverPayment,paymentHoldEnded,paymentHoldText}=vm.runInNewContext(s.slice(a,b)+"\n({canRecoverPayment,paymentHoldEnded,paymentHoldText})",{Date:{now:()=>1000}});
 const b0={...pending,status:"pending",holdDeadline:61000};
 assert.equal(canRecoverPayment(b0),true);assert.match(paymentHoldText(b0),/1:00/);
 assert.equal(paymentHoldEnded({...b0,holdDeadline:1000}),true);
 for(const patch of [{booking_source:"manual"},{payment_method:"cash"},{payment_status:"partially_paid",paid_amount:500},{status:"cancelled"},{is_checked_in:1}])assert.equal(canRecoverPayment({...b0,...patch}),false);
 const h=read("frontend/customerHTML/my-bookings.html");assert.match(h,/id="mbPaymentDialog"/);assert.match(s,/href="booking-receipt\.html\?id=\$\{booking.id\}"/);assert.match(s,/class="btn-primary mb-release-receipt"/);assert.doesNotMatch(h,/id="mbReceiptDialog"/);assert.match(h,/id="customerCancelDialog"/);
 assert.match(s,/body:JSON.stringify\(\{action:"status"\}\)/);assert.match(s,/resume-payment\.html\?id=/);
});
test("Batch B recovery route shares signed reservation authorization, webhook verifies separately",()=>{
 const handlers=[],auth=()=>{},recover=()=>{},webhook=()=>{};
 const router={get:(...args)=>handlers.push(args),post:(...args)=>handlers.push(args)};
 const ctx={module:{exports:{}},require:p=>p==="express"?{Router:()=>router}:p.includes("initialPayPalAuth")?{requireInitialPayPalAuthorization:auth}:{getPayPalClientConfig(){},createOrderForReservation(){},captureOrderForReservation(){},recoverPayment:recover,handlePayPalWebhook:webhook}};
 vm.runInNewContext(read("backend/routes/paypalRoutes.js"),ctx);
 const a=handlers.find(x=>x[0].endsWith("/recover")),b=handlers.find(x=>x[0]==="/webhook");
 assert.equal(a[1],auth);assert.equal(a[2],recover);assert.equal(b[1],webhook);
});
test("Batch B uncertain payment evidence cannot be released on cancellation",async()=>{
 const c={query:async()=>[[{...safeVoid,paypal_capture_id:"CAPTURE"}]]};
 await assert.rejects(hold.assertCancellationPaymentSafe(pending,c),e=>e.status===409);
 await assert.rejects(hold.assertCancellationPaymentSafe({...pending,payment_status:"partially_paid"},c),e=>e.status===409);
});
