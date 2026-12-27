"use strict";
// Legacy test filename retained after approved DOCX-to-thermal-PDF migration.
// Offline QA: synthetic DB rows and intercepted Brevo HTTP; no real credentials or delivery.
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm");
const template=require("../utils/reservationEmailTemplate");
const {buildReservationReceiptAttachment}=require("../utils/reservationEmailReceiptPdf");
const row={id:12,user_id:9,reservation_code:"QA-12",first_name:"Sample <Guest & Co>",last_name:"Test",guest_count:8,accommodation_total:8001,required_downpayment:4000.5,paid_amount:4000.5,capture_amount:4000.5,capture_id:"QA-CAPTURE-12",remaining_balance:4000.5,estimated_entrance_fee:750,online_payment_type:"downpayment",online_accommodation_amount:0,online_entrance_amount:0,online_discount_amount:0,online_demo_capture:0,demo_audited:0,email:"guest@example.test"};
const items=[
 {accommodation_name:"Beach Pavillion",item_price:4000,check_in_date:"2026-12-21",check_in_time:"08:00:00",check_out_date:"2026-12-21",check_out_time:"18:00:00",catalog_snapshot:1},
 {accommodation_name:"Cottage & Rooms",item_price:4001,check_in_date:"2026-12-21",check_in_time:"06:00:00",check_out_date:"2026-12-21",check_out_time:"17:00:00",catalog_snapshot:1}
];
const options={isTest:true,issuedAt:new Date("2026-12-19T02:00:00Z"),siteUrl:"http://localhost:5500"};
function pdfText(attachment,expectedTarget="http://localhost:5500/customerHTML/my-bookings.html"){
 const buffer=Buffer.from(attachment.content,"base64"),pdf=buffer.toString("ascii");
 assert.ok(pdf.startsWith("%PDF-1.4"));
 assert.ok(buffer.length<=1024*1024);
 assert.match(pdf,/%%EOF\n$/);
 // PDF is printable, contains no automatic actions, embedded files or external links.
 assert.doesNotMatch(pdf,/\/(?:JavaScript|JS|Launch|OpenAction|AA|EmbeddedFiles|RichMedia|URI|SubmitForm|GoToR)\b/);
 // Reconstruct text in drawn order, ignoring layout line breaks.
 const drawn=Array.from(pdf.matchAll(/ Tm \((.*)\) Tj ET/g),m=>m[1].replace(/\\([()\\])/g,"$1"));
 const content=drawn.join(" ");
 assert.ok(drawn.join("").replace(/\s/g,"").includes(expectedTarget));
 assert.match(content,/My Bookings \(sign in\)/);
 return content;
}
test("genuine printable thermal PDF with both schedules, verified amounts, test marker and onsite guidance",async()=>{
 const a=await buildReservationReceiptAttachment(row,items,options),doc=pdfText(a);
 assert.equal(a.name,"TEST_Arvic_Reservation_Receipt_QA-12.pdf");
 for(const value of ["QA-12","Sample <Guest & Co> Test","Beach Pavillion","Cottage & Rooms","2026-12-21 8:00 AM","2026-12-21 6:00 PM","2026-12-21 6:00 AM","2026-12-21 5:00 PM","PHP 8,001.00","PHP 4,000.50","Verified PayPal capture","Remaining accommodation balance","TEST BOOKING","Entrance fees are separate","not a final onsite receipt"])assert.ok(doc.toLowerCase().includes(value.toLowerCase()),value+" not found");
 assert.doesNotMatch(doc,/guest@example\.test/);
});
test("production PDF lacks QA marker, sanitizes filename and removes control characters",async()=>{
 const a=await buildReservationReceiptAttachment({...row,reservation_code:"QA/12\n<bad>",first_name:"A\u0001&B"},items,{issuedAt:options.issuedAt,siteUrl:"https://malicious.example"});
 assert.match(a.name,/^Arvic_Reservation_Receipt_[A-Za-z0-9_-]+\.pdf$/);
 const doc=pdfText(a,"https://arvicseasideresort.com/customerHTML/my-bookings.html");assert.ok(doc.includes("A&B"));assert.doesNotMatch(doc,/TEST BOOKING|\u0001|malicious\.example/);
});
test("missing schedule or invalid payment is rejected before document generation",async()=>{
 await assert.rejects(buildReservationReceiptAttachment(row,[],options),/INVALID_RECEIPT_DETAILS/);
 await assert.rejects(buildReservationReceiptAttachment({...row,capture_amount:-1},items,options),/INVALID_RECEIPT_CAPTURE/);
 await assert.rejects(buildReservationReceiptAttachment(row,[{...items[0],check_in_time:"99:00"}],options),/INVALID_SCHEDULE/);
});
test("local PDF uses the configured loopback path and rejects untrusted destinations",async()=>{
 const a=await buildReservationReceiptAttachment(row,items,{...options,siteUrl:"http://127.0.0.1:5500/frontend"});
 pdfText(a,"http://127.0.0.1:5500/frontend/customerHTML/my-bookings.html");
 for(const siteUrl of ["https://malicious.example","http://localhost.example","http://localhost@evil.example","http://localhost?next=https://evil.example"]){
  await assert.rejects(buildReservationReceiptAttachment(row,items,{...options,siteUrl}),/INVALID_TEST_SITE/);
 }
});
function fixture(overrides={}){
 const calls=[],payloads=[],finished=[];
 const pool={async query(sql,params=[]){
  calls.push({sql,params});
  if(sql.includes("SET status='sending'"))return [{affectedRows:overrides.claim===false?0:1}];
  if(sql.startsWith("SELECT r.id,"))return [overrides.rows||[row]];
  if(sql.startsWith("SELECT COALESCE(ri.receipt_catalog_name"))return [overrides.items||items];
  if(sql.startsWith("UPDATE reservation_email_notifications SET status=?")){finished.push(params);return [{affectedRows:1}];}
  throw Error("Unexpected mock SQL");
 }};
 const module={exports:{}};
 vm.runInNewContext(fs.readFileSync(require.resolve("../services/reservationEmailService"),"utf8"),{module,exports:module.exports,console:{error(){}},require(name){
  if(name==="../config/db")return {promise(){throw Error("No real DB");}};
  if(name==="axios")return {async post(url,body,config){assert.equal(url,"https://api.brevo.com/v3/smtp/email");assert.equal(config.headers["api-key"],"SYNTHETIC_KEY");payloads.push(body);if(overrides.providerError)throw Error("Provider uncertain");return {data:{messageId:"synthetic-message"}};}};
  if(name==="../utils/reservationEmailTemplate")return template;
  if(name==="../utils/reservationEmailReceiptPdf")return {buildReservationReceiptAttachment:overrides.generator||buildReservationReceiptAttachment};
  throw Error("Unexpected require: "+name);
 },process:{env:{}}});
 const config={mode:"test",testRecipient:row.email,activation:"2026-12-19 00:00:00",siteUrl:options.siteUrl,sender:"resort@example.test",senderName:"QA",apiKey:"SYNTHETIC_KEY"};
 return {calls,payloads,finished,run:(kind="confirmation")=>module.exports.processJob(pool,config,{id:1,reservation_id:row.id,kind})};
}
for(const kind of ["confirmation","checkin_reminder"]){
 test(kind+" sends exactly one base64 PDF with protected eligibility and matching email summary",async()=>{
  const f=fixture();await f.run(kind);
  assert.equal(f.payloads.length,1);const p=f.payloads[0];
  assert.equal(JSON.stringify(p.to),JSON.stringify([{email:row.email}]));
  assert.equal(p.attachment.length,1);assert.ok(p.htmlContent.includes(p.attachment[0].name));assert.ok(p.textContent.includes(p.attachment[0].name));assert.ok(pdfText(p.attachment[0]).includes("PHP 4,000.50"));
  assert.doesNotMatch(p.htmlContent,/booking-receipt\.html/);assert.match(p.htmlContent,/Tap the link below to check your reservation in My Bookings/);assert.doesNotMatch(p.htmlContent,/<a\b|href=|View My Bookings/i);assert.ok(p.htmlContent.includes("<span>"+options.siteUrl+"/customerHTML/my-bookings.html</span>"));
  assert.ok(f.calls.some(c=>c.sql.includes("paypal_capture_status")&&c.sql.includes("r.booking_source='online'")));
  assert.equal(f.finished[0][0],"sent");assert.equal(f.finished[0][1],"PROVIDER_ACCEPTED");
 });
}
test("cancellation notification never attaches a payment receipt",async()=>{
 const f=fixture();await f.run("cancellation");
 assert.equal(f.payloads.length,1);assert.equal(f.payloads[0].attachment,undefined);assert.match(f.payloads[0].textContent,/not a refund receipt/);assert.doesNotMatch(f.payloads[0].htmlContent,/<a\b|href=|View My Bookings/i);assert.ok(f.payloads[0].htmlContent.includes("<span>"+options.siteUrl+"/customerHTML/my-bookings.html</span>"));assert.equal(f.finished[0][0],"sent");
});
test("duplicate job or mismatched QA recipient cannot send",async()=>{
 const a=fixture({claim:false});await a.run();assert.equal(a.payloads.length,0);assert.equal(a.calls.length,1);
 const b=fixture({rows:[{...row,email:"other@example.test"}]});await b.run();assert.equal(b.payloads.length,0);assert.equal(b.finished[0][0],"skipped");
});
test("unverified or absent eligible row does not deliver a receipt",async()=>{
 const f=fixture({rows:[]});await f.run();assert.equal(f.payloads.length,0);assert.equal(f.finished[0][0],"skipped");
});
test("attachment generation or provider ambiguity goes to review, never silently retries",async()=>{
 const a=fixture({generator:async()=>{throw Error("Synthetic generation failure");}});await a.run();assert.equal(a.payloads.length,0);assert.equal(a.finished[0][0],"review");
 const b=fixture({providerError:true});await b.run();assert.equal(b.payloads.length,1);assert.equal(b.finished[0][0],"review");
});
