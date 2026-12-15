"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs"),path=require("node:path");
const read=p=>fs.readFileSync(path.join(__dirname,"../..",p),"utf8");
const source=read("backend/controllers/frontdesk/frontdeskUnpaidChargeController.js");
const reservation={id:1,reservation_code:"TEST",reservation_status:"approved",is_checked_in:1,extra_bed_count:2,extra_bed_fee:400,extra_bed_paid:1,extra_bed_paid_at:"2026-12-10 10:00:00"};
function mount({conflict=false,structured=false}={}){
 const rows=[{id:1,charge_name:"Additional - Damage",charge_amount:500,is_paid:0}];
 if(conflict)rows.push({id:2,charge_name:"Extra Bed Charge",charge_amount:400,is_paid:0});
 if(structured)rows.push({id:3,charge_name:"Extra Bed Charge",charge_amount:400,is_paid:1});
 let summaryWrites=0,updates=0,commits=0;
 const c={async beginTransaction(){},async rollback(){},async commit(){commits++;},release(){},async query(sql,args){
 if(/FROM reservations/.test(sql))return [[reservation]];
 if(/COUNT\(\*\) AS paid_row_count/.test(sql)){const paid=rows.filter(r=>r.is_paid===1&&r.charge_name==="Extra Bed Charge");return [[{paid_row_count:paid.length,paid_total:paid.reduce((s,r)=>s+r.charge_amount,0)}]];}
 if(/SELECT[\s\S]*FROM booking_charges/.test(sql))return [rows.map(r=>({...r}))];
 if(/UPDATE booking_charges/.test(sql)){let n=0;for(const r of rows)if(!r.is_paid){r.is_paid=1;n++;}updates++;return [{affectedRows:n}];}
 if(/UPDATE reservations/.test(sql)){summaryWrites++;return [{affectedRows:1}];}
 throw Error("Unexpected SQL "+sql);
 }};
 const module={exports:{}};vm.runInNewContext(source,{module,require:()=>({promise:()=>({...c,getConnection:async()=>c})}),console});
 async function invoke(method){let code=200,body;await module.exports[method]({params:{id:"1"}},{status(n){code=n;return this;},json(v){body=v;return this;}});return {code,body};}
 return {invoke,stats:()=>({summaryWrites,updates,commits})};
}
test("FDA-03A unrelated charge collection preserves legacy paid bed summary and does not collect it again",async()=>{
 const m=mount();let r=await m.invoke("collectUnpaidCharges");assert.equal(r.code,200);assert.equal(r.body.collected_amount,500);assert.equal(r.body.extra_bed_summary.paid_extra_bed_total,400);assert.equal(r.body.extra_bed_summary.extra_bed_paid,1);assert.equal(m.stats().summaryWrites,0);
 r=await m.invoke("collectUnpaidCharges");assert.equal(r.body.collected_amount,0);assert.equal(m.stats().updates,1);
});
test("FDA-03A conflicting legacy unpaid bed row blocks summary and collection",async()=>{
 const m=mount({conflict:true});for(const method of ["getUnpaidChargesSummary","collectUnpaidCharges"]){const r=await m.invoke(method);assert.equal(r.code,409);assert.equal(r.body.code,"LEGACY_EXTRA_BED_REVIEW");}assert.equal(m.stats().updates,0);
});
test("FDA-03A structured bed history continues normal synchronization",async()=>{const m=mount({structured:true});const r=await m.invoke("collectUnpaidCharges");assert.equal(r.code,200);assert.equal(r.body.extra_bed_summary.paid_extra_bed_total,400);assert.equal(m.stats().summaryWrites,1);});
test("FDA-03A checkout recognizes legacy paid beds without double counting structured rows",()=>{
 const module={exports:{}};vm.runInNewContext(read("backend/controllers/frontdesk/frontdeskCheckoutController.js")+"\nmodule.exports.summary=calculateExtraBedSummary;",{module,require:()=>({}),console});
 const f=module.exports.summary;assert.equal(f(reservation,{paid_extra_bed_charges:0,paid_extra_bed_row_count:0}).settled,true);assert.equal(f(reservation,{paid_extra_bed_charges:400,paid_extra_bed_row_count:1}).legacy_paid_amount,0);assert.equal(f({...reservation,extra_bed_paid:0},{paid_extra_bed_charges:0,paid_extra_bed_row_count:0}).extra_bed_remaining,400);
});
test("FDA-03B legacy charge writes reject before database access; read endpoint retained",()=>{
 const module={exports:{}};vm.runInNewContext(read("backend/controllers/shared/bookingChargeController.js"),{module,require:()=>({query(){throw Error("Unexpected database mutation");}})});
 for(const name of ["addBookingCharge","markBookingChargesPaid","deleteBookingCharge"]){let status,body;module.exports[name]({},{status(n){status=n;return this;},json(v){body=v;return this;}});assert.equal(status,410);assert.equal(body.code,"LEGACY_CHARGE_WRITE_RETIRED");}assert.equal(typeof module.exports.getBookingCharges,"function");
});
