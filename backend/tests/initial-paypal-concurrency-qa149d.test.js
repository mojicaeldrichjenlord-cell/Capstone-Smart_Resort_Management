"use strict";
// QA-149D: execute actual controller handlers in an isolated VM. The provider
// and transactional DB are synthetic. This does not simulate real InnoDB locks.
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const source=fs.readFileSync(path.join(__dirname,"../controllers/shared/paypalPaymentController.js"),"utf8");
const copy=x=>JSON.parse(JSON.stringify(x));
function mount(options={}){
 const row={id:17,reservation_code:"TEST-17",user_id:9,created_by:null,booking_source:"online",accommodation_total:1000,required_downpayment:500,paid_amount:0,remaining_balance:1000,payment_method:"paypal",payment_status:"pending",reservation_status:"pending",is_checked_in:0,checked_in_at:null,entrance_fee_paid:0,entrance_fee_collected:0,note:"",...options.row};
 const existing={id:1,reservation_id:17,provider:"paypal",paypal_order_id:"ORDER-1",paypal_order_status:"CREATED",paypal_capture_id:null,paypal_capture_status:null,amount:500,currency:"PHP",status:"pending",...options.transaction};
 const state={row,transactions:options.empty?[]:[existing,...(options.extraTransactions||[])]};
 const events=[],diagnostics=[],remote={create:0,get:0,capture:0},orders=new Map();
 const amount=Number(existing.amount);
 function order(id,status="APPROVED",value=amount,currency="PHP"){
  const unit={amount:{value:String(value),currency_code:currency}};
  if(status==="COMPLETED")unit.payments={captures:[{id:"CAP-"+id,status:"COMPLETED",amount:{value:String(value),currency_code:currency},create_time:options.captureTime||"2026-12-01T00:00:01Z"}]};
  return {id,status,purchase_units:[unit]};
 }
 for(const x of state.transactions)orders.set(x.paypal_order_id,order(x.paypal_order_id,options.providerStatus||"APPROVED"));
 let failWrite=Boolean(options.failWrite),pause=options.pause;
 const db={promise:()=>({async query(sql,params){assert.match(sql,/SELECT DISTINCT p.reservation_id/);return [state.transactions.filter(x=>x.paypal_order_id===params[0]).map(x=>({reservation_id:x.reservation_id}))];},async getConnection(){
  let tx,locked=false,started=false;
  return {
   async beginTransaction(){assert.equal(started,false);started=true;tx=copy(state);events.push("begin");},
   async query(sql,params=[]){
    assert.equal(started,true);sql=sql.replace(/\s+/g," ").trim();const p=Array.from(params);
    if(/FROM reservations WHERE id = \? LIMIT 1 FOR UPDATE/.test(sql)){
     assert.equal(locked,false);locked=true;events.push("reservation-lock");return [[copy(tx.row)]];
    }
    assert.equal(locked,true,"all payment queries require reservation row lock first");
    if(sql.includes("AS payment_hold_due FROM reservations"))return [[{payment_hold_due:row.payment_hold_due}]];
    if(sql.includes("AS expired_items FROM reservation_items"))return [[{item_count:1,expired_items:options.expired?1:0}]];
    if(/^SELECT id FROM payment_transactions/.test(sql)&&sql.includes("id < ?"))return [tx.transactions.filter(x=>x.id<p[1]&&(String(x.paypal_order_status).toLowerCase()!=="voided"||x.paypal_capture_id||x.paypal_capture_status||x.paid_at)).map(x=>({id:x.id}))];
    if(/^SELECT id FROM payment_transactions/.test(sql)&&sql.includes("paypal_capture_status"))return [tx.transactions.filter(x=>x.paypal_capture_status==="COMPLETED"||x.paypal_capture_id).map(x=>({id:x.id}))];
    if(sql.includes("COUNT(*) AS total"))return [[{total:tx.transactions.length}]];
    if(sql.includes("ORDER BY id DESC"))return [tx.transactions.slice().sort((a,b)=>b.id-a.id).slice(0,1)];
    if(sql.includes("AND paypal_order_id = ?"))return [tx.transactions.filter(x=>x.paypal_order_id===p[1])];
    if(/^SELECT/.test(sql)&&sql.includes("FROM payment_transactions")&&sql.includes("WHERE id = ? FOR UPDATE"))return [tx.transactions.filter(x=>x.id===p[0])];
    if(/^INSERT INTO payment_transactions/.test(sql)){
     const id=tx.transactions.length+1;tx.transactions.push({id,reservation_id:p[0],provider:"paypal",paypal_order_id:p[1],paypal_order_status:p[2],amount:p[3],currency:p[4],status:"pending",paypal_capture_id:null,paypal_capture_status:null});events.push("insert");return [{insertId:id}];
    }
    if(/^UPDATE payment_transactions SET paypal_order_status/.test(sql)){
     tx.transactions.find(x=>x.id===p[1]).paypal_order_status=p[0];return [{affectedRows:1}];
    }
    if(/^UPDATE payment_transactions SET paypal_capture_id/.test(sql)){
     Object.assign(tx.transactions.find(x=>x.id===p[7]),{paid_at_utc:p[6],paypal_capture_id:p[0],paypal_order_status:p[2],paypal_capture_status:p[3],amount:p[4],currency:p[5],status:"paid"});events.push("record-capture");return [{affectedRows:1}];
    }
    if(/^UPDATE reservations SET required_downpayment = \?, paid_amount/.test(sql)){
     if(failWrite){failWrite=false;throw Error("synthetic reservation write failure");}
     Object.assign(tx.row,{required_downpayment:p[0],paid_amount:p[1],remaining_balance:p[2],payment_status:p[3],reservation_status:p[4]});
     if(sql.includes("entrance_fee_collected = ?")){tx.row.entrance_fee_collected=p[5];tx.row.entrance_fee_paid=1;}
     if(sql.includes("is_checked_in = 1")){tx.row.is_checked_in=1;tx.row.checked_in_at="synthetic";}
     events.push("record-reservation");return [{affectedRows:1}];
    }
    if(/^UPDATE reservations SET required_downpayment = \? WHERE/.test(sql)){tx.row.required_downpayment=p[0];return [{affectedRows:1}];}
    if(/^UPDATE reservations SET online_demo_capture = 1/.test(sql)){tx.row.online_demo_capture=1;tx.row.note=p[0];return [{affectedRows:1}];}
    throw Error("Unexpected mock SQL: "+sql);
   },
   async commit(){assert.ok(locked);Object.assign(state,tx);started=false;events.push("commit");},
   async rollback(){started=false;events.push("rollback");},
   release(){assert.equal(started,false);events.push("release");},
   destroy(){started=false;events.push("destroy");}
  };
 }})};
 const provider={
  async verifyPayPalWebhookSignature(){return !options.invalidSignature;},
  async createPayPalOrder(input){assert.equal(events.at(-1)==="release",false);remote.create++;events.push("provider-create");if(pause)await pause;const id="NEW-"+remote.create;const out=order(id,"CREATED",input.amount,input.currency);orders.set(id,out);return copy(out);},
  async getPayPalOrder(id){remote.get++;events.push("provider-get");if(options.lookupError)throw options.lookupError;if(options.lookupFailure)throw Error("synthetic provider outage");const out=orders.get(id);assert.ok(out);return copy(out);},
  async capturePayPalOrder(id,requestId){remote.capture++;events.push("provider-capture");if(options.captureError)throw options.captureError;assert.match(requestId,/^arvic-paypal-capture-17-/);if(pause)await pause;const before=orders.get(id);const out=order(id,"COMPLETED",options.badCaptureAmount??before.purchase_units[0].amount.value,before.purchase_units[0].amount.currency_code);orders.set(id,out);return copy(out);}
 };
 const ctx={exports:{},process:{env:{PAYPAL_WEBHOOK_ID:"MOCK-WEBHOOK",...options.env}},console:{error(...args){diagnostics.push(args.join(" "));}},require(n){if(n==="../../utils/reservationPaymentHold")return require("../utils/reservationPaymentHold");if(n==="../../config/db")return db;if(n==="../../services/paypalService")return provider;throw Error("unexpected dependency "+n);}};
 vm.runInNewContext(source,ctx);
 async function invoke(kind,id="ORDER-1",action="status",owner=9){
  const res={status(n){this.code=n;return this;},json(body){this.body=body;events.push("response");return this;}};
  await ctx.exports[kind]({params:{reservationId:"17"},body:{orderId:id,action},receiptViewer:{role:"customer",id:owner}},res);
  return res;
 }
 async function webhook(type="CHECKOUT.ORDER.APPROVED",id="ORDER-1"){
  const res={status(n){this.code=n;return this;},json(body){this.body=body;return this;}};
  await ctx.exports.handlePayPalWebhook({headers:{},body:{event_type:type,resource:type==="CHECKOUT.ORDER.APPROVED"?{id}:{supplementary_data:{related_ids:{order_id:id}}}}},res);return res;
 }
 return {state,events,diagnostics,remote,orders,order,create:()=>invoke("createOrderForReservation"),capture:id=>invoke("captureOrderForReservation",id),recover:(action="status",owner=9)=>invoke("recoverPayment","",action,owner),webhook};
}
test("QA-149D concurrent create is rejected while first checkout owns reservation; retry reuses order",async()=>{
 let release;const pause=new Promise(r=>release=r),h=mount({empty:true,pause});
 const first=h.create();await new Promise(setImmediate);
 assert.equal((await h.create()).code,409);release();
 const a=await first;assert.equal(a.code,201);assert.equal(h.remote.create,1);
 const b=await h.create();assert.equal(b.code,200);assert.equal(b.body.orderId,a.body.orderId);assert.equal(h.remote.create,1);
 assert.ok(h.events.indexOf("reservation-lock")<h.events.indexOf("provider-create"));
});
test("QA-149D concurrent capture and create cannot overlap; completed replay charges only once",async()=>{
 let release;const pause=new Promise(r=>release=r),h=mount({pause});
 const first=h.capture();await new Promise(setImmediate);
 assert.equal((await h.capture()).code,409);assert.equal((await h.create()).code,409);release();
 const paid=await first;assert.equal(paid.code,200);assert.equal(h.remote.capture,1);
 assert.equal(h.state.row.paid_amount,500);assert.equal(h.state.row.remaining_balance,500);assert.equal(h.state.row.reservation_status,"approved");assert.equal(h.state.row.is_checked_in,0);
 const replay=await h.capture();assert.equal(replay.code,200);assert.equal(replay.body.alreadyCaptured,true);assert.equal(h.remote.capture,1);
 assert.ok(h.events.indexOf("record-capture")<h.events.indexOf("record-reservation"));
 assert.ok(h.events.indexOf("record-reservation")<h.events.indexOf("commit"));
 assert.ok(h.events.indexOf("reservation-lock")<h.events.indexOf("provider-capture"));
});
test("QA-149D provider lookup failure cannot create a replacement order",async()=>{
 const h=mount({lookupFailure:true});assert.equal((await h.create()).code,409);assert.equal(h.remote.create,0);assert.equal(h.state.transactions.length,1);assert.ok(h.events.includes("rollback"));
});
test("QA-149D completed provider order is not replaced; explicit same-order capture reconciles without new charge",async()=>{
 const h=mount({providerStatus:"COMPLETED"});assert.equal((await h.create()).code,409);assert.equal(h.remote.create,0);
 assert.equal((await h.capture()).code,200);assert.equal(h.remote.capture,0);assert.equal(h.state.row.paid_amount,500);
});
test("QA-149D a verified voided order can be replaced and old status is retained",async()=>{
 const h=mount({providerStatus:"VOIDED"});const r=await h.create();assert.equal(r.code,201);assert.equal(h.state.transactions[0].paypal_order_status,"VOIDED");assert.equal(h.remote.create,1);
 assert.equal((await h.capture("ORDER-1")).code,409);assert.equal(h.remote.capture,0);
});
test("QA-149D older unresolved orders require reconciliation rather than another charge",async()=>{
 const h=mount({extraTransactions:[{id:2,reservation_id:17,provider:"paypal",paypal_order_id:"ORDER-2",paypal_order_status:"CREATED",amount:500,currency:"PHP",status:"pending"}]});
 assert.equal((await h.create()).code,409);assert.equal((await h.capture("ORDER-2")).code,409);assert.equal(h.remote.create+h.remote.capture+h.remote.get,0);
});
test("QA-149D cancelled, rejected, no-show and completed reservations cannot be captured or reopened",async()=>{
 for(const reservation_status of ["cancelled","rejected","no_show","completed"]){const h=mount({row:{reservation_status}});assert.equal((await h.capture()).code,409);assert.equal((await h.create()).code,409);assert.equal(h.remote.get+h.remote.capture+h.remote.create,0);assert.equal(h.state.row.reservation_status,reservation_status);}
});
test("QA-149D another recorded payment blocks initial capture",async()=>{
 for(const row of [{payment_status:"partially_paid",paid_amount:250},{payment_status:"paid",paid_amount:1000},{is_checked_in:1}]){const h=mount({row});assert.equal((await h.capture()).code,409);assert.equal(h.remote.capture,0);}
});
test("QA-149D amount/currency/identity mismatch blocks remote capture before money moves",async()=>{
 for(const bad of [{value:499,currency:"PHP"},{value:500,currency:"USD"},{value:"bad",currency:"PHP"},{value:500,currency:"PHP",id:"WRONG"}]){
  const h=mount();h.orders.set("ORDER-1",h.order(bad.id||"ORDER-1","APPROVED",bad.value,bad.currency));assert.equal((await h.capture()).code,409);assert.equal(h.remote.capture,0);assert.equal(h.state.row.paid_amount,0);
 }
});
test("QA-149D inconsistent capture amount rolls back both financial records",async()=>{
 const h=mount({badCaptureAmount:499});assert.equal((await h.capture()).code,409);assert.equal(h.remote.capture,1);assert.equal(h.state.row.paid_amount,0);assert.equal(h.state.transactions[0].paypal_capture_id,null);assert.ok(h.events.includes("rollback"));
});
test("QA-149D DB failure after provider capture rolls back; same-order retry reconciles without charging again",async()=>{
 const h=mount({failWrite:true});assert.equal((await h.capture()).code,503);assert.equal(h.state.transactions[0].paypal_capture_id,null);assert.equal(h.state.row.paid_amount,0);assert.ok(h.events.includes("rollback"));
 assert.equal((await h.capture()).code,200);assert.equal(h.remote.capture,1);assert.equal(h.state.row.paid_amount,500);assert.equal(h.state.transactions[0].paypal_capture_id,"CAP-ORDER-1");
});
test("QA-149D existing manual PayPal full payment retains check-in and excludes entrance collection",async()=>{
 const h=mount({row:{booking_source:"manual",note:"Manual Reservation Type: Walk-in Guest"},transaction:{amount:1000}});
 const r=await h.capture();assert.equal(r.code,200);assert.equal(h.state.row.paid_amount,1000);assert.equal(h.state.row.remaining_balance,0);assert.equal(h.state.row.payment_status,"paid");assert.equal(h.state.row.is_checked_in,1);assert.equal(h.state.row.entrance_fee_paid,0);assert.equal(h.state.row.entrance_fee_collected,0);
});

test("QA-149E.1 retired manual PayPal never creates a new or replacement order",async()=>{
 for(const options of [{empty:true},{providerStatus:"VOIDED"}]){
  const h=mount({...options,row:{booking_source:"manual",note:"Manual Reservation Type: Walk-in Guest"},transaction:{amount:1000}});
  assert.equal((await h.create()).code,409);
  assert.equal(h.remote.create,0);
  assert.equal(h.remote.capture,0);
  assert.equal(h.state.transactions.length,options.empty?0:1);
 }
});
test("QA-149E.1 an existing compatible manual PayPal order can still be recovered without new order",async()=>{
 const h=mount({row:{booking_source:"manual",note:"Manual Reservation Type: Walk-in Guest"},transaction:{amount:1000}});
 const result=await h.create();
 assert.equal(result.code,200);
 assert.equal(result.body.reused,true);
 assert.equal(h.remote.create,0);
 assert.equal((await h.capture()).code,200);
 assert.equal(h.state.row.paid_amount,1000);
});

test("REV-15 interrupted unpaid order resumes same reservation and same order",async()=>{
 const h=mount({providerStatus:"CREATED"});const first=await h.recover();assert.equal(first.code,200);assert.equal(first.body.state,"ready");
 assert.equal((await h.create()).body.orderId,"ORDER-1");assert.equal(h.remote.create,0);assert.equal(h.remote.capture,0);
});
test("REV-15 status does not capture approved order; explicit continuation captures once",async()=>{
 const h=mount();assert.equal((await h.recover()).body.state,"approved");assert.equal(h.remote.capture,0);
 assert.equal((await h.recover("continue")).body.state,"confirmed");assert.equal(h.remote.capture,1);assert.equal((await h.recover()).body.state,"confirmed");assert.equal(h.remote.capture,1);
});
test("REV-15 completed capture with lost browser response reconciles without second charge",async()=>{
 const h=mount({providerStatus:"COMPLETED"});assert.equal((await h.recover()).body.state,"confirmed");assert.equal(h.remote.capture,0);assert.equal(h.state.row.paid_amount,500);
});
test("REV-15 signed owner and expired checkout boundaries",async()=>{
 const h=mount({expired:true});assert.equal((await h.recover("status",55)).code,404);assert.equal((await h.recover("continue")).body.state,"closed");assert.equal((await h.create()).code,409);assert.equal((await h.capture()).code,409);assert.equal(h.remote.capture,0);
});
test("REV-15 webhook rejects invalid signature before mapping or capture",async()=>{
 const h=mount({invalidSignature:true});assert.equal((await h.webhook()).code,401);assert.equal(h.remote.get+h.remote.capture,0);
});
test("REV-15 verified approval webhook captures exactly once and completed replay is idempotent",async()=>{
 const h=mount();assert.equal((await h.webhook()).code,200);assert.equal(h.remote.capture,1);assert.equal((await h.webhook("PAYMENT.CAPTURE.COMPLETED")).code,200);assert.equal(h.remote.capture,1);assert.equal(h.state.row.paid_amount,500);
});
test("REV-15 completed webhook cannot initiate a capture on an uncompleted order",async()=>{
 const h=mount();assert.equal((await h.webhook("PAYMENT.CAPTURE.COMPLETED")).code,409);assert.equal(h.remote.capture,0);
});
test("REV-15 unknown order and expired approval never charge",async()=>{
 const h=mount({expired:true});assert.equal((await h.webhook("CHECKOUT.ORDER.APPROVED","UNKNOWN")).code,409);assert.equal((await h.webhook()).code,409);assert.equal(h.remote.capture,0);
});

test("REV-15 delayed capture recovery preserves the provider reporting timestamp",async()=>{
 const h=mount({providerStatus:"COMPLETED",captureTime:"2026-11-30T15:59:59Z"});
 assert.equal((await h.recover()).body.state,"confirmed");assert.equal(h.state.transactions[0].paid_at_utc,"2026-11-30 15:59:59");assert.equal(h.remote.capture,0);
});

const holdVersion=require("../utils/reservationPaymentHold").PAYMENT_HOLD_TERMS_VERSION;
test("Batch B active and expired hold gate create, capture and recovery using database clock",async()=>{
 const active=mount({row:{booking_terms_version:holdVersion,payment_hold_due:0},empty:true});
 assert.equal((await active.create()).code,201);assert.equal(active.remote.create,1);
 const h=mount({row:{booking_terms_version:holdVersion,payment_hold_due:1}});
 assert.equal((await h.create()).code,409);assert.equal((await h.capture()).code,409);
 assert.equal((await h.recover("continue")).body.state,"closed");assert.equal(h.remote.create+h.remote.capture,0);
});
test("Batch B expired hold recovers provider-completed capture without a second charge",async()=>{
 const h=mount({row:{booking_terms_version:holdVersion,payment_hold_due:1},providerStatus:"COMPLETED"});
 assert.equal((await h.recover("status")).body.state,"confirmed");assert.equal(h.remote.capture,0);assert.equal(h.state.row.paid_amount,500);
});
test("Batch B verified void with authorization evidence cannot start a replacement",async()=>{
 const h=mount({providerStatus:"VOIDED"});
 const order=h.order("ORDER-1","VOIDED");order.purchase_units[0].payments={authorizations:[{id:"AUTH-1"}]};h.orders.set("ORDER-1",order);
 assert.equal((await h.create()).code,409);assert.equal((await h.recover()).code,409);assert.equal(h.remote.create,0);
});

function missingPayPalOrder() {
 return Object.assign(Error("The specified resource does not exist."),{
  status:404,paypal:{name:"RESOURCE_NOT_FOUND",details:[{issue:"INVALID_RESOURCE_ID"}],debug_id:"test-debug-404",payer:{email:"do-not-log@example.invalid"},access_token:"do-not-log-token"}
 });
}
test("hotfix: missing order returns review, never replacement or charge, before and after hold expiry",async()=>{
 for(const payment_hold_due of [0,1]){
  const h=mount({row:{booking_terms_version:holdVersion,payment_hold_due},lookupError:missingPayPalOrder()});
  for(const action of ["status","continue"]){
   const response=await h.recover(action);
   assert.equal(response.code,200);
   assert.equal(response.body.state,"review");
   assert.match(response.body.message,/Do not pay again/);
  }
  assert.equal((await h.create()).code,409);
  assert.equal((await h.capture()).code,409);
  assert.equal(h.remote.create+h.remote.capture,0);
  assert.equal(h.state.transactions[0].paypal_order_status,"CREATED");
  assert.equal(h.state.row.paid_amount,0);
  assert.equal(h.state.row.reservation_status,"pending");
  const logs=h.diagnostics.join("\n");
  assert.match(logs,/INVALID_RESOURCE_ID/);assert.match(logs,/test-debug-404/);
  assert.doesNotMatch(logs,/do-not-log/);
 }
});
test("hotfix: expired verified void is persisted, no charge or replacement",async()=>{
 const h=mount({row:{booking_terms_version:holdVersion,payment_hold_due:1,reservation_status:"approved"},providerStatus:"VOIDED"});
 const result=await h.recover("status");
 assert.equal(result.body.state,"closed");
 assert.equal(h.state.transactions[0].paypal_order_status,"VOIDED");
 assert.equal(h.remote.create+h.remote.capture,0);
});
test("hotfix: expired void with provider/local payment evidence remains unresolved",async()=>{
 for(const transaction of [{paid_at:"2026-12-01"}, {status:"paid"}, {paypal_capture_status:"PENDING"}]){
  const h=mount({row:{booking_terms_version:holdVersion,payment_hold_due:1},providerStatus:"VOIDED",transaction});
  assert.equal((await h.recover()).code,409);
  assert.equal(h.state.transactions[0].paypal_order_status,"CREATED");
  assert.equal(h.remote.capture,0);
 }
 const h=mount({row:{booking_terms_version:holdVersion,payment_hold_due:1},providerStatus:"VOIDED"});
 const order=h.order("ORDER-1","VOIDED");order.purchase_units[0].payments={captures:[{id:"CAP"}]};h.orders.set("ORDER-1",order);
 assert.equal((await h.recover()).code,409);
 assert.equal(h.state.transactions[0].paypal_order_status,"CREATED");
});
test("hotfix: 422 capture failure returns customer-safe guidance and provider issue/debug log",async()=>{
 const error=Object.assign(Error("provider validation"),{status:422,paypal:{name:"UNPROCESSABLE_ENTITY",details:[{issue:"PAYER_CANNOT_PAY"}],debug_id:"test-debug-422",payer:"do-not-log"}});
 const h=mount({captureError:error});
 const response=await h.capture();
 assert.equal(response.code,422);assert.equal(response.body.code,"PAYMENT_PROVIDER_REJECTED");
 assert.match(response.body.message,/Check Payment Status/);
 assert.equal(h.state.row.paid_amount,0);assert.equal(h.state.transactions[0].paypal_capture_id,null);
 assert.match(h.diagnostics.join(" "),/PAYER_CANNOT_PAY/);assert.match(h.diagnostics.join(" "),/test-debug-422/);
 assert.doesNotMatch(h.diagnostics.join(" "),/do-not-log/);
});

const fullRow={online_payment_type:"full",online_accommodation_amount:1000,online_entrance_amount:300,online_demo_capture:0};
test("REV-01B full order uses accommodation plus frozen entrance, not 50%",async()=>{
 const h=mount({empty:true,row:fullRow});const a=await h.create();
 assert.equal(a.code,201);assert.equal(a.body.paymentFlow,"customer_online_full");assert.equal(a.body.amount,"1300.00");
 assert.equal(h.state.transactions[0].amount,1300);
 assert.equal(h.state.row.paid_amount,0);assert.equal(h.state.row.entrance_fee_collected,0);
 const result=await h.capture(a.body.orderId);
 assert.equal(result.code,409,"Unapproved order must not be charged");
});
test("REV-01B full capture atomically splits one actual capture and never auto-checks in",async()=>{
 const h=mount({row:fullRow,transaction:{amount:1300}});const a=await h.capture();
 assert.equal(a.code,200);assert.equal(a.body.amount,"1300.00");assert.equal(a.body.capturedAmount,"1300.00");
 assert.equal(h.state.row.paid_amount,1000);assert.equal(h.state.row.remaining_balance,0);
 assert.equal(h.state.row.entrance_fee_collected,300);assert.equal(h.state.row.entrance_fee_paid,1);
 assert.equal(h.state.row.payment_status,"paid");assert.equal(h.state.row.reservation_status,"approved");assert.equal(h.state.row.is_checked_in,0);
 assert.equal(h.state.row.required_downpayment,500);
 assert.equal(h.state.transactions[0].amount,1300);assert.equal(h.remote.capture,1);
 const replay=await h.capture();assert.equal(replay.code,200);assert.equal(h.remote.capture,1);
 assert.equal(h.state.row.entrance_fee_collected,300);
});
test("REV-01B full recovery displays full amount and finalizes existing order",async()=>{
 const h=mount({row:fullRow,transaction:{amount:1300}});
 const status=await h.recover();assert.equal(status.code,200);assert.equal(status.body.amount,"1300.00");assert.equal(status.body.state,"approved");
 const a=await h.recover("continue");assert.equal(a.code,200);assert.equal(a.body.state,"confirmed");assert.equal(h.remote.capture,1);assert.equal(h.remote.create,0);
});
test("REV-01B signed webhook full capture replays without duplicate collection",async()=>{
 const h=mount({row:fullRow,transaction:{amount:1300}});
 const a=await h.webhook();assert.equal(a.code,200);assert.equal(h.state.row.entrance_fee_collected,300);assert.equal(h.remote.capture,1);
 const b=await h.webhook("PAYMENT.CAPTURE.COMPLETED");assert.equal(b.code,200);assert.equal(h.remote.capture,1);assert.equal(h.state.row.entrance_fee_collected,300);
});
test("REV-01B invalid amount/currency or incomplete allocations fail closed",async()=>{
 const h=mount({row:fullRow,transaction:{amount:500}});assert.equal((await h.capture()).code,409);assert.equal(h.remote.capture,0);
 for(const online_entrance_amount of [null,-10,"",1.123]){
  const bad=mount({empty:true,row:{...fullRow,online_entrance_amount}});
  assert.equal((await bad.create()).code,409);assert.equal(bad.remote.create,0);
 }
 const bad=mount({row:{...fullRow,entrance_fee_collected:10},transaction:{amount:1300}});
 assert.equal((await bad.capture()).code,409);assert.equal(bad.remote.capture,0);
});
test("REV-01B zero chargeable entrance full payment still pays accommodation only",async()=>{
 const h=mount({row:{...fullRow,online_entrance_amount:0},transaction:{amount:1000}});
 assert.equal((await h.capture()).code,200);assert.equal(h.state.row.paid_amount,1000);assert.equal(h.state.row.entrance_fee_collected,0);assert.equal(h.state.row.entrance_fee_paid,1);
});
test("REV-01B designated demo webhook validates actual PHP 1 and flags simulated booking credit",async()=>{
 const env={PAYPAL_DEMO_MODE:"true",PAYPAL_DEMO_USER_ID:"9",PAYPAL_DEMO_AMOUNT:"1"};
 const h=mount({env,row:fullRow,transaction:{amount:1}});
 const a=await h.webhook();assert.equal(a.code,200);assert.equal(h.state.transactions[0].amount,1);
 assert.equal(h.state.row.online_demo_capture,1);assert.equal(h.state.row.paid_amount,1000);assert.equal(h.state.row.entrance_fee_collected,300);
 assert.match(h.state.row.note,/Actual PayPal capture: PHP 1.00; workflow credited official reservation payment: PHP 1300.00/);
 const replay=await h.capture();assert.equal(replay.code,200);assert.equal(replay.body.amount,"1300.00");assert.equal(replay.body.capturedAmount,"1.00");assert.equal(h.remote.capture,1);
 const other=mount({empty:true,env:{...env,PAYPAL_DEMO_USER_ID:"99"},row:fullRow});
 const b=await other.create();assert.equal(b.code,201);assert.equal(b.body.demoPayment,false);assert.equal(b.body.chargeAmount,"1300.00");assert.equal(other.state.transactions[0].amount,1300);
});
test("REV-01B real full capture cannot be confirmed by a PHP 1 underpayment",async()=>{
 const h=mount({row:fullRow,transaction:{amount:1300},badCaptureAmount:1});
 assert.notEqual((await h.capture()).code,200);assert.equal(h.state.row.paid_amount,0);assert.equal(h.state.row.entrance_fee_collected,0);assert.equal(h.state.row.reservation_status,"pending");
});

test("REV-01B frozen accommodation amount prevents pre-capture price mutation",async()=>{
 const h=mount({row:{...fullRow,accommodation_total:1200},transaction:{amount:1300}});
 assert.equal((await h.capture()).code,409);assert.equal(h.remote.capture,0);
});
