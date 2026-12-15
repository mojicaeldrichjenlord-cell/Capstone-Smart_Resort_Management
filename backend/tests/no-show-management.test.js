// #017 — No-Show logic regression tests: NO LIVE DB, API, or payment writes.
// Run from backend/: node --test tests/no-show-management.test.js
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
function stub(relativePath, exportsObject) {
  const filename = require.resolve(relativePath);
  const instance = new Module(filename);
  instance.filename = filename;
  instance.loaded = true;
  instance.exports = exportsObject;
  require.cache[filename] = instance;
}

const nowKey = "2026-11-16 12:00:00";
const records = [];
let booking, windowRow, updateCount, migrationMissing, touched, audit;
const fakeConnection = {
  async beginTransaction() { touched.begin++; },
  async query(sql, params) {
    records.push({ sql, params });
    if (/FROM reservations WHERE id=\? FOR UPDATE/i.test(sql)) return [[booking]];
    if (/FROM reservation_items WHERE reservation_id=\?/i.test(sql)) return [[windowRow]];
    if (/^SELECT id,fullname FROM users/i.test(sql)) return [[{id:7,fullname:"Test Admin"}]];
    if (/FROM payment_transactions/i.test(sql)) return [[]];
    if (/^UPDATE reservations SET reservation_status=\?/i.test(sql)) {
      touched.updates++; return [{ affectedRows: updateCount }];
    }
    if (/INSERT INTO reservation_cancellation_audit/i.test(sql)) {
      if (migrationMissing) {
        const error = new Error("Missing No-Show audit table");
        error.code = "ER_NO_SUCH_TABLE";
        throw error;
      }
      touched.audits++;
      audit = params;
      return [{ insertId: 1 }];
    }
    throw new Error("Unexpected database statement: " + sql);
  },
  async commit() { touched.commits++; },
  async rollback() { touched.rollbacks++; },
  release() { touched.releases++; },
};
stub("../config/db", {
  promise() { return { async getConnection() { return fakeConnection; } }; },
});
stub("../utils/checkInWindow", { getManilaDateTimeKey: () => nowKey });
const { markReservationNoShow } = require("../controllers/admin/adminNoShowController");
const makeResponse = () => ({
  code: 200,
  body: null,
  status(code) { this.code = code; return this; },
  json(data) { this.body = data; return this; },
});
function reset() {
  records.length = 0;
  booking = {
    id: 17, reservation_code: "NOV-15-001", reservation_status: "approved",
    is_checked_in: 0, checked_in_at: null,
    paid_amount: 900, payment_status: "paid",
  };
  windowRow = {
    incomplete: 0, now_ph: nowKey,
    first_checkin: "2026-11-15 07:00:00",
  };
  updateCount = 1; migrationMissing = false;
  audit = null;
  touched = { begin: 0, updates: 0, audits: 0, commits: 0, rollbacks: 0, releases: 0 };
}
async function invoke(adminId = 7, confirmed = true) {
  const res = makeResponse();
  await markReservationNoShow({ params: { id: 17 }, adminUser: { id: adminId }, body:{confirmed} }, res);
  return res;
}

test("No-Show records status and audit, never changes payment fields", async () => {
  reset();
  const result = await invoke();
  assert.equal(result.code, 200);
  assert.equal(result.body.status, "no_show");
  assert.equal(touched.updates, 1);
  assert.equal(touched.audits, 1);
  assert.equal(touched.commits, 1);
  assert.equal(touched.rollbacks, 0);
  assert.deepEqual(audit, [17, 7, "Test Admin", "admin", "approved", "Guest no-show", null, "non_refundable"]);
  const updateSql = records.find(v => /^UPDATE reservations SET reservation_status/i.test(v.sql)).sql;
  assert.doesNotMatch(updateSql, /payment_status|paid_amount|remaining_balance|refund/i);
});

for (const [scenario, edits] of [
  ["future check-in", { first_checkin: "2026-11-16 19:00:00" }],
  ["never checked in condition", { is_checked_in: 1 }],
  ["previous check-in timestamp", { checked_in_at: "2026-11-15 19:00:00" }],
  ["completed booking", { reservation_status: "completed" }],
  ["already marked No-Show", { reservation_status: "no_show" }],
  ["missing schedule", { first_checkin: null }],
  ["incomplete schedule", { incomplete: 1 }],
]) {
  test("No-Show rejects " + scenario, async () => {
    reset();
    for (const [key, value] of Object.entries(edits)) {
      if (key in booking) booking[key] = value;
      else windowRow[key] = value;
    }
    const result = await invoke();
    assert.equal(result.code, 409);
    assert.equal(touched.commits, 0);
    assert.equal(touched.audits, 0);
    assert.equal(touched.updates, 0);
  });
}

test("No-Show rejects a concurrent status change", async () => {
  reset(); updateCount = 0;
  const result = await invoke();
  assert.equal(result.code, 409);
  assert.equal(touched.commits, 0);
  assert.equal(touched.audits, 0);
});
test("No-Show requires audit migration; status update is rolled back", async () => {
  reset(); migrationMissing = true;
  const result = await invoke();
  assert.equal(result.code, 503);
  assert.equal(touched.commits, 0);
  assert.equal(touched.rollbacks, 1);
});
test("Legacy No-Show alias requires explicit confirmation before database access", async () => {
  reset();
  const result=await invoke(7,false);
  assert.equal(result.code,400);
  assert.equal(touched.begin,0);
});
test("No-Show requires verified Admin identity", async () => {
  reset();
  const result = await invoke(0);
  assert.equal(result.code, 403);
  assert.equal(touched.begin, 0);
});
test("No-Show endpoint is protected by signed Admin middleware", () => {
  const source = fs.readFileSync(path.join(__dirname, "../routes/adminBookingRoutes.js"), "utf8");
  assert.match(source, /"\/:id\/no-show",\s*requireAdminAuth,\s*markReservationNoShow/);
});
test("No-Show remains a distinct terminal outcome across records and availability", () => {
  const bookingSrc = fs.readFileSync(path.join(__dirname, "../controllers/shared/bookingController.js"), "utf8");
  assert.match(bookingSrc, /NOT IN \('cancelled', 'rejected', 'completed', 'no_show'\)/);
  const adminSrc = fs.readFileSync(path.join(__dirname, "../controllers/admin/adminBookingController.js"), "utf8");
  assert.match(adminSrc, /"no_show"\].includes\(currentStatus\)/);
  const clientSrc = fs.readFileSync(path.join(__dirname, "../../frontend/adminJS/admin.js"), "utf8");
  assert.match(clientSrc, /function renderNoShowButton/);
  assert.match(clientSrc, /getManilaNoShowDateTimeKey/);
});

test("QA-156B active shared booking list returns all-item schedule metadata used by Admin eligibility", async () => {
 const vm=require("node:vm");
 const source=fs.readFileSync(path.join(__dirname,"../controllers/shared/bookingController.js"),"utf8");
 const start=source.indexOf("exports.getAllBookings = async");
 const end=source.indexOf("exports.updateBookingStatus",start);
 assert.ok(start>=0&&end>start);
 const calls=[];
 const row={id:7,status:"approved",is_checked_in:0,checked_in_at:null,total_checkout_items:2,incomplete_checkout_items:0,incomplete_checkin_items:0,latest_checkout:"2026-09-24 17:00:00",earliest_checkin:"2026-09-23 07:00:00",paid_amount:0,remaining_balance:3000};
 const ctx={exports:{},extractCustomerNote:()=>"",cancellationSecondsSql:require("../utils/customerCancellationWindow").cancellationSecondsSql,console,db:{promise:()=>({query:async(sql,params)=>{calls.push({sql,params});return calls.length===1?[[row]]:[[]];}})}};
 vm.runInNewContext(source.slice(start,end),ctx);
 const response=makeResponse();
 await ctx.exports.getAllBookings({query:{scope:"all"}},response);
 assert.equal(response.code,200);
 const sql=calls[0].sql;
 for(const field of ["latest_checkout","earliest_checkin","total_checkout_items","incomplete_checkout_items","incomplete_checkin_items"])assert.match(sql,new RegExp("AS "+field+"|item_counts\\."+field));
 assert.match(sql,/MAX\(TIMESTAMP\(check_out_date, check_out_time\)\)/);
 assert.match(sql,/MIN\(TIMESTAMP\(check_in_date, check_in_time\)\)/);
 assert.match(sql,/WHEN check_out_date IS NULL OR check_out_time IS NULL/);
 assert.match(sql,/WHEN check_in_date IS NULL OR check_in_time IS NULL/);
 assert.equal(response.body.bookings[0].latest_checkout,row.latest_checkout);
 assert.equal(response.body.bookings[0].total_checkout_items,2);
 assert.equal(response.body.bookings[0].remaining_balance,3000);
 const client=fs.readFileSync(path.join(__dirname,"../../frontend/adminJS/admin.js"),"utf8");
 const browser={document:{addEventListener(){}},window:{}};
 vm.runInNewContext(client,browser);
 const eligibility=browser.isEligibleForAdminNoShow;
 browser.getManilaNoShowDateTimeKey=()=>"2026-12-05 13:00:00";
 assert.equal(eligibility(response.body.bookings[0],"approved"),true);
 assert.match(browser.renderNoShowButton(response.body.bookings[0],7,"approved"),/Mark as No-Show/);
 for(const changes of [{latest_checkout:"2026-12-06 05:00:00"},{is_checked_in:1},{checked_in_at:"2026-09-23 07:00:00"},{total_checkout_items:0},{incomplete_checkout_items:1}]){
  assert.equal(browser.renderNoShowButton({...row,...changes},7,"approved"),"");
 }
 assert.equal(browser.renderNoShowButton(row,7,"completed"),"");
 assert.equal(browser.renderNoShowButton(row,7,"no_show"),"");
});
test("QA-156B Admin No-Show action calls the mounted signed Admin endpoint",()=>{
 const client=fs.readFileSync(path.join(__dirname,"../../frontend/adminJS/admin.js"),"utf8");
 const server=fs.readFileSync(path.join(__dirname,"../server.js"),"utf8");
 const route=fs.readFileSync(path.join(__dirname,"../routes/adminBookingRoutes.js"),"utf8");
 assert.match(client,/\$\{API_BASE\}\/admin\/bookings\/\$\{bookingId\}\/no-show/);
 assert.match(server,/app\.use\("\/api\/admin\/bookings", adminBookingRoutes\)/);
 assert.match(route,/"\/:id\/no-show",\s*requireAdminAuth,\s*markReservationNoShow/);
});
