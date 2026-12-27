"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const read=p=>fs.readFileSync(path.resolve(__dirname,"..",p),"utf8");
const paypal=read("controllers/shared/paypalPaymentController.js");
const build=new Function("reservation","const toMoney=n=>Math.round(Number(n)*100)/100;const normalizeStatus=v=>String(v||'').toLowerCase();const paymentConflict=message=>Object.assign(Error(message),{status:409});"+paypal.slice(paypal.indexOf("function calculateRequiredDownpayment("),paypal.indexOf("function buildPayPalPaymentPlan("))+paypal.slice(paypal.indexOf("function buildPayPalPaymentPlan("),paypal.indexOf('  if (bookingSource === "manual")'))+"}\nreturn buildPayPalPaymentPlan(reservation);");
test("Legacy online PayPal notes cannot override 50%; explicit saved full plan includes entrance",()=>{
 const base={booking_source:"online",accommodation_total:4000,estimated_entrance_fee:2000,reservation_code:"TEST"};
 for(const note of ["Online Payment Intent: full","legacy reservation","Customer Note: Online Payment Intent: full"]){const p=build({...base,note});assert.equal(p.amount,2000);assert.equal(p.paymentStatusAfterCapture,"partially_paid");assert.equal(p.remainingBalanceAfterCapture,2000);assert.equal(p.shouldCheckInAfterCapture,false);}
 const booking=read("controllers/shared/bookingController.js");
 assert.match(booking,/if \(!\["downpayment", "full"\]\.includes\(cleanPaymentType\)\) throw/);
 const full=build({...base,online_payment_type:"full",online_accommodation_amount:4000,online_entrance_amount:1600,online_discount_amount:400});
 assert.equal(full.amount,5600);assert.equal(full.paidAmountAfterCapture,4000);assert.equal(full.entranceAmountAfterCapture,1600);assert.equal(full.paymentStatusAfterCapture,"paid");assert.equal(full.remainingBalanceAfterCapture,0);assert.equal(full.shouldCheckInAfterCapture,false);
 for(const row of [{...base,online_payment_type:"full"},{...base,online_payment_type:"full",online_accommodation_amount:4000,online_entrance_amount:-1},{...base,online_payment_type:"downpayment",online_entrance_amount:1600},{...base,online_payment_type:"invalid"}])assert.throws(()=>build(row),{status:409});
});
function mount(r={id:4,reservation_status:"approved",is_checked_in:0,checked_in_at:null},failAudit=false,date="2026-12-20",transactions=[]){
 const calls=[];const c={beginTransaction:async()=>calls.push("begin"),commit:async()=>calls.push("commit"),rollback:async()=>calls.push("rollback"),release:()=>calls.push("release"),query:async(sql,args)=>{calls.push({sql,args});if(sql.startsWith("SELECT id,reservation_status"))return [[r]];if(sql.includes("FROM payment_transactions")){assert.match(sql,/FOR UPDATE/);return [transactions];}if(sql.startsWith("SELECT MIN"))return [[{first_date:date,incomplete:0,today:"2026-12-10"}]];if(sql.startsWith("SELECT id,fullname"))return [[{id:9,fullname:"Test Staff"}]];if(sql.startsWith("UPDATE"))return [{affectedRows:1}];if(sql.startsWith("INSERT")&&failAudit)throw Error("audit unavailable");return [[]];}};
 const exports={};new Function("require","exports",read("controllers/frontdesk/frontdeskCancellationController.js"))(name=>name.endsWith("reservationPaymentHold")?require("../utils/reservationPaymentHold"):({promise:()=>({getConnection:async()=>c})}),exports);const res={code:200,status(n){this.code=n;return this;},json(v){this.body=v;return this;}};
 return {handler:exports.cancelBeforeCheckIn,calls,res};
}
test("REV01 atomic cancellation saves authenticated staff identity and keeps payments unchanged",async()=>{
 const h=mount();await h.handler({params:{id:4},frontDeskUser:{id:9},body:{reason:"Emergency",staff_id:999}},h.res);assert.equal(h.res.code,200);const insert=h.calls.find(v=>v.sql?.startsWith("INSERT"));assert.deepEqual(insert.args,[4,9,"Test Staff","Emergency",null]);const update=h.calls.find(v=>v.sql?.startsWith("UPDATE"));assert.doesNotMatch(update.sql,/paid_amount|payment_status|remaining_balance/);assert.ok(h.calls.includes("commit"));
});
test("REV01 checked-in and past reservations are rejected; audit failure rolls back",async()=>{
 for(const [h,expected] of [[mount({reservation_status:"approved",is_checked_in:1}),409],[mount(undefined,false,"2026-12-09"),409],[mount(undefined,true),500]]){await h.handler({params:{id:4},frontDeskUser:{id:9},body:{reason:"Emergency"}},h.res);assert.equal(h.res.code,expected);assert.ok(h.calls.includes("rollback"));assert.ok(!h.calls.includes("commit"));}
});
test("REV01 unresolved online PayPal order blocks cancellation and leaves payments unchanged",async()=>{
 const h=mount({id:4,reservation_status:"approved",is_checked_in:0,booking_source:"online",payment_method:"paypal",payment_status:"pending",paid_amount:0},false,"2026-12-20",[{provider:"paypal",status:"pending",paypal_order_id:"PENDING-QA",paypal_order_status:"CREATED"}]);
 await h.handler({params:{id:4},frontDeskUser:{id:9},body:{reason:"Emergency"}},h.res);
 assert.equal(h.res.code,409);assert.ok(h.calls.includes("rollback"));assert.ok(!h.calls.includes("commit"));assert.ok(!h.calls.some(v=>/^(INSERT|UPDATE)/.test(v.sql||"")));
});
test("Checkout owns payment choice; reservation form does not dictate full intent",()=>{
 const html=read("../frontend/customerHTML/booking.html"),js=read("../frontend/customerJS/booking.js"),pay=read("../frontend/customerJS/booking-payment.js");
 assert.doesNotMatch(html,/name="onlinePaymentType"|Full Payment \(100%\)/);
 assert.doesNotMatch(js,/onlinePaymentType|fullPayment/);
 assert.match(pay,/payment_type: getOnlinePaymentType\(\)/);
});

test("REV01 centered role-themed dialogs and cancellation action before check-in",()=>{
 const css=read("../frontend/sharedCSS/frontdesk-cancellation-rev01.css"),js=read("../frontend/frontdeskJS/frontdeskGuests.js");
 assert.match(css,/dialog\.rev01-dialog\s*\{[^}]*position: fixed;[^}]*inset: 0;[^}]*margin: auto;/);
 for(const role of ["frontdesk","admin","ops"])assert.ok(css.includes('[data-'+role+'-theme="dark"]'));
 const row=js.match(/<div class="guest-actions">([\s\S]*?)<\/div>/);
 assert.ok(row);assert.match(row[1],/ArvicCancellation\?\.cancelButton\(booking\)[\s\S]*renderGuestAction\(/);
 assert.equal((js.match(/ArvicCancellation\?\.cancelButton\(booking\)/g)||[]).length,1);
});
