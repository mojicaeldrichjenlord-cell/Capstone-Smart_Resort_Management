"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs"),path=require("node:path");
const source=fs.readFileSync(path.join(__dirname,"../controllers/frontdesk/frontdeskCheckoutController.js"),"utf8");
const base={id:1,reservation_code:"FDA04",reservation_status:"approved",payment_status:"paid",is_checked_in:1,checked_in_at:"2026-12-15 07:00:00",guest_count:2,actual_guest_count:2,accommodation_total:4000,paid_amount:4000,remaining_balance:0,entrance_fee_collected:500,entrance_fee_paid:1,extra_bed_count:0,extra_bed_fee:0,extra_bed_paid:0,note:"Entrance Type: Pool & Beach"};
function mount(edits={},charges=[]){
 const row={...base,...edits};let updates=0,commits=0,rollbacks=0;
 const c={async beginTransaction(){},async commit(){commits++;},async rollback(){rollbacks++;},release(){},async query(sql){
 if(/FROM reservations/.test(sql))return [[row]];
 if(/FROM reservation_items/.test(sql))return [[{id:1,accommodation_id:1,slot_type:"day_tour",free_entrance_pax:0}]];
 if(/FROM booking_discounts|FROM entrance_fee_reconciliations/.test(sql))return [[]];
 if(/FROM booking_charges/.test(sql))return [charges];
 if(/UPDATE reservations/.test(sql)){updates++;assert.doesNotMatch(sql,/paid_amount|payment_status|remaining_balance/);return [{affectedRows:1}];}
 throw Error("Unexpected SQL "+sql);
 }};
 const module={exports:{}};vm.runInNewContext(source,{module,require:()=>({promise:()=>({getConnection:async()=>c})}),console});
 async function invoke(method){let code=200,body;await module.exports[method]({params:{id:"1"}},{status(v){code=v;return this;},json(v){body=v;return this;}});return {code,body};}
 return {invoke,stats:()=>({updates,commits,rollbacks})};
}
test("FDA-04 stored balance mismatch blocks final checkout with no payment writes",async()=>{const m=mount({remaining_balance:200});const p=await m.invoke("getCheckoutSummary");assert.equal(p.body.accommodation.settled,false);assert.ok(p.body.blockers.some(b=>b.code==="accommodation_balance_mismatch"));const r=await m.invoke("completeCheckout");assert.equal(r.code,409);assert.deepEqual(m.stats(),{updates:0,commits:0,rollbacks:1});});
test("FDA-04 invalid actual guest counts cannot pass checkout",async()=>{for(const actual_guest_count of [0,-1,1.5,null,"invalid"]){const m=mount({actual_guest_count});const r=await m.invoke("completeCheckout");assert.equal(r.code,409);assert.ok(r.body.blockers.some(b=>b.code==="guest_adjustment_required"));assert.equal(m.stats().updates,0);}});
test("FDA-04 legacy unpaid extra bed included once even when partially represented in charge rows",async()=>{for(const charge_amount of [0,200,400]){const charges=charge_amount?[{id:1,charge_name:"Extra Bed Charge",charge_amount,is_paid:0}]:[];const m=mount({extra_bed_count:2,extra_bed_fee:400},charges);const p=await m.invoke("getCheckoutSummary");assert.equal(p.body.outstanding_balance,400);assert.equal(p.body.uncovered_extra_bed_balance,400-charge_amount);assert.equal((await m.invoke("completeCheckout")).code,409);assert.equal(m.stats().updates,0);}});
test("FDA-04 settled checkout writes completion only, legacy paid extra bed not double counted",async()=>{const m=mount({extra_bed_count:2,extra_bed_fee:400,extra_bed_paid:1});const r=await m.invoke("completeCheckout");assert.equal(r.code,200);assert.equal(r.body.outstanding_balance,0);assert.deepEqual(m.stats(),{updates:1,commits:1,rollbacks:0});});
