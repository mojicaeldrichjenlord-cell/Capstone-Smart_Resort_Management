"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.join(__dirname,"../.."),read=p=>fs.readFileSync(path.join(root,p),"utf8");
const controller=n=>read("backend/controllers/frontdesk/frontdesk"+n+"Controller.js");
function mount(source,query,suffix=""){
 const events=[],connection={async query(sql,params=[]){const q=sql.trim();events.push({q,params:Array.from(params)});return query(q,Array.from(params));},async beginTransaction(){events.push({q:"begin"});},async rollback(){events.push({q:"rollback"});},async commit(){events.push({q:"commit"});},release(){events.push({q:"release"});}};
 const db={promise:()=>({...connection,getConnection:async()=>connection})},exports={},module={exports};
 vm.runInNewContext(source+suffix,{exports,module,require:n=>{assert.match(n,/config\/db/);return db;},console:{error(){}}});
 const ctl=module.exports;
 return {ctl,events,connection,writes:()=>events.filter(e=>/^(INSERT|UPDATE|DELETE)/.test(e.q)),call:async(name,body={},user={id:9})=>{const res={code:200,status(n){this.code=n;return this},json(body){this.body=body;return this}};await ctl[name]({params:{id:"1"},body,frontDeskUser:user},res);return res;}};
}
function cash({row={},legacy=false}={}){
 let reservation={id:1,reservation_code:"D-TEST",reservation_status:"approved",is_checked_in:1,payment_status:"partially_paid",payment_method:"paypal",accommodation_total:3000,required_downpayment:1500,paid_amount:1500,remaining_balance:1500,...row};
 return mount(controller("AccommodationBalance"),(sql,p)=>{
  if(sql.startsWith("SELECT")&&sql.includes("FROM reservations"))return [[{...reservation}]];
  if(sql.startsWith("SELECT")&&sql.includes("FROM payment_transactions")){assert.match(sql,/payment_purpose = 'accommodation_balance'/);assert.match(sql,/payPal_order_status/i);assert.match(sql,/\bFOR UPDATE\b/);return [legacy?[{id:8}]:[]];}
  if(sql.startsWith("INSERT INTO payment_transactions"))return [{insertId:20}];
  if(sql.startsWith("UPDATE reservations")){reservation={...reservation,paid_amount:p[0],remaining_balance:0,payment_status:"paid"};return [{affectedRows:1}];}
  throw Error("Unexpected SQL "+sql);
 });
}
const confirmed={payment_method:"cash",confirmed:true};
test("D cash summary computes exact amount and offers Cash only",async()=>{
 const f=cash();const r=await f.call("getAccommodationBalanceSummary");assert.equal(r.code,200);assert.equal(r.body.remaining_balance,1500);assert.equal(JSON.stringify(r.body.payment_methods),'["cash"]');assert.equal(f.writes().length,0);
});
test("D noncash and retired PayPal balance endpoints produce no DB writes",async()=>{
 for(const method of ["gcash","maya","paymaya","paypal","",null,["cash"],true]){const f=cash();assert.equal((await f.call("collectAccommodationBalance",{payment_method:method,confirmed:true})).code,400);assert.equal(f.events.length,0);}
 for(const name of ["createAccommodationBalancePayPalOrder","captureAccommodationBalancePayPalOrder"]){const f=cash();assert.equal((await f.call(name)).code,410);assert.equal(f.events.length,0);}
});
test("D requires receipt confirmation and verified Front Desk actor",async()=>{
 for(const value of [false,"true",1,undefined]){const f=cash();assert.equal((await f.call("collectAccommodationBalance",{payment_method:"cash",confirmed:value})).code,400);assert.equal(f.events.length,0);}
 const f=cash();assert.equal((await f.call("collectAccommodationBalance",confirmed,{})).code,401);assert.equal(f.events.length,0);
});
test("D cash amount computed on server; no browser price or payment reference used; second collection no write",async()=>{
 const f=cash();const r=await f.call("collectAccommodationBalance",{...confirmed,amount:1,reference_number:"fake"});assert.equal(r.code,200);assert.equal(r.body.collected_amount,1500);
 const writes=f.writes();assert.equal(writes.length,2);assert.match(writes[0].q,/INSERT INTO payment_transactions/);assert.equal(JSON.stringify(writes[0].params),'[1,null,1500,"PHP","cash","accommodation_balance"]');assert.doesNotMatch(writes[1].q,/required_downpayment|entrance_fee|booking_charges/);
 assert.ok(f.events.find(e=>/FROM reservations/.test(e.q)).q.includes("FOR UPDATE"));
 const retry=await f.call("collectAccommodationBalance",confirmed);assert.equal(retry.code,200);assert.equal(retry.body.collected_amount,0);assert.equal(f.writes().length,2);
});
test("D unresolved legacy PayPal balance, mismatch, overpayment and contradictory zero due blocked without mutation",async()=>{
 for(const [opts,code] of [[{legacy:true},"LEGACY_BALANCE_PAYMENT_REVIEW"],[{row:{remaining_balance:7}},"ACCOMMODATION_BALANCE_REVIEW"],[{row:{paid_amount:4000,remaining_balance:0}},null],[{row:{paid_amount:3000,remaining_balance:0,payment_status:"partially_paid"}},"ACCOMMODATION_BALANCE_REVIEW"]]){
  const f=cash(opts);const r=await f.call("collectAccommodationBalance",confirmed);assert.equal(r.code,409);if(code)assert.equal(r.body.code,code);assert.equal(f.writes().length,0);assert.ok(f.events.some(e=>e.q==="rollback"));
 }
});
test("D balance collection rejects terminal or not-checked-in reservations",async()=>{
 for(const row of [{reservation_status:"cancelled"},{reservation_status:"no_show"},{reservation_status:"completed"},{is_checked_in:0},{reservation_status:"pending"}]){const f=cash({row});assert.equal((await f.call("collectAccommodationBalance",confirmed)).code,400);assert.equal(f.writes().length,0);}
});
function bed(rooms,charges=[],row={}){
 const reservation={id:1,reservation_code:"D-TEST",reservation_status:"approved",is_checked_in:1,extra_bed_count:0,extra_bed_fee:0,extra_bed_paid:0,...row};
 return mount(controller("ExtraBed"),(sql,p)=>{
  if(sql.startsWith("SELECT")&&sql.includes("FROM reservations"))return [[reservation]];
  if(sql.startsWith("SELECT DISTINCT a.id AS accommodation_id"))return [rooms];
  if(sql.startsWith("SELECT")&&sql.includes("FROM booking_charges"))return [charges];
  if(/^(INSERT INTO booking_charges|UPDATE reservations|UPDATE booking_charges|DELETE FROM booking_charges)/.test(sql))return [{affectedRows:1,insertId:2}];
  throw Error("Unexpected SQL "+sql);
 },"\nmodule.exports._limit=extraBedLimitForName;");
}
test("D extra bed exact room limits, unknown or nonroom fail closed",()=>{
 const limit=bed([]).ctl._limit;
 for(const [name,max] of [["Single Room (Pool side) A",2],["Single Room Cottage 1",2],["Single Room Pool",2],["Double Room 2",4],["Family Room A",6],["Family Room B",8],["Nipa Hut 1",0],["Pavilion",0],["Unknown room",0]])assert.equal(limit(name),max,name);
});
test("D deduplicates physical accommodation and rejects above maximum with zero writes",async()=>{
 const f=bed([{accommodation_id:1,name:"Family Room A"},{accommodation_id:1,name:"Family Room A"},{accommodation_id:2,name:"Double Room 2"},{accommodation_id:3,name:"Nipa Hut 1"}]);
 assert.equal((await f.call("getExtraBedSummary")).body.max_extra_beds,10);
 const bad=await f.call("updateExtraBed",{extra_bed_count:11});assert.equal(bad.code,400);assert.equal(bad.body.code,"EXTRA_BED_LIMIT_EXCEEDED");assert.equal(f.writes().length,0);
 const valid=await f.call("updateExtraBed",{extra_bed_count:10});assert.equal(valid.code,200);assert.equal(valid.body.target_extra_bed_total,2000);assert.equal(valid.body.max_extra_beds,10);
});
test("D extra bed cannot be added to unsupported accommodation or malformed quantity",async()=>{
 for(const value of [-1,1.5,true,false,null,[],{}, "", "1.5",Number.MAX_SAFE_INTEGER+1]){const f=bed([{accommodation_id:1,name:"Family Room B"}]);assert.equal((await f.call("updateExtraBed",{extra_bed_count:value})).code,400);assert.equal(f.writes().length,0);}
 const f=bed([{accommodation_id:1,name:"Nipa Hut"}]);assert.equal((await f.call("updateExtraBed",{extra_bed_count:1})).code,400);assert.equal(f.writes().length,0);
});
test("D extra bed paid history retained and only incremental unpaid difference computed",async()=>{
 const f=bed([{accommodation_id:1,name:"Family Room B"}],[{id:3,charge_amount:400,is_paid:1,charge_note:"historical"}],{extra_bed_count:2,extra_bed_fee:400,extra_bed_paid:1});
 const r=await f.call("updateExtraBed",{extra_bed_count:3});assert.equal(r.code,200);assert.equal(r.body.target_extra_bed_total,600);assert.equal(r.body.paid_extra_bed_total,400);assert.equal(r.body.additional_extra_bed_due??r.body.remaining_extra_bed_due??r.body.extra_bed_remaining,200);
 assert.ok(!f.writes().some(w=>/UPDATE booking_charges|DELETE FROM booking_charges/.test(w.q)&&w.params.includes(3)));
});
function guest(capacity,charges=[],row={}){
 return mount(controller("GuestAdjustment"),(sql,p)=>{
  if(sql.startsWith("SELECT")&&sql.includes("FROM reservations"))return [[{id:1,guest_count:4,actual_guest_count:null,reservation_status:"approved",is_checked_in:1,entrance_fee_paid:0,entrance_fee_collected:0,...row}]];
  if(sql.startsWith("SELECT DISTINCT a.id AS accommodation_id")){assert.match(sql,/check_in_date,ri.check_in_time\) <= DATE_ADD/);assert.match(sql,/check_out_date,ri.check_out_time\) > DATE_ADD/);return [capacity];}
  if(sql.startsWith("SELECT")&&sql.includes("FROM booking_charges"))return [charges];
  if(/^(INSERT INTO booking_charges|UPDATE reservations|UPDATE booking_charges|DELETE FROM booking_charges)/.test(sql))return [{affectedRows:1,insertId:2}];throw Error("Unexpected SQL "+sql);
 });
}
const setGuests=(f,n)=>f.call("updateGuestAdjustment",{actual_guest_count:n,extra_guest_rate:250});
test("D actual guest count rejects malformed and non-positive safe integers",async()=>{
 for(const n of [0,-1,1.5,true,false,null,[],{}, "", "1e1", "1.5",Number.MAX_SAFE_INTEGER+1]){const f=guest([{accommodation_id:1,max_capacity:10}]);assert.equal((await setGuests(f,n)).code,400);assert.equal(f.writes().length,0);}
});
test("D actual capacity counts each physical active room once, rejects overflow before any mutation",async()=>{
 const f=guest([{accommodation_id:1,max_capacity:4},{accommodation_id:1,max_capacity:4},{accommodation_id:2,max_capacity:2}]);
 const bad=await setGuests(f,7);assert.equal(bad.code,409);assert.equal(bad.body.code,"GUEST_CAPACITY_EXCEEDED");assert.equal(bad.body.max_capacity,6);assert.equal(bad.body.additional_capacity_required,1);assert.equal(f.writes().length,0);
 const good=await setGuests(f,6);assert.equal(good.code,200);assert.equal(good.body.max_capacity,6);assert.equal(good.body.target_extra_guest_total,500);assert.equal(good.body.booked_guest_count,4);assert.equal(good.body.actual_guest_count,6);
});
test("D active capacity fails closed if invalid or no active accommodation",async()=>{
 for(const rooms of [[],[{accommodation_id:1,max_capacity:null}],[{accommodation_id:1,max_capacity:1.5}]]){const f=guest(rooms);assert.equal((await setGuests(f,1)).code,409);assert.equal(f.writes().length,0);}
});
test("D newly added active accommodation increases capacity; historical extra guest payment retained",async()=>{
 const f=guest([{accommodation_id:1,max_capacity:4},{accommodation_id:2,max_capacity:4}],[{id:9,is_paid:1,charge_amount:500}],{actual_guest_count:6,entrance_fee_paid:1,entrance_fee_collected:1000});
 const r=await setGuests(f,7);assert.equal(r.code,200);assert.equal(r.body.paid_extra_guest_total,500);assert.equal(r.body.additional_extra_guest_due,250);assert.equal(r.body.entrance_fee_review_required,true);assert.ok(!f.writes().some(w=>/UPDATE booking_charges|DELETE FROM booking_charges/.test(w.q)&&w.params.includes(9)));
});
function checkout(row={},charges=[]){
 const r={id:1,reservation_code:"D-TEST",reservation_status:"approved",payment_status:"paid",is_checked_in:1,checked_in_at:"2026-12-16",guest_count:2,actual_guest_count:2,accommodation_total:1000,paid_amount:1000,required_downpayment:500,remaining_balance:0,entrance_fee_paid:1,entrance_fee_collected:0,extra_bed_count:0,extra_bed_fee:0,extra_bed_paid:0,...row};
 return mount(controller("Checkout"),(sql,p)=>{
  if(sql.includes("FROM reservations"))return [[r]];
  if(sql.includes("FROM reservation_items"))return [[{id:1,accommodation_id:1,free_entrance_pax:2,slot_type:"day_tour"}]];
  if(sql.includes("FROM booking_discounts")||sql.includes("FROM entrance_fee_reconciliations"))return [[]];
  if(sql.includes("FROM booking_charges"))return [charges];
  throw Error("Unexpected SQL "+sql);
 },"\nmodule.exports._summary=buildCheckoutSummary;");
}
const summary=async f=>f.ctl._summary(f.connection,1);
test("D checkout blocks stored/recalculated mismatch even when calculated due is zero",async()=>{
 const f=checkout({remaining_balance:20});const s=await summary(f);assert.equal(s.checkout_allowed,false);assert.ok(s.blockers.some(b=>b.code==="accommodation_balance_mismatch"));assert.equal(f.writes().length,0);
});
test("D checkout verifies actual guest count positive integer",async()=>{
 for(const n of [null,0,-1,1.5,"abc",Number.MAX_SAFE_INTEGER+1]){const s=await summary(checkout({actual_guest_count:n}));assert.equal(s.checkout_allowed,false);assert.ok(s.blockers.some(b=>b.code==="guest_adjustment_required"));}
});
test("D uncovered legacy bed balance included once; partially represented charges not double counted",async()=>{
 for(const amount of [0,100,400]){const charges=amount?[{id:9,charge_name:"Extra Bed Charge",charge_amount:amount,is_paid:0}]:[];const s=await summary(checkout({extra_bed_count:2,extra_bed_fee:400,extra_bed_paid:0},charges));assert.equal(s.outstanding_balance,400);assert.equal(s.uncovered_extra_bed_balance,400-amount);assert.equal(s.checkout_allowed,false);}
});
test("D legacy paid bed without structured rows stays paid; conflicting unpaid row blocks checkout",async()=>{
 const row={extra_bed_count:2,extra_bed_fee:400,extra_bed_paid:1};
 const s=await summary(checkout(row));assert.equal(s.extra_bed.legacy_paid_amount,400);assert.equal(s.outstanding_balance,0);assert.equal(s.checkout_allowed,true);
 const bad=await summary(checkout(row,[{id:9,charge_name:"Extra Bed Charge",charge_amount:400,is_paid:0}]));assert.equal(bad.checkout_allowed,false);
});
test("D UI includes capacity feedback and cash only, preserves compact markup and checkout migration protection",()=>{
 const html=read("frontend/frontdeskHTML/frontdeskGuests.html"),guest=read("frontend/frontdeskJS/frontdeskGuests.js"),cashUi=read("frontend/frontdeskJS/frontdeskAccommodationBalance.js"),extra=read("frontend/frontdeskJS/frontdeskExtraBed.js");
 assert.match(html,/frontdesk-viewport-workspace.css\?v=20261215-compact/);assert.match(html,/data-guest-capacity-add/);assert.match(html,/extraBedCapacityText/);assert.match(guest,/function selectReleaseSummaryView\(/);assert.match(guest,/function getCurrentGuestCapacity\(/);assert.match(guest,/openAddAccommodationModal\(id\)/);assert.match(extra,/max_extra_beds/);assert.match(cashUi,/payment_method: "cash"/);assert.doesNotMatch(cashUi,/<option value="(?:gcash|paymaya|paypal)"/);assert.match(controller("Checkout"),/CHECKOUT_TIMESTAMP_MIGRATION_REQUIRED/);assert.match(controller("Checkout"),/checked_out_at_utc = UTC_TIMESTAMP\(6\)/);
 assert.match(read("backend/controllers/shared/bookingController.js"),/assertCancellationPaymentSafe/);assert.match(read("backend/controllers/shared/bookingController.js"),/capacity_active_now/);
 for(const f of [guest,cashUi,extra,read("frontend/frontdeskJS/frontdeskStay.js")])assert.doesNotThrow(()=>new vm.Script(f));
});
