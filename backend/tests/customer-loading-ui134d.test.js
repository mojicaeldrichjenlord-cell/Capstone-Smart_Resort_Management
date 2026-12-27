"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs"),path=require("node:path");
const read=p=>fs.readFileSync(path.join(__dirname,"../../frontend",p),"utf8");
function el(value=""){return {value,disabled:false,textContent:"",attrs:{},setAttribute(k,v){this.attrs[k]=v;},removeAttribute(k){delete this.attrs[k];},classList:{add(){}},addEventListener(e,f){this[e]=f;},focus(){}};}
function profileHarness(){
 const fields={currentPassword:el("oldpassword"),newPassword:el("newpassword"),confirmNewPassword:el("newpassword"),changePasswordToggle:el(),logoutBtn:el()};
 const button=el(),visibility=el();visibility.disabled=true;
 const form=el();form.hidden=false;form.elements=[fields.currentPassword,fields.newPassword,fields.confirmNewPassword,button,visibility];
 form.querySelector=()=>button;form.querySelectorAll=()=>[];form.reset=()=>{for(const x of form.elements)x.value="";};fields.changePasswordForm=form;
 let requests=0,resolve;
 const messages=[];
 const ctx={window:{},document:{addEventListener(){},getElementById:id=>fields[id]},sessionStorage:{getItem:()=>"signed"},API_BASE:"/api",AbortController,setTimeout,clearTimeout,console:{error(){}},fetch(){requests++;return new Promise(r=>{resolve=r;});}};
 vm.createContext(ctx);vm.runInContext(read("sharedJS/action-loading.js"),ctx);vm.runInContext(read("customerJS/profile.js"),ctx);
 ctx.showMessage=(...args)=>messages.push(args);ctx.setupPasswordForm(4);
 return {fields,button,form,visibility,messages,get requests(){return requests;},resolve:(ok)=>resolve({ok,json:async()=>({message:ok?"Saved":"Wrong password"})})};
}
test("UI-134D profile locks all fields, toggles and logout; duplicate submit is ignored; failure unlocks",async()=>{
 const h=profileHarness();const first=h.form.submit({preventDefault(){}});
 assert.equal(h.requests,1);assert.equal(h.form.attrs["aria-busy"],"true");assert.equal(h.button.attrs["aria-busy"],"true");
 assert.ok(h.form.elements.every(x=>x.disabled));assert.equal(h.fields.changePasswordToggle.disabled,true);assert.equal(h.fields.logoutBtn.disabled,true);
 await h.form.submit({preventDefault(){}});assert.equal(h.requests,1);
 h.resolve(false);await first;assert.equal(h.form.hidden,false);assert.equal(h.fields.currentPassword.disabled,false);assert.equal(h.visibility.disabled,true);assert.equal(h.fields.logoutBtn.disabled,false);assert.equal(h.form.attrs["aria-busy"],undefined);
 const retry=h.form.submit({preventDefault(){}});h.resolve(true);await retry;assert.equal(h.form.hidden,true);assert.equal(h.fields.currentPassword.value,"");assert.equal(h.fields.changePasswordToggle.disabled,false);
});
test("UI-134D read-only catalog, bookings, receipt and map use explicit busy states and cleanup",()=>{
 for(const [file,flag] of [["rooms","catalogLoading"],["my-bookings","bookingsLoading"],["booking-receipt","receiptLoading"],["resort-map","customerMapLoading"]]){
  const js=read("customerJS/"+file+".js");assert.match(js,new RegExp(flag+"=true"));assert.match(js,new RegExp(flag+"=false"));assert.match(js,/ArvicLoading.requestJson/);assert.match(js,/removeAttribute\("aria-busy"\)/);assert.doesNotThrow(()=>new vm.Script(js));
 }
 const map=read("customerJS/resort-map.js");assert.match(map,/if\(customerMapLoading\)return/);assert.match(map,/mapMarkers=\[\]/);
});
test("UI-134D checkout locks optional note and consent with the existing payment state; no new payment retries",()=>{
 const js=read("customerJS/booking-payment.js"),html=read("customerHTML/booking-payment.html");
 assert.match(js,/note.disabled=isSubmittingReservation \|\| checkoutInitializing/);assert.match(js,/terms.disabled = isSubmittingReservation \|\| checkoutInitializing/);
 assert.match(html,/id="paymentReminderNote" disabled/);assert.match(html,/id="bookingTermsAccepted" autocomplete="off" disabled/);
 assert.match(js,/if \(isSubmittingReservation \|\| !bookingTermsAccepted\(\)\)/);
 assert.match(js,/await capturePayPalOrderForCheckout/);assert.doesNotThrow(()=>new vm.Script(js));
});
test("UI-134D all changed pages load spinner and helper before page script",()=>{
 for(const name of ["profile","rooms","accommodation-details","my-bookings","booking-receipt","resort-map","booking-payment"]){
  const html=read("customerHTML/"+name+".html");assert.match(html,/action-loading.css/);assert.ok(html.indexOf("action-loading.js")<html.indexOf("customerJS/"+(name==="accommodation-details"?"rooms":name)+".js"));const versions={"booking-payment":"20261227-free-entrance","my-bookings":"20261219-payment-review","booking-receipt":"20261222-rev03","resort-map":"20261130-ui134d-qa149b"};const script=name==="accommodation-details"?"rooms":name;assert.ok(html.includes("customerJS/"+script+".js?v="+(versions[name]||"20261130-ui134d")+"\""),name);
 }
});
