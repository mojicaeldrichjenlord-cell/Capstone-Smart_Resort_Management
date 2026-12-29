"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),path=require("node:path"),fs=require("node:fs"),vm=require("node:vm");
const {createRequire}=require("node:module");
const {buildReceiptDetails}=require("../utils/reservationReceiptDetails");
const {buildReservationEmail,receiptFilename}=require("../utils/reservationEmailTemplate");
const {renderReceipt,buildReservationReceiptAttachment}=require("../utils/reservationEmailReceiptPdf");
const ROOT=path.join(__dirname,"../..");
const base={id:77,user_id:9,email:"qa@example.invalid",reservation_code:"ARVIC-QA-0077",first_name:"Cristóbal",middle_name:"Dela",last_name:"Peña",guest_count:6,accommodation_total:"3500.00",required_downpayment:"1750.00",paid_amount:"3500.00",remaining_balance:"0.00",estimated_entrance_fee:"750.00",entrance_fee_paid:1,entrance_fee_collected:"700.00",online_payment_type:"full",online_accommodation_amount:"3500.00",online_entrance_amount:"700.00",online_discount_amount:"50.00",online_demo_capture:0,demo_audited:0,capture_amount:"4200.00",capture_id:"QA-CAPTURE-77"};
const items=[{accommodation_name:"Family Room A",check_in_date:"2026-12-28",check_in_time:"07:00:00",check_out_date:"2026-12-29",check_out_time:"05:00:00",slot_label:"Day 22 Hours",item_price:"2500.00",amenities:'["Aircon","Wi-Fi","Private bathroom"]',description:"Towels included.",catalog_snapshot:1},{accommodation_name:"Cottage A",check_in_date:"2026-12-28",check_in_time:"06:00:00",check_out_date:"2026-12-28",check_out_time:"17:00:00",slot_label:"Day Tour",item_price:"1000.00",amenities:"Grill, table & chairs",catalog_snapshot:1}];
const down={...base,online_payment_type:"downpayment",online_accommodation_amount:0,online_entrance_amount:0,online_discount_amount:0,paid_amount:1750,remaining_balance:1750,capture_amount:1750,entrance_fee_paid:0,entrance_fee_collected:0};
const demo={...base,online_demo_capture:1,demo_audited:1,capture_amount:"1.00"};
const opts={isTest:true,siteUrl:"http://localhost:5500",issuedAt:new Date("2026-12-22T09:00:00.000Z")};
const get=(d,label)=>d.paymentRows.find(r=>r.label===label);
test("REV03 full payment preserves 50% baseline but shows full accommodation + net entrance",()=>{
 const d=buildReceiptDetails(base,items);
 assert.equal(d.full,true);assert.equal(d.total,"PHP 3,500.00");assert.equal(d.expected,"PHP 4,200.00");assert.equal(d.paid,"PHP 4,200.00");assert.equal(d.balance,"PHP 0.00");
 assert.equal(get(d,"Initial entrance before discount").amount,"PHP 750.00");
 assert.deepEqual(get(d,"20% eligible entrance discount"),{label:"20% eligible entrance discount",amount:"PHP 50.00",subtract:true});
 assert.equal(get(d,"Initial entrance after discount").amount,"PHP 700.00");
 assert.match(d.onsite,/succeeding days/);
});
test("REV03 downpayment excludes estimated entrance and has cash remaining balance",()=>{
 const d=buildReceiptDetails(down,items);assert.equal(d.full,false);assert.equal(d.expected,"PHP 1,750.00");assert.equal(d.balance,"PHP 1,750.00");
 assert.equal(get(d,"Estimated entrance (onsite)").amount,"PHP 750.00");
 assert.ok(!get(d,"Initial entrance after discount"));assert.match(d.onsite,/cash/);
});
test("REV03 legitimate full payment with zero chargeable entrance is accepted",()=>{
 const zero={...base,estimated_entrance_fee:0,online_entrance_amount:0,online_discount_amount:0,entrance_fee_collected:0,capture_amount:3500};
 assert.equal(buildReceiptDetails(zero,items).expected,"PHP 3,500.00");
});
test("REV03 missing, invalid, mismatched capture or allocation fails closed",()=>{
 for(const row of [{...base,capture_amount:1},{...base,capture_amount:null},{...base,capture_amount:4200.001},{...base,capture_id:""},{...base,paid_amount:100},{...base,entrance_fee_paid:0},{...base,entrance_fee_collected:1},{...base,online_payment_type:"arbitrary"},{...base,demo_audited:1}]){
  assert.throws(()=>buildReceiptDetails(row,items));
 }
 assert.throws(()=>buildReceiptDetails({...down,online_discount_amount:50},items));
});
test("REV03 designation and exact PHP 1 actual capture required for demo; original amounts separately labeled",()=>{
 assert.throws(()=>buildReceiptDetails(demo,items),/UNAUTHORIZED_DEMO_RECEIPT/);
 assert.throws(()=>buildReceiptDetails(demo,items,{demoUserId:10}),/UNAUTHORIZED_DEMO_RECEIPT/);
 assert.throws(()=>buildReceiptDetails({...demo,capture_amount:2},items,{demoUserId:9}),/UNAUTHORIZED_DEMO_RECEIPT/);
 assert.throws(()=>buildReceiptDetails({...demo,demo_audited:0},items,{demoUserId:9}),/UNAUTHORIZED_DEMO_RECEIPT/);
 const d=buildReceiptDetails(demo,items,{demoUserId:9});
 assert.equal(get(d,"Original booking payment due").amount,"PHP 4,200.00");
 assert.equal(get(d,"Simulated booking credit").amount,"PHP 4,200.00");
 assert.equal(get(d,"Actual PayPal demo capture").amount,"PHP 1.00");assert.match(d.demoNotice,/not proof that the full reservation amount was collected/i);
 assert.equal(buildReceiptDetails({...down,online_demo_capture:1,demo_audited:1,capture_amount:1},items,{demoUserId:9}).expected,"PHP 1,750.00");
});
test("REV03 booking details include each accommodation, actual item prices, schedules and snapshot status",()=>{
 const d=buildReceiptDetails(base,items);
 assert.deepEqual(d.schedules.map(s=>s.price),["PHP 2,500.00","PHP 1,000.00"]);
 assert.deepEqual(d.schedules.map(s=>s.name),["Family Room A","Cottage A"]);
 assert.equal(d.schedules[0].amenities,"Aircon; Wi-Fi; Private bathroom");
 assert.match(d.schedules[0].arrival,/2026-12-28 7:00 AM/);assert.match(d.schedules[1].departure,/5:00 PM/);assert.equal(d.name,"Cristóbal Dela Peña");
 const e=buildReservationEmail("confirmation",base,[{...items[0],catalog_snapshot:0,amenities:null,description:null}],opts);
 assert.match(e.textContent,/No amenities listed/);assert.match(e.htmlContent,/no booking-time snapshot/);
});
test("REV03 receipt template shows PDF, not Word; full and 50% language is consistent in HTML and text",()=>{
 const a=buildReservationEmail("confirmation",base,items,opts),b=buildReservationEmail("checkin_reminder",down,items,opts);
 assert.match(a.htmlContent,/Initial full payment due/);assert.match(a.textContent,/PHP 4,200.00/);assert.match(a.textContent,/Amenities \/ inclusions: Aircon; Wi-Fi/);
 assert.match(b.textContent,/50% accommodation downpayment/);assert.match(b.textContent,/Remaining accommodation balance: PHP 1,750.00/);
 for(const e of [a,b]){assert.match(e.htmlContent,/Arvic_Reservation_Receipt_ARVIC-QA-0077.pdf/);assert.ok(!/\.docx|Microsoft Word|WPS Office/.test(e.textContent));assert.match(e.textContent,/localhost:5500\/customerHTML\/my-bookings.html/);}
});
test("REV03 compact test-payment email clearly identifies actual capture, with no oversized demo notice",()=>{
 const e=buildReservationEmail("confirmation",demo,items,{...opts,demoUserId:9});assert.match(e.subject,/\[TEST PAYMENT\]/);assert.doesNotMatch(e.htmlContent,/Capstone demonstration only/);assert.match(e.htmlContent,/Test reservation confirmation/);
 assert.match(e.textContent,/Actual PayPal payment received \(test\): PHP 1.00/);assert.match(e.textContent,/The PHP 4,200.00 booking credit is simulated, not collected/);
});
test("REV03 HTML escapes customer and catalog data; PDF escapes literal syntax",()=>{
 const row={...base,first_name:"<script>test&(x)\\Y</script>"};const item={...items[0],amenities:"<img src=x> (text) \\ name"};
 const e=buildReservationEmail("confirmation",row,[item],opts);
 assert.ok(!e.htmlContent.includes("<script>test"));assert.match(e.htmlContent,/&lt;img src=x&gt;/);
 const pdf=renderReceipt(row,[item],opts).toString("ascii");assert.match(pdf,/\\\(x\\\)/);assert.ok(pdf.includes("\\\\Y"));assert.ok(!pdf.includes("/JavaScript"));assert.ok(!pdf.includes("/Launch"));
});
test("REV03 actual PDF format has 80mm width, fonts, complete cross-reference table and safe filename",async()=>{
 const attachment=await buildReservationReceiptAttachment(base,items,opts);assert.equal(attachment.name,"TEST_Arvic_Reservation_Receipt_ARVIC-QA-0077.pdf");
 const buf=Buffer.from(attachment.content,"base64"),pdf=buf.toString("ascii");
 assert.ok(pdf.startsWith("%PDF-1.4"));assert.match(pdf,/\/MediaBox \[0 0 226\.77 \d+(?:\.\d+)?\]/);
 const index=Number(pdf.match(/startxref\n(\d+)\n%%EOF/)[1]);assert.equal(pdf.slice(index,index+4),"xref");
 const entries=pdf.slice(index).split("\n"),count=Number(entries[1].split(" ")[1]);assert.ok(count>=7);
 for(let i=1;i<count;i++){const off=Number(entries[i+2].slice(0,10));assert.equal(pdf.slice(off,off+String(i).length+6),i+" 0 obj");}
 assert.match(pdf,/Family Room A/);assert.match(pdf,/Cottage A/);assert.match(pdf,/PHP 4,200.00/);assert.ok(attachment.content.length<1400000);
 assert.equal(receiptFilename({...base,reservation_code:"../../<bad>"}),"Arvic_Reservation_Receipt________bad_.pdf");
});
test("REV03 PDF pagination labels pages, wraps long tokens and acknowledges unsupported script",()=>{
 const long={...items[0],amenities:"X".repeat(4000),description:"Another item ".repeat(300)};
 const row={...base,first_name:"Guest 漢字",reservation_code:"R".repeat(100)};
 const pdf=renderReceipt(row,Array.from({length:8},(_,i)=>({...long,accommodation_name:"Room "+i})),opts).toString("ascii");
 const count=Number(pdf.match(/\/Type \/Pages \/Count (\d+)/)[1]);assert.ok(count>1);assert.match(pdf,new RegExp("Page "+count+" / "+count));assert.match(pdf,/Some characters are not supported/);assert.match(pdf,/Room 7/);
});
test("REV03 cancellation has no receipt or payment/refund claim",()=>{
 const e=buildReservationEmail("cancellation",base,[],opts);assert.match(e.textContent,/not a refund receipt/);assert.ok(!e.attachment);assert.ok(!e.textContent.includes("Receipt attachment:"));
});
// Load the real worker in a VM with DB and Brevo network strictly blocked.
// The caller-injected deliver function captures a synthetic provider envelope.
function worker(){
 const file=path.join(ROOT,"backend/services/reservationEmailService.js"),req=createRequire(file),mod={exports:{}};
 const ctx={module:mod,exports:mod.exports,require:name=>name==="../config/db"?{promise:()=>{throw Error("REAL DB BLOCKED");}}:name==="axios"?{post:()=>{throw Error("NETWORK BLOCKED");}}:req(name),console:{error:()=>{}},process:{env:{}},Date,Number,String,setInterval:()=>{throw Error("WORKER TIMER BLOCKED");}};
 vm.runInNewContext(fs.readFileSync(file,"utf8"),ctx,{filename:file});return mod.exports;
}
const config={activation:"2026-12-22 00:00:00",mode:"test",siteUrl:"http://localhost:5500",testRecipient:"qa@example.invalid",demoUserId:null};
function fakePool(row,jobKind="confirmation",claim=1){
 const statements=[],updates=[];
 return {statements,updates,pool:{async query(sql,params=[]){
  statements.push({sql,params:Array.from(params)});
  if(sql.startsWith("UPDATE reservation_email_notifications SET status='sending'"))return [{affectedRows:claim}];
  if(sql.startsWith("SELECT r.id,"))return [row?[row]:[]];
  if(sql.startsWith("SELECT COALESCE(ri.receipt_catalog_name"))return [items];
  if(sql.startsWith("UPDATE reservation_email_notifications SET status=?")){updates.push(Array.from(params));return [{affectedRows:1}];}
  throw Error("Unexpected query: "+sql);
 }},job:{id:8,reservation_id:77,kind:jobKind}};
}
test("REV03 worker claims once, verifies full intent and attaches PDF to verified recipient",async()=>{
 const {processJob}=worker(),f=fakePool(base);let calls=0;
 await processJob(f.pool,config,f.job,async(_config,recipient,template)=>{calls++;assert.equal(recipient,base.email);assert.equal(template.attachment.length,1);assert.ok(template.attachment[0].name.endsWith(".pdf"));assert.ok(Buffer.from(template.attachment[0].content,"base64").toString("ascii").startsWith("%PDF-1.4"));return "qa-id";});
 assert.equal(calls,1);assert.equal(f.updates[0][0],"sent");
 assert.match(f.statements[1].sql,/r.online_accommodation_amount\+r.online_entrance_amount/);assert.match(f.statements[1].sql,/HAVING COUNT\(\*\)=1/);assert.match(f.statements[1].sql,/r.online_demo_capture,0\)=0/);assert.equal(f.statements[1].params[0],77);
 assert.match(f.statements[2].sql,/CASE WHEN ri.receipt_catalog_name IS NULL THEN a.amenities ELSE ri.receipt_catalog_amenities END/);
});
test("REV03 opt-in demo worker query is parameterized to only designated user, confirmed capture",async()=>{
 const {processJob}=worker(),f=fakePool(demo);let called=false;
 await processJob(f.pool,{...config,demoUserId:9},f.job,async(_c,_r,t)=>{called=true;assert.match(t.subject,/\[TEST PAYMENT\]/);assert.match(t.textContent,/Actual PayPal payment received \(test\): PHP 1.00/);return "qa-demo-id";});
 assert.ok(called);assert.match(f.statements[1].sql,/r.user_id=\? AND v.capture_amount=1.00/);assert.deepEqual(f.statements[1].params,[9,77,config.activation]);assert.equal(f.updates[0][0],"sent");
});
test("REV03 worker does not deliver to wrong test recipient or duplicate claim",async()=>{
 const {processJob}=worker();
 for(const f of [fakePool({...base,email:"other@example.invalid"}),fakePool(base,"confirmation",0)]){await processJob(f.pool,config,f.job,()=>{assert.fail("must not send");});}
});
test("REV03 worker marks unexpected capture mismatch for review, never emails simulated normal payment",async()=>{
 const {processJob}=worker(),f=fakePool({...base,capture_amount:1});await processJob(f.pool,config,f.job,()=>{assert.fail("must not send");});assert.equal(f.updates[0][0],"review");
});
test("REV03 worker cancellation sends status-only email without attachment",async()=>{
 const {processJob}=worker(),f=fakePool(base,"cancellation");await processJob(f.pool,config,f.job,async(_c,_r,t)=>{assert.equal(t.attachment,undefined);assert.match(t.textContent,/not a refund receipt/);return "qa-cancel";});
 assert.equal(f.updates[0][0],"sent");assert.ok(!f.statements.some(x=>x.sql.includes("receipt_catalog_name")));
});
test("REV03 demo email config defaults off and validates demo flag, user and amount",()=>{
 const {readConfig}=worker(),env={BOOKING_EMAIL_ENABLED:"true",BOOKING_EMAIL_ACTIVATE_AT_UTC:"2026-12-22T00:00:00Z",BREVO_API_KEY:"QA",BOOKING_EMAIL_FROM:"qa@example.invalid",DB_NAME:"arvic_test",BOOKING_EMAIL_MODE:"test",BOOKING_EMAIL_TEST_RECIPIENT:"qa@example.invalid",BOOKING_EMAIL_TEST_SITE_URL:"http://localhost:5500"};
 assert.equal(readConfig(env).demoUserId,null);
 assert.throws(()=>readConfig({...env,BOOKING_EMAIL_INCLUDE_DEMO:"true"}),/Demo receipt/);
 assert.throws(()=>readConfig({...env,BOOKING_EMAIL_INCLUDE_DEMO:"true",PAYPAL_DEMO_MODE:"true",PAYPAL_DEMO_USER_ID:"9",PAYPAL_DEMO_AMOUNT:"2"}),/Demo receipt/);
 assert.equal(readConfig({...env,BOOKING_EMAIL_INCLUDE_DEMO:"true",PAYPAL_DEMO_MODE:"true",PAYPAL_DEMO_USER_ID:"9",PAYPAL_DEMO_AMOUNT:"1"}).demoUserId,9);
});
test("REV03 source keeps existing PayPal actual capture unchanged and adds only nullable snapshot columns",()=>{
 const booking=fs.readFileSync(path.join(ROOT,"backend/controllers/shared/bookingController.js"),"utf8"),migration=fs.readFileSync(path.join(ROOT,"database/migrations/2026-12-22_reservation_receipt_catalog_snapshot.sql"),"utf8"),paypal=fs.readFileSync(path.join(ROOT,"backend/controllers/shared/paypalPaymentController.js"),"utf8"),ui=fs.readFileSync(path.join(ROOT,"frontend/customerJS/booking-receipt.js"),"utf8");
 assert.match(booking,/receipt_catalog_amenities: String\(accommodation.amenities/);
 assert.match(booking,/item.receipt_catalog_amenities,/);assert.match(migration,/ADD COLUMN receipt_catalog_amenities TEXT NULL/);
 assert.match(paypal,/expectedAmount,\s*PAYPAL_CURRENCY,\s*captureUtc/);
 assert.match(ui,/Actual verified PayPal capture/);assert.match(ui,/Simulated Accommodation Credit/);
 assert.ok(booking.indexOf("booking.demo_capture_amount = null")>booking.indexOf("Number(booking.user_id) !== Number(receiptViewer.id)"));
});


test("Demo original booking prices lead email and thermal PDF; the real PHP 1 capture remains truthful",async()=>{
 for(const row of [demo,{...down,online_demo_capture:1,demo_audited:1,capture_amount:1}]){
  const details=buildReceiptDetails(row,items,{demoUserId:9});
  assert.equal(get(details,"Accommodation total").strong,true);
  assert.equal(get(details,"Original booking payment due").strong,true);
  assert.equal(get(details,"Simulated booking credit").strong,true);
  assert.equal(get(details,"Actual PayPal demo capture").strong,false);
  const e=buildReservationEmail("confirmation",row,items,{...opts,demoUserId:9});
  assert.match(e.subject,/\[TEST PAYMENT\]/);assert.ok(e.htmlContent.indexOf(details.expected)<e.htmlContent.indexOf("PHP 1.00"));
  assert.match(e.textContent,/Payment method: PayPal/);assert.match(e.textContent,/Time slot: Day 22 Hours/);
  assert.match(e.textContent,/Reservation dates and time slots cannot be rescheduled/);
  const attached=await buildReservationReceiptAttachment(row,items,{...opts,demoUserId:9}),pdf=Buffer.from(attached.content,"base64").toString("ascii");
  assert.match(pdf,/\/MediaBox \[0 0 226\.77/);assert.match(pdf,/CAPSTONE DEMO ONLY/);
  assert.ok(pdf.includes(details.expected));assert.ok(pdf.includes("PHP 1.00"));assert.ok(attached.name.endsWith(".pdf"));
 }
});

test("Both designated accounts receive original-price demo confirmation and thermal PDF, with actual capture separately labeled",async()=>{
 const extra={demoUserId:40,demoUserIds:[11]},options={...opts,...extra};
 for(const user_id of [40,11]){
  const row={...demo,user_id};
  const e=buildReservationEmail("confirmation",row,items,options);
  assert.match(e.subject,/\[TEST PAYMENT\]/);assert.match(e.textContent,/Initial full payment due: PHP 4,200.00/);
  assert.match(e.textContent,/Actual PayPal payment received \(test\): PHP 1.00/);
  const a=await buildReservationReceiptAttachment(row,items,options);
  const pdf=Buffer.from(a.content,"base64").toString("ascii");
  assert.match(pdf,/CAPSTONE DEMO ONLY/);assert.match(pdf,/PHP 4,200.00/);assert.match(pdf,/PHP 1.00/);
 }
 assert.throws(()=>buildReceiptDetails({...demo,user_id:12},items,extra),/UNAUTHORIZED_DEMO_RECEIPT/);
 assert.throws(()=>buildReceiptDetails({...demo,user_id:11,capture_amount:2},items,extra),/UNAUTHORIZED_DEMO_RECEIPT/);
 assert.equal(buildReceiptDetails({...base,user_id:11},items,extra).expected,"PHP 4,200.00");
});
test("Additional demo account email query requires both exact designation and post-activation reservation",async()=>{
 const {processJob}=worker(),f=fakePool({...demo,user_id:11});
 const c={...config,demoUserId:40,demoActivation:"2026-12-29 04:29:28",demoAdditionalUserIds:[11],demoAdditionalActivation:"2026-12-29 05:00:00"};
 await processJob(f.pool,c,f.job,async(_c,_r,t)=>{assert.match(t.subject,/\[TEST PAYMENT\]/);assert.ok(t.attachment[0].name.endsWith(".pdf"));return "qa-new-demo";});
 assert.match(f.statements[1].sql,/r.user_id IN \(\?\) AND v.capture_amount=1.00 AND r.booking_terms_accepted_at>=CAST\(\? AS DATETIME\)/);
 assert.deepEqual(f.statements[1].params,[40,c.demoActivation,11,c.demoAdditionalActivation,c.demoActivation,77,c.activation]);
 assert.equal(f.updates[0][0],"sent");
});

test("Email approval scope binds an independent booking activation for each additional account",async()=>{
 const {processJob}=worker(),f=fakePool({...demo,user_id:17});
 const c={...config,demoUserId:40,demoActivation:"2026-12-29 04:29:28",demoAdditionalUserIds:[11,17],demoAdditionalActivations:{11:"2026-12-29 05:00:00",17:"2027-01-15 02:00:00"}};
 await processJob(f.pool,c,f.job,async(_c,_r,t)=>{assert.match(t.subject,/\[TEST PAYMENT\]/);return "qa-new-demo";});
 assert.equal((f.statements[1].sql.match(/r.booking_terms_accepted_at>=CAST\(\? AS DATETIME\)/g)||[]).length,2);
 assert.deepEqual(f.statements[1].params,[40,c.demoActivation,11,c.demoAdditionalActivations[11],c.demoActivation,17,c.demoAdditionalActivations[17],c.demoActivation,77,c.activation]);
 assert.equal(f.updates[0][0],"sent");
});

test("Compact test payment confirmation and reminder preserve actual capture and explicit non-collected credit for both payment plans",()=>{
 for(const row of [demo,{...down,online_demo_capture:1,demo_audited:1,capture_amount:1}]){
  for(const kind of ["confirmation","checkin_reminder"]){
   const e=buildReservationEmail(kind,row,items,{demoUserId:9});
   const due=row.online_payment_type==="full"?"PHP 4,200.00":"PHP 1,750.00";
   assert.match(e.subject,/\[TEST PAYMENT\]/);
   assert.doesNotMatch(e.htmlContent,/Capstone demonstration only|Demo booking confirmed|Simulated booking credit/);
   assert.match(e.htmlContent,/Actual PayPal payment received \(test\)/);
   assert.match(e.textContent,/Actual PayPal payment received \(test\): PHP 1.00/);
   for(const copy of [e.htmlContent,e.textContent]){
    assert.ok(copy.includes("only PHP 1.00 was collected"));
    assert.ok(copy.includes("The "+due+" booking credit is simulated, not collected"));
    assert.ok(copy.includes("Remaining accommodation balance (test calculation)"));
   }
  }
 }
 for(const row of [base,down]){
  for(const kind of ["confirmation","checkin_reminder"]){
   const e=buildReservationEmail(kind,row,items,{});
   assert.doesNotMatch(e.subject,/TEST PAYMENT/);
   assert.doesNotMatch(e.htmlContent,/Test transaction|test calculation|Capstone demonstration only/);
   assert.match(e.textContent,/Verified PayPal capture: PHP/);
  }
 }
});

test("Demo cancellation is separately opt-in and uses only verified designated captures after the new cutoff",async()=>{
 const {processJob}=worker();
 const baseConfig={...config,demoUserId:40,demoActivation:"2026-12-29 04:29:28",demoAdditionalUserIds:[11],demoAdditionalActivations:{11:"2026-12-29 05:00:00"}};
 const disabled=fakePool(null,"cancellation");
 await processJob(disabled.pool,baseConfig,disabled.job,()=>assert.fail("inactive scope"));
 assert.doesNotMatch(disabled.statements[1].sql,/payment_transactions|capture_amount/);
 assert.equal(disabled.updates[0][0],"skipped");
 const c={...baseConfig,demoCancellationActivation:"2026-12-29 11:00:00"};
 for(const user_id of [40,11]){
  const f=fakePool({...demo,user_id},"cancellation");
  await processJob(f.pool,c,f.job,async(_c,_r,t)=>{
   assert.equal(t.attachment,undefined);assert.match(t.textContent,/not a refund receipt/);
   return "qa-demo-cancellation";
  });
  const q=f.statements[1];
  assert.match(q.sql,/LEFT JOIN \(SELECT p.reservation_id/);
  assert.match(q.sql,/HAVING COUNT\(\*\)=1/);
  assert.match(q.sql,/r.explicit_cancelled_at_utc>=CAST\(\? AS DATETIME\)/);
  assert.match(q.sql,/r.user_id=\? AND v.capture_amount=1.00/);
  assert.match(q.sql,/r.user_id IN \(\?\) AND v.capture_amount=1.00 AND r.booking_terms_accepted_at>=CAST\(\? AS DATETIME\)/);
  assert.match(q.sql,/COALESCE\(r.online_demo_capture,0\)=0 AND COALESCE\(r.note,''\) NOT LIKE/);
  assert.deepEqual(q.params,[c.demoCancellationActivation,40,c.demoActivation,11,c.demoAdditionalActivations[11],c.demoActivation,77,c.activation]);
  assert.equal(f.updates[0][0],"sent");
 }
});
test("Demo cancellation activation is optional, validated UTC and never implied by confirmation activation",()=>{
 const {readConfig}=worker();
 const env={BOOKING_EMAIL_ENABLED:"true",BOOKING_EMAIL_ACTIVATE_AT_UTC:"2026-12-22T00:00:00Z",BREVO_API_KEY:"QA",BOOKING_EMAIL_FROM:"qa@example.invalid",DB_NAME:"arvic_test",BOOKING_EMAIL_MODE:"test",BOOKING_EMAIL_TEST_RECIPIENT:"qa@example.invalid",BOOKING_EMAIL_TEST_SITE_URL:"http://localhost:5500",BOOKING_EMAIL_INCLUDE_DEMO:"true",PAYPAL_DEMO_MODE:"true",PAYPAL_DEMO_USER_ID:"9",PAYPAL_DEMO_AMOUNT:"1",BOOKING_EMAIL_DEMO_ACTIVATE_AT_UTC:"2026-12-29T04:29:28Z"};
 assert.equal(readConfig(env).demoCancellationActivation,null);
 assert.throws(()=>readConfig({...env,BOOKING_EMAIL_DEMO_CANCELLATION_ACTIVATE_AT_UTC:"2026-12-29"}),/explicit UTC timestamp/);
 assert.equal(readConfig({...env,BOOKING_EMAIL_DEMO_CANCELLATION_ACTIVATE_AT_UTC:"2026-12-29T11:00:00Z"}).demoCancellationActivation,"2026-12-29 11:00:00");
 assert.equal(readConfig({...env,BOOKING_EMAIL_INCLUDE_DEMO:"false",BOOKING_EMAIL_DEMO_CANCELLATION_ACTIVATE_AT_UTC:"2026-12-29T11:00:00Z"}).demoCancellationActivation,null);
});
test("Demo reminders retain both designated accounts and tomorrow-only approved booking scope",async()=>{
 const {processJob}=worker();
 const c={...config,demoUserId:40,demoActivation:"2026-12-29 04:29:28",demoAdditionalUserIds:[11],demoAdditionalActivations:{11:"2026-12-29 05:00:00"},demoCancellationActivation:"2026-12-29 11:00:00"};
 for(const user_id of [40,11]){
  const f=fakePool({...demo,user_id},"checkin_reminder");
  await processJob(f.pool,c,f.job,async(_c,_r,t)=>{
   assert.match(t.subject,/\[TEST PAYMENT\] Check-in tomorrow/);assert.ok(t.attachment[0].name.endsWith(".pdf"));return "qa-reminder";
  });
  const q=f.statements[1];
  assert.match(q.sql,/r.reservation_status='approved'/);
  assert.match(q.sql,/d.arrival_date=DATE_ADD\(DATE\(DATE_ADD\(UTC_TIMESTAMP\(\),INTERVAL 8 HOUR\)\),INTERVAL 1 DAY\)/);
  assert.match(q.sql,/d.arrival_at>DATE_ADD\(UTC_TIMESTAMP\(\),INTERVAL 8 HOUR\)/);
  assert.match(q.sql,/r.user_id=\? AND v.capture_amount=1.00/);
  assert.match(q.sql,/r.user_id IN \(\?\) AND v.capture_amount=1.00/);
  assert.deepEqual(q.params,[40,c.demoActivation,11,c.demoAdditionalActivations[11],c.demoActivation,77,c.activation]);
  assert.equal(f.updates[0][0],"sent");
 }
});
