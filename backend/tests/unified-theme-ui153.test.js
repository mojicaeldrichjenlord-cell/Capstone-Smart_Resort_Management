const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const read=p=>fs.readFileSync(path.join(__dirname,"../../frontend",p),"utf8");
test("UI153 roles share one 82x44 sun/moon switch skin",()=>{
 for(const p of ["customerCSS/customer-theme-toggle.css","frontdeskCSS/frontdesk-theme-toggle.css","sharedCSS/operations-compact-ui143d.css","adminCSS/admin-dark-ui153.css"])assert.match(read(p),/^@import url\("\.\.\/sharedCSS\/unified-theme-ui153\.css/);
 const css=read("sharedCSS/unified-theme-ui153.css");
 for(const id of ["customerThemeToggle","frontdeskThemeToggle","operationsThemeToggle","adminThemeToggle"])assert.ok(css.includes("#"+id));
 assert.match(css,/translateX\(38px\)/);
 assert.match(css,/prefers-reduced-motion/);
 for(const p of ["admin","admin-booking-receipt","admin-map-editor","admin-profile","admin-reports","admin-rooms","admin-staff"]){
   const html=read("adminHTML/"+p+".html");
   assert.ok(html.indexOf("admin-theme-ui153.js")<html.indexOf('rel="stylesheet"'),p);
   assert.match(html,/admin-dark-ui153\.css/);
 }
 for(const p of ["admin-walkin","admin-walkin-payment"])assert.doesNotMatch(read("adminHTML/"+p+".html"),/admin-theme-ui153\.js/);
});
test("UI153 theme scripts parse and preserve separate role keys",()=>{
 for(const p of ["customer-theme-toggle.js","frontdesk-theme-toggle.js","operations-theme-ui143d.js","admin-theme-ui153.js"]){
  const source=read("sharedJS/"+p);
  assert.doesNotThrow(()=>new vm.Script(source));
  assert.match(source,/aria-pressed/);
  assert.match(source,/addEventListener\("storage"/);
 }
 assert.match(read("sharedJS/admin-theme-ui153.js"),/arvic_admin_theme_v1/);
 assert.match(read("sharedJS/operations-theme-ui143d.js"),/operations-theme-knob/);
});
test("UI153 Admin toggle restores, persists, and synchronizes only its own theme",()=>{
 const attrs={},events={},winEvents={},nodes={},store=new Map([["arvic_admin_theme_v1","dark"]]);
 const root={setAttribute(k,v){attrs[k]=v},getAttribute(k){return attrs[k]}};
 function el(){return {children:[],attrs:{},setAttribute(k,v){this.attrs[k]=v},appendChild(n){this.children.push(n)},querySelector(){return this.children[0]},addEventListener(k,f){this[k]=f}}}
 const nav={querySelector(){return null},appendChild(n){nodes[n.id]=n}};
 const document={documentElement:root,readyState:"loading",body:{classList:{contains(){return true}}},getElementById:id=>nodes[id],querySelector:()=>nav,createElement:el,addEventListener(k,f){events[k]=f}};
 const window={localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},addEventListener(k,f){winEvents[k]=f}};
 vm.runInNewContext(read("sharedJS/admin-theme-ui153.js"),{document,window});
 assert.equal(attrs["data-admin-theme"],"dark");
 events.DOMContentLoaded();const button=nodes.adminThemeToggle;
 assert.equal(button.attrs["aria-pressed"],"true");assert.equal(button.children[0].textContent,"☾");
 button.click();assert.equal(store.get("arvic_admin_theme_v1"),"light");
 assert.equal(button.children[0].textContent,"☀");
 store.set("arvic_admin_theme_v1","dark");winEvents.storage({key:"arvic_customer_theme_v1"});
 assert.equal(attrs["data-admin-theme"],"light");
 winEvents.storage({key:"arvic_admin_theme_v1"});assert.equal(attrs["data-admin-theme"],"dark");
});
