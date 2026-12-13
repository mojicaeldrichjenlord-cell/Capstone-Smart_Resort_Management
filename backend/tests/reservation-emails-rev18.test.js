"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const {buildReservationEmail}=require("../utils/reservationEmailTemplate");
const read=p=>fs.readFileSync(path.join(__dirname,"../..",p),"utf8");
const row={id:7,reservation_code:"TEST-7",first_name:"<Guest>",last_name:"One",guest_count:4,accommodation_total:4000,capture_amount:2000,remaining_balance:2000,email:"test@example.invalid"};
const items=[{accommodation_name:"Room & Cottage",check_in_date:"2026-12-18",check_in_time:"07:00:00",check_out_date:"2026-12-19",check_out_time:"05:00:00"}];
function mount(){
 const module={exports:{}};
 vm.runInNewContext(read("backend/services/reservationEmailService.js"),{module,exports:module.exports,require(n){if(n==="../utils/reservationEmailTemplate")return {buildReservationEmail};if(n==="../config/db"||n==="axios")return {};throw Error(n);},process:{env:{}},console:{error(){}}});
 return module.exports;
}
const config={activation:"2026-12-13 00:00:00",dbName:"test",testRecipient:"test@example.invalid"};
function fake({eligible=true,recipient=row.email,already=false,kind="confirmation",ackLost=false}={}){
 let state=already?"sent":"pending",calls=0,queries=[],messageId=null;
 const pool={async query(sql,params=[]){
  queries.push({sql,params});
  if(sql.includes("SET status='sending'")){if(state!=="pending")return [{affectedRows:0}];state="sending";return [{affectedRows:1}];}
  if(sql.startsWith("SELECT r.id,r.reservation_code")){assert.match(sql,/reservation_status='approved'/);assert.match(sql,/paypal_capture_status/);assert.match(sql,/payment_status IN/);return [eligible?[{...row,email:recipient}]:[]];}
  if(sql.startsWith("SELECT a.name AS accommodation_name"))return [items];
  if(sql.startsWith("UPDATE reservation_email_notifications SET status=?")){if(state==="sending"){state=params[0];messageId=params[2];}return [{affectedRows:1}];}
  throw Error("Unexpected SQL "+sql);
 }};
 return {pool,job:{id:1,reservation_id:7,kind},deliver:async(_config,email,template)=>{calls++;assert.equal(email,row.email);assert.match(template.htmlContent,/TEST-7/);if(ackLost)throw Error("network timeout");return "BREVO-MOCK";},result:()=>({state,calls,queries,messageId})};
}
test("REV-18 inline receipt contains actual capture, remaining cash balance, secure receipt link and complete schedule",()=>{
 const mail=buildReservationEmail("confirmation",row,items);
 assert.match(mail.subject,/Booking confirmed/);assert.match(mail.htmlContent,/PHP 2,000.00/);assert.match(mail.htmlContent,/2026-12-18 7:00 AM/);
 assert.match(mail.htmlContent,/Room &amp; Cottage/);assert.match(mail.htmlContent,/&lt;Guest&gt;/);assert.doesNotMatch(mail.htmlContent,/<Guest>/);
 assert.match(mail.htmlContent,/https:\/\/arvicseasideresort\.com\/customerHTML\/booking-receipt\.html\?id=7/);
 assert.match(mail.textContent,/login required/);assert.match(mail.textContent,/paid in cash at Front Desk/);assert.match(mail.textContent,/Entrance fees and special rates are finalized and settled onsite/);
 const reminder=buildReservationEmail("checkin_reminder",row,items);assert.match(reminder.subject,/Check-in tomorrow/);
 assert.throws(()=>buildReservationEmail("confirmation",{...row,capture_amount:null},items));
});
test("REV-18 worker is off by default and requires explicit test recipient and activation",()=>{
 const api=mount();assert.equal(api.readConfig({}),null);
 const env={BOOKING_EMAIL_ENABLED:"true",BOOKING_EMAIL_ACTIVATE_AT_UTC:"2026-12-13T00:00:00Z",DB_NAME:"arvic_test",BREVO_API_KEY:"mock",EMAIL_FROM:"sender@example.invalid"};
 assert.throws(()=>api.readConfig(env),/TEST_RECIPIENT/);
 assert.equal(api.readConfig({...env,BOOKING_EMAIL_TEST_RECIPIENT:row.email}).testRecipient,row.email);
 assert.throws(()=>api.readConfig({...env,BOOKING_EMAIL_ACTIVATE_AT_UTC:"2026-02-30T00:00:00Z"}),/explicit UTC/);
});
test("REV-18 parallel claims/repeated runs send at most once",async()=>{
 const api=mount(),h=fake();await Promise.all([api.processJob(h.pool,config,h.job,h.deliver),api.processJob(h.pool,config,h.job,h.deliver)]);
 await api.processJob(h.pool,config,h.job,h.deliver);assert.equal(h.result().calls,1);assert.equal(h.result().state,"sent");assert.equal(h.result().messageId,"BREVO-MOCK");
});
test("REV-18 cancelled/unpaid/unverified and unintended testing recipient do not send",async()=>{
 for(const h of [fake({eligible:false}),fake({recipient:"other@example.invalid"}),fake({already:true})]){
  await mount().processJob(h.pool,config,h.job,h.deliver);assert.equal(h.result().calls,0);
 }
});
test("REV-18 reminder eligibility is tomorrow in Philippine time, rechecked just before send",async()=>{
 const h=fake({kind:"checkin_reminder"});await mount().processJob(h.pool,config,h.job,h.deliver);
 const query=h.result().queries.find(x=>x.sql.startsWith("SELECT r.id,r.reservation_code")).sql;
 assert.match(query,/d.arrival_date=DATE_ADD\(DATE\(DATE_ADD\(UTC_TIMESTAMP\(\),INTERVAL 8 HOUR\)\),INTERVAL 1 DAY\)/);
 assert.match(query,/r.is_checked_in/);assert.equal(h.result().calls,1);
});
test("REV-18 ambiguous Brevo acknowledgement enters review and is not automatically resent",async()=>{
 const h=fake({ackLost:true}),api=mount();await api.processJob(h.pool,config,h.job,h.deliver);await api.processJob(h.pool,config,h.job,h.deliver);
 assert.equal(h.result().state,"review");assert.equal(h.result().calls,1);
});
test("REV-18 print control is disabled until private receipt loads; login destination is constrained",()=>{
 const html=read("frontend/customerHTML/booking-receipt.html"),j=read("frontend/customerJS/booking-receipt.js"),css=read("frontend/customerCSS/booking-receipt.css");
 assert.match(html,/id="printReceiptBtn" disabled/);assert.match(j,/window.print\(\)/);assert.match(j,/if\(printButton\)printButton.disabled=false/);
 assert.match(css,/@media print/);assert.match(css,/\.receipt-top-actions/);assert.doesNotThrow(()=>new vm.Script(j));
 const login=read("frontend/authJS/login.js"),section=login.slice(login.indexOf("function aiBookingDestination("));
 const ctx={URLSearchParams,window:{location:{search:"?receipt_id=7"}}};vm.runInNewContext(section,ctx);
 assert.equal(ctx.aiBookingDestination("home"),"../customerHTML/booking-receipt.html?id=7");
 ctx.window.location.search="?receipt_id=https://evil.invalid";assert.equal(ctx.aiBookingDestination("home"),"home");
 const sql=read("database/migrations/2026-12-13_reservation_email_notifications.sql");assert.match(sql,/UNIQUE KEY uq_reservation_email_kind \(reservation_id,kind\)/);
});
