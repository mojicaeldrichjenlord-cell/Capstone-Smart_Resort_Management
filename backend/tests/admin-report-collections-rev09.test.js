"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const dbPath=require.resolve("../config/db");
let rows=[],calls=[];
require.cache[dbPath]={id:dbPath,filename:dbPath,loaded:true,exports:{promise(){return{async query(sql,params){calls.push({sql,params});return[rows]}}}}};
const {getAdminReportCollections}=require("../controllers/admin/adminReportCollectionsController");
async function run(from,to){let status=200,payload;await getAdminReportCollections({query:{from,to}},{status(n){status=n;return this},json(data){payload=data;return this}});return{status,payload}}
test("Only signed Admin can read independent financial report",()=>{
 const routes=fs.readFileSync(path.join(__dirname,"../routes/bookingRoutes.js"),"utf8");
 assert.match(routes,/"\/admin-report\/collections", requireAdminAuth, getAdminReportCollections/);
});
test("Invalid dates rejected without database queries",async()=>{
 calls=[];assert.equal((await run("2026-02-30","2026-03-01")).status,400);
 assert.equal((await run("2025-01-01","2026-12-13")).status,400);assert.equal(calls.length,0);
});
test("Dated verified PHP receipts counted before check-in, independently of reservation date/status",async()=>{
 calls=[];rows=[{booking_id:1,dated_payment_amount:"4000.00",legacy_manual_amount:0,entrance_amount:0,legacy_bed_amount:0,category:"Rooms"}];
 const out=await run("2026-12-13","2026-12-13");assert.equal(out.status,200);
 assert.equal(out.payload.collections[0].collection_amount,4000);
 assert.deepEqual(calls[0].params,["2026-12-12 16:00:00","2026-12-13 16:00:00"]);
 const sql=calls[0].sql;assert.match(sql,/p\.status = 'paid'/);assert.match(sql,/p\.paid_at >= b\.start_at AND p\.paid_at < b\.end_at/);
 assert.match(sql,/p\.payment_purpose IN \('reservation_payment','accommodation_balance'\)/);
 assert.doesNotMatch(sql,/reservation_status/);assert.match(sql,/GREATEST\(COALESCE\(r\.paid_amount,0\)-COALESCE\(l\.lifetime_paid,0\),0\)/);
});
test("Manual snapshot residual, entrance and bed amounts added once",async()=>{
 rows=[{booking_id:2,dated_payment_amount:4000,legacy_manual_amount:4000,entrance_amount:500,legacy_bed_amount:200}];
 const out=await run("2026-12-13","2026-12-14");assert.equal(out.payload.collections[0].collection_amount,8700);
});
test("Admin card reads financial rows independent of filtered bookings and fails closed",()=>{
 const source=fs.readFileSync(path.join(__dirname,"../../frontend/adminJS/admin-reports.js"),"utf8");
 const start=source.indexOf("function isDateWithinActiveRange(value) {"),end=source.indexOf("// ============================================================",start+1);
 const stat=source.indexOf("function updateStats(bookings, collections = bookings) {"),statEnd=source.indexOf("// ============================================================",stat+1);
 const output={},scope={activeStartDate:"2026-12-13",activeEndDate:"2026-12-13",paidChargesLoaded:false,paidChargeRows:[],setText(id,v){output[id]=v},formatMoney(n){return n.toFixed(2)}};
 vm.runInNewContext(source.slice(start,end)+source.slice(stat,statEnd)+"\nthis.render=updateStats",scope);
 scope.render([],[{id:1,collection_amount:4000}]);assert.equal(output.totalRevenueAmount,"₱4000.00");
 scope.render([],[{id:1,collection_amount:8000}]);assert.equal(output.totalRevenueAmount,"₱8000.00");
 scope.render([],null);assert.equal(output.totalRevenueAmount,"Unavailable");
});


test("REV-13: pending refunds remain collected and queue includes all dates",async()=>{
 rows=[{booking_id:1,dated_payment_amount:4000,pending_refund_amount:4000,completed_refund_amount:0}];
 const out=await run("2026-12-13","2026-12-13");
 assert.equal(out.payload.collections[0].collection_amount,4000);
 assert.deepEqual(out.payload.summary,{gross_collections:4000,completed_refunds:0,pending_refunds_all_dates:4000,net_collections:4000});
 const sql=calls.at(-1).sql;
 assert.match(sql,/f\.status='pending' THEN f\.amount ELSE 0/);
 assert.match(sql,/paypal_capture_status='COMPLETED'/);
});
test("REV-13: same-period completed refund deducts exactly once",async()=>{
 rows=[{booking_id:1,dated_payment_amount:4000,completed_refund_amount:4000,pending_refund_amount:0}];
 const out=await run("2026-12-13","2026-12-13");
 assert.equal(out.payload.collections[0].gross_collection_amount,4000);
 assert.equal(out.payload.summary.net_collections,0);
 assert.equal(out.payload.summary.completed_refunds,4000);
});
test("REV-13: cross-month refund alone produces negative net and correct UTC boundaries",async()=>{
 calls=[];rows=[{booking_id:1,dated_payment_amount:0,completed_refund_amount:4000,pending_refund_amount:0}];
 const out=await run("2027-01-01","2027-01-31");
 assert.equal(out.payload.collections[0].collection_amount,-4000);
 assert.equal(out.payload.summary.net_collections,-4000);
 assert.deepEqual(calls[0].params,["2026-12-31 16:00:00","2027-01-31 16:00:00"]);
 assert.match(calls[0].sql,/f\.refunded_at_utc >= b\.start_utc AND f\.refunded_at_utc < b\.end_utc/);
 assert.match(calls[0].sql,/OR x\.completed_refund_amount > 0 OR x\.pending_refund_amount > 0/);
});
test("REV-13: zero payments and refunds return verified zero summary",async()=>{
 rows=[];const out=await run("2026-12-13","2026-12-13");
 assert.deepEqual(out.payload.summary,{gross_collections:0,completed_refunds:0,pending_refunds_all_dates:0,net_collections:0});
});
test("REV-13: Admin chart supports signed amounts and refund recording requires explicit confirmation",()=>{
 const source=fs.readFileSync(path.join(__dirname,"../../frontend/adminJS/admin-reports.js"),"utf8");
 const html=fs.readFileSync(path.join(__dirname,"../../frontend/adminHTML/admin-reports.html"),"utf8");
 const presenter=fs.readFileSync(path.join(__dirname,"../../frontend/adminJS/admin-reports-presentation.js"),"utf8");
 const chart=source.slice(source.indexOf("function renderSalesByCategoryChart"),source.indexOf("// SECTION 15:"));
 assert.match(chart,/type: "bar"/);assert.match(chart,/!== 0/);
 assert.match(presenter,/row\.value !== 0/);
 assert.match(html,/id="refundRecordConfirmed" required/);
 assert.match(source,/confirmed:true/);assert.match(source,/method:method\.value,reference:reference\.value\.trim\(\)/);
 assert.doesNotMatch(source,/api\.paypal\.com/);
 assert.match(html,/Pending queue: all dates/);
});
