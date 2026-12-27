// Read-only Admin Reports safety tests. Execute the current snapshot SQL on
// disposable in-memory SQLite fixtures; no production MySQL or provider calls.
// SQLite tests the common SQL semantics, not MySQL session/time-zone behavior.
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { DatabaseSync } = require("node:sqlite");
const { reportPeriod, readFinance } = require("../utils/revisionReportAnalytics");
const frontend = path.resolve(__dirname, "../../frontend");
const html = fs.readFileSync(path.join(frontend, "adminHTML/admin-reports.html"), "utf8");
const css = fs.readFileSync(path.join(frontend, "adminCSS/admin-reports.css"), "utf8");
const period=reportPeriod("2026-10-01","2026-10-17");

async function evaluate(bookings,items=[]) {
  const db=new DatabaseSync(":memory:");
  try {
    db.function("GREATEST",{varargs:true},(...args)=>Math.max(...args));
    db.function("LOCATE",(needle,haystack)=>String(haystack).indexOf(String(needle))+1);
    db.exec(`CREATE TABLE reservations(id INTEGER PRIMARY KEY, created_at TEXT, checked_in_at TEXT,
      paid_amount REAL, required_downpayment REAL, accommodation_total REAL, entrance_fee_collected REAL,
      extra_bed_paid INTEGER, extra_bed_fee REAL, extra_bed_paid_at TEXT, online_demo_capture INTEGER,
      note TEXT, reservation_status TEXT);
      CREATE TABLE reservation_items(reservation_id INTEGER,accommodation_id INTEGER);
      CREATE TABLE accommodations(id INTEGER,category_id INTEGER);
      CREATE TABLE accommodation_categories(id INTEGER,name TEXT);
      INSERT INTO accommodations VALUES (1,1),(2,2);
      INSERT INTO accommodation_categories VALUES (1,'Room'),(2,'Cottage');`);
    const fields=["id","created_at","checked_in_at","paid_amount","required_downpayment","accommodation_total","entrance_fee_collected","extra_bed_paid","extra_bed_fee","extra_bed_paid_at","online_demo_capture","note","reservation_status"];
    const insert=db.prepare("INSERT INTO reservations("+fields.join(",")+") VALUES("+fields.map(()=>"?").join(",")+")");
    bookings.forEach((row,i)=>insert.run(...fields.map(k=>k==="id"?(row.id??i+1):(row[k]??null))));
    for(const item of items)db.prepare("INSERT INTO reservation_items VALUES(?,?)").run(...item);
    const finance=await readFinance({async query(sql,params){
      assert.match(sql,/^SELECT /);
      assert.deepEqual(params,period.utc);
      if(sql.includes("FROM payment_transactions")||sql.includes("FROM booking_discounts"))return [[]];
      assert.match(sql,/FROM reservations r LEFT JOIN/);
      return [db.prepare(sql).all(...params)];
    }},period);
    return finance.snapshot;
  } finally {db.close();}
}

test("Report makes estimated collection semantics explicit on screen and print", () => {
  assert.match(html, /Booking Collections Estimate/);
  assert.match(html, /current gross recorded accommodation, entrance and paid extra-bed balances of reservations created in the selected period, excluding demo reservations/);
  assert.match(html, /not cash received during those dates and are not additive with PayPal or paid charges/);
  assert.match(html, /manual booking refunds and corrections are not automatically deducted/);
  assert.match(html, /gross provider captures by payment date, not net deposits or refunds/);
  assert.match(html, /Estimated Collections by Accommodation Category/);
  assert.doesNotMatch(html, /<h3>Money Collected<\/h3>/);
  assert.match(css, /@media print[\s\S]*\.revenue-report-disclaimer/);
});

test("Unpaid downpayment is not counted as collected cash", async () => {
  const result=await evaluate([{created_at:"2026-10-02 08:00:00",paid_amount:0,required_downpayment:1500,accommodation_total:3000}]);
  assert.equal(result.amount,0);
});
test("Unpaid accommodation price is not counted at check-in", async () => {
  const result=await evaluate([{created_at:"2026-10-02 08:00:00",checked_in_at:"2026-10-03 07:00:00",paid_amount:0,accommodation_total:3500,entrance_fee_collected:0,extra_bed_paid:0,extra_bed_fee:200}]);
  assert.equal(result.amount,0);
});
test("Paid accommodation, entrance and separately paid legacy bed are estimates only", async () => {
  const result=await evaluate([{created_at:"2026-10-02 08:00:00",checked_in_at:"2026-10-03 07:00:00",extra_bed_paid_at:"2026-10-16 14:00:00",extra_bed_paid:1,paid_amount:3500,accommodation_total:3500,entrance_fee_collected:850,extra_bed_fee:200,required_downpayment:1750}]);
  assert.equal(result.amount,4550);
});
test("Payment snapshots outside report window do not contribute", async () => {
  const result=await evaluate([{created_at:"2026-09-01 08:00:00",checked_in_at:"2026-09-02 07:00:00",paid_amount:4200,extra_bed_paid:1,extra_bed_fee:200},{created_at:period.utc[1],paid_amount:500}]);
  assert.equal(result.amount,0);
});
test("True accounting cohort excludes demos, retains cancelled gross payments and never duplicates multi-accommodation rows",async()=>{
  const result=await evaluate([
    {id:1,created_at:period.utc[0],paid_amount:1000,entrance_fee_collected:250,reservation_status:"cancelled"},
    {id:2,created_at:period.utc[0],paid_amount:9999,online_demo_capture:1},
    {id:3,created_at:period.utc[0],paid_amount:8888,note:"[PAYPAL DEMO] test"},
    {id:4,created_at:period.utc[0],paid_amount:350,extra_bed_paid:1,extra_bed_fee:200,extra_bed_paid_at:"2026-11-01 09:00:00"},
  ],[[1,1],[1,2],[4,1],[4,1]]);
  assert.equal(result.amount,1800);
  assert.deepEqual(result.categories,[{label:"Mixed categories",amount:1250},{label:"Room",amount:550}]);
});
