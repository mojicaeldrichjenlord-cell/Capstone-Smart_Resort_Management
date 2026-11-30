"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs"),path=require("node:path");
const read=p=>fs.readFileSync(path.join(__dirname,"../../frontend",p),"utf8");
function el(text=""){return {disabled:false,inert:false,hidden:false,textContent:text,attrs:{},getAttribute(k){return this.attrs[k]??null;},setAttribute(k,v){this.attrs[k]=v;},removeAttribute(k){delete this.attrs[k];},classList:{add(){}},addEventListener(k,f){this[k]=f;},focus(){}};}
function boot(nodes={}){const context={window:{},document:{getElementById:id=>nodes[id]||null,addEventListener(){}},console:{error(){}}};vm.createContext(context);vm.runInContext(read("sharedJS/admin-action-loading-ui134e.js"),context);return context;}
test("UI-134E scoped lock preserves prior disabled states, blocks duplicates and releases after nested refresh",()=>{
 const button=el("Save"),field=el(),already=el(),region=el(),status=el(),form=el();already.disabled=true;status.hidden=true;form.elements=[button,field,already];
 const c=boot(),a=c.window.ArvicAdminLoading;
 const release=a.begin("write",{forms:[form],button,regions:[region],status,label:"Saving..."});
 assert.equal(a.begin("write"),null);assert.equal(button.textContent,"Saving...");assert.equal(button.attrs["aria-busy"],"true");assert.equal(field.disabled,true);assert.equal(region.inert,true);assert.equal(status.hidden,false);
 const nested=a.begin("read",{controls:[field],regions:[region]});nested();assert.equal(field.disabled,true);assert.equal(region.inert,true);
 release();release();assert.equal(field.disabled,false);assert.equal(already.disabled,true);assert.equal(button.textContent,"Save");assert.equal(region.inert,false);assert.equal(status.hidden,true);assert.equal(button.attrs["aria-busy"],undefined);
});
test("UI-134E actual Admin password handler locks entire form, recovers on error and collapses after success",async()=>{
 const nodes={currentPassword:el(),newPassword:el(),confirmNewPassword:el(),changePasswordToggle:el()};
 nodes.currentPassword.value="oldpassword";nodes.newPassword.value=nodes.confirmNewPassword.value="newpassword";
 const button=el("Change Password"),form=el();form.elements=[nodes.currentPassword,nodes.newPassword,nodes.confirmNewPassword,button];form.querySelector=()=>button;form.querySelectorAll=()=>[];form.reset=()=>{for(const f of form.elements)f.value="";};nodes.changePasswordForm=form;
 const c=boot(nodes);let calls=0,resolve;c.API_BASE="/api";c.sessionStorage={getItem:()=>"token"};c.fetch=()=>{calls++;return new Promise(r=>resolve=r);};c.showToast=()=>{};
 vm.runInContext(read("adminJS/admin-profile.js"),c);c.setupPasswordForm(1);
 const pending=form.submit({preventDefault(){}});assert.equal(calls,1);assert.ok(form.elements.every(x=>x.disabled));assert.equal(nodes.changePasswordToggle.disabled,true);
 await form.submit({preventDefault(){}});assert.equal(calls,1);
 resolve({ok:false,json:async()=>({message:"Wrong password"})});await pending;assert.equal(form.hidden,false);assert.ok(form.elements.every(x=>!x.disabled));
 const retry=form.submit({preventDefault(){}});resolve({ok:true,json:async()=>({message:"Saved"})});await retry;assert.equal(form.hidden,true);assert.equal(nodes.currentPassword.value,"");
});
test("UI-134E report controls guard changing filter/print while requests run and retain paid-charge inputs",()=>{
 const js=read("adminJS/admin-reports.js");assert.match(js,/isBusy\("report-read"\)/);assert.match(js,/begin\("report-read"/);assert.match(js,/printReportBtn/);assert.match(js,/paidChargesLoaded/);assert.match(js,/finally \{release\(\);\}/);
});
test("UI-134E map save and image publishing share mutual exclusion, retain marker percentages and reload partial writes",()=>{
 const js=read("adminJS/admin-map-editor.js"),image=read("adminJS/admin-map-layout-ui144.js");assert.match(js,/if\(markerEditorLocked\(\)\)return/);assert.match(js,/markerSaving=true/);assert.match(js,/markerDataReady=await loadMarkersFromDB\(\)/);assert.match(js,/markerSaving=false;button.textContent/);assert.match(image,/busy\|\|markerSaving/);assert.match(image,/mapImageChanging=true/);assert.match(image,/mapImageChanging=false/);assert.match(js,/getPercentPosition\(event, container\)/);
});
test("UI-134E all seven active Admin pages use scoped loading helper and valid scripts",()=>{
 for(const n of ["admin","admin-rooms","admin-staff","admin-profile","admin-reports","admin-map-editor","admin-booking-receipt"]){
  const h=read("adminHTML/"+n+".html"),js=read("adminJS/"+n+".js");
  assert.match(h,/action-loading.css/);assert.ok(h.indexOf("admin-action-loading-ui134e.js")<h.indexOf("adminJS/"+n+".js"));assert.match(h,/20261130-ui134e/);assert.doesNotThrow(()=>new vm.Script(js));
 }
 assert.doesNotThrow(()=>new vm.Script(read("adminJS/admin-map-layout-ui144.js")));
});
