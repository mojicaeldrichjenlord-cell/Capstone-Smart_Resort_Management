"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const base={id:9,booking_source:"online",payment_method:"paypal",reservation_status:"pending",payment_status:"pending",accommodation_total:8000,required_downpayment:4000,is_checked_in:0,checked_in_at:null};
function loadHandler(kind,row,changed=1){
 const file=kind==="admin"?"admin/adminBookingController.js":"shared/bookingController.js";
 const name=kind==="admin"?"updateAdminBookingStatus":"updatePaymentStatus";
 const next=kind==="admin"?"updateGuestAdjustment":"checkInBooking";
 const source=fs.readFileSync(path.join(__dirname,"../controllers",file),"utf8");
 const start=source.indexOf("exports."+name+" = async"),end=source.indexOf("exports."+next+" = async",start);
 assert.ok(start>=0&&end>start);
 const calls=[],ctx={exports:{},normalizeValue:v=>String(v||"").trim().toLowerCase(),VALID_BOOKING_STATUSES:["pending","approved","rejected","cancelled"],console:{error(){}},db:{promise:()=>({query:async(sql,args)=>{calls.push({sql,args});return /SELECT/i.test(sql)?[[row]]:[{affectedRows:changed}];}})}};
 vm.runInNewContext(source.slice(start,end),ctx);
 return {calls,handler:ctx.exports[name]};
}
async function run(kind,row,status,changed=1){
 const f=loadHandler(kind,row,changed);
 const res={code:200,body:null,status(code){this.code=code;return this},json(body){this.body=body;return this}};
 await f.handler({params:{id:9},body:kind==="admin"?{status}:{payment_status:status}},res);
 return {...f,res};
}
test("FIX-17 online payment status cannot be forged, reset or rejected through manual verification",async()=>{
 for(const status of ["paid","partially_paid","pending","unpaid","rejected"]){
  for(const row of [base,{...base,reservation_status:"approved",payment_status:"partially_paid"}]){
   const x=await run("payment",row,status);
   assert.equal(x.res.code,409);assert.equal(x.res.body.code,"ONLINE_PAYMENT_VERIFICATION_REQUIRED");
   assert.equal(x.calls.length,1);
  }
 }
});
test("FIX-17 online reservation status cannot bypass PayPal or audited cancellation",async()=>{
 for(const [oldStatus,newStatus] of [["pending","approved"],["pending","rejected"],["approved","pending"],["approved","rejected"]]){
  const x=await run("admin",{...base,reservation_status:oldStatus},newStatus);
  assert.equal(x.res.code,409);assert.equal(x.res.body.code,"ONLINE_RESERVATION_STATUS_LOCKED");
  assert.equal(x.calls.length,1);
 }
});
test("FIX-17 manual proof verification and status changes retain existing behavior and conditional update",async()=>{
 const row={...base,booking_source:"manual",payment_method:"gcash"};
 const x=await run("payment",row,"partially_paid");
 assert.equal(x.res.code,200);assert.equal(x.res.body.paid_amount,4000);assert.equal(x.res.body.remaining_balance,4000);
 assert.match(x.calls[1].sql,/NOT \(LOWER\(TRIM\(COALESCE\(booking_source.*payment_method.*'paypal'/);
 assert.match(x.calls[1].sql,/AND reservation_status = \?/);
 assert.equal((await run("payment",row,"partially_paid",0)).res.code,409);
 const a=await run("admin",row,"approved");
 assert.equal(a.res.code,200);assert.match(a.calls[1].sql,/NOT \(LOWER\(TRIM\(COALESCE\(booking_source.*payment_method.*'paypal'/);
 assert.equal((await run("admin",row,"approved",0)).res.code,409);
});

test("FIX-17 preserves historical online wallet proof verification; new checkout still PayPal-only",async()=>{
 const row={...base,payment_method:"gcash"};
 assert.equal((await run("payment",row,"partially_paid")).res.code,200);
});
