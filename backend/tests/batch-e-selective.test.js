"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const read=p=>fs.readFileSync(path.join(__dirname,"../..",p),"utf8");
const template=require("../utils/reservationEmailTemplate");
const source=read("backend/services/reservationEmailService.js");
const baseEnv={BOOKING_EMAIL_ENABLED:"true",BOOKING_EMAIL_MODE:"test",BOOKING_EMAIL_ACTIVATE_AT_UTC:"2026-12-16T10:00:00Z",BREVO_API_KEY:"test-key",EMAIL_FROM:"sender@example.test",DB_NAME:"arvic_restore_test_20261020",BOOKING_EMAIL_TEST_RECIPIENT:"owner@example.test",BOOKING_EMAIL_TEST_SITE_URL:"http://127.0.0.1:5500/frontend"};
const row={id:12,reservation_code:"QA-12",first_name:"<Sample>",last_name:"Guest",guest_count:5,accommodation_total:3000,required_downpayment:1500,paid_amount:1500,capture_amount:1500,capture_id:"QA-CAPTURE-12",remaining_balance:1500,estimated_entrance_fee:750,online_payment_type:"downpayment",online_accommodation_amount:0,online_entrance_amount:0,online_discount_amount:0,online_demo_capture:0,demo_audited:0,email:"OWNER@example.test"};
const items=[{accommodation_name:"Room & Cottage",item_price:3000,catalog_snapshot:1,check_in_date:"2026-12-18",check_in_time:"07:00:00",check_out_date:"2026-12-19",check_out_time:"05:00:00"}];
function service(env={},axiosPost){const module={exports:{}};const errors=[];vm.runInNewContext(source,{module,exports:module.exports,process:{env},console:{error:(...args)=>errors.push(args)},setInterval:()=>{throw Error("Unexpected timer")},require:n=>{if(n==="../config/db")return {promise(){throw Error("Unexpected real DB access")}};if(n==="axios")return {post:axiosPost||(()=>{throw Error("Unexpected HTTP")})};if(n==="../utils/paypalDemoAccounts")return require(n);if(n.includes("reservationEmailTemplate"))return template;if(n.includes("reservationEmailReceiptPdf"))return require("../utils/reservationEmailReceiptPdf");throw Error(n);}});return {...module.exports,errors};}
test("E default disabled without touching DB, HTTP, or timer",async()=>{const svc=service();assert.equal(svc.readConfig({}),null);assert.equal((await svc.runBookingEmailCycle()).disabled,true);assert.equal(svc.startBookingEmailWorker(),undefined);});
test("E enable requires explicit environment, activation, verified sender and safe local recipient/site",()=>{
 const svc=service();const cfg=svc.readConfig(baseEnv);assert.equal(cfg.testRecipient,"owner@example.test");assert.equal(cfg.siteUrl,baseEnv.BOOKING_EMAIL_TEST_SITE_URL);
 for(const overrides of [{BOOKING_EMAIL_MODE:"production"},{BOOKING_EMAIL_MODE:""},{BOOKING_EMAIL_TEST_RECIPIENT:""},{BOOKING_EMAIL_TEST_SITE_URL:"https://arvicseasideresort.com"},{BOOKING_EMAIL_TEST_SITE_URL:"http://127.0.0.1.evil.test"},{BOOKING_EMAIL_ACTIVATE_AT_UTC:"2026-12-16"},{BOOKING_EMAIL_ACTIVATE_AT_UTC:"2026-02-30T00:00:00Z"},{EMAIL_FROM:"not-an-address"},{BREVO_API_KEY:""}])assert.throws(()=>svc.readConfig({...baseEnv,...overrides}));
});
test("E production mode requires deliberate release approval and no test recipient",()=>{
 const svc=service();const e={...baseEnv,DB_NAME:"arvic",BOOKING_EMAIL_MODE:"production",BOOKING_EMAIL_TEST_RECIPIENT:""};
 assert.throws(()=>svc.readConfig(e),/release approval/);
 const p={...e,BOOKING_EMAIL_RELEASE_APPROVED:"true"};assert.equal(svc.readConfig(p).siteUrl,"https://arvicseasideresort.com");assert.throws(()=>svc.readConfig({...p,BOOKING_EMAIL_TEST_RECIPIENT:"owner@example.test"}),/test recipient/);
});
test("E confirmation template includes escaped name, schedule, payment, receipt, cash and separate entrance",()=>{
 const e=template.buildReservationEmail("confirmation",row,items);assert.match(e.subject,/Booking confirmed/);assert.match(e.htmlContent,/&lt;Sample&gt; Guest/);assert.match(e.htmlContent,/Room &amp; Cottage/);assert.match(e.htmlContent,/2026-12-18 7:00 AM/);assert.match(e.htmlContent,/2026-12-19 5:00 AM/);assert.match(e.htmlContent,/PHP 1,500.00/);assert.match(e.htmlContent,/cash at Front Desk/);assert.match(e.htmlContent,/Entrance fees are separate/);assert.match(e.htmlContent,/https:\/\/arvicseasideresort.com\/customerHTML\/my-bookings\.html/);assert.match(e.textContent,/login required/);assert.doesNotMatch(e.htmlContent,/<Sample>/);
});
test("E reminder and local TEST banner, no production links in QA email",()=>{
 const e=template.buildReservationEmail("checkin_reminder",row,items,{isTest:true,siteUrl:baseEnv.BOOKING_EMAIL_TEST_SITE_URL});assert.match(e.subject,/^\[TEST\] Check-in tomorrow/);assert.match(e.htmlContent,/QA only/);assert.match(e.htmlContent,/http:\/\/127.0.0.1:5500\/frontend\/customerHTML\/my-bookings\.html/);assert.ok([...e.htmlContent.matchAll(/href="([^"]+)"/g)].every(m=>m[1].startsWith(baseEnv.BOOKING_EMAIL_TEST_SITE_URL)));assert.throws(()=>template.buildReservationEmail("confirmation",row,items,{isTest:true,siteUrl:"https://arvicseasideresort.com"}));assert.match(template.buildReservationEmail("confirmation",row,items,{siteUrl:"https://wrong.test"}).htmlContent,/https:\/\/arvicseasideresort.com/);
});
test("E invalid booking values, missing schedule, invalid time, invalid kind fail closed",()=>{
 for(const r of [{...row,id:0},{...row,id:"abc"},{...row,guest_count:0},{...row,capture_amount:-1},{...row,remaining_balance:null},{...row,reservation_code:""}])assert.throws(()=>template.buildReservationEmail("confirmation",r,items));
 assert.throws(()=>template.buildReservationEmail("confirmation",row,[]));assert.throws(()=>template.buildReservationEmail("confirmation",row,[{...items[0],check_in_time:"25:00:00"}]));assert.throws(()=>template.buildReservationEmail("wrong",row,items));
});
function fixture(opts={}){
 const calls=[],jobs=[],messages=[],svc=service(baseEnv),config=svc.readConfig(baseEnv);
 const pool={async query(sql,p=[]){p=Array.from(p);calls.push({sql,p});
  if(sql.startsWith("SELECT DATABASE()"))return [[{schema_name:opts.schema??config.dbName,activated:opts.activated??1}]];
  if(sql.includes("information_schema.STATISTICS"))return [opts.noIndex?[]:[{INDEX_NAME:"uq_reservation_email_kind"}]];
  if(sql.startsWith("UPDATE")&&sql.includes("STALE_CLAIM_REVIEW"))return [{affectedRows:0}];
  if(sql.startsWith("SELECT r.id ")&&sql.includes("NOT EXISTS")){
   const kind=p.at(-1);if(!opts.discover||jobs.some(j=>j.kind===kind)||!opts.discover.includes(kind))return [[]];return [[{id:12}]];
  }
  if(sql.startsWith("INSERT INTO reservation_email_notifications")){jobs.push({id:jobs.length+1,reservation_id:p[0],kind:p[1],status:"pending"});return [{affectedRows:1}];}
  if(sql.startsWith("SELECT id,reservation_id,kind"))return [jobs.filter(j=>j.status==="pending").map(j=>({...j}))];
  if(sql.startsWith("UPDATE")&&sql.includes("SET status='sending'")){const j=jobs.find(j=>j.id===p[0]);if(!j||j.status!=="pending"||opts.lostClaim)return [{affectedRows:0}];j.status="sending";return [{affectedRows:1}];}
  if(sql.startsWith("SELECT r.id,"))return [opts.ineligible?[]:[{...row,email:opts.otherRecipient?"other@example.test":row.email}]];
  if(sql.startsWith("SELECT COALESCE(ri.receipt_catalog_name"))return [opts.invalidItems?[]:items];
  if(sql.startsWith("UPDATE")&&sql.includes("provider_message_id")){const j=jobs.find(j=>j.id===p[4]);if(j?.status==="sending"){j.status=p[0];j.result=p[1];j.messageId=p[2];}return [{affectedRows:1}];}
  throw Error("Unexpected query "+sql);
 }};
 const deliver=async(cfg,to,email)=>{assert.equal(cfg.testRecipient,"owner@example.test");messages.push({to,email});if(opts.providerFailure)throw Error("ambiguous provider result");if(opts.missingAck)return "";return "provider-id";};
 return {svc,config,pool,jobs,calls,messages,run:()=>svc.runBookingEmailCycle({pool,config,deliver})};
}
test("E blocked wrong DB, before activation, missing unique index before any mutation",async()=>{
 for(const opts of [{schema:"arvic"},{noIndex:true}]){const f=fixture(opts);await assert.rejects(f.run());assert.equal(f.calls.filter(x=>!x.sql.startsWith("SELECT")).length,0);assert.equal(f.messages.length,0);}
 const f=fixture({activated:0});assert.equal((await f.run()).notActivated,true);assert.equal(f.calls.length,1);
});
test("E confirmed and reminder jobs sent once; re-running skips duplicate jobs",async()=>{
 const f=fixture({discover:["confirmation","checkin_reminder"]});await f.run();await f.run();assert.equal(f.messages.length,2);assert.ok(f.messages.every(x=>x.to==="owner@example.test"));assert.ok(f.jobs.every(j=>j.status==="sent"));assert.ok(f.jobs.every(j=>j.messageId==="provider-id"));
 const selects=f.calls.filter(c=>c.sql.includes("NOT EXISTS")&&c.p.at(-1)!=="cancellation");assert.ok(selects.every(c=>c.sql.includes("paypal_capture_status")&&c.sql.includes("booking_source='online'")&&c.sql.includes("reservation_status='approved'")&&c.sql.includes("u.is_verified=1")&&c.sql.includes("PAYPAL DEMO")&&c.p.includes("owner@example.test")));
 assert.ok(selects.some(c=>c.sql.includes("INTERVAL 8 HOUR")&&c.sql.includes("INTERVAL 1 DAY")&&c.p.at(-1)==="checkin_reminder"&&c.p.includes(f.config.activation)));
 assert.ok(f.calls.filter(c=>c.sql.startsWith("SELECT id,reservation_id,kind")).every(c=>c.p.includes("owner@example.test")));
});
test("E recheck cancelled/ineligible and other recipient before delivery",async()=>{
 for(const opts of [{ineligible:true},{otherRecipient:true}]){const f=fixture({...opts,discover:["confirmation"]});await f.run();assert.equal(f.messages.length,0);assert.equal(f.jobs[0].status,"skipped");}
});
test("E only worker that wins conditional claim may send",async()=>{
 const f=fixture({lostClaim:true,discover:["confirmation"]});await f.run();assert.equal(f.messages.length,0);assert.equal(f.jobs[0].status,"pending");
});
test("E provider failure/ambiguous ACK never auto-retries; invalid template stays in review",async()=>{
 for(const opts of [{providerFailure:true},{missingAck:true},{invalidItems:true}]){const f=fixture({...opts,discover:["confirmation"]});await f.run();await f.run();assert.equal(f.jobs[0].status,"review");assert.equal(f.messages.length,opts.invalidItems?0:1);}
});
test("E uses existing Brevo API sender and PDF attachment; no access token",async()=>{
 let sent;const svc=service(baseEnv,async(url,data,options)=>{sent={url,data,options};return {data:{messageId:"ack"}}});
 const cfg=svc.readConfig(baseEnv);const q=fixture();q.jobs.push({id:1,reservation_id:12,kind:"confirmation",status:"pending"});
 await svc.processJob(q.pool,cfg,q.jobs[0]);
 assert.equal(sent.url,"https://api.brevo.com/v3/smtp/email");assert.equal(sent.data.to[0].email,"owner@example.test");assert.equal(sent.data.sender.email,baseEnv.EMAIL_FROM);assert.equal(sent.options.headers["api-key"],"test-key");assert.equal(sent.data.attachment.length,1);assert.match(sent.data.attachment[0].name,/\.pdf$/);assert.ok(Buffer.from(sent.data.attachment[0].content,"base64").toString("ascii").startsWith("%PDF-1.4"));assert.doesNotMatch(sent.data.htmlContent,/customerToken|Bearer/);assert.equal(q.jobs[0].status,"sent");
});
const migration=read("backend/scripts/migrate-reservation-emails.js");
const col=(name,type,nullable,definition=type,extra="",key_type="")=>({name,type,nullable,definition,extra,key_type});
const cols=[col("id","bigint","NO","bigint unsigned","auto_increment","PRI"),col("reservation_id","int","NO"),col("kind","enum","NO","enum('confirmation','checkin_reminder')"),col("status","enum","NO","enum('pending','sending','sent','skipped','review')"),col("created_at_utc","datetime","NO"),col("claimed_at_utc","datetime","YES"),col("sent_at_utc","datetime","YES"),col("provider_message_id","varchar","YES"),col("result_code","varchar","YES")];
async function migrate({existing=true,noIndex=false,wrongSchema=false,escape=false}={}){
 const events=[],logs=[],errs=[],process={argv:["node","script",baseEnv.DB_NAME],env:{DB_NAME:baseEnv.DB_NAME},exitCode:0,exit(){throw Error("exit")}};
 const c={release(){},async query(sql){events.push(sql);if(sql.startsWith("SELECT DATABASE"))return [[{schema_name:wrongSchema?"arvic":baseEnv.DB_NAME}]];if(sql.includes("information_schema.COLUMNS")&&sql.includes("TABLE_NAME='reservations'"))return [[{typ:"int",key_type:"PRI"}]];if(sql.includes("information_schema.TABLES"))return [existing?[{engine:"InnoDB"}]:[]];if(sql.startsWith("-- REV-18"))return [{affectedRows:0}];if(sql.includes("information_schema.COLUMNS"))return [cols.map(c=>escape?{...c,definition:c.definition.replace(/'/g,"\\'")}:c)];if(sql.includes("information_schema.STATISTICS"))return [noIndex?[]:[{INDEX_NAME:"uq"}]];if(sql.includes("information_schema.KEY_COLUMN_USAGE"))return [[{CONSTRAINT_NAME:"fk"}]];throw Error(sql);}};
 await vm.runInNewContext(migration,{process,console:{log:s=>logs.push(s),error:s=>errs.push(s)},__dirname:path.join(__dirname,"../scripts"),require:n=>n==="dotenv"?{config(){}}:n==="../config/db"?{promise:()=>({getConnection:async()=>c,end:async()=>{}})}:require(n)});
 return {events,logs,errs,process};
}
test("E ledger migration on existing valid schema uses only SELECT, handles escaped enum metadata",async()=>{
 const m=await migrate({escape:true});assert.equal(m.process.exitCode,0);assert.match(m.logs[0],/already ready/);assert.ok(m.events.every(q=>q.startsWith("SELECT")));assert.ok(m.events.some(q=>q.includes("SEQ_IN_INDEX=1")&&!q.includes("GROUP_CONCAT")));
});
test("E migration new schema additive, wrong DB/missing unique stops without ALTER or deletion",async()=>{
 const fresh=await migrate({existing:false});assert.equal(fresh.process.exitCode,0);assert.equal(fresh.events.filter(q=>q.includes("CREATE TABLE IF NOT EXISTS")).length,1);assert.doesNotMatch(fresh.events.join("\n"),/\b(?:ALTER TABLE|DELETE FROM|DROP TABLE)\b/);
 for(const opts of [{noIndex:true},{wrongSchema:true}]){const m=await migrate(opts);assert.equal(m.process.exitCode,1);assert.ok(m.events.every(q=>q.startsWith("SELECT")));}
});
test("E migration rejects production before loading DB",()=>{assert.throws(()=>vm.runInNewContext(migration,{process:{argv:["node","script","arvic"],env:{DB_NAME:"arvic"},exit(){throw Error("blocked")}},console:{error(){}},require:n=>n==="dotenv"?{config(){}}:assert.fail("Unexpected DB access")}),/blocked/);});
test("E integration stays optional and leaves payment hold independent; offline preview has no network",()=>{
 const server=read("backend/server.js");assert.match(server,/startPaymentHoldWorker\(\)/);assert.match(server,/if \(process.env.BOOKING_EMAIL_ENABLED === "true"\)/);assert.match(server,/startBookingEmailWorker\(\)/);assert.match(read("backend/utils/reservationPaymentHold.js"),/HOLD_MINUTES/);
 const preview=read("backend/scripts/preview-booking-emails.js");assert.doesNotMatch(preview,/require\(["'](?:axios|mysql2|\.\.\/config\/db)/);assert.match(preview,/Preview only. No emails sent/);
});

test("E cancellation notice confirms cancellation only; no refund guarantee, payment request or receipt",()=>{
 const noPayment={id:12,reservation_code:"QA\r\n-12",first_name:"<Guest>",last_name:"Example"};
 const e=template.buildReservationEmail("cancellation",noPayment,[],{isTest:true,siteUrl:baseEnv.BOOKING_EMAIL_TEST_SITE_URL});
 assert.match(e.subject,/^\[TEST\] Reservation cancelled/);assert.doesNotMatch(e.subject,/[\r\n]/);
 assert.match(e.htmlContent,/&lt;Guest&gt;/);assert.match(e.htmlContent,/Status:<\/strong> Cancelled/);
 assert.match(e.htmlContent,/does not automatically issue a refund/);assert.match(e.htmlContent,/official Facebook page/);
 assert.match(e.textContent,/not a refund receipt/);assert.match(e.textContent,/0956-912-5625/);
 assert.match(e.htmlContent,/http:\/\/127\.0\.0\.1:5500\/frontend\/customerHTML\/my-bookings\.html/);
 assert.ok([...e.htmlContent.matchAll(/href="([^"]+)"/g)].every(m=>m[1].startsWith(baseEnv.BOOKING_EMAIL_TEST_SITE_URL)));assert.doesNotMatch(e.htmlContent,/booking-receipt|payable in cash|View \/ Print Receipt/);
 assert.throws(()=>template.buildReservationEmail("cancellation",noPayment,[],{isTest:true,siteUrl:"https://bad.test"}));
});
test("E cancellation discovers only explicit post-activation cancellations for active verified online owners and not demo",async()=>{
 const f=fixture({discover:["cancellation"]});await f.run();await f.run();
 assert.equal(f.messages.length,1);assert.equal(f.jobs[0].kind,"cancellation");assert.equal(f.jobs[0].status,"sent");assert.match(f.messages[0].email.subject,/Reservation cancelled/);
 const selects=f.calls.filter(c=>c.sql.includes("r.explicit_cancelled_at_utc"));
 assert.ok(selects.length>=2);
 for(const c of selects){
  assert.match(c.sql,/r\.reservation_status='cancelled'/);assert.match(c.sql,/r\.explicit_cancelled_at_utc IS NOT NULL/);
  assert.match(c.sql,/r\.explicit_cancelled_at_utc>=CAST\(\? AS DATETIME\)/);assert.match(c.sql,/r\.explicit_cancelled_at_utc<=UTC_TIMESTAMP\(\)/);
  assert.match(c.sql,/r\.booking_source='online'/);assert.match(c.sql,/u\.is_verified=1/);assert.match(c.sql,/u\.account_status='active'/);assert.match(c.sql,/LOWER\(u\.role\)='customer'/);assert.match(c.sql,/PAYPAL DEMO/);
  assert.doesNotMatch(c.sql,/payment_transactions|capture_amount|arrival_at/);assert.ok(c.p.includes(f.config.activation));
 }
 assert.ok(selects.filter(c=>c.sql.includes("NOT EXISTS")).every(c=>c.p.includes("owner@example.test")&&c.p.at(-1)==="cancellation"));
 assert.ok(!f.calls.some(c=>c.sql.startsWith("SELECT COALESCE(ri.receipt_catalog_name")));
});
test("E cancellation after claim rechecks recipient, cancelled state and activation; no email to another user",async()=>{
 for(const patch of [{ineligible:true},{otherRecipient:true}]){
  const f=fixture({...patch,discover:["cancellation"]});await f.run();assert.equal(f.jobs[0].status,"skipped");assert.equal(f.messages.length,0);
 }
});
test("E cancellation duplicate claims and ambiguous delivery remain safe",async()=>{
 for(const patch of [{lostClaim:true,status:"pending",count:0},{providerFailure:true,status:"review",count:1}]){
  const f=fixture({...patch,discover:["cancellation"]});await f.run();await f.run();assert.equal(f.jobs[0].status,patch.status);assert.equal(f.messages.length,patch.count);
 }
});
test("E confirmation and reminder eligibility still require approved reservation; cancellation requires distinct kind",async()=>{
 const f=fixture({discover:["confirmation","checkin_reminder","cancellation"]});await f.run();
 // Mock simulates each kind independently; actual SQL predicates make approved/cancelled mutually exclusive.
 assert.equal(f.jobs.length,3);assert.equal(new Set(f.jobs.map(j=>j.kind)).size,3);
 for(const query of f.calls.filter(c=>c.sql.includes("NOT EXISTS"))){
  assert.match(query.sql,query.p.at(-1)==="cancellation"?/reservation_status='cancelled'/ : /reservation_status='approved'/);
 }
});

