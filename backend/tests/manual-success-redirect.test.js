"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.join(__dirname,"../../frontend"),source=fs.readFileSync(path.join(root,"adminJS/admin-walkin-payment.js"),"utf8");
test("Manual success redirect uses sibling Front Desk directory on Vercel and local prefixes, preserving query and hash recovery",()=>{
 const start=source.indexOf("function getManualReservationSuccessDestination()"),end=source.indexOf("function redirectAfterSuccessfulManualReservation(",start);
 assert.ok(start>=0&&end>start);
 for(const [base,prefix] of [["https://arvicseasideresort.com/adminHTML/admin-walkin-payment.html",""],["http://localhost:5500/frontend/adminHTML/admin-walkin-payment.html","/frontend"],["http://localhost:5500/adminHTML/admin-walkin-payment.html",""],["https://preview.example.test/demo/frontend/adminHTML/admin-walkin-payment.html","/demo/frontend"]]){
  const url=new URL(base),navigation=[];url.hash="#created";
  const context={URL,window:{location:{href:url.href,hash:url.hash,replace:x=>navigation.push(x)}},ADMIN_WALKIN_SUCCESS_REDIRECT_HASH:"#created"};
  vm.createContext(context);vm.runInContext(source.slice(start,end),context);
  const dest=new URL(context.buildManualReservationSuccessUrl({reservationCode:"R-123",bookingId:17}));
  assert.equal(dest.origin,url.origin);assert.equal(dest.pathname,prefix+"/frontdeskHTML/frontdeskGuests.html");
  assert.equal(dest.searchParams.get("created"),"1");assert.equal(dest.searchParams.get("reservationCode"),"R-123");assert.equal(dest.searchParams.get("reservationId"),"17");assert.equal(dest.hash,"");
  assert.equal(context.redirectFromCompletedManualReservation(),true);assert.equal(new URL(navigation[0]).pathname,dest.pathname);
 }
 assert.ok(fs.existsSync(path.join(root,"frontdeskHTML/frontdeskGuests.html")));
});
