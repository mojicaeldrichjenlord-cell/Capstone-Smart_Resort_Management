"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const read=p=>fs.readFileSync(path.resolve(__dirname,"..",p),"utf8");
const paypal=read("controllers/shared/paypalPaymentController.js");
const build=new Function("reservation","const toMoney=n=>Math.round(Number(n)*100)/100;const normalizeStatus=v=>String(v||'').toLowerCase();"+paypal.slice(paypal.indexOf("function calculateRequiredDownpayment("),paypal.indexOf("function buildPayPalPaymentPlan("))+paypal.slice(paypal.indexOf("function buildPayPalPaymentPlan("),paypal.indexOf('  if (bookingSource === "manual")'))+"}\nreturn buildPayPalPaymentPlan(reservation);");
test("Online PayPal always charges 50% of accommodation, excluding entrance and ignoring full intent",()=>{
 const base={booking_source:"online",accommodation_total:4000,estimated_entrance_fee:2000,reservation_code:"TEST"};
 for(const note of ["Online Payment Intent: full","legacy reservation","Customer Note: Online Payment Intent: full"]){const p=build({...base,note});assert.equal(p.amount,2000);assert.equal(p.paymentStatusAfterCapture,"partially_paid");assert.equal(p.remainingBalanceAfterCapture,2000);assert.equal(p.shouldCheckInAfterCapture,false);}
 const booking=read("controllers/shared/bookingController.js");
 assert.match(booking,/if \(cleanPaymentType !== "downpayment"\) throw/);
});
function mount(r={id:4,reservation_status:"approved",is_checked_in:0,checked_in_at:null},failAudit=false,date="2026-12-20"){
 const calls=[];const c={beginTransaction:async()=>calls.push("begin"),commit:async()=>calls.push("commit"),rollback:async()=>calls.push("rollback"),release:()=>calls.push("release"),query:async(sql,args)=>{calls.push({sql,args});if(sql.startsWith("SELECT id,reservation_status"))return [[r]];if(sql.startsWith("SELECT MIN"))return [[{first_date:date,incomplete:0,today:"2026-12-10"}]];if(sql.startsWith("SELECT id,fullname"))return [[{id:9,fullname:"Test Staff"}]];if(sql.startsWith("UPDATE"))return [{affectedRows:1}];if(sql.startsWith("INSERT")&&failAudit)throw Error("audit unavailable");return [[]];}};
 const exports={};new Function("require","exports",read("controllers/frontdesk/frontdeskCancellationController.js"))(()=>({promise:()=>({getConnection:async()=>c})}),exports);const res={code:200,status(n){this.code=n;return this;},json(v){this.body=v;return this;}};
 return {handler:exports.cancelBeforeCheckIn,calls,res};
}
test("REV01 atomic cancellation saves authenticated staff identity and keeps payments unchanged",async()=>{
 const h=mount();await h.handler({params:{id:4},frontDeskUser:{id:9},body:{reason:"Emergency",staff_id:999}},h.res);assert.equal(h.res.code,200);const insert=h.calls.find(v=>v.sql?.startsWith("INSERT"));assert.deepEqual(insert.args,[4,9,"Test Staff","Emergency",null]);const update=h.calls.find(v=>v.sql?.startsWith("UPDATE"));assert.doesNotMatch(update.sql,/paid_amount|payment_status|remaining_balance/);assert.ok(h.calls.includes("commit"));
});
test("REV01 checked-in and past reservations are rejected; audit failure rolls back",async()=>{
 for(const h of [mount({reservation_status:"approved",is_checked_in:1}),mount(undefined,false,"2026-12-09"),mount(undefined,true)]){await h.handler({params:{id:4},frontDeskUser:{id:9},body:{reason:"Emergency"}},h.res);assert.ok([409,500].includes(h.res.code));assert.ok(h.calls.includes("rollback"));assert.ok(!h.calls.includes("commit"));}
});
test("Customer online booking has no full payment option",()=>{
 const html=read("../frontend/customerHTML/booking.html"),js=read("../frontend/customerJS/booking.js"),pay=read("../frontend/customerJS/booking-payment.js");
 assert.doesNotMatch(html,/name="onlinePaymentType"|Full Payment \(100%\)/);
 assert.doesNotMatch(js,/onlinePaymentType|fullPayment/);
 assert.match(pay,/payment_type: "downpayment"/);
});

test("REV01 centered role-themed dialogs and cancellation action before check-in",()=>{
 const css=read("../frontend/sharedCSS/frontdesk-cancellation-rev01.css"),js=read("../frontend/frontdeskJS/frontdeskGuests.js");
 assert.match(css,/dialog\.rev01-dialog\s*\{[^}]*position: fixed;[^}]*inset: 0;[^}]*margin: auto;/);
 for(const role of ["frontdesk","admin","ops"])assert.ok(css.includes('[data-'+role+'-theme="dark"]'));
 const row=js.match(/<div class="guest-actions">([\s\S]*?)<\/div>/);
 assert.ok(row);assert.match(row[1],/ArvicCancellation\?\.cancelButton\(booking\)[\s\S]*renderGuestAction\(/);
 assert.equal((js.match(/ArvicCancellation\?\.cancelButton\(booking\)/g)||[]).length,1);
});
