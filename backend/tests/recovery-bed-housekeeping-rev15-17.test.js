"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const read=p=>fs.readFileSync(path.join(__dirname,"../..",p),"utf8");
const source=read("backend/controllers/frontdesk/frontdeskExtraBedController.js");
function mount(rooms){
 let queries=[],writes=0,rollbacks=0,commits=0;
 const connection={
  async beginTransaction(){},
  async rollback(){rollbacks++;},
  async commit(){commits++;},
  release(){},
  async query(sql,params){queries.push(sql);if(/SELECT[\s\S]*FROM reservations\s+WHERE id/.test(sql))return [[{id:1,reservation_code:"TEST",reservation_status:"approved",is_checked_in:1,extra_bed_count:0,extra_bed_fee:0,extra_bed_paid:0}]];
   if(/SELECT DISTINCT a.id AS accommodation_id/.test(sql))return [rooms];
   if(/SELECT[\s\S]*FROM booking_charges/.test(sql))return [[]];
   if(/INSERT INTO booking_charges|UPDATE reservations/.test(sql)){writes++;return [{affectedRows:1,insertId:1}];}
   throw Error("Unexpected SQL "+sql);
  }
 };
 const ctx={module:{exports:{}},exports:{},require:()=>({promise:()=>({...connection,getConnection:async()=>connection})}),console:{error(){}}};
 vm.runInNewContext(source+"\nmodule.exports._limit=extraBedLimitForName;",ctx);
 const controller=ctx.module.exports;
 async function call(method,body={}){
  const res={status(n){this.code=n;return this;},json(v){this.body=v;return this;}};
  await controller[method]({params:{id:"1"},body},res);return res;
 }
 return {controller,call,stats:()=>({writes,rollbacks,commits,queries})};
}
test("REV-16 catalog names and numbered units enforce approved extra bed limits",()=>{
 const limit=mount([]).controller._limit;
 for(const [name,max] of [["Single Room (Pool side)",2],["Single Room (Pool Side) A",2],["Single Room (Pool side) F",2],["Single Room Cottage 1",2],["Single Room Pool",2],["Double Room 2",4],["Family Room A",6],["Family Room B",8],["Nipa Hut",0],["Pavilion",0]])assert.equal(limit(name),max,name);
});
test("REV-16 distinct rooms combine limits without counting repeat slots twice",async()=>{
 const h=mount([{accommodation_id:1,name:"Family Room A"},{accommodation_id:2,name:"Double Room 1"},{accommodation_id:1,name:"Family Room A"},{accommodation_id:3,name:"Nipa Hut"}]);
 assert.equal((await h.call("getExtraBedSummary")).body.max_extra_beds,10);
 const tooMany=await h.call("updateExtraBed",{extra_bed_count:11});
 assert.equal(tooMany.code,400);assert.equal(tooMany.body.code,"EXTRA_BED_LIMIT_EXCEEDED");
 assert.equal(h.stats().writes,0);assert.equal(h.stats().rollbacks,1);
 const valid=await h.call("updateExtraBed",{extra_bed_count:10});assert.equal(valid.code,200);assert.equal(valid.body.target_extra_bed_total,2000);assert.equal(h.stats().commits,1);
});
test("REV-16 unsupported accommodation cannot add beds",async()=>{
 const h=mount([{accommodation_id:1,name:"Nipa Hut 1"}]);assert.equal((await h.call("updateExtraBed",{extra_bed_count:1})).code,400);assert.equal(h.stats().writes,0);
});
test("REV-15/16/17 UI scripts parse and new actions remain scoped",()=>{
 for(const f of ["frontend/customerJS/resume-payment.js","frontend/customerJS/my-bookings.js","frontend/frontdeskJS/frontdeskExtraBed.js","frontend/managerJS/managerHousekeeping.js","frontend/housekeepingJS/housekeepingTasks.js"])assert.doesNotThrow(()=>new vm.Script(read(f)),f);
 const j=read("frontend/customerJS/resume-payment.js");
 assert.doesNotMatch(j,/smartresort_booking_draft|\/bookings\s*["']/);
 assert.match(j,/base\+"\/recover"/);assert.match(j,/session.start/);
 assert.match(read("frontend/customerJS/my-bookings.js"),/Continue Payment/);
 assert.match(read("frontend/frontdeskJS/frontdeskExtraBed.js"),/input.max=/);
 const sql=read("database/migrations/2026-12-13_flexible_housekeeping.sql");
 assert.match(sql,/MODIFY COLUMN reservation_item_id INT NULL/);assert.match(sql,/UNIQUE KEY uq_housekeeping_active_accommodation/);assert.doesNotMatch(sql,/DELETE|DROP TABLE/i);
});

test("FIX-08 records actual checkout UTC atomically and does not invent historical checkout dates",()=>{
 const checkout=read("backend/controllers/frontdesk/frontdeskCheckoutController.js");
 assert.match(checkout,/reservation_status = 'completed',\s*is_checked_in = 0,\s*checked_out_at_utc = UTC_TIMESTAMP\(6\)/);
 assert.ok(checkout.indexOf("checked_out_at_utc = UTC_TIMESTAMP(6)")<checkout.lastIndexOf("await connection.commit()"));
 const migration=read("backend/scripts/migrate-checkout-timestamp.js");
 assert.match(migration,/ADD COLUMN checked_out_at_utc DATETIME\(6\) NULL DEFAULT NULL/);
 assert.doesNotMatch(migration,/UPDATE reservations/);
});
