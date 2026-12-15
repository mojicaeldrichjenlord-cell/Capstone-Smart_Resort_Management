"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const read=p=>fs.readFileSync(path.join(__dirname,"../..",p),"utf8");
test("staff cancellation verifies pending payment without starting a new capture",async()=>{
 const source=read("backend/controllers/shared/paypalPaymentController.js");
 const start=source.indexOf("exports.reconcileForStaffCancellation=async function"),end=source.indexOf("// Webhooks",start);
 const row={booking_source:"online",payment_method:"paypal",reservation_status:"pending",payment_status:"pending",paid_amount:0};
 const transaction={id:1,provider:"paypal",status:"pending",paypal_order_id:"ORDER",paypal_order_status:"CREATED",amount:500,currency:"PHP"};
 let state="voided",calls=0,updates=0;
 const ctx={exports:{},getReservationForPayPal:async()=>row,normalizeStatus:v=>String(v||"").toLowerCase(),isSafelyVoidedTransaction:t=>t.paypal_order_status.toLowerCase()==="voided"&&!t.paypal_capture_id,validOrderId:()=>true,getPayPalOrder:async()=>({id:"ORDER",status:state,purchase_units:[{}]}),getPayPalChargeAmount:()=>500,buildPayPalPaymentPlan:()=>({}),assertPayPalOrder:()=>{},PAYPAL_CURRENCY:"PHP",captureExistingOrder:async(req)=>{assert.equal(req.body.eventType,"PAYMENT.CAPTURE.COMPLETED");calls++;return {status:200,body:{alreadyCaptured:false}}},console};
 vm.runInNewContext(source.slice(start,end),ctx);
 const connection={query:async sql=>{if(sql.startsWith("SELECT"))return [[{...transaction}]];updates++;return [{affectedRows:1}];}};
 const f=ctx.exports.reconcileForStaffCancellation;assert.equal(await f(1,connection),"safe");assert.equal(updates,1);assert.equal(calls,0);
 state="created";assert.equal(await f(1,connection),"review");state="approved";assert.equal(await f(1,connection),"review");assert.equal(calls,0);
 state="completed";assert.equal(await f(1,connection),"confirmed");assert.equal(calls,1);
 ctx.getPayPalOrder=async()=>{throw Error("offline")};assert.equal(await f(1,connection),"review");
});
test("summary shortcuts and modal remain accessible; cancellation audit preserved",()=>{
 for(const [name,count] of [["Reservations",2],["Guests",4]]){const h=read("frontend/frontdeskHTML/frontdesk"+name+".html");assert.equal([...h.matchAll(/data-record-summary-view=/g)].length,count);assert.match(h,/data-record-summary-reset/);assert.doesNotThrow(()=>new vm.Script(read("frontend/frontdeskJS/frontdesk"+name+".js")));}
 const modal=read("frontend/sharedJS/frontdesk-cancellation-rev01.js");assert.match(modal,/data-other-detail hidden/);assert.match(modal,/Customer Request/);assert.match(modal,/PAYPAL_PAYMENT_RECONCILED/);assert.doesNotThrow(()=>new vm.Script(modal));
 const c=read("backend/controllers/frontdesk/frontdeskCancellationController.js");assert.match(c,/INSERT INTO reservation_cancellation_audit/);assert.match(c,/PAYPAL_PAYMENT_RECONCILED/);
});
