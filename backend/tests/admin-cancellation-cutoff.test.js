// REV-12: test unified Admin cancellation, legacy status bypass, and clock rules.
"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const Module=require("node:module");
let row,schedule,updates,audits,commits,rollbacks,legacyQueries;
const db={
 promise(){return {
  async query(){legacyQueries++;throw Error("Legacy cancellation must not query or write.");},
  async getConnection(){return {
   async beginTransaction(){},async rollback(){rollbacks++;},async commit(){commits++;},release(){},
   async query(sql,params){
    if(sql.startsWith("SELECT id,reservation_status"))return [[row]];
    if(sql.startsWith("SELECT MIN"))return [[schedule]];
    if(sql.startsWith("SELECT id,fullname"))return [[{id:7,fullname:"Test Admin"}]];
    if(sql.startsWith("UPDATE")){updates++;assert.match(sql,/checked_in_at IS NULL/);return [{affectedRows:1}];}
    if(sql.startsWith("INSERT")){audits++;assert.match(sql,/reservation_cancellation_audit/);assert.equal(params[3],"admin");return [{affectedRows:1}];}
    throw Error("Unexpected query "+sql);
   }
  };}
 };}
};
const filename=require.resolve("../config/db"),entry=new Module(filename);entry.filename=filename;entry.loaded=true;entry.exports=db;require.cache[filename]=entry;
const {updateAdminBookingStatus}=require("../controllers/admin/adminBookingController");
const {cancelBeforeCheckIn}=require("../controllers/frontdesk/frontdeskCancellationController");
function reset(){
 row={id:28,reservation_status:"approved",is_checked_in:0,checked_in_at:null,paid_amount:0,booking_source:"manual",payment_method:"gcash",cancellation_seconds_remaining:3600};
 schedule={first_checkin:"2026-11-17 07:00:00",incomplete:0,now_ph:"2026-11-16 19:00:00"};
 updates=audits=commits=rollbacks=legacyQueries=0;
}
async function run(reason="Emergency",confirmed=true,handler=cancelBeforeCheckIn){
 const response={code:200,status(code){this.code=code;return this;},json(body){this.body=body;return this;}};
 await handler({params:{id:28},adminUser:{id:7},body:{reason,confirmed,status:"cancelled"}},response);return response;
}
test("Legacy status endpoint rejects cancellation regardless of schedule without writes",async()=>{
 reset();const result=await run("Emergency",true,updateAdminBookingStatus);
 assert.equal(result.code,409);assert.equal(result.body.code,"USE_STAFF_CANCELLATION");assert.equal(legacyQueries,0);assert.equal(updates,0);
});
test("Unified Admin cancellation allows a confirmed operational reason before check-in",async()=>{
 reset();const result=await run();assert.equal(result.code,200);assert.equal(result.body.status,"cancelled");assert.equal(updates,1);assert.equal(audits,1);assert.equal(commits,1);
});
test("Unified Admin No-Show rejects future check-in",async()=>{
 reset();assert.equal((await run("Guest no-show")).code,409);assert.equal(updates,0);assert.equal(audits,0);
});
test("Confirmed No-Show is available exactly at scheduled check-in",async()=>{
 reset();schedule.first_checkin=schedule.now_ph;
 const result=await run("Guest no-show");assert.equal(result.code,200);assert.equal(result.body.status,"no_show");assert.equal(audits,1);
});
test("Past unresolved approved reservations can be cancelled for an operational reason",async()=>{
 reset();schedule.first_checkin="2026-11-13 07:00:00";assert.equal((await run()).code,200);assert.equal(audits,1);
});
test("Unified cancellation rejects checked-in, terminal and invalid schedules",async()=>{
 for(const edit of [()=>row.checked_in_at="2026-11-15 19:05:00",()=>row.is_checked_in=1,()=>row.reservation_status="completed",()=>row.reservation_status="no_show",()=>schedule.incomplete=1,()=>schedule.first_checkin=null]){
  reset();edit();assert.equal((await run()).code,409);assert.equal(updates,0);assert.equal(audits,0);assert.equal(rollbacks,1);
 }
});
test("Unified cancellation requires explicit confirmation and a reason",async()=>{
 reset();assert.equal((await run("Emergency",false)).code,400);assert.equal(updates,0);
 assert.equal((await run("Other",true)).code,400);assert.equal(audits,0);
});
test("Admin renders unified staff cancellation action",()=>{
 const ui=fs.readFileSync(path.join(__dirname,"../../frontend/adminJS/admin.js"),"utf8");
 const shared=fs.readFileSync(path.join(__dirname,"../../frontend/sharedJS/frontdesk-cancellation-rev01.js"),"utf8");
 assert.match(ui,/ArvicCancellation/);assert.match(shared,/Guest no-show/);assert.match(shared,/staff-cancel/);
});
test("Booking availability gives different explanations for booked vs ended", () => {
  const controller = fs.readFileSync(
    path.join(__dirname, "../controllers/shared/bookingController.js"), "utf8",
  );
  assert.match(controller, /Time slot already ended/);
  assert.match(controller, /already booked for this date and time slot/);
});
