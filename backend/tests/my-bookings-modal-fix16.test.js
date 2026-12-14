"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs"),path=require("node:path");
const read=p=>fs.readFileSync(path.join(__dirname,"../../frontend",p),"utf8");
const js=read("customerJS/my-bookings.js"),html=read("customerHTML/my-bookings.html"),css=read("customerCSS/my-bookings-compact-fix16.css");
const base={id:12,booking_source:"online",payment_method:"paypal",status:"pending",payment_status:"pending",paid_amount:0,remaining_balance:8000,accommodation_total:8000,required_downpayment:4000,room_name:"Family Room B",reservation_code:"TEST-12",can_cancel:true,cancelDeadline:Date.now()+3600000,refund_display_status:"requires_review",refundable_amount:null};
function harness(){
 const elements={};
 function el(){return {textContent:"",innerHTML:"",disabled:false,hidden:false,checked:false,attrs:{},handlers:{},addEventListener(k,f){this.handlers[k]=f},focus(){},setAttribute(k,v){this.attrs[k]=v},removeAttribute(k){delete this.attrs[k]}}}
 const dialog=el();dialog.dataset={};dialog.open=false;dialog.showModal=function(){this.open=true};dialog.close=function(){this.open=false;this.handlers.close?.()};dialog.querySelector=k=>elements[k]??(elements[k]=el());
 let requests=0;const ctx={document:{addEventListener(){},getElementById:id=>id==="customerBookingActionDialog"?dialog:null},window:{location:{href:""}},sessionStorage:{getItem:()=>"signed"},API_BASE:"/api",showToast(){},fetch:async()=>{requests++;return {ok:true,json:async()=>({success:true,state:"pending",message:"Still pending"})}},console,setTimeout,clearTimeout};
 vm.createContext(ctx);vm.runInContext(js,ctx);ctx.record=base;vm.runInContext("cancellationBookingRecords.set(record.id,record);setupBookingActionDialog()",ctx);
 return {ctx,dialog,elements,get requests(){return requests}};
}
test("FIX-16 cards keep approved actions and verified states without synthesizing payment success",()=>{
 const {ctx}=harness();
 const pending=ctx.renderBookingCard(base);
 assert.match(pending,/mb-btn mb-red[^>]+>Cancel Reservation/);assert.match(pending,/mb-btn mb-green mb-continue[^>]+>Continue Payment/);assert.doesNotMatch(pending,/Check Payment Status/);
 assert.match(pending,/Pending verification/);assert.match(pending,/Requires review/);assert.doesNotMatch(pending,/Do not pay twice/);
 const confirmed=ctx.renderBookingCard({...base,status:"approved",payment_status:"partially_paid",paid_amount:4000,remaining_balance:4000,refund_display_status:null,refundable_amount:4000});
 assert.match(confirmed,/Reservation Confirmed/);assert.match(confirmed,/Partially Paid/);assert.doesNotMatch(confirmed,/Continue Payment|Check Payment Status/);assert.match(confirmed,/Recorded Paid Amount/);assert.match(confirmed,/Remaining Balance/);
 assert.doesNotMatch(ctx.renderBookingCard({...base,status:"cancelled",can_cancel:false}),/Cancel Reservation|Continue Payment|Check Payment Status/);
});
test("FIX-16 action dialogs do not make requests until explicit confirmation; payment recovery uses same reservation",async()=>{
 const h=harness(),{ctx,dialog,elements}=h;
 ctx.openBookingAction("continue",12);assert.equal(dialog.open,true);assert.equal(h.requests,0);assert.equal(elements["[data-mb-confirm]"].disabled,true);
 assert.match(elements["[data-mb-content]"].innerHTML,/Do not pay twice/);
 await elements["[data-mb-confirm]"].handlers.click();assert.equal(ctx.window.location.href,"");
 dialog.querySelector("[data-mb-ack]").checked=true;
 await elements["[data-mb-confirm]"].handlers.click();assert.equal(ctx.window.location.href,"resume-payment.html?id=12");assert.equal(h.requests,0);
 dialog.close();ctx.openBookingAction("continue",12);assert.equal(h.requests,0);
 assert.equal(elements["[data-mb-secondary]"].textContent,"Check Payment First");assert.equal(elements["[data-mb-secondary]"].hidden,false);
 elements["[data-mb-secondary]"].handlers.click();assert.equal(dialog.dataset.action,"check");assert.equal(h.requests,0);assert.equal(elements["[data-mb-secondary]"].textContent,"Back to Payment");
 elements["[data-mb-secondary]"].handlers.click();assert.equal(dialog.dataset.action,"continue");assert.equal(h.requests,0);assert.equal(elements["[data-mb-confirm]"].disabled,true);
 elements["[data-mb-secondary]"].handlers.click();assert.equal(dialog.dataset.action,"check");
 await elements["[data-mb-confirm]"].handlers.click();assert.equal(h.requests,1);assert.match(elements["[data-mb-feedback]"].textContent,/Still pending/);
 dialog.close();ctx.openBookingAction("receipt",12);assert.match(elements["[data-mb-content]"].innerHTML,/Refund status: Requires review/);
 await elements["[data-mb-confirm]"].handlers.click();assert.equal(ctx.window.location.href,"booking-receipt.html?id=12");assert.equal(h.requests,1);
});
test("FIX-16 retains existing cancellation safeguards and scoped responsive styles",()=>{
 assert.match(js,/booking\.refundable_amount==null\|\|Boolean\(ack\)/);assert.match(js,/Date\.now\(\) >= Number\(source\.dataset\.cancelUntil\)/);
 assert.match(html,/data-mb-cancel-ack/);assert.match(html,/Refunds are not processed automatically/);assert.match(html,/id="customerBookingActionDialog"/);
 assert.match(css,/\.mb-btn\.mb-red\{background:#b91c1c/);assert.match(css,/\.mb-btn\.mb-orange\{background:#c2410c/);
 assert.match(css,/\.mb-actions \.mb-continue[^\n]+grid-column:1\/-1/);assert.match(css,/align-items:start/);assert.match(css,/min-height:44px/);
});
