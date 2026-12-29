"use strict";
const {test}=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const {readDemoAccountPolicy,isDemoReservation}=require("../utils/paypalDemoAccounts");
const legacy={PAYPAL_DEMO_MODE:"true",PAYPAL_DEMO_USER_ID:"40",PAYPAL_DEMO_AMOUNT:"1"};
const env={...legacy,PAYPAL_DEMO_USER_IDS:"40,11",PAYPAL_DEMO_ADDITIONAL_ACTIVATE_AT_UTC:"2026-12-29T05:00:00Z"};
const row=(id,accepted="2026-12-29 05:00:00",source="online")=>({user_id:id,booking_source:source,booking_terms_accepted_at:accepted});
test("Legacy single account works unchanged; unrelated variables do not authorize a second account",()=>{
 const p=readDemoAccountPolicy({...legacy,PAYPAL_DEMO_USER_ID_1:"11"});
 assert.equal(isDemoReservation(row(40,null),p),true);
 assert.equal(isDemoReservation(row(11),p),false);
});
test("Multiple accounts remain explicitly allowlisted, online only, and new account is time-gated",()=>{
 const p=readDemoAccountPolicy(env);
 assert.equal(isDemoReservation(row(40,null),p),true);
 assert.equal(isDemoReservation(row("11"),p),true);
 assert.equal(isDemoReservation(row(11,"2026-12-29 04:59:59"),p),false);
 assert.equal(isDemoReservation(row(11,null),p),false);
 assert.equal(isDemoReservation(row(11,"2026-02-30 05:00:00"),p),false);
 assert.equal(isDemoReservation(row(12),p),false);
 for(const id of [40,11])assert.equal(isDemoReservation(row(id,undefined,"manual"),p),false);
 assert.equal(isDemoReservation(row(11),readDemoAccountPolicy({...env,PAYPAL_DEMO_MODE:"false"})),false);
});
test("Invalid allowlist and invalid activation reject configuration rather than widening demo access",()=>{
 for(const value of ["","40,","40,*","40,11.5","40,0","40,-11","40,9007199254740992","11","40,011"]){
  assert.throws(()=>readDemoAccountPolicy({...env,PAYPAL_DEMO_USER_IDS:value}),/PAYPAL_DEMO_USER_IDS/);
 }
 for(const value of [undefined,"2026-12-29","2026-02-30T05:00:00Z","2026-12-29T13:00:00+08:00"]){
  assert.throws(()=>readDemoAccountPolicy({...env,PAYPAL_DEMO_ADDITIONAL_ACTIVATE_AT_UTC:value}),/ACTIVATE_AT_UTC/);
 }
 assert.deepEqual(readDemoAccountPolicy({...env,PAYPAL_DEMO_USER_IDS:"40,11,11"}).additionalIds,[11]);
});
function controller(config){
 const file=path.join(__dirname,"../controllers/shared/paypalPaymentController.js"),source=fs.readFileSync(file,"utf8");
 const exports={};const context={exports,module:{exports},require:name=>name==="../../utils/paypalDemoAccounts"?require("../utils/paypalDemoAccounts"):{},process:{env:config},console};
 vm.runInNewContext(source+"\nmodule.exports.__test={getPayPalChargeAmount,isPayPalDemoReservation};",context,{filename:file});
 return exports.__test;
}
test("Real controller uses PHP 1 for eligible downpayment/full checkout, but old and ordinary reservations keep official price",()=>{
 const {getPayPalChargeAmount}=controller(env);
 for(const amount of [2500,5500]){
  for(const id of [40,11])assert.equal(getPayPalChargeAmount({amount},row(id)),1);
  assert.equal(getPayPalChargeAmount({amount},row(12)),amount);
  assert.equal(getPayPalChargeAmount({amount},row(11,"2026-12-29 04:59:59")),amount);
  assert.equal(getPayPalChargeAmount({amount},row(11,null)),amount);
  assert.equal(getPayPalChargeAmount({amount},row(11,undefined,"manual")),amount);
 }
});

test("Future additional accounts must have their own activation cutoffs, and older demo accounts keep their original eligibility",()=>{
 const expanded={...env,PAYPAL_DEMO_USER_IDS:"40,11,17",PAYPAL_DEMO_ACTIVATE_AT_UTC_11:"2026-12-29T05:00:00Z",PAYPAL_DEMO_ACTIVATE_AT_UTC_17:"2027-01-15T02:00:00Z"};
 const p=readDemoAccountPolicy(expanded);
 assert.equal(isDemoReservation(row(11,"2026-12-29 05:00:00"),p),true);
 assert.equal(isDemoReservation(row(17,"2027-01-15 01:59:59"),p),false);
 assert.equal(isDemoReservation(row(17,"2027-01-15 02:00:00"),p),true);
 assert.equal(isDemoReservation(row(18,"2027-01-15 02:00:00"),p),false);
 assert.throws(()=>readDemoAccountPolicy({...expanded,PAYPAL_DEMO_ACTIVATE_AT_UTC_17:undefined}),/PAYPAL_DEMO_ACTIVATE_AT_UTC_17/);
 assert.throws(()=>readDemoAccountPolicy({...env,PAYPAL_DEMO_USER_IDS:"40,11,17"}),/ACTIVATE_AT_UTC/);
});
