const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
const path=require("node:path");
const hold=require("../utils/reservationPaymentHold");
const base={id:1,reservation_code:"ARV-1",user_id:4,booking_source:"online",payment_method:"paypal",reservation_status:"pending",payment_status:"pending",paid_amount:0,accommodation_total:8000,required_downpayment:4000,is_checked_in:0,booking_terms_version:hold.PAYMENT_HOLD_TERMS_VERSION,payment_hold_due:1,hold_start_valid:1};
const tx={id:1,provider:"paypal",status:"pending",paypal_order_id:"ORDER-1",paypal_order_status:"CREATED",paypal_capture_id:null,paypal_capture_status:null,paid_at:null,amount:4000,currency:"PHP"};
function fixture(reservation=base,transactions=[],providerStatus="VOIDED",extraPayments){
 let calls=[];
 const connection={beginTransaction:async()=>calls.push("begin"),rollback:async()=>calls.push("rollback"),commit:async()=>calls.push("commit"),release:()=>calls.push("release"),query:async(sql)=>{
  calls.push(sql);
  if(sql.includes("FROM reservations")&&sql.includes("FOR UPDATE"))return [[{...reservation}]];
  if(sql.includes("FROM payment_transactions"))return [transactions.map(t=>({...t}))];
  if(sql.includes("UPDATE"))return [{affectedRows:1}];
  if(sql.includes("AS payment_hold_due"))return [[{payment_hold_due:reservation.payment_hold_due}]];
  if(sql.includes("AS item_count"))return [[{item_count:1,expired_items:0}]];
  throw Error("unexpected query "+sql);
 }};
 const module={exports:{}};
 const src=fs.readFileSync(path.join(__dirname,"../controllers/shared/paypalPaymentController.js"),"utf8");
 vm.runInNewContext(src+"\nmodule.exports.testHold={expireOnePaymentHold,canContinueOnlineCheckout};",{
  module,exports:module.exports,process:{env:{}},console:{warn(){},error(){}},
  require(p){if(p.endsWith("/reservationPaymentHold"))return hold;if(p.endsWith("/config/db"))return {promise:()=>({getConnection:async()=>connection})};if(p.endsWith("/paypalService"))return {getPayPalOrder:async()=>{calls.push("provider");if(providerStatus==="ERROR")throw Error("provider unavailable");return {id:"ORDER-1",status:providerStatus,purchase_units:[{amount:{value:"4000.00",currency_code:"PHP"},payments:extraPayments}]};},capturePayPalOrder:async()=>{throw Error("worker must not charge");}};throw Error(p);}
 });
 return {calls,connection,...module.exports.testHold};
}
test("REV-20 expired unpaid reservation with no transactions releases under lock",async()=>{
 const f=fixture();
 assert.equal(await f.expireOnePaymentHold(1),"expired");
 assert.ok(f.calls.some(x=>x.includes("UPDATE reservations SET reservation_status='cancelled'")));
 assert.ok(f.calls.includes("commit"));
});
test("REV-20 unresolved, provider outage, and capture evidence preserve hold",async()=>{
 for(const [t,status,payments] of [[[tx],"CREATED"],[[tx],"APPROVED"],[[tx],"ERROR"],[[{...tx,paypal_capture_id:"CAP"}],"VOIDED"],[[tx],"VOIDED",{authorizations:[{id:"AUTH"}]}]]){
  const f=fixture(base,t,status,payments);
  assert.equal(await f.expireOnePaymentHold(1),"review");
  assert.ok(f.calls.includes("rollback"));
  assert.ok(!f.calls.some(x=>x.includes("UPDATE reservations SET reservation_status='cancelled'")));
 }
});
test("REV-20 verified terminal void can release; legacy, paid and active records cannot",async()=>{
 const f=fixture(base,[tx]);
 assert.equal(await f.expireOnePaymentHold(1),"expired");
 assert.ok(f.calls.includes("provider"));
 for(const row of [{...base,booking_terms_version:"booking-2026-12-13-v4"},{...base,paid_amount:4000},{...base,is_checked_in:1},{...base,payment_hold_due:0},{...base,hold_start_valid:0},{...base,booking_source:"manual"}]){
  const x=fixture(row);assert.equal(await x.expireOnePaymentHold(1),"unchanged");
 }
});
test("REV-20 checkout deadline uses database state and legacy check-in rule",async()=>{
 for(const [row,expected] of [[base,false],[{...base,payment_hold_due:0},true],[{...base,booking_terms_version:"booking-2026-12-13-v4"},true]]){
  const f=fixture(row);assert.equal(await f.canContinueOnlineCheckout(1,f.connection,row),expected);
 }
});
test("REV-20 policy and cancelled history are conservative",()=>{
 assert.equal(hold.HOLD_MINUTES,30);
 assert.match(hold.holdDueSql(),/INTERVAL 30 MINUTE/);
 assert.equal(hold.canReleaseHold(base,[tx]),false);
 assert.equal(hold.canReleaseHold(base,[{...tx,paypal_order_status:"VOIDED"}]),true);
 assert.equal(hold.isExpiredHistory({...base,reservation_status:"cancelled",note:hold.EXPIRATION_MARKER}),true);
 const ai=require("../controllers/ai/resortPolicyKnowledge");
 assert.equal(ai.matchGeneralPolicyQuestion("How long is the payment hold?"),"paymentHold");
 assert.match(ai.getPolicyReply("paymentHold","taglish"),/30-minute/);
});
