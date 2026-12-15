"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs"),path=require("node:path");
const read=p=>fs.readFileSync(path.join(__dirname,"../..",p),"utf8");
const source=read("backend/controllers/frontdesk/frontdeskGuestAdjustmentController.js");
function mount(rows){
 let writes=[],queries=[],rollbacks=0;
 const c={async beginTransaction(){},async rollback(){rollbacks++;},async commit(){},release(){},async query(sql,params){
 queries.push(sql);
 if(/SELECT[\s\S]*FROM reservations/.test(sql))return [[{id:1,guest_count:20,actual_guest_count:20,reservation_status:"approved",is_checked_in:1,entrance_fee_collected:0}]];
 if(/SELECT DISTINCT a.id AS accommodation_id/.test(sql))return [rows];
 if(/SELECT[\s\S]*FROM booking_charges/.test(sql))return [[]];
 if(/UPDATE reservations|INSERT INTO booking_charges/.test(sql)){writes.push({sql,params});return [{affectedRows:1}];}
 throw Error("Unexpected query "+sql);
 }};
 const module={exports:{}};
 vm.runInNewContext(source,{module,require:()=>({promise:()=>({getConnection:async()=>c})}),console});
 async function run(n){let status=200,payload;await module.exports.updateGuestAdjustment({params:{id:1},body:{actual_guest_count:n,extra_guest_rate:0}},{status(v){status=v;return this;},json(v){payload=v;return this;}});return {status,payload};}
 return {run,writes,queries,get rollbacks(){return rollbacks;}};
}
test("FDA-02 rejects excess guests without writing financial or guest data",async()=>{const m=mount([{accommodation_id:1,max_capacity:20}]);const r=await m.run(22);assert.equal(r.status,409);assert.equal(r.payload.additional_capacity_required,2);assert.equal(m.writes.length,0);assert.equal(m.rollbacks,1);});
test("FDA-02 exact capacity and suitable small add-on are allowed",async()=>{assert.equal((await mount([{accommodation_id:1,max_capacity:20}]).run(20)).status,200);const m=mount([{accommodation_id:1,max_capacity:20},{accommodation_id:2,max_capacity:4}]);const r=await m.run(22);assert.equal(r.status,200);assert.equal(r.payload.max_capacity,24);});
test("FDA-02 distinct physical capacity only; missing capacity fails closed",async()=>{assert.equal((await mount([{accommodation_id:1,max_capacity:20},{accommodation_id:1,max_capacity:20}]).run(22)).status,409);assert.equal((await mount([]).run(1)).status,409);assert.equal((await mount([{accommodation_id:1,max_capacity:0}]).run(1)).status,409);});
test("FDA-02 capacity query excludes future and expired slots; UI links to existing add-on",()=>{assert.match(source,/TIMESTAMP\(ri.check_in_date,ri.check_in_time\) <= DATE_ADD\(UTC_TIMESTAMP\(\),INTERVAL 8 HOUR\)/);assert.match(source,/TIMESTAMP\(ri.check_out_date,ri.check_out_time\) > DATE_ADD/);assert.match(read("frontend/frontdeskJS/frontdeskGuests.js"),/openAddAccommodationModal\(id\)/);assert.match(read("backend/controllers/shared/bookingController.js"),/AS capacity_active_now/);});

test("FDA-02B capacity shortcut uses the generic Add Accommodation button and existing module",()=>{const html=read("frontend/frontdeskHTML/frontdeskGuests.html");const js=read("frontend/frontdeskJS/frontdeskGuests.js");assert.match(html,/data-guest-capacity-add hidden>Add Accommodation<\/button>/);assert.match(js,/closeGuestAdjustmentModal\(\);\s*openAddAccommodationModal\(id\);/);assert.doesNotMatch(js,/for example, a small nipa hut if suitable/);});

test("FDA-02C explains what to do before and after exceeding guest capacity",()=>{const html=read("frontend/frontdeskHTML/frontdeskGuests.html");const js=read("frontend/frontdeskJS/frontdeskGuests.js");assert.match(html,/If the actual guest count exceeds the combined capacity, please add another available accommodation before applying the adjustment/);assert.match(js,/Maximum capacity exceeded by/);assert.match(js,/Please add another available accommodation to accommodate the additional guests/);});
