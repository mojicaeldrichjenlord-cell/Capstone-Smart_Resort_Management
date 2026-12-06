const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.join(__dirname,"../../frontend");
const read=p=>fs.readFileSync(path.join(root,p),"utf8");
test("Admin password disclosure begins hidden and preserves signed password API",()=>{
 const html=read("adminHTML/admin-profile.html"),js=read("adminJS/admin-profile.js"),css=read("adminCSS/admin-compact-ui143b.css");
 assert.match(html,/id="changePasswordToggle"[^>]*aria-expanded="false"[^>]*aria-controls="changePasswordForm"/);
 assert.match(html,/<form id="changePasswordForm" class="password-form" hidden>/);
 assert.match(css,/#changePasswordForm\[hidden\] \{display:none !important;/);
 assert.match(js,/sessionStorage\.getItem\("adminToken"\)/);
 assert.match(js,/auth\/change-password\/\$\{userId\}/);
 assert.match(js,/setPasswordFormOpen\(false\)/);
});
test("Open, close, reset passwords and prevent collapse during submission",()=>{
 const input={type:"text",value:"synthetic",focus(){this.focused=true;}};
 const button={textContent:"Hide",getAttribute(){return "currentPassword";},setAttribute(){}};
 const submit={disabled:false};
 const form={hidden:true,reset(){input.value="";},querySelectorAll(){return [button];},querySelector(){return submit;}};
 const toggle={setAttribute(k,v){this[k]=v;},addEventListener(k,fn){this.click=fn;},focus(){this.focused=true;}};
 const ctx=vm.createContext({document:{addEventListener(){},getElementById(id){return {changePasswordForm:form,changePasswordToggle:toggle,currentPassword:input}[id];}}});
 vm.runInContext(read("adminJS/admin-profile.js"),ctx);
 ctx.setupPasswordDisclosure();toggle.click();assert.equal(form.hidden,false);assert.equal(input.focused,true);
 submit.disabled=true;toggle.click();assert.equal(form.hidden,false);
 submit.disabled=false;toggle.click();assert.equal(form.hidden,true);assert.equal(input.value,"");assert.equal(input.type,"password");assert.equal(button.textContent,"Show");assert.equal(toggle["aria-expanded"],"false");
});
