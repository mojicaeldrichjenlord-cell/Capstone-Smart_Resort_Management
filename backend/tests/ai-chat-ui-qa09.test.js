"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const read=p=>fs.readFileSync(path.resolve(__dirname,"../../frontend",p),"utf8");
const css=read("sharedCSS/ai-chat-airy.css"),chat=read("js/ai-chat.js");
const qa=css.slice(css.indexOf("/* QA-09:"));
test("QA09 compact mobile previews preserve horizontal swipe and paired comparison columns",()=>{
 assert.match(qa,/\.ai-compact-previews:not\(\.ai-comparison-preview\) \.ai-recommendations-grid\s*\{[^}]*overflow-x:auto/);
 assert.match(css,/\.ai-comparison-preview \.ai-recommendations-grid[^{]*\{[^}]*grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
 assert.match(qa,/\.ai-recommendation-actions\s*\{margin-top:auto/);
});
test("QA09 dark-mode primary and secondary booking controls have explicit contrast",()=>{
 assert.match(qa,/html\[data-customer-theme="dark"\][^{]*\.ai-recommendation-link:not\(\.primary\)\s*\{[^}]*background:#203145!important;color:#d9f5ef!important/);
 assert.match(qa,/html\[data-customer-theme="dark"\][^{]*\.ai-recommendation-link\.primary\s*\{[^}]*background:#0f766e!important;color:#fff!important/);
 const lum=hex=>{const x=hex.length===3?hex.split("").map(c=>c+c).join(""):hex;return [0,2,4].map((n,i)=>{const c=parseInt(x.slice(n,n+2),16)/255;return (c<=.04045?c/12.92:((c+.055)/1.055)**2.4)*[.2126,.7152,.0722][i]}).reduce((a,b)=>a+b,0);};
 for(const [fg,bg] of [["d9f5ef","203145"],["fff","0f766e"],["c5d3e1","24364a"]])assert.ok((lum(fg)+.05)/(lum(bg)+.05)>=4.5);
});
test("QA09 new stylesheet is loaded on all eight chatbot pages",()=>{
 for(const page of ["landing","index","rooms","accommodation-details","booking","profile","my-bookings","resort-map"])assert.match(read("customerHTML/"+page+".html"),/ai-chat-airy\.css\?v=20261209-ai-qa09/,page);
});
test("QA09 preserves Book This prefill and public login route",()=>{
 const source=chat.slice(chat.indexOf("function aiBookingUrl("),chat.indexOf("function setAiFocusedAccommodation("));
 const options={check_in:"2026-12-20",slot_type:"night",stay_duration:1,guests:7};
 for(const isPublic of [false,true]){
  const result=vm.runInNewContext(source+";aiBookingUrl(42,options)",{AI_IS_PUBLIC_LANDING:isPublic,URLSearchParams,options});
  assert.equal(result,(isPublic?"../authHTML/login.html?":"booking.html?")+"room_id=42&check_in=2026-12-20&slot_type=night&stay_duration=1&guests=7");
 }
 assert.match(chat,/book\.href = aiBookingUrl\(room\.id,room\.booking_selection\)/);
});
