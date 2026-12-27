"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs"),path=require("node:path");
const read=p=>fs.readFileSync(path.join(__dirname,"../../frontend",p),"utf8");
function el(text=""){return {textContent:text,disabled:false,inert:false,attrs:{},classList:{add(){}},getAttribute(k){return this.attrs[k]??null},setAttribute(k,v){this.attrs[k]=v},removeAttribute(k){delete this.attrs[k]}};}
test("UI-134G loading guard prevents duplicate refresh, preserves disabled controls and unlocks",()=>{
 const button=el("Refresh"),field=el(),blocked=el(),status=el(),region=el();blocked.disabled=true;
 const c={window:{}};vm.runInNewContext(read("sharedJS/manager-loading-ui134g.js"),c);
 const a=c.window.ArvicManagerLoading,r=a.begin("refresh",{button,status,region,controls:[field,blocked],label:"Refreshing..."});
 assert.equal(a.begin("refresh"),null);assert.equal(button.textContent,"Refreshing...");assert.equal(status.attrs["aria-busy"],"true");assert.ok(field.disabled&&region.inert);
 r();r();assert.equal(button.textContent,"Refresh");assert.equal(field.disabled,false);assert.equal(blocked.disabled,true);assert.equal(region.inert,false);assert.equal(status.attrs["aria-busy"],undefined);
});
test("UI-134G all five Manager pages preserve scoped requests and load shared spinner before script",()=>{
 for(const n of ["managerDashboard","managerReservations","managerAccommodations","managerReports","managerHousekeeping"]){const h=read("managerHTML/"+n+".html"),s=read("managerJS/"+n+".js");assert.match(h,/action-loading.css/);assert.ok(h.indexOf('src="../sharedJS/manager-loading-ui134g.js')<h.indexOf('src="../managerJS/'+n+".js"));assert.match(s,/managerToken/);assert.match(s,/ArvicManagerLoading.begin/);assert.doesNotThrow(()=>new vm.Script(s));}
});
test("UI-134G inventory edit and housekeeping proof cannot be dismissed during writes; migration-blocked controls remain restricted",()=>{
 const i=read("managerJS/managerAccommodations.js"),h=read("managerJS/managerHousekeeping.js");
 assert.match(i,/if\(saving\)event.preventDefault/);assert.match(i,/controls:\[\.\.\.Array.from\(form.elements\)/);
 assert.match(h,/if\(busy&&force!==true\)return/);assert.match(h,/closeProof\(true\)/);assert.match(h,/returnButton\.disabled=proofSetupRequired\|\|!ownerAvailable/);
 assert.doesNotMatch(h,/control.disabled = next/);assert.match(h,/proofMessage.removeAttribute\("aria-busy"\)/);
});
