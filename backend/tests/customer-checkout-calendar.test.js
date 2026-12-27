"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),{execFileSync}=require("node:child_process");
const source=fs.readFileSync(path.join(__dirname,"../../frontend/customerJS/booking-payment.js"),"utf8");
const start=source.indexOf("function calculateCheckOutDate("),end=source.indexOf("function formatMoney(",start);
assert.ok(start>=0&&end>start);
const helper=source.slice(start,end);
test("Payment checkout uses resort calendar dates across browser timezones",()=>{
 const cases=[["2026-12-20","19:00","05:00",1],["2026-12-20","07:00","17:00",1],["2026-12-31","19:00","05:00",1],["2026-12-20","07:00","05:00",3],["2028-02-28","19:00","05:00",1]];
 const expected=["2026-12-21","2026-12-20","2027-01-01","2026-12-23","2028-02-29"];
 for(const TZ of ["Asia/Manila","UTC","America/Los_Angeles"]){
  const result=execFileSync(process.execPath,["-e",helper+"\nconsole.log(JSON.stringify("+JSON.stringify(cases)+".map(x=>calculateCheckOutDate(...x))))"],{env:{...process.env,TZ},encoding:"utf8"});
  assert.deepEqual(JSON.parse(result),expected,TZ);
 }
});
test("Payment summary displays end time and cache refresh",()=>{
 assert.ok(source.includes("<span>Check-out</span><strong>${formatDateDisplay(checkOutDate)}</strong><span>${formatTimeDisplay(slot?.end)}</span>"));
 const html=fs.readFileSync(path.join(__dirname,"../../frontend/customerHTML/booking-payment.html"),"utf8");
 assert.match(html,/booking-payment\.js\?v=20261227-free-entrance/);
});
