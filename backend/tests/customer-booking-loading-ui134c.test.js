"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs"),path=require("node:path");
const read=p=>fs.readFileSync(path.join(__dirname,"../..",p),"utf8");
const js=read("frontend/customerJS/booking.js"),pay=read("frontend/customerJS/booking-payment.js"),css=read("frontend/sharedCSS/action-loading.css");
test("UI-134C loading statuses cover catalog, slots, selected schedule and final check",()=>{
  const html=read("frontend/customerHTML/booking.html");
  assert.match(html,/id="bookingCatalogLoading"[^>]*aria-busy="true"/);
  assert.match(js,/loading.hidden = true; loading.removeAttribute/);
  assert.match(css,/\.booking-slot-status\[data-state="checking"\]/);
  assert.match(css,/\.booking-availability-note\[data-state="checking"\]/);
  assert.match(css,/\.booking-availability-summary\[data-state="checking"\]/);
  assert.match(js,/ArvicLoading.begin\(bookingForm,[^\n]+"Checking availability/);
  assert.match(js,/if \(!schedulesAvailable\) \{ release\(\); return; \}/);
  assert.match(js,/if \(event.persisted\) release\(\)/);
});
function mountRequest(){
  const start=js.indexOf("async function requestCustomerItemAvailability"),end=js.indexOf("// Stage Booking-16:",start);
  const timers=[],requests=[];
  const ctx={AbortController,API_BASE:"/api",setTimeout(fn,ms){timers.push({fn,ms});return timers.length},clearTimeout(){},fetch(url,options){return new Promise((resolve,reject)=>{options.signal.addEventListener("abort",()=>reject(Error("aborted")));requests.push({url,options,resolve})})}};
  vm.createContext(ctx);vm.runInContext(js.slice(start,end),ctx);
  return {ctx,timers,requests};
}
test("UI-134C read-only availability timeout aborts request instead of hanging",async()=>{
  const h=mountRequest();const p=h.ctx.requestCustomerItemAvailability({accommodation_id:1});
  assert.equal(h.timers[0].ms,45000);h.timers[0].fn();await assert.rejects(p,/aborted/);
});
test("UI-134C changing selection aborts stale availability request; new request can succeed",async()=>{
  const h=mountRequest(),parent=new AbortController();
  const p=h.ctx.requestCustomerItemAvailability({accommodation_id:1},parent.signal);parent.abort();await assert.rejects(p,/aborted/);
  const next=h.ctx.requestCustomerItemAvailability({accommodation_id:2});h.requests[1].resolve({ok:true,json:async()=>({available:true,message:"Available"})});
  assert.equal((await next).available,true);
});
test("UI-134C PayPal active statuses spin and terminal statuses clear without changing capture logic",()=>{
  const html=read("frontend/customerHTML/booking-payment.html");
  assert.match(html,/id="paypalSdkStatus"[^>]*aria-busy="true"/);
  const start=pay.indexOf("function setPayPalStatus"),end=pay.indexOf("function updatePaymentMethodUI",start);
  const status={style:{},attrs:{},setAttribute(k,v){this.attrs[k]=v}};
  const ctx={document:{getElementById:()=>status}};vm.createContext(ctx);vm.runInContext(pay.slice(start,end),ctx);
  ctx.setPayPalStatus("Capturing","info",true);assert.equal(status.attrs["aria-busy"],"true");
  ctx.setPayPalStatus("Cancelled","info");assert.equal(status.attrs["aria-busy"],"false");
  ctx.setPayPalStatus("Error","error");assert.equal(status.attrs["aria-busy"],"false");
  assert.match(pay,/setPayPalStatus\("PayPal approved\. Capturing your downpayment\.\.\.", "info", true\)/);
  assert.match(pay,/getSignedCheckoutAuthorization\(\)/);
});
