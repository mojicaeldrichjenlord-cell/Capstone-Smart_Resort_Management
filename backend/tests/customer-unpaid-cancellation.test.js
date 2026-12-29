"use strict";
const {test}=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const {assertCancellationPaymentSafe}=require("../utils/reservationPaymentHold");
const read=p=>fs.readFileSync(path.join(__dirname,"../..",p),"utf8");
const booking={id:123,reservation_code:"QA-123",reservation_status:"pending",booking_source:"online",payment_method:"paypal",payment_status:"pending",paid_amount:0,is_checked_in:0,checked_in_at:null};
const txn={provider:"paypal",status:"pending",payment_purpose:"reservation_payment",paypal_order_id:"QAORDER123",paypal_order_status:"CREATED",paypal_capture_id:null,paypal_capture_status:null,paid_at:null,amount:"1.00",currency:"PHP"};
const order={id:"QAORDER123",intent:"CAPTURE",status:"CREATED",purchase_units:[{reference_id:"QA-123",amount:{value:"1.00",currency_code:"PHP"}}]};
const opt=(value)=>({allowCreatedCheckout:true,getOrder:async(id)=>{assert.equal(id,txn.paypal_order_id);return value;}});
const c=(rows)=>({query:async(sql,params)=>{assert.match(sql,/FOR UPDATE/);assert.deepEqual(params,[123]);return [rows];}});
test("fresh provider-verified CREATED checkout can be locally cancelled, including PHP 1 demo",async()=>{
 assert.deepEqual(await assertCancellationPaymentSafe(booking,c([txn]),opt(order)),{verifiedCreatedCheckout:true});
 const normal={...txn,amount:"4000.00"},normalOrder={...order,purchase_units:[{reference_id:"QA-123",amount:{value:"4000.00",currency_code:"PHP"}}]};
 assert.deepEqual(await assertCancellationPaymentSafe(booking,c([normal]),opt(normalOrder)),{verifiedCreatedCheckout:true});
});
test("verified CREATED is customer-only and does not release historical or ambiguous reservations",async()=>{
 for(const row of [{...booking,reservation_status:"approved"},{...booking,is_checked_in:1},{...booking,paid_amount:1},{...booking,checked_in_at:"now"}]){
  await assert.rejects(assertCancellationPaymentSafe(row,c([txn]),opt(order)),e=>e.status===409);
 }
 await assert.rejects(assertCancellationPaymentSafe(booking,c([txn])),e=>e.status===409);
 await assert.rejects(assertCancellationPaymentSafe(booking,c([txn,{...txn,paypal_order_id:"OTHER"}]),opt(order)),e=>e.status===409);
});
test("approved, completed, malformed, captured, wrong ID/amount/currency/reference, and provider errors stay blocked",async()=>{
 for(const bad of [
  {...order,status:"APPROVED"},{...order,status:"COMPLETED"},{...order,status:"PAYER_ACTION_REQUIRED"},
  {...order,intent:"AUTHORIZE"},{...order,id:"OTHER"},null,{...order,purchase_units:[]},
  {...order,purchase_units:[{...order.purchase_units[0],reference_id:"OTHER"}]},
  {...order,purchase_units:[{...order.purchase_units[0],amount:{value:"2.00",currency_code:"PHP"}}]},
  {...order,purchase_units:[{...order.purchase_units[0],amount:{value:"1.00",currency_code:"USD"}}]},
  {...order,purchase_units:[{...order.purchase_units[0],payments:{captures:[{id:"CAP"}]}}]},
  {...order,purchase_units:[{...order.purchase_units[0],payments:{authorizations:[{id:"AUTH"}]}}]},
  {...order,purchase_units:[{...order.purchase_units[0],payments:{unknown:[]}}]},
 ]){
  await assert.rejects(assertCancellationPaymentSafe(booking,c([txn]),opt(bad)),e=>e.status===409);
 }
 const errors=[Object.assign(new Error("resource missing"),{status:404}),new Error("timeout")];
 for(const error of errors)await assert.rejects(assertCancellationPaymentSafe(booking,c([txn]),{allowCreatedCheckout:true,getOrder:async()=>{throw error;}}),e=>e.status===409);
});
test("capture evidence and invalid stored status never make provider request",async()=>{
 for(const patch of [{paypal_capture_id:"CAP"},{paypal_capture_status:"PENDING"},{paid_at:"now"},{paypal_order_status:"APPROVED"},{provider:"cash"},{payment_purpose:"remaining_balance"},{paypal_order_id:""}]){
  await assert.rejects(assertCancellationPaymentSafe(booking,c([{...txn,...patch}]),{allowCreatedCheckout:true,getOrder:async()=>assert.fail("must not read provider for ambiguous local evidence")}),e=>e.status===409);
 }
});
test("customer cancellation holds reservation lock through provider validation and marks reservation cancelled/unpaid atomically",async()=>{
 const src=read("backend/controllers/shared/bookingController.js"),a=src.indexOf("exports.cancelBooking ="),b=src.indexOf("// BACKEND/API HANDLER: Get booking receipt",a);
 const calls=[],connection={beginTransaction:async()=>calls.push("begin"),commit:async()=>calls.push("commit"),rollback:async()=>calls.push("rollback"),release:()=>calls.push("release"),query:async(sql,params)=>{
  calls.push(sql);
  if(sql.startsWith("SELECT r.id")){assert.match(sql,/r.user_id = \?.*FOR UPDATE/);return [[{...booking,cancellation_seconds_remaining:60}]];}
  if(sql.startsWith("SELECT provider"))return [[txn]];
  if(sql.startsWith("UPDATE reservations"))return [{affectedRows:1}];
  throw new Error(sql);
 }};
 const ctx={exports:{},db:{promise:()=>({getConnection:async()=>connection})},console,canCustomerCancel:()=>true,cancellationSecondsSql:()=>"60",assertCancellationPaymentSafe:(r,c,o)=>assertCancellationPaymentSafe(r,c,{...o,getOrder:async()=>{calls.push("provider verified");return order;}})};
 vm.runInNewContext(src.slice(a,b),ctx);
 const response={status(n){this.code=n;return this;},json(b){this.body=b;return this;}};
 await ctx.exports.cancelBooking({params:{id:123},customerUser:{id:9}},response);
 assert.equal(response.code,200);assert.match(response.body.message,/No PayPal payment was captured/);
 const update=calls.findIndex(x=>x.startsWith("UPDATE reservations"));assert.ok(calls.indexOf("provider verified")<update);assert.match(calls[update],/reservation_status = 'cancelled'.*payment_status = 'unpaid'/);assert.ok(update<calls.indexOf("commit"));
 const controller=read("backend/controllers/shared/paypalPaymentController.js"),capture=controller.slice(controller.indexOf("async function captureExistingOrder"),controller.indexOf("exports.captureOrderForReservation"));
 assert.match(capture,/\["pending", "approved"\]\.includes\(reservationStatus\)/);
 assert.ok(capture.indexOf('["pending", "approved"].includes(reservationStatus)')<capture.indexOf("capturePayPalOrder("));
});
