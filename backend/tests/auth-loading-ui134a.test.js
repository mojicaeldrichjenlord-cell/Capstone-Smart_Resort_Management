"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs"),path=require("node:path");
const read=p=>fs.readFileSync(path.join(__dirname,"../..",p),"utf8");
function mount(page){
  const nodes={}, requests=[], timers=[], intervals=[], storage=new Map();
  function node(id,value=""){return nodes[id]={id,value,disabled:false,textContent:id,style:{},attrs:{},listeners:{},classList:{add(){}},setAttribute(k,v){this.attrs[k]=v},removeAttribute(k){delete this.attrs[k]},addEventListener(k,fn){this.listeners[k]=fn},querySelector(){return nodes.submit}}}
  const form=node(page==="login"?"loginForm":"forgotPasswordForm");
  node("email","qa@example.invalid");node("password","GoodPass1!");node("rememberMe");node("togglePassword");node("passwordEyeIcon");node("loginMessage");node("submit");
  node("otp","123456");node("newPassword","NewPass1!");node("confirmPassword","NewPass1!");node("otpSection");node("sendOtpBtn");node("resendOtpBtn");node("resetPasswordBtn");node("forgotMessage");node("resendTimerText");
  form.elements=(page==="login"?["email","password","rememberMe","togglePassword","submit"]:["email","otp","newPassword","confirmPassword","sendOtpBtn","resendOtpBtn","resetPasswordBtn"]).map(id=>nodes[id]);
  const ctx={window:{location:{href:"",search:""},ArvicAccountSession:{async establish(){}}},document:{getElementById:id=>nodes[id]||null},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},API_BASE:"/api",AbortController,URLSearchParams,
    fetch:(url,options)=>new Promise((resolve,reject)=>{options.signal.addEventListener("abort",()=>reject(Error("aborted")));requests.push({url,body:JSON.parse(options.body),resolve})}),
    setTimeout(fn,ms){timers.push({fn,ms});return timers.length},clearTimeout(){},setInterval(fn){intervals.push(fn);return intervals.length},clearInterval(){},console:{error(){}}};
  vm.createContext(ctx);vm.runInContext(read("frontend/sharedJS/action-loading.js"),ctx);vm.runInContext(read("frontend/authJS/"+page+".js"),ctx);
  return {ctx,nodes,form,requests,timers,intervals,submit:()=>form.listeners.submit({preventDefault(){}}),reply:(i,ok,data)=>requests[i].resolve({ok,json:async()=>data})};
}
test("UI-134A login locks form, prevents duplicates and unlocks after failure",async()=>{
  const h=mount("login"),p=h.submit();assert.ok(h.form.elements.every(c=>c.disabled));assert.equal(h.nodes.submit.attrs["aria-busy"],"true");
  await h.submit();assert.equal(h.requests.length,1);h.reply(0,false,{message:"Invalid credentials"});await p;
  assert.ok(h.form.elements.every(c=>!c.disabled));assert.equal(h.nodes.submit.attrs["aria-busy"],undefined);
});
test("UI-134A successful login stays locked until role navigation",async()=>{
  const h=mount("login"),p=h.submit();h.reply(0,true,{user:{role:"customer"},customerToken:"cus1.abc.def"});await p;
  assert.ok(h.form.elements.every(c=>c.disabled));await h.submit();assert.equal(h.requests.length,1);
  h.timers.find(t=>t.ms===600).fn();assert.equal(h.ctx.window.location.href,"../customerHTML/index.html");
});
test("UI-134A login timeout unlocks controls",async()=>{
  const h=mount("login"),p=h.submit();h.timers.find(t=>t.ms===90000).fn();await p;
  assert.equal(h.nodes.submit.disabled,false);assert.match(h.nodes.loginMessage.textContent,/timed out/i);
});
test("UI-134A forgot password send/reset cannot overlap and cooldown cannot unlock a pending reset",async()=>{
  const h=mount("forgot-password"),p=h.ctx.sendOtpToEmail();assert.ok(h.form.elements.every(c=>c.disabled));
  await h.submit();await h.ctx.sendOtpToEmail();assert.equal(h.requests.length,1);
  h.reply(0,true,{});await p;assert.equal(h.nodes.resendOtpBtn.disabled,true);assert.equal(h.nodes.otp.disabled,false);
  await h.ctx.sendOtpToEmail("resend");assert.equal(h.requests.length,1);
  const reset=h.submit();for(let i=0;i<60;i++)h.intervals[0]();assert.equal(h.nodes.resendOtpBtn.disabled,true);
  h.reply(1,false,{message:"Wrong code"});await reset;assert.equal(h.nodes.resendOtpBtn.disabled,false);assert.equal(h.nodes.resetPasswordBtn.disabled,false);
  const resend=h.ctx.sendOtpToEmail("resend");assert.equal(h.nodes.resendOtpBtn.textContent,"Resending...");h.reply(2,true,{});await resend;assert.equal(h.nodes.resendOtpBtn.disabled,true);
});
test("UI-134A password reset stays locked through successful redirect",async()=>{
  const h=mount("forgot-password"),p=h.submit();h.reply(0,true,{});await p;
  assert.ok(h.form.elements.every(c=>c.disabled));await h.submit();assert.equal(h.requests.length,1);
  h.timers.find(t=>t.ms===1200).fn();assert.equal(h.ctx.window.location.href,"login.html");
});
test("UI-134A both auth pages load shared spinner and helper before page script",()=>{
  for(const page of ["login","forgot-password"]){const html=read("frontend/authHTML/"+page+".html");assert.match(html,/sharedCSS\/action-loading\.css/);assert.ok(html.indexOf("sharedJS/action-loading.js")<html.indexOf("authJS/"+page+".js"));}
  assert.match(read("frontend/sharedCSS/action-loading.css"),/prefers-reduced-motion/);
});
