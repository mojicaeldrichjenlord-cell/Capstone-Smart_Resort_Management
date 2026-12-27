// Static regression: the page-specific overrides must be last, dark-only, screen-only,
// and preserve readable foreground/background pairs. Browser QA is still required.
"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const root=path.resolve(__dirname,"../../frontend"),read=p=>fs.readFileSync(path.join(root,p),"utf8");
const source=read("sharedCSS/final-defense-dark-contrast.css");
const css=source.replace(/\/\*[\s\S]*?\*\//g,"").trim();
const inner=css.replace(/^@media screen\s*\{/,"").replace(/\}\s*$/,"");
const rules=[...inner.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(m=>({sel:m[1].trim(),decs:Object.fromEntries([...m[2].matchAll(/([\w-]+)\s*:\s*([^;]+);/g)].map(a=>[a[1],a[2].replace(/\s*!important\s*$/,"").trim()]))}));
const pages=["frontdeskHTML/frontdeskGuests.html","frontdeskHTML/frontdeskDashboard.html","frontdeskHTML/frontdesk-booking-receipt.html","adminHTML/admin-map-editor.html"];
test("dark contrast stylesheet loaded last, with a cache-busting URL on all four pages",()=>{
 for(const page of pages){
   const h=read(page).split("</head>")[0],links=[...h.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"/g)].map(m=>m[1]);
   const contrastLink="../sharedCSS/final-defense-dark-contrast.css?v=20261217-final-contrast";
   const index=links.indexOf(contrastLink);assert.ok(index>=0,page);
   assert.deepEqual(links.slice(index+1),page.startsWith("frontdeskHTML/")?["../adminCSS/admin-mobile-nav.css"]:[],page);
   assert.equal(links.filter(link=>link.includes("final-defense-dark-contrast.css")).length,1);
 }
});
test("all new rules are scoped to a reported role and dark theme; no layout, display, print changes",()=>{
 assert.match(css,/^@media screen\s*\{/);assert.equal((css.match(/@media\b/g)||[]).length,1);
 assert.ok(rules.length>=15);
 for(const {sel,decs} of rules){
   assert.match(sel,/^html\[data-(?:frontdesk|admin)-theme="dark"\] body\./);
   assert.match(sel,/#guestAdjustmentModal|#fdDashboardData|main\.receipt-page|#markerList/);
   assert.ok(Object.keys(decs).every(k=>["background","color","border-color","outline","outline-offset","opacity"].includes(k)),JSON.stringify(decs));
 }
 assert.doesNotMatch(css,/thermal-receipt-shell|thermal-inner|@media print/);
});
const vars=Object.fromEntries(["frontdeskCSS/frontdesk-dark-fd01.css","frontdeskCSS/frontdesk-dashboard-ui142.css","adminCSS/admin-dark-ui153.css"].flatMap(file=>[...read(file).matchAll(/(--[\w-]+):\s*(#[0-9a-f]{6})\s*;/gi)].map(m=>[m[1],m[2]])));
const color=value=>value.startsWith("var(")?vars[value.slice(4,-1)]:value;
function luminance(hex){
 assert.match(hex,/^#[0-9a-f]{6}$/i);
 const cs=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);
 return cs[0]*.2126+cs[1]*.7152+cs[2]*.0722;
}
function contrast(a,b){const [x,y]=[luminance(color(a)),luminance(color(b))].sort((a,b)=>b-a);return (x+.05)/(y+.05);}
function find(pattern){const r=rules.find(x=>pattern.test(x.sel));assert.ok(r,"Missing rule "+pattern);return r.decs;}
test("Entrance Fee Guide text and clickable rates have paired backgrounds meeting 4.5:1",()=>{
 for(const pattern of [/\.guest-rate-guide table$/,/\.guest-rate-guide :is\(thead,/,/\.guest-rate-guide :is\(tbody tr,/,/\.guest-rate-guide button$/,/\.guest-rate-guide button:not\(:disabled\):hover$/,/\.guest-rate-guide button:disabled$/]){
  const r=find(pattern);assert.ok(contrast(r.color,r.background)>=4.5,JSON.stringify(r));
 }
});
test("Upcoming Arrivals header, rows, empty cells and hovered rows retain sufficient contrast",()=>{
 for(const pattern of [/\.fd-schedule-scroll table$/,/\.fd-schedule-scroll :is\(thead,/,/\.fd-schedule-scroll :is\(tbody tr,/,/\.fd-schedule-scroll :is\(tbody tr:hover,/]){
  const r=find(pattern);assert.ok(contrast(r.color,r.background)>=4.5,JSON.stringify(r));
 }
});
test("receipt heading, helper and eyebrow contrast against the dark frame; receipt paper stays white",()=>{
 const frame=find(/main\.receipt-page > \.receipt-preview-card$/);
 for(const pattern of [/\.preview-header h1$/,/\.preview-header \.preview-helper$/,/\.preview-header \.receipt-eyebrow$/])assert.ok(contrast(find(pattern).color,frame.background)>=4.5);
 const paper=read("frontdeskCSS/frontdesk-booking-receipt.css");
 assert.match(paper,/\.thermal-receipt-shell\s*\{[^}]*background:\s*#ffffff[^}]*color:\s*#000000/);
});
test("selected and unselected marker names, types and accommodation pills are readable",()=>{
 const surfaces=[find(/#markerList \.marker-list-item$/).background,find(/#markerList \.marker-list-item\.active$/).background,find(/#markerList \.marker-list-item:not\(\.active\):hover$/).background];
 for(const bg of surfaces){
   assert.ok(contrast(find(/\.marker-list-item strong$/).color,bg)>=4.5);
   assert.ok(contrast(find(/\.marker-list-item span:not\(\.linked-pill\)$/).color,bg)>=4.5);
 }
 const pill=find(/\.marker-list-item \.linked-pill$/);assert.ok(contrast(pill.color,pill.background)>=4.5);
});
