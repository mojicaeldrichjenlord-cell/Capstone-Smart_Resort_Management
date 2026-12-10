"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const read=p=>fs.readFileSync(path.resolve(__dirname,"..",p),"utf8");
const paypal=read("controllers/shared/paypalPaymentController.js");
const plan=new Function("reservation",paypal.slice(paypal.indexOf("function calculateRequiredDownpayment("),paypal.indexOf("function buildPayPalPaymentPlan("))+paypal.slice(paypal.indexOf("function buildPayPalPaymentPlan("),paypal.indexOf('  if (bookingSource === "manual")'))+"}\nreturn buildPayPalPaymentPlan(reservation);");
const prefix="Entrance Type: Pool & Beach | Free Entrance Included: 0 pax | Chargeable Entrance Guests: 8 | Discount reminder: Senior/PWD/Kids discount will be verified at the front desk. | Online Payment Method: PayPal | ";
const build=new Function("reservation","const toMoney=n=>Math.round(Number(n)*100)/100;const normalizeStatus=v=>String(v||'').toLowerCase();"+paypal.slice(paypal.indexOf("function calculateRequiredDownpayment("),paypal.indexOf("function buildPayPalPaymentPlan("))+paypal.slice(paypal.indexOf("function buildPayPalPaymentPlan("),paypal.indexOf('  if (bookingSource === "manual")'))+"}\nreturn buildPayPalPaymentPlan(reservation);");
test("REV02 server calculates half or full from saved intent, excluding entrance",()=>{
 const base={booking_source:"online",accommodation_total:4000,estimated_entrance_fee:2000,reservation_code:"TEST"};
 for(const [note,amount,status,balance] of [[prefix+"Online Payment Intent: full | Customer Note: test",4000,"paid",0],[prefix+"Online Payment Intent: downpayment | Customer Note: Online Payment Intent: full | ",2000,"partially_paid",2000],[prefix+"Customer Note: "+prefix+"Online Payment Intent: full | ",2000,"partially_paid",2000],["legacy reservation",2000,"partially_paid",2000]]){const p=build({...base,note});assert.equal(p.amount,amount);assert.equal(p.paymentStatusAfterCapture,status);assert.equal(p.remainingBalanceAfterCapture,balance);assert.equal(p.shouldCheckInAfterCapture,false);}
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
test("REV02 UI restores draft and highlights both light and dark mode",()=>{
 const html=read("../frontend/customerHTML/booking.html"),js=read("../frontend/customerJS/booking.js"),css=read("../frontend/customerCSS/booking-layout-ui149f.css");assert.match(html,/name="onlinePaymentType" value="downpayment" checked/);assert.match(html,/name="onlinePaymentType" value="full"/);assert.match(js,/draft.payment_type === "full"/);assert.match(js,/remainingBalance \+ estimatedEntranceFee/);assert.match(css,/html\[data-customer-theme="dark"\].*rev02-entrance/);
});
