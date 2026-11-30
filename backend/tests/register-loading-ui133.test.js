"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const read = p => fs.readFileSync(path.join(__dirname, "../..", p), "utf8");
const source = read("frontend/authJS/register.js");
function mount() {
  const nodes = {};
  function node(id, value = "") {
    return nodes[id] = { id, value, disabled: false, hidden: false, type: "text",
      textContent: id, style: {}, attrs: {}, classList: { add() {} },
      setAttribute(k,v) { this.attrs[k]=v; }, removeAttribute(k) { delete this.attrs[k]; }, focus() {} };
  }
  const fields = Object.entries({firstName:"Juan",middleName:"",lastName:"Cruz",email:"guest@example.invalid",phone:"09123456789",password:"GoodPass1!",confirmPassword:"GoodPass1!"}).map(([id,value])=>node(id,value));
  const consent=node("accountTermsAccepted");consent.checked=true;fields.push(consent);
  const submit=node("registerSubmitBtn"), toggle=node("passwordToggle"), extra=node("extraControl");
  extra.disabled=true;
  node("registerForm").elements=[...fields,submit,toggle,extra];
  const otp=node("registerOtp","123456"), verify=node("verifyOtpBtn"), resend=node("resendOtpBtn");
  node("registerOtpForm").elements=[otp,verify,resend];
  for (const id of ["registerHeading","registerSubtext","registerShowcase","registerContainer","registerOtpBox","otpEmailText","registerMessage"]) node(id);
  nodes.registerOtpBox.hidden=true;
  const storage=new Map([["pendingVerificationEmail","guest@example.invalid"]]);
  const store={getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
  const requests=[];
  const timers=[];
  const ctx={ document:{getElementById:id=>nodes[id]||null,addEventListener(){}},
    window:{GuestNameValidation:{hasValidNameParts:()=>true},scrollTo(){},location:{}},
    localStorage:store,sessionStorage:store,API_BASE:"/api",AbortController,
    fetch:(url,options)=>new Promise((resolve,reject)=>{
      options.signal?.addEventListener("abort",()=>reject(new Error("aborted")));
      requests.push({url,body:JSON.parse(options.body),resolve,reject});
    }),
    setTimeout(fn,ms){timers.push({fn,ms,cleared:false});return timers.length;},
    clearTimeout(id){timers[id-1].cleared=true;},setInterval:()=>1,clearInterval(){},
    console:{error(){}}};
  vm.createContext(ctx); vm.runInContext(source,ctx);
  const finish=(i,ok,data={})=>requests[i].resolve({ok,json:async()=>data});
  return {ctx,nodes,fields,requests,timers,finish};
}
const event={preventDefault(){}};
test("UI-132 public landing has Login only; registration is accessible from Login",()=>{
  const login=read("frontend/authHTML/login.html");
  assert.match(login,/<button type="submit" class="auth-submit">Login<\/button>/);
  assert.equal((login.match(/href="register\.html"/g)||[]).length,1);
  assert.doesNotMatch(login,/<button[^>]*>\s*Register/i);
  const landing=read("frontend/customerHTML/landing.html");
  assert.match(landing, /class="nav-login">Login<\/a>/);
  assert.doesNotMatch(landing, /href="[^"]*register\.html"|class="nav-register"/i);
  assert.match(landing, /class="btn-main">Login<\/a>/);
});
test("UI-133 registration locks every form control, preserves captured values and restores on failure",async()=>{
  const h=mount();const pending=h.ctx.submitRegistration(event);
  assert.ok(h.nodes.registerForm.elements.every(c=>c.disabled));
  assert.equal(h.nodes.registerSubmitBtn.attrs["aria-busy"],"true");
  assert.equal(h.requests[0].body.password,"GoodPass1!");
  await h.ctx.submitRegistration(event);assert.equal(h.requests.length,1);
  h.finish(0,false,{message:"Failed"});await pending;
  assert.ok(h.fields.every(c=>!c.disabled));assert.equal(h.nodes.password.value,"GoodPass1!");
  assert.equal(h.nodes.extraControl.disabled,true);assert.equal(h.nodes.passwordToggle.disabled,false);
  assert.equal(h.nodes.registerSubmitBtn.attrs["aria-busy"],undefined);
  assert.equal(h.nodes.registerOtpBox.hidden,true);
});
test("UI-133 registration success keeps old form locked and transitions to OTP",async()=>{
  const h=mount();const pending=h.ctx.submitRegistration(event);
  h.finish(0,true,{email:"guest@example.invalid"});await pending;
  assert.ok(h.nodes.registerForm.elements.every(c=>c.disabled));
  assert.equal(h.nodes.password.value,"");assert.equal(h.nodes.registerForm.hidden,true);
  assert.equal(h.nodes.registerOtpBox.hidden,false);assert.equal(h.nodes.resendOtpBtn.disabled,true);
  assert.equal(h.nodes.registerOtp.disabled,false);
});
test("UI-133 verify and resend cannot overlap; failure restores fields and honors cooldown",async()=>{
  const h=mount();const pending=h.ctx.verifyRegistrationOtp();
  assert.ok(h.nodes.registerOtpForm.elements.every(c=>c.disabled));
  await h.ctx.resendRegistrationOtp();await h.ctx.verifyRegistrationOtp();
  assert.equal(h.requests.length,1);
  h.finish(0,false,{message:"Wrong code"});await pending;
  assert.ok(h.nodes.registerOtpForm.elements.every(c=>!c.disabled));
  const resend=h.ctx.resendRegistrationOtp();await h.ctx.verifyRegistrationOtp();
  assert.equal(h.requests.length,2);assert.equal(h.nodes.resendOtpBtn.attrs["aria-busy"],"true");
  h.finish(1,true);await resend;
  assert.equal(h.nodes.resendOtpBtn.disabled,true);assert.equal(h.nodes.verifyOtpBtn.disabled,false);
  assert.equal(h.nodes.registerOtp.disabled,false);
  const verify=h.ctx.verifyRegistrationOtp();h.finish(2,false);await verify;
  assert.equal(h.nodes.resendOtpBtn.disabled,true);
});
test("UI-133 timeout aborts the request and unlocks the registration form",async()=>{
  const h=mount();const pending=h.ctx.submitRegistration(event);
  assert.equal(h.timers[0].ms,90000);h.timers[0].fn();await pending;
  assert.equal(h.nodes.registerSubmitBtn.disabled,false);
  assert.match(h.nodes.registerMessage.textContent,/timed out/i);
  assert.equal(h.timers[0].cleared,true);
});
test("UI-133 verified fallback stays locked through navigation",async()=>{
  const h=mount();const pending=h.ctx.verifyRegistrationOtp();
  h.finish(0,true,{already_verified:true});await pending;
  assert.ok(h.nodes.registerOtpForm.elements.every(c=>c.disabled));
  await h.ctx.verifyRegistrationOtp();assert.equal(h.requests.length,1);
  h.timers.find(t=>t.ms===1000).fn();
  assert.equal(h.ctx.window.location.href,"../authHTML/login.html");
});
test("UI-135 desktop resize excludes OTP and retains responsive protections",()=>{
  const css=read("frontend/authCSS/register.css");
  assert.match(css,/@media \(min-width: 951px\)[\s\S]*?#registerContainer:not\(\.is-verifying\)[\s\S]*?1080px/);
  assert.match(css,/\.register-container\.is-verifying\s*\{[^}]*460px/);
  assert.match(css,/button\[aria-busy="true"\]::before/);
});
