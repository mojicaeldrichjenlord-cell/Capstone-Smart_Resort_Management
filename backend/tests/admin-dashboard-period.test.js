"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const read=p=>fs.readFileSync(path.resolve(__dirname,"../..",p),"utf8");
const js=read("frontend/adminJS/admin.js"),html=read("frontend/adminHTML/admin.html"),css=read("frontend/adminCSS/admin-reports-final.css");
function harness(){
 const nodes=new Map();
 const get=id=>{if(!nodes.has(id))nodes.set(id,{textContent:"",style:{},setAttribute(n,v){this[n]=v;},addEventListener(n,f){this[n]=f;}});return nodes.get(id);};
 const ctx={document:{addEventListener(){},getElementById:get},window:{ArvicAdminLoading:{isBusy:()=>false}}};
 vm.createContext(ctx);vm.runInContext(js,ctx);
 const today="2026-12-07";const actual=ctx.getPhilippineDateKey;
 ctx.getPhilippineDateKey=v=>v?actual(v):today;
 ctx.getGuestPresenceCounts=b=>({activeGuests:b.length,overdueBookings:0});
 ctx.calculateTodayCollectedRevenue=(b,t)=>b.amount||0;
 ctx.getPaymentStatus=b=>b.payment_status;ctx.getReservationStatus=b=>b.status;ctx.getBookingSource=b=>b.booking_source;
 const rows=[
  {created_at:"2026-11-30 15:59:59",status:"approved",payment_status:"paid",booking_source:"online"},
  {created_at:"2026-11-30 16:00:00",status:"approved",payment_status:"paid",booking_source:"online"},
  {created_at:"2026-12-06 16:00:00",status:"completed",payment_status:"partially_paid",booking_source:"manual",amount:100},
  {created_at:"2026-12-07 16:00:00",status:"approved",payment_status:"paid"},
  {status:"approved",payment_status:"paid"}
 ];
 ctx.rows=rows;vm.runInContext("allBookings=rows",ctx);ctx.setupAdminOverviewPeriod();ctx.updateSummaryCards(rows);
 return {ctx,get,rows};
}
test("default Manila month-to-date counts only reservations created in selected period",()=>{
 const {get}=harness();
 assert.equal(get("adminOverviewStart").value,"2026-12-01");assert.equal(get("adminOverviewEnd").value,"2026-12-07");
 assert.equal(get("totalBookings").textContent,"2");assert.equal(get("approvedCount").textContent,"1");
 assert.equal(get("paidCount").textContent,"1");assert.equal(get("partiallyPaidCount").textContent,"1");
 assert.equal(get("guestsInside").textContent,"5");assert.equal(get("reservationsToday").textContent,"1");
});
test("custom range and reset preserve live counters and all reservation records",()=>{
 const {ctx,get,rows}=harness();
 get("adminOverviewStart").value="2026-11-01";get("adminOverviewEnd").value="2026-11-30";
 get("adminOverviewPeriodForm").submit({preventDefault(){}});
 assert.equal(get("totalBookings").textContent,"1");assert.equal(get("paidOverviewTotal").textContent,"1");
 assert.equal(get("reservationsToday").textContent,"1");assert.equal(get("guestsInside").textContent,"5");
 assert.equal(vm.runInContext("allBookings.length",ctx),rows.length);
 get("adminOverviewStart").value="2026-12-31";get("adminOverviewPeriodForm").submit({preventDefault(){}});
 assert.match(get("adminOverviewPeriodStatus").textContent,/valid date range/);assert.equal(get("totalBookings").textContent,"1");
 get("adminOverviewReset").click();assert.equal(get("totalBookings").textContent,"2");
});
test("period controls and overview donut alignment are scoped without affecting print",()=>{
 for(const id of ["adminOverviewPeriodForm","adminOverviewStart","adminOverviewEnd","adminOverviewApply","adminOverviewReset"])assert.equal(html.split('id="'+id+'"').length-1,1);
 assert.match(css,/:has\(:is\(#bookingStatusChart,#bookingSourceChart\)\) \{align-self:stretch/);
 assert.ok(css.indexOf("align-self:stretch")<css.indexOf("@media print"));
});

test("dashboard date range starts collapsed, opens on demand and closes after valid apply/reset",()=>{
 const {get}=harness();
 const toggle=get("adminOverviewToggle"),controls=get("adminOverviewControls");
 assert.equal(controls.hidden,true);assert.equal(toggle["aria-expanded"],"false");
 toggle.click();assert.equal(controls.hidden,false);assert.equal(toggle["aria-expanded"],"true");
 get("adminOverviewStart").value="2026-12-31";
 get("adminOverviewApply").click({preventDefault(){}});
 assert.equal(controls.hidden,false);assert.match(get("adminOverviewPeriodStatus").textContent,/valid date range/);
 get("adminOverviewStart").value="2026-12-01";
 get("adminOverviewApply").click({preventDefault(){}});
 assert.equal(controls.hidden,true);assert.equal(toggle["aria-expanded"],"false");
 toggle.click();get("adminOverviewReset").click();assert.equal(controls.hidden,true);
 assert.match(html,/id="adminOverviewToggle" aria-expanded="false" aria-controls="adminOverviewControls"/);
 assert.match(html,/id="adminOverviewControls" hidden/);
 assert.match(html,/<button type="button" id="adminOverviewApply"/);
 assert.match(read("frontend/adminCSS/admin-dashboard-period.css"),/\.admin-period-controls\[hidden\] \{display:none!important;/);
});
