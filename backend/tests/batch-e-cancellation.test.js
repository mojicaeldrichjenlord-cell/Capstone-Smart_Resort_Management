"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const read=p=>fs.readFileSync(path.join(__dirname,"../..",p),"utf8");
const hold=require("../utils/reservationPaymentHold"),window=require("../utils/customerCancellationWindow");
const paths={customer:"backend/controllers/shared/bookingController.js",admin:"backend/controllers/admin/adminBookingController.js",frontdesk:"backend/controllers/frontdesk/frontdeskCancellationController.js"};
const base={id:42,user_id:9,booking_source:"online",payment_method:"paypal",payment_status:"partially_paid",paid_amount:1500,reservation_status:"approved",is_checked_in:0,checked_in_at:null,cancellation_seconds_remaining:60};
function cancelFixture(scope,{row=base,affectedRows=1,failAudit=false,body}={}){
 const events=[],writes=[];
 const c={async beginTransaction(){events.push("begin");},async commit(){events.push("commit");},async rollback(){events.push("rollback");},release(){events.push("release");},async query(sql,p){
  events.push(sql);
  if(sql.includes("FROM reservations")&&sql.includes("FOR UPDATE"))return [[row]];
  if(sql.includes("FROM payment_transactions"))return [[]];
  if(sql.startsWith("UPDATE reservations")){writes.push({sql,p});return [{affectedRows}];}
  if(sql.includes("FROM reservation_items"))return [[{item_count:1,invalid_items:0,earliest_checkin:"2099-11-17 07:00:00",first_date:"2099-11-17",incomplete:0,today:"2099-11-16"}]];
  if(sql.includes("FROM users"))return [[{id:2,fullname:"Test Staff"}]];
  if(sql.startsWith("INSERT INTO reservation_cancellation_audit")){if(failAudit)throw Error("audit failed");writes.push({sql,p});return [{affectedRows:1}];}
  throw Error("Unexpected query: "+sql);
 }};
 const ctx={exports:{},console:{error(){}},require:n=>n.endsWith("/config/db")?{promise:()=>({getConnection:async()=>c})}:n.endsWith("/reservationPaymentHold")?hold:n.endsWith("/customerCancellationWindow")?window:n.endsWith("/checkInWindow")?{getManilaDateTimeKey:()=>"2099-11-16 19:00:00"}:{}};
 vm.runInNewContext(read(paths[scope]),ctx);
 const res={code:200,status(code){this.code=code;return this;},json(data){this.data=data;return this;}};
 const req={params:{id:"42"},customerUser:{id:9},frontDeskUser:{id:2},body:body||{status:"cancelled",reason:"Customer requested cancellation"}};
 const fn=scope==="customer"?"cancelBooking":scope==="admin"?"updateAdminBookingStatus":"cancelBeforeCheckIn";
 return {events,writes,res,run:()=>ctx.exports[fn](req,res)};
}
for(const scope of Object.keys(paths)){
 test("E "+scope+" cancellation records UTC timestamp in same guarded transaction without payment changes or sending",async()=>{
  const f=cancelFixture(scope);await f.run();assert.equal(f.res.code,200);
  const q=f.writes[0].sql;assert.match(q,/explicit_cancelled_at_utc\s*=\s*UTC_TIMESTAMP\(\)/);
  assert.match(q,/WHERE id\s*=\s*\?/);assert.match(q,/checked_in_at IS NULL/);assert.doesNotMatch(q,/SET.*(?:paid_amount|remaining_balance|payment_status)\s*=/);
  assert.ok(f.events.indexOf(q)<f.events.indexOf("commit"));assert.ok(!f.events.includes("rollback"));assert.ok(f.events.at(-1)==="release");
  if(scope==="frontdesk")assert.ok(f.events.some(x=>x.startsWith("INSERT INTO reservation_cancellation_audit")));
 });
 test("E "+scope+" blocked/concurrent cancellation cannot record a committed timestamp",async()=>{
  const blocked=cancelFixture(scope,{row:{...base,is_checked_in:1}});await blocked.run();assert.ok(blocked.res.code>=400);assert.equal(blocked.writes.length,0);assert.ok(!blocked.events.includes("commit"));
  const race=cancelFixture(scope,{affectedRows:0});await race.run();assert.equal(race.res.code,409);assert.ok(!race.events.includes("commit"));assert.ok(race.events.includes("rollback"));
 });
}
test("E Front Desk cancellation audit failure rolls back status and timestamp",async()=>{
 const f=cancelFixture("frontdesk",{failAudit:true});await f.run();assert.equal(f.res.code,500);assert.ok(f.events.includes("rollback"));assert.ok(!f.events.includes("commit"));
});
test("E Admin rejection is not cancellation; system-expired PayPal hold never acquires explicit timestamp",async()=>{
 const f=cancelFixture("admin",{row:{...base,booking_source:"manual",payment_method:"cash"},body:{status:"rejected"}});await f.run();assert.equal(f.res.code,200);assert.doesNotMatch(f.writes[0].sql,/explicit_cancelled_at_utc/);
 const expiry=read("backend/controllers/shared/paypalPaymentController.js");
 // The approved final-decline hotfix also explicitly resets payment_status to unpaid.
 assert.match(expiry,/UPDATE reservations SET reservation_status='cancelled',payment_status='unpaid',note=CONCAT_WS/);assert.doesNotMatch(expiry,/explicit_cancelled_at_utc/);
});
const script=read("backend/scripts/migrate-cancellation-emails.js");
const OLD="enum('confirmation','checkin_reminder')",NEXT="enum('confirmation','checkin_reminder','cancellation')";
const target="arvic_restore_test_20261020";
async function migrate({kind=OLD,stamp=false,wrongDB=false,badStamp=false,noIndex=false,escaped=false}={}){
 const events=[],logs=[],errs=[];
 const proc={argv:["node","script",target],env:{DB_NAME:target},exitCode:0,exit(){throw Error("exit")}};
 const column=(table_name,name,type,definition,nullable,def=null,extra="")=>({table_name,name,type,definition,nullable,def,extra});
 const c={release(){},async query(sql){
  events.push(sql);
  if(sql.startsWith("SELECT DATABASE"))return [[{schema_name:wrongDB?"arvic":target}]];
  if(sql.includes("information_schema.TABLES"))return [[{name:"reservations",engine:"InnoDB"},{name:"reservation_email_notifications",engine:"InnoDB"}]];
  if(sql.includes("information_schema.STATISTICS"))return [noIndex?[]:[{INDEX_NAME:"uq"}]];
  if(sql.includes("information_schema.KEY_COLUMN_USAGE"))return [[{CONSTRAINT_NAME:"fk"}]];
  if(sql.includes("information_schema.COLUMNS")){
   const escape=s=>escaped?s.replace(/'/g,"\\'"):s;
   return [[column("reservation_email_notifications","kind","enum",escape(kind),"NO"),column("reservation_email_notifications","status","enum",escape("enum('pending','sending','sent','skipped','review')"),"NO","pending"),column("reservation_email_notifications","reservation_id","int","int","NO"),column("reservations","reservation_status","enum","enum('pending','approved','cancelled')","NO"),...(stamp?[column("reservations","explicit_cancelled_at_utc","datetime",badStamp?"datetime(6)":"datetime","YES")]:[])]];
  }
  if(sql.startsWith("ALTER TABLE reservation_email_notifications")){kind=NEXT;return [{affectedRows:0}];}
  if(sql.startsWith("ALTER TABLE reservations")){stamp=true;return [{affectedRows:0}];}
  throw Error(sql);
 }};
 await vm.runInNewContext(script,{process:proc,console:{log:x=>logs.push(x),error:x=>errs.push(x)},require:n=>n==="dotenv"?{config(){}}:n==="../config/db"?{promise:()=>({getConnection:async()=>c,end:async()=>{}})}:assert.fail("unexpected dependency")});
 return {proc,events,logs,errs,kind,stamp};
}
test("E cancellation migration appends enum and nullable timestamp, never updates historical records",async()=>{
 const m=await migrate({escaped:true});assert.equal(m.proc.exitCode,0);assert.equal(m.kind,NEXT);assert.equal(m.stamp,true);
 const ddl=m.events.filter(x=>x.startsWith("ALTER"));assert.equal(ddl.length,2);assert.match(ddl[1],/DATETIME NULL DEFAULT NULL/);
 assert.ok(m.events.every(x=>/^(SELECT|ALTER TABLE)/.test(x)));assert.match(m.logs[0],/Historical records unchanged. No emails sent/);
 const sql=read("database/migrations/2026-12-16_cancellation_email_notifications.sql");
 assert.ok(ddl.every(x=>sql.replace(/\s+/g," ").includes(x)));
});
test("E cancellation migration idempotent; known partial shape resumes without duplicate DDL",async()=>{
 for(const [opts,count] of [[{kind:NEXT,stamp:true},0],[{kind:NEXT},1],[{stamp:true},1]]){
  const m=await migrate(opts);assert.equal(m.proc.exitCode,0);assert.equal(m.events.filter(s=>s.startsWith("ALTER")).length,count);
 }
});
test("E unexpected database/schema/unique index rejected before DDL",async()=>{
 for(const opts of [{wrongDB:true},{kind:"enum('confirmation','other')"},{stamp:true,badStamp:true},{noIndex:true}]){
  const m=await migrate(opts);assert.equal(m.proc.exitCode,1);assert.ok(m.events.every(s=>s.startsWith("SELECT")));
 }
});
test("E production migration rejected before DB load",()=>{
 assert.throws(()=>vm.runInNewContext(script,{process:{argv:["node","script","arvic"],env:{DB_NAME:"arvic"},exit(){throw Error("blocked")}},console:{error(){}},require:n=>n==="dotenv"?{config(){}}:assert.fail("Unexpected DB access")}),/blocked/);
});
