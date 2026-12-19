"use strict";
// Synthetic PayPal and SQL. Never contacts a payment provider or real database.
const {test}=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const hold=require("../utils/reservationPaymentHold");
const read=p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8");
const clone=x=>JSON.parse(JSON.stringify(x));
const base={id:45,reservation_code:"QA-DECLINE",user_id:9,booking_source:"online",payment_method:"paypal",reservation_status:"pending",payment_status:"pending",paid_amount:0,accommodation_total:8001,required_downpayment:4000.5,remaining_balance:8001,is_checked_in:0,checked_in_at:null,booking_terms_version:hold.PAYMENT_HOLD_TERMS_VERSION,payment_hold_due:1,hold_start_valid:1};
const tx={id:29,provider:"paypal",status:"pending",paypal_order_id:"ORDER-QA",paypal_order_status:"CREATED",paypal_capture_id:null,paypal_capture_status:null,paid_at:null,amount:4000.5,currency:"PHP"};
const capture={id:"CAP-QA",status:"DECLINED",amount:{value:"4000.50",currency_code:"PHP"},final_capture:true};
const order={id:"ORDER-QA",intent:"CAPTURE",purchase_units:[{reference_id:"QA-DECLINE",amount:{value:"4000.50",currency_code:"PHP"},payments:{captures:[capture]}}],links:[]};
function fixture(options={}){
 const state={row:{...base,...options.row},transactions:clone(options.transactions||[tx])},calls=[];
 let draft;
 const db={promise:()=>({getConnection:async()=>({
  beginTransaction:async()=>{calls.push("begin");draft=clone(state);},
  rollback:async()=>{calls.push("rollback");draft=null;},
  commit:async()=>{calls.push("commit");Object.assign(state,draft);draft=null;},
  release:()=>{},
  query:async(sql,params=[])=>{
   assert.ok(draft,"all writes require a transaction");const q=sql.replace(/\s+/g," ").trim();calls.push(q);
   if(q.includes("FROM reservations WHERE id = ? LIMIT 1 FOR UPDATE"))return [[clone(draft.row)]];
   if(q.includes("AS payment_hold_due FROM reservations"))return [[{payment_hold_due:draft.row.payment_hold_due}]];
   if(q.includes("AS expired_items FROM reservation_items"))return [[{item_count:1,expired_items:0}]];
   if(q.startsWith("SELECT id FROM payment_transactions")&&q.includes("id < ?"))return [draft.transactions.filter(t=>t.provider==="paypal"&&t.id<params[1]&&!hold.isSafelyVoidedTransaction(t))];
   if(q.startsWith("SELECT id FROM payment_transactions")&&q.includes("paypal_capture_status"))return [draft.transactions.filter(t=>t.provider==="paypal"&&(t.paypal_capture_id||t.paypal_capture_status==="COMPLETED"))];
   if(q.includes("FROM payment_transactions")&&q.includes("ORDER BY id DESC"))return [clone(draft.transactions.filter(t=>t.provider==="paypal").sort((a,b)=>b.id-a.id).slice(0,1))];
   if(q.includes("FROM payment_transactions")&&q.includes("AND paypal_order_id = ?"))return [clone(draft.transactions.filter(t=>t.paypal_order_id===params[1]))];
   if(q.includes("FROM payment_transactions")&&q.includes("FOR UPDATE"))return [clone(draft.transactions)];
   if(q.startsWith("UPDATE payment_transactions")&&q.includes("status='failed'")){
    if(options.writeFailure)return [{affectedRows:0}];
    const t=draft.transactions.find(t=>t.id===params[2]);assert.ok(t);Object.assign(t,{paypal_order_status:params[0],paypal_capture_id:params[1],paypal_capture_status:"DECLINED",status:"failed"});return [{affectedRows:1}];
   }
   if(q.startsWith("UPDATE reservations SET payment_status='unpaid'")){draft.row.payment_status="unpaid";return [{affectedRows:1}];}
   if(q.startsWith("UPDATE reservations SET reservation_status='cancelled'")){draft.row.reservation_status="cancelled";draft.row.payment_status="unpaid";draft.row.note=params[0];return [{affectedRows:1}];}
   throw Error("Unexpected SQL: "+q);
  }
 })})};
 const provider={getPayPalOrder:async()=>{calls.push("get-order");if(options.orderError)throw options.orderError;return clone(options.order||order);},getPayPalCapture:async id=>{calls.push("get-capture");assert.equal(id,capture.id);if(options.captureError)throw options.captureError;return clone(options.capture||capture);},createPayPalOrder:async()=>{calls.push("new-charge");throw Error("no create expected");},capturePayPalOrder:async()=>{calls.push("capture-charge");throw Error("no capture expected");}};
 const module={exports:{}};
 vm.runInNewContext(read("controllers/shared/paypalPaymentController.js")+"\nmodule.exports.testWorker=expireOnePaymentHold;",{module,exports:module.exports,process:{env:{}},console:{error(){},warn(){}},require(n){if(n.endsWith("reservationPaymentHold"))return hold;if(n.endsWith("/config/db"))return db;if(n.endsWith("paypalService"))return provider;throw Error(n);}});
 async function invoke(name,action="status",owner=9){const res={status(code){this.code=code;return this;},json(body){this.body=body;return this;}};await module.exports[name]({params:{reservationId:"45"},body:{action,orderId:"ORDER-QA"},receiptViewer:{role:"customer",id:owner}},res);return res;}
 return {state,calls,worker:()=>module.exports.testWorker(45),recover:(action,owner)=>invoke("recoverPayment",action,owner),create:()=>invoke("createOrderForReservation"),capture:()=>invoke("captureOrderForReservation")};
}
function noCharge(f){assert.ok(!f.calls.includes("new-charge"));assert.ok(!f.calls.includes("capture-charge"));assert.equal(f.state.row.paid_amount,0);}
function preserved(f){noCharge(f);assert.equal(f.state.transactions[0].status,"pending");assert.equal(f.state.transactions[0].paypal_capture_id,null);assert.equal(f.state.row.reservation_status,"pending");}
test("live-shaped final decline (missing order status, empty links) is verified via both GETs and expired; capture retained",async()=>{
 const f=fixture();assert.equal(await f.worker(),"expired");assert.equal(f.state.row.reservation_status,"cancelled");assert.equal(f.state.row.payment_status,"unpaid");assert.equal(f.state.transactions[0].status,"failed");assert.equal(f.state.transactions[0].paypal_capture_id,capture.id);assert.equal(f.state.transactions[0].paypal_capture_status,"DECLINED");assert.equal(f.state.transactions[0].paypal_order_status,null);assert.equal(f.state.transactions[0].paid_at,null);assert.ok(f.calls.indexOf("get-capture")>f.calls.indexOf("get-order"));noCharge(f);
});
test("explicit COMPLETED order with final DECLINED capture becomes unpaid, not confirmed, supports eligible cancellation",async()=>{
 const f=fixture({order:{...order,status:"COMPLETED"},row:{payment_hold_due:0}});const response=await f.recover();assert.equal(response.code,200);assert.equal(response.body.state,"closed");assert.equal(f.state.row.payment_status,"unpaid");assert.equal(f.state.row.reservation_status,"pending");assert.equal(f.state.transactions[0].paypal_order_status,"COMPLETED");await hold.assertCancellationPaymentSafe(f.state.row,{query:async()=>[f.state.transactions]});assert.equal((await f.recover("continue")).body.state,"closed");assert.equal((await f.create()).code,409);assert.equal((await f.capture()).code,409);noCharge(f);
});
test("active hold is not expired by worker",async()=>{const f=fixture({row:{payment_hold_due:0}});assert.equal(await f.worker(),"unchanged");preserved(f);assert.ok(!f.calls.includes("get-order"));});
test("verified record left by recovery can be released by worker without new payment",async()=>{const f=fixture();assert.equal((await f.recover()).body.state,"closed");assert.equal(await f.worker(),"expired");assert.equal(f.calls.filter(x=>x==="get-capture").length,1);noCharge(f);});
test("non-owner cannot verify or change a declined transaction",async()=>{const f=fixture();assert.equal((await f.recover("status",10)).code,404);preserved(f);assert.ok(!f.calls.includes("get-order"));});
const alterCapture=patch=>({...order,purchase_units:[{...order.purchase_units[0],payments:{captures:[{...capture,...patch}]}}]});
const alterPayment=patch=>({...order,purchase_units:[{...order.purchase_units[0],payments:{captures:[capture],...patch}}]});
for(const [label,options] of [
 ["approved order",{order:{...order,status:"APPROVED"}}],
 ["missing order status with actionable link",{order:{...order,links:[{rel:"capture"}]}}],
 ["missing order status and missing links",{order:{...order,links:undefined}}],
 ["wrong checkout reference",{order:{...order,purchase_units:[{...order.purchase_units[0],reference_id:"OTHER"}]}}],
 ["wrong checkout identity",{order:{...order,id:"OTHER"}}],
 ["wrong intent",{order:{...order,intent:"AUTHORIZE"}}],
 ["non-final decline",{order:alterCapture({final_capture:false})}],
 ["pending capture",{order:alterCapture({status:"PENDING"})}],
 ["failed but not verified declined",{order:alterCapture({status:"FAILED"})}],
 ["partial capture amount",{order:alterCapture({amount:{value:"1.00",currency_code:"PHP"}})}],
 ["wrong capture currency",{order:alterCapture({amount:{value:"4000.50",currency_code:"USD"}})}],
 ["authorization evidence",{order:alterPayment({authorizations:[{id:"AUTH"}]})}],
 ["refund evidence",{order:alterPayment({refunds:[{id:"REF"}]})}],
 ["multiple captures",{order:alterPayment({captures:[capture,{...capture,id:"OTHER"}]})}],
 ["provider GET capture returns pending",{capture:{...capture,status:"PENDING"}}],
 ["provider GET capture returns another ID",{capture:{...capture,id:"OTHER"}}],
 ["provider GET capture references another order",{capture:{...capture,supplementary_data:{related_ids:{order_id:"OTHER"}}}}],
 ["provider GET capture returns wrong amount",{capture:{...capture,amount:{value:"1.00",currency_code:"PHP"}}}],
 ["provider GET capture unavailable",{captureError:Error("provider outage")}],
 ["database guarded write failed",{writeFailure:true}],
 ["another unresolved payment transaction",{transactions:[tx,{...tx,id:30,provider:"cash",paypal_order_id:null}]}],
])test("fails closed: "+label,async()=>{const f=fixture(options);assert.equal(await f.worker(),"review");preserved(f);assert.ok(f.calls.includes("rollback"));});
test("order 404 remains unresolved; no release",async()=>{const f=fixture({orderError:Object.assign(Error("not found"),{status:404,paypal:{name:"RESOURCE_NOT_FOUND",details:[{issue:"INVALID_RESOURCE_ID"}]}})});assert.equal((await f.recover()).body.state,"review");assert.equal(await f.worker(),"review");preserved(f);});
test("direct create/capture cannot retry a known provider decline before local reconciliation",async()=>{const f=fixture({row:{payment_hold_due:0},order:{...order,status:"APPROVED"}});assert.equal((await f.create()).code,409);assert.equal((await f.capture()).code,409);preserved(f);});
test("stored decline requires precise durable evidence; a generic failure cannot release/cancel",async()=>{const good={...tx,status:"failed",paypal_capture_status:"DECLINED",paypal_capture_id:"CAP-QA",paypal_order_status:null};assert.equal(hold.canReleaseHold(base,[good]),true);for(const bad of [{...good,status:"pending"},{...good,paypal_order_status:"APPROVED"},{...good,paypal_capture_status:"PENDING"},{...good,paypal_capture_id:null},{...good,paid_at:"2026-12-18"}]){assert.equal(hold.canReleaseHold(base,[bad]),false);await assert.rejects(hold.assertCancellationPaymentSafe(base,{query:async()=>[[bad]]}),e=>e.status===409);}});
test("capture lookup uses authenticated GET only, validates identifier, and never sends payment mutation",async()=>{const calls=[],module={exports:{}};vm.runInNewContext(read("services/paypalService.js"),{module,exports:module.exports,process:{env:{PAYPAL_BASE_URL:"https://example.invalid",PAYPAL_CLIENT_ID:"fake",PAYPAL_CLIENT_SECRET:"fake"}},Buffer,require(n){assert.equal(n,"axios");return {post:async(url)=>{calls.push(url);assert.match(url,/oauth2\/token$/);return {data:{access_token:"fake-token",expires_in:1800}};},get:async(url,opts)=>{calls.push(url);assert.equal(opts.headers.Authorization,"Bearer fake-token");return {data:capture};}};}});assert.equal((await module.exports.getPayPalCapture("CAP-QA")).id,"CAP-QA");assert.deepEqual(calls,["https://example.invalid/v1/oauth2/token","https://example.invalid/v2/payments/captures/CAP-QA"]);await assert.rejects(module.exports.getPayPalCapture("../order"),e=>e.status===400);});
test("declined capture plus another unresolved local record rolls back recovery too",async()=>{const f=fixture({transactions:[tx,{...tx,id:30,provider:"cash",paypal_order_id:null}]});const response=await f.recover();assert.equal(response.code,409);preserved(f);assert.equal(f.state.row.payment_status,"pending");});
test("verified declined capture cannot overwrite a locally recorded paid or checked-in reservation",async()=>{for(const row of [{payment_status:"partially_paid",paid_amount:4000.5},{is_checked_in:1},{checked_in_at:"2026-12-19 08:00:00"}]){const f=fixture({row});assert.equal(await f.worker(),"unchanged");assert.ok(!f.calls.includes("get-order"));assert.equal(f.state.transactions[0].paypal_capture_id,null);}});
