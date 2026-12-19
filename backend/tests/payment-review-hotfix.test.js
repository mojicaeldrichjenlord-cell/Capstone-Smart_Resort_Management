"use strict";
// Provider and SQL mocks only; no credentials, live DB, or real payment.
const {test}=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const read=p=>fs.readFileSync(path.resolve(__dirname,"../..",p),"utf8");
function managerFixture(row, affectedRows=1){
 const statements=[],module={exports:{}};
 const query=async(sql,params)=>{statements.push({sql,params});if(sql.startsWith("UPDATE"))return [{affectedRows}];return [[{...row}]];};
 vm.runInNewContext(read("backend/controllers/manager/managerReservationsController.js"),{
  exports:module.exports,console:{error(){}},require(name){if(name.endsWith("/config/db"))return {promise:()=>({query})};if(name.endsWith("/customerBookingNote"))return {extractCustomerNote:()=>""};throw Error(name);}
 });
 function response(){return {status(code){this.code=code;return this;},json(body){this.body=body;return this;}};}
 return {statements,async review(status){const res=response();await module.exports.reviewManagerReservation({params:{id:"4"},body:{status}},res);return res;},async list(){const res=response();await module.exports.listManagerReservations({query:{}},res);return res;}};
}
const row={id:4,status:"pending",reservation_status:"pending",booking_source:"online",payment_method:"paypal",is_checked_in:0,checked_in_at:null,payment_status:"pending"};
test("Manager cannot approve or reject any online PayPal pending reservation",async()=>{
 for(const action of ["approved","rejected"]){
  const f=managerFixture(row);
  const result=await f.review(action);assert.equal(result.code,409);assert.equal(result.body.code,"ONLINE_PAYMENT_VERIFICATION_REQUIRED");
  assert.ok(!f.statements.some(x=>x.sql.startsWith("UPDATE")));
  assert.equal((await f.list()).body.reservations[0].can_review,false);
 }
});
test("manual review and atomic guard remain; concurrent change returns 409",async()=>{
 for(const action of ["approved","rejected"]){
  const f=managerFixture({...row,booking_source:"manual",payment_method:"cash"});
  assert.equal((await f.list()).body.reservations[0].can_review,true);
  assert.equal((await f.review(action)).code,200);
  const {sql}=f.statements.find(x=>x.sql.startsWith("UPDATE"));
  assert.match(sql,/reservation_status = 'pending'/);
  assert.match(sql,/checked_in_at IS NULL/);
  assert.ok(sql.includes("AND NOT (COALESCE(booking_source,'') = 'online' AND COALESCE(payment_method,'') = 'paypal')"));
 }
 const f=managerFixture({...row,booking_source:"manual",payment_method:"cash"},0);
 assert.equal((await f.review("approved")).code,409);
});
test("Manager review excludes timestamp-only check-in",async()=>{
 const f=managerFixture({...row,booking_source:"manual",checked_in_at:"2026-12-18 01:00:00"});
 assert.equal((await f.review("approved")).code,409);
 assert.equal((await f.list()).body.reservations[0].can_review,false);
});
test("customer cards show verification instead of confirmed for approved unpaid online reservation",()=>{
 const ctx={document:{addEventListener(){}},window:{},API_BASE:"https://test.invalid/api"};
 vm.runInNewContext(read("frontend/customerJS/my-bookings.js"),ctx);
 const booking={id:1,booking_source:"online",payment_method:"paypal",status:"approved",payment_status:"pending",paid_amount:0,required_downpayment:100,accommodation_total:200,remaining_balance:200,room_name:"Test",is_checked_in:0};
 const unpaid=ctx.renderBookingCard(booking);
 assert.match(unpaid,/Payment Verification/);assert.doesNotMatch(unpaid,/Reservation Confirmed/);
 assert.match(unpaid,/data-status="pending"/);
 const paid=ctx.renderBookingCard({...booking,payment_status:"partially_paid",paid_amount:100});
 assert.match(paid,/Reservation Confirmed/);assert.doesNotMatch(paid,/Payment Verification/);
 assert.match(paid,/booking-receipt.html\?id=1/);
});
test("My Bookings and Manager use new reviewed status and cache-busted scripts",()=>{
 assert.match(read("frontend/customerJS/my-bookings.js"),/data.state==="review"/);
 assert.match(read("frontend/managerJS/managerReservations.js"),/reservation.can_review === true/);
 assert.match(read("frontend/customerHTML/my-bookings.html"),/my-bookings.js\?v=20261219-payment-review/);
 assert.match(read("frontend/managerHTML/managerReservations.html"),/managerReservations.js\?v=20261219-payment-review/);
});
