"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const {cancellationSecondsSql,canCustomerCancel}=require("../utils/customerCancellationWindow");
const read=p=>fs.readFileSync(path.join(__dirname,"../..",p),"utf8");
test("UI-139 MySQL cancellation clock uses reserved_at, 86400 seconds, and Manila schedule cutoff",()=>{
 for(const alias of ["r","reservations"]){const sql=cancellationSecondsSql(alias);assert.ok(sql.includes("86400 - TIMESTAMPDIFF(SECOND, "+alias+".reserved_at, NOW())"));assert.match(sql,/DATE_ADD\(UTC_TIMESTAMP\(\), INTERVAL 8 HOUR\)/);assert.match(sql,/MIN\(CASE WHEN ci.check_in_date IS NULL OR ci.check_in_time IS NULL/);assert.match(sql,/reserved_at > NOW\(\)/);}
 assert.throws(()=>cancellationSecondsSql("invalid"));
});
test("UI-139 exact cutoff and status/checked-in eligibility",()=>{
 const row={status:"approved",is_checked_in:0,checked_in_at:null,cancellation_seconds_remaining:1};
 assert.equal(canCustomerCancel(row),true);
 for(const patch of [{cancellation_seconds_remaining:0},{cancellation_seconds_remaining:-1},{cancellation_seconds_remaining:null},{cancellation_seconds_remaining:undefined},{status:"cancelled"},{status:"completed"},{is_checked_in:1},{checked_in_at:"2026-11-30"}])assert.equal(canCustomerCancel({...row,...patch}),false);
});
test("UI-139 frontend honors API eligibility and expiry, not check-in date heuristics",()=>{
 const js=read("frontend/customerJS/my-bookings.js");
 const a=js.indexOf("function isCancellationAllowed("),b=js.indexOf("function refreshCancellationButtons(",a);
 const fn=vm.runInNewContext(js.slice(a,b)+";isCancellationAllowed",{Date:{now:()=>1000}});
 assert.equal(fn({can_cancel:true,cancelDeadline:1001}),true);
 assert.equal(fn({can_cancel:true,cancelDeadline:1000}),false);
 assert.equal(fn({can_cancel:false,cancelDeadline:1001}),false);
 assert.equal(fn({can_cancel:true}),false);
 assert.match(js,/data-cancel-until/);
 assert.match(js,/button.remove\(\)/);
});
test("UI-139 read and atomic write share cutoff; existing financial fields not modified",()=>{
 const s=read("backend/controllers/shared/bookingController.js");
 assert.match(s,/cancellationSecondsSql\("r"\)/);
 assert.match(s,/can_cancel: row\.booking_source === "online" && canCustomerCancel\(row\)/);
 const cancel=s.slice(s.indexOf("exports.cancelBooking ="),s.indexOf("// BACKEND/API HANDLER: Get booking receipt",s.indexOf("exports.cancelBooking =")));
 assert.match(cancel,/cancellationSecondsSql\("reservations"\) \+ "\) > 0"/);
 assert.match(cancel,/UPDATE reservations SET reservation_status = 'cancelled'/);
 assert.doesNotMatch(cancel,/SET (?:paid_amount|remaining_balance|payment_status)/);
});


test("UI-140 Customer cancellation requires explicit modal confirmation",()=>{
 const html=read("frontend/customerHTML/my-bookings.html"),js=read("frontend/customerJS/my-bookings.js");
 assert.match(html,/id="customerCancelTitle">Are you sure you want to cancel\?/);
 assert.match(html,/id="keepCustomerBooking"[^>]*autofocus/);
 assert.match(html,/Refunds are not processed automatically/);
 assert.match(html,/official Facebook page/);
 const open=js.slice(js.indexOf("function cancelBooking("),js.indexOf("async function submitCustomerCancellation("));
 assert.match(open,/dialog.showModal\(\)/);assert.doesNotMatch(open,/fetch\(/);
 const submit=js.slice(js.indexOf("async function submitCustomerCancellation("),js.indexOf("// SECTION 8:"));
 assert.match(submit,/if \(!dialog.open/);assert.match(submit,/cancellingReservations.size/);
 assert.match(submit,/confirm.disabled = keep.disabled = source.disabled = true/);
 assert.match(submit,/aria-busy/);assert.match(submit,/method: "PUT"/);
 assert.doesNotMatch(js,/confirm\("Cancel this reservation/);
});
