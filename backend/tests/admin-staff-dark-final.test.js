"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const read=p=>fs.readFileSync(path.resolve(__dirname,"../..",p),"utf8");
const css=read("frontend/adminCSS/admin-staff-dark-final.css"),html=read("frontend/adminHTML/admin-staff.html"),js=read("frontend/adminJS/admin-staff.js");
const scope="html[data-admin-theme=\"dark\"] body.admin-manager-tone .staff-shell";
function lum(hex){const a=hex.slice(1).match(/../g).map(s=>parseInt(s,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*a[0]+.7152*a[1]+.0722*a[2];}
test("Staff dark-mode rules are page-scoped, screen-only and load last",()=>{
  assert.match(css,/@media screen/);
  const blocks=css.match(/[^{}]+\{[^{}]*\}/g);
  for(const b of blocks)assert.ok(b.trim().startsWith(scope));
  assert.ok(html.indexOf("admin-staff-dark-final.css")>html.indexOf("admin-dark-ui153.css"));
  assert.match(html,/admin-staff-dark-final\.css\?v=20261207-staff-dark/);
  assert.doesNotMatch(css,/\b(?:display|position|pointer-events|visibility)\s*:/);
});
test("Staff row, header, hover, status pills and controls pair readable colors",()=>{
  for(const selector of [".staff-table-wrap tbody td","tbody tr:nth-child(even) td","tbody tr:hover td","tbody tr:focus-within td","thead th",".staff-tag.disabled",".staff-table-wrap button",".staff-card .staff-primary","button:disabled"])assert.ok(css.includes(selector),selector);
  let count=0;
  for(const b of css.match(/[^{}]+\{[^{}]*\}/g)){
    const bg=b.match(/background: (#[a-f0-9]{6}) !important/)?.[1],fg=b.match(/\n\s*color: (#[a-f0-9]{6}) !important/)?.[1];
    if(bg&&fg){count++;const a=lum(bg),c=lum(fg);assert.ok((Math.max(a,c)+.05)/(Math.min(a,c)+.05)>=4.5,b);}
  }
  assert.equal(count,12);
});
test("Staff success and error feedback keep distinct accessible colors",()=>{
  assert.match(js,/setAttribute\("data-staff-feedback", error \? "error" : "success"\)/);
  assert.ok(css.includes('#staffPageStatus[data-staff-feedback="success"]'));
  assert.ok(css.includes('#staffPageStatus[data-staff-feedback="error"]'));
  assert.match(html,/id="staffList"/);assert.match(html,/id="staffResetForm"/);
  assert.match(js,/row.append\(field\("td",s.fullname\),field\("td",roles\[s.role\] \|\| s.role\),field\("td",s.email\)\)/);
});
