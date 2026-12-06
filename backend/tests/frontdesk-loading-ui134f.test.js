"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs"),path=require("node:path");
const read=p=>fs.readFileSync(path.join(__dirname,"../../frontend",p),"utf8").replace(/\r\n/g, "\n");
function element(text=""){return {textContent:text,disabled:false,attrs:{},getAttribute(k){return this.attrs[k]??null},setAttribute(k,v){this.attrs[k]=v},removeAttribute(k){delete this.attrs[k]}}}
test("UI-134F shared loading guard prevents duplicate actions and preserves existing disabled controls",()=>{
 const button=element("Submit"),note=element(),disabled=element();disabled.disabled=true;
 const ctx={window:{},document:{getElementById:()=>null}};vm.runInNewContext(read("sharedJS/frontdesk-action-loading-ui134f.js"),ctx);
 const a=ctx.window.ArvicFDLoading,release=a.begin("payment",button,"Submitting...",[note,disabled]);
 assert.equal(a.begin("payment"),null);assert.ok(button.disabled&&note.disabled);assert.equal(button.attrs["aria-busy"],"true");
 release();release();assert.equal(note.disabled,false);assert.equal(disabled.disabled,true);assert.equal(button.textContent,"Submit");assert.equal(button.attrs["aria-busy"],undefined);
});
test("UI-134F manual payment and precheck lock fields before requests without introducing payment retry",()=>{
 const a=read("adminJS/admin-walkin.js"),b=read("adminJS/admin-walkin-payment.js");
 assert.match(a,/begin\("manual-availability"[\s\S]*?walkInForm/);assert.match(a,/manualPaymentChecking = false;\s*release\(\)/);
 assert.match(b,/begin\("manual-payment"[\s\S]*?paymentNote/);assert.match(b,/if \(isSubmittingManualReservation\)/);assert.match(b,/release\(\);/);assert.match(b,/redirectAfterSuccessfulManualReservation\(data\)/);
});
test("UI-134F guest adjustment locks before rate recheck and modal success can still close",()=>{
 const s=read("frontdeskJS/frontdeskGuests.js");assert.match(s,/begin\("guest-adjustment"[\s\S]*?await saveGuestAdjustmentRequest\(\)/);
 assert.match(s,/closeGuestAdjustmentModal\(true\)/);assert.match(s,/closeEntranceAdjustmentModal\(true\)/);assert.match(s,/finally \{release\(\);\}/);
});
test("UI-134F six pages load scoped spinner assets before changed scripts",()=>{
 for(const [p,names] of Object.entries({"frontdeskHTML/frontdeskReservations.html":["frontdeskReservations"],"frontdeskHTML/frontdeskPayments.html":["frontdeskPayments"],"frontdeskHTML/frontdeskGuests.html":["frontdeskGuests"],"frontdeskHTML/frontdesk-booking-receipt.html":["frontdesk-booking-receipt"],"adminHTML/admin-walkin.html":["admin-walkin"],"adminHTML/admin-walkin-payment.html":["admin-walkin-payment"]})){const h=read(p);assert.match(h,/action-loading.css/);for(const n of names){assert.ok(h.indexOf("frontdesk-action-loading-ui134f.js")<h.indexOf(n+".js"));assert.doesNotThrow(()=>new vm.Script(read((p.startsWith("admin")?"adminJS/":"frontdeskJS/")+n+".js")));}}
});

test("UI-134F charge and extra-bed modules prevent modal dismissal while an operation runs",()=>{
 for(const [n,guard] of [["frontdeskAdditionalCharges","isSaving||isLoading||isDeleting"],["frontdeskExtraBed","isSaving||isCollecting||isLoadingSummary"],["frontdeskUnpaidCharges","isLoading||isCollecting"]]){
  const s=read("frontdeskJS/"+n+".js");assert.ok(s.includes("function closeModal() {\n    if("+guard+")return;"));assert.match(s,/aria-busy/);assert.doesNotThrow(()=>new vm.Script(s));
 }
 assert.match(read("frontdeskJS/frontdeskExtraBed.js"),/finally \{isLoadingSummary=false;updateButtons\(\);\}/);
});
