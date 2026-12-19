"use strict";
// Offline QA: synthetic DB rows and an intercepted Brevo HTTP request.
// No real email, PayPal payment, DB connection or credentials.
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm");
const {createRequire}=require("node:module");
const {unzipSync,strFromU8}=createRequire(require.resolve("docx"))("fflate");
const template=require("../utils/reservationEmailTemplate");
const {buildReservationReceiptAttachment}=require("../utils/reservationEmailReceiptDocx");
const row={id:12,reservation_code:"QA-12",first_name:"Sample <Guest & Co>",last_name:"Test",guest_count:8,accommodation_total:8001,capture_amount:4000.5,remaining_balance:4000.5,email:"guest@example.test"};
const items=[
 {accommodation_name:"Beach Pavillion",check_in_date:"2026-12-21",check_in_time:"08:00:00",check_out_date:"2026-12-21",check_out_time:"18:00:00"},
 {accommodation_name:"Cottage & Rooms",check_in_date:"2026-12-21",check_in_time:"06:00:00",check_out_date:"2026-12-21",check_out_time:"17:00:00"}
];
const options={isTest:true,issuedAt:new Date("2026-12-19T02:00:00Z"),siteUrl:"http://localhost:5500"};
function xml(attachment,expectedTarget="http://localhost:5500/customerHTML/my-bookings.html"){
 const buffer=Buffer.from(attachment.content,"base64");
 assert.equal(buffer.subarray(0,2).toString(),"PK");
 assert.ok(buffer.length<1024*1024);
 const zip=unzipSync(buffer);
 assert.ok(zip["[Content_Types].xml"]&&zip["word/document.xml"]&&zip["_rels/.rels"]);
 assert.ok(!Object.keys(zip).some(k=>/vbaProject|embeddings|oleObject/i.test(k)));
 const external=[];
 const doc=strFromU8(zip["word/document.xml"]);
 for(const k of Object.keys(zip).filter(k=>k.endsWith(".rels"))){
  for(const rel of strFromU8(zip[k]).matchAll(/<Relationship\s+[^>]+>/g)){
   if(!rel[0].includes('TargetMode="External"'))continue;
   external.push({k,tag:rel[0]});
  }
 }
 assert.equal(external.length,1);
 assert.equal(external[0].k,"word/_rels/document.xml.rels");
 assert.ok(external[0].tag.includes('Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink"'));
 assert.ok(external[0].tag.includes('Target="'+expectedTarget+'"'));
 const id=external[0].tag.match(/\bId="([^"]+)"/)[1];
 assert.ok(doc.includes('<w:hyperlink r:id="'+id+'"')||doc.includes('r:id="'+id+'"'));
 assert.match(doc,/View My Bookings \(login required\)/);
 assert.doesNotMatch(doc,/<w:object|<w:altChunk|<w:drawing/);
 return doc;
}
test("genuine macro-free DOCX with both schedules, verified amounts, test marker and offline print guidance",async()=>{
 const a=await buildReservationReceiptAttachment(row,items,options),doc=xml(a);
 assert.equal(a.name,"TEST_Arvic_Reservation_Receipt_QA-12.docx");
 for(const text of ["QA-12","Sample &lt;Guest &amp; Co&gt; Test","Beach Pavillion","Cottage &amp; Rooms","2026-12-21 8:00 AM","2026-12-21 6:00 PM","2026-12-21 6:00 AM","2026-12-21 5:00 PM","PHP 8,001.00","PHP 4,000.50","Verified PayPal downpayment","Remaining accommodation balance","TEST BOOKING","Entrance fees are separate","not a final onsite receipt"])assert.ok(doc.includes(text),text+" not found");
 assert.doesNotMatch(doc,/guest@example\.test|<Guest|vbaProject/);
});
test("production document lacks the QA marker and filename is sanitized; XML control characters removed",async()=>{
 const a=await buildReservationReceiptAttachment({...row,reservation_code:"QA/12\n<bad>",first_name:"A\u0001&B"},items,{issuedAt:options.issuedAt,siteUrl:"https://malicious.example"});
 assert.match(a.name,/^Arvic_Reservation_Receipt_[A-Za-z0-9_-]+\.docx$/);
 const doc=xml(a,"https://arvicseasideresort.com/customerHTML/my-bookings.html");assert.ok(doc.includes("A&amp;B"));assert.doesNotMatch(doc,/TEST BOOKING|\u0001/);
});
test("missing schedule or invalid numeric payment is rejected before document generation",async()=>{
 await assert.rejects(buildReservationReceiptAttachment(row,[],options),/INVALID_RECEIPT_DETAILS/);
 await assert.rejects(buildReservationReceiptAttachment({...row,capture_amount:-1},items,options),/INVALID_RECEIPT_AMOUNT/);
 await assert.rejects(buildReservationReceiptAttachment(row,[{...items[0],check_in_time:"99:00"}],options),/INVALID_SCHEDULE/);
});
test("local DOCX follows the configured loopback path and rejects untrusted link destinations",async()=>{
 const a=await buildReservationReceiptAttachment(row,items,{...options,siteUrl:"http://127.0.0.1:5500/frontend"});
 xml(a,"http://127.0.0.1:5500/frontend/customerHTML/my-bookings.html");
 for(const siteUrl of ["https://malicious.example","http://localhost.example","http://localhost@evil.example","http://localhost?next=https://evil.example"]){
  await assert.rejects(buildReservationReceiptAttachment(row,items,{...options,siteUrl}),/INVALID_TEST_SITE/);
 }
});
function fixture(overrides={}){
 const calls=[],payloads=[],finished=[];
 const pool={async query(sql,params=[]){
  calls.push({sql,params});
  if(sql.includes("SET status='sending'"))return [{affectedRows:overrides.claim===false?0:1}];
  if(sql.startsWith("SELECT r.id,r.reservation_code"))return [overrides.rows||[row]];
  if(sql.includes("FROM reservation_items ri JOIN accommodations"))return [overrides.items||items];
  if(sql.startsWith("UPDATE reservation_email_notifications SET status=?")){finished.push(params);return [{affectedRows:1}];}
  throw Error("Unexpected mock SQL");
 }};
 const module={exports:{}};
 vm.runInNewContext(fs.readFileSync(require.resolve("../services/reservationEmailService"),"utf8"),{module,exports:module.exports,console:{error(){}},require(name){
  if(name==="../config/db")return {promise(){throw Error("No real DB");}};
  if(name==="axios")return {async post(url,body,config){assert.equal(url,"https://api.brevo.com/v3/smtp/email");assert.equal(config.headers["api-key"],"SYNTHETIC_KEY");payloads.push(body);if(overrides.providerError)throw Error("Provider uncertain");return {data:{messageId:"synthetic-message"}};}};
  if(name==="../utils/reservationEmailTemplate")return template;
  if(name==="../utils/reservationEmailReceiptDocx")return {buildReservationReceiptAttachment:overrides.generator||buildReservationReceiptAttachment};
  throw Error("Unexpected require: "+name);
 },process:{env:{}}});
 const config={mode:"test",testRecipient:row.email,activation:"2026-12-19 00:00:00",siteUrl:options.siteUrl,sender:"resort@example.test",senderName:"QA",apiKey:"SYNTHETIC_KEY"};
 return {calls,payloads,finished,run:(kind="confirmation")=>module.exports.processJob(pool,config,{id:1,reservation_id:row.id,kind})};
}
for(const kind of ["confirmation","checkin_reminder"]){
 test(kind+" sends exactly one base64 DOCX with protected eligibility and matching email summary",async()=>{
  const f=fixture();await f.run(kind);
  assert.equal(f.payloads.length,1);const p=f.payloads[0];
  assert.equal(JSON.stringify(p.to),JSON.stringify([{email:row.email}]));
  assert.equal(p.attachment.length,1);assert.ok(p.htmlContent.includes(p.attachment[0].name));assert.ok(p.textContent.includes(p.attachment[0].name));assert.ok(xml(p.attachment[0]).includes("PHP 4,000.50"));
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
