"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs"),path=require("node:path");
const read=p=>fs.readFileSync(path.join(__dirname,"../../frontend",p),"utf8");
function el(text=""){return {textContent:text,disabled:false,inert:false,attrs:{},classList:{add(){}},getAttribute(k){return this.attrs[k]??null},setAttribute(k,v){this.attrs[k]=v},removeAttribute(k){delete this.attrs[k]}};}
test("UI-134H simultaneous schedule and task reads keep the shared date locked until both finish",()=>{
 const date=el(),a=el("Schedule"),b=el("Tasks"),restricted=el();restricted.disabled=true;
 const c={window:{}};vm.runInNewContext(read("sharedJS/housekeeping-loading-ui134h.js"),c);
 const l=c.window.ArvicHKLoading,first=l.begin("schedule",{button:a,controls:[date]}),second=l.begin("tasks",{button:b,controls:[date,restricted]});
 assert.equal(l.begin("tasks"),null);assert.ok(date.disabled&&a.disabled&&b.disabled);
 first();assert.equal(date.disabled,true);assert.equal(a.disabled,false);second();assert.equal(date.disabled,false);assert.equal(b.disabled,false);assert.equal(restricted.disabled,true);second();
});
test("UI-134H task upload and state transitions show action-specific loading and release before refreshing",()=>{
 const s=read("housekeepingJS/housekeepingTasks.js");assert.match(s,/setBusy\(true,uploadBtn,"Preparing Photo...",note\)/);
 assert.match(s,/uploadBtn.textContent="Uploading Proof..."/);assert.match(s,/prepareProofImage\(file\)/);
 assert.match(s,/endpoint==="start"\?"Starting Cleaning...":"Marking Cleaned..."/);
 assert.match(s,/finally\s*\{\s*setBusy\(false\);\s*await refresh\(feedback\)/);
 assert.match(s,/task\.status === "in_progress" && task\.has_proof/);assert.match(s,/housekeepingToken/);
 assert.doesNotMatch(s,/control.disabled = next/);
});
test("UI-134H schedule and tasks load shared spinner before scripts and preserve role boundary",()=>{
 const h=read("housekeepingHTML/housekeepingDashboard.html"),a=read("housekeepingJS/housekeepingDashboard.js"),b=read("housekeepingJS/housekeepingTasks.js");
 assert.match(h,/action-loading.css/);assert.ok(h.indexOf('src="../sharedJS/housekeeping-loading-ui134h.js')<h.indexOf('src="../housekeepingJS/housekeepingDashboard.js'));
 assert.match(a,/ArvicHKLoading.begin\("schedule"/);assert.match(a,/finally\s*\{\s*loading = false;\s*release\(\)/);
 for(const s of [a,b])assert.doesNotThrow(()=>new vm.Script(s));
});
