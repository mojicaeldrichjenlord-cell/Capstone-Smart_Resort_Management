"use strict";
// UI-77: isolated dashboard presentation and count checks; no DB or payment calls.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const read = file => fs.readFileSync(path.join(__dirname,"../..",file),"utf8");
const html = read("frontend/adminHTML/admin.html");
const js = read("frontend/adminJS/admin.js");
const css = read("frontend/adminCSS/admin-overview-ui77.css");
test("UI-77 six overview cards preserve every existing metric ID once",()=>{
  const overview = html.match(/<section class="admin-overview-grid ui152-admin-overview"[^>]*>[\s\S]*?<\/section>/)[0];
  assert.equal((overview.match(/class="overview-card(?:\s[^"]*)?"/g)||[]).length,6);
  for(const id of ["totalBookings","approvedCount","guestsInside","guestsInsideNote","onlineToday","walkinToday","partiallyPaidCount","paidCount","todayRevenue","reservationsToday"]) {
    assert.equal((overview.match(new RegExp('id="'+id+'"',"g"))||[]).length,1,id);
  }
  assert.match(overview,/Today's Booking Collections \(Estimate\)/);
  assert.match(overview,/Current gross recorded balances of bookings created today, excluding demo/);
  assert.match(overview,/Not actual daily cash/);
  assert.match(html,/admin-overview-ui77\.css\?v=20261124-ui77/);
  assert.match(html,/admin\.js\?v=20261222-rev04/);
});
function harness(){
  const nodes = new Map();
  const get = id => { if(!nodes.has(id))nodes.set(id,{textContent:"",style:{},setAttribute(name,value){this[name]=value;}}); return nodes.get(id); };
  const start = js.indexOf("function updateSummaryCards(bookings)");
  const end = js.indexOf("function setText(id, value)",start);
  assert.ok(start>=0&&end>start);
  const ctx={
    document:{getElementById:get},
    setText:(id,value)=>{get(id).textContent=String(value);},
    adminOverviewRange:null,
    getPhilippineDateKey:v=>v||"2026-12-07",
    getPaymentStatus:b=>b.payment,
    getReservationStatus:b=>b.status,
    getBookingSource:b=>b.source,
    getGuestPresenceCounts:()=>({activeGuests:7,overdueBookings:1}),
    calculateTodayCollectedRevenue:b=>b.amount,
    formatMoney:n=>n.toFixed(2)
  };
  vm.createContext(ctx);
  vm.runInContext(js.slice(start,end),ctx);
  return {get,update:bookings=>ctx.updateSummaryCards(bookings)};
}
test("UI-77 existing counters and revenue remain intact while daily sources combine",()=>{
  const h=harness();
  h.update([
    {source:"online",created_at:"2026-12-07",payment:"partially_paid",status:"approved",amount:500},
    {source:"manual",created_at:"2026-12-07",payment:"paid",status:"approved",amount:1500},
    {source:"online",created_at:"2026-12-07",payment:"paid",status:"completed",amount:1000},
    {source:"manual",created_at:"2026-12-06",payment:"paid",status:"completed",amount:0}
  ]);
  for(const [id,value] of Object.entries({totalBookings:"4",approvedCount:"2",partiallyPaidCount:"1",paidCount:"3",onlineToday:"2",walkinToday:"1",reservationsToday:"3",guestsInside:"7",todayRevenue:"₱3000.00"})){
    assert.equal(h.get(id).textContent,value,id);
  }
  assert.match(h.get("guestsInsideNote").textContent,/1 overdue checked-in reservation/);
  assert.equal(h.get("onlineTodayShare").textContent,"66.7%");
  assert.equal(h.get("manualTodayShare").textContent,"33.3%");
  assert.match(h.get("adminSourceDonut").style.background,/conic-gradient/);
  assert.equal(h.get("paidOverviewTotal").textContent,"4");
  h.update([]);
  assert.equal(h.get("reservationsToday").textContent,"0");
  assert.equal(h.get("onlineTodayShare").textContent,"—");
  assert.equal(h.get("manualTodayShare").textContent,"—");
  assert.equal(h.get("adminSourceDonut").style.background,"var(--chart-empty)");
});
test("UI-77 dashboard responsive grid has three, two, and one columns",()=>{
  assert.match(css,/repeat\(3, minmax\(0, 1fr\)\)/);
  assert.match(css,/repeat\(2, minmax\(0, 1fr\)\)/);
  assert.match(css,/@media \(max-width: 600px\)[\s\S]*grid-template-columns: minmax\(0, 1fr\)/);
  assert.match(css,/body\.admin-manager-tone \.admin-overview-grid/);
});

test("UI-156B2 five status options group unsuccessful reservations without changing records",()=>{
  const select=html.match(/<select id="statusFilter">([\s\S]*?)<\/select>/)[1];
  assert.deepEqual([...select.matchAll(/<option value="([^"]+)"/g)].map(x=>x[1]),["active","completed","unsuccessful","no_show","all"]);
  assert.match(select,/<option value="active" selected>/);
  const controls={searchInput:{value:""},statusFilter:{value:"active"},paymentStatusFilter:{value:""},paymentMethodFilter:{value:""}};
  const ctx={document:{addEventListener(){},getElementById:id=>controls[id]},window:{}};
  vm.createContext(ctx);
  vm.runInContext(js,ctx);
  const rows=["pending","approved","completed","cancelled","rejected","no_show"].map((status,i)=>({id:i+1,status,reservation_code:"QA-"+(i+1),payment_status:i===3?"paid":"pending",payment_method:"cash"}));
  ctx.fixture=rows;
  vm.runInContext("allBookings=fixture;",ctx);
  let output;
  ctx.renderBookings=bookings=>{output=Array.from(bookings,b=>b.status);};
  function run(status,search="",payment=""){
    controls.statusFilter.value=status;controls.searchInput.value=search;controls.paymentStatusFilter.value=payment;
    ctx.applyFilters();return output;
  }
  assert.deepEqual(run("active"),["pending","approved"]);
  assert.deepEqual(run("completed"),["completed"]);
  assert.deepEqual(run("unsuccessful"),["cancelled","rejected"]);
  assert.deepEqual(run("no_show"),["no_show"]);
  assert.deepEqual(run("all"),rows.map(b=>b.status));
  assert.deepEqual(run("unsuccessful","","paid"),["cancelled"]);
  assert.deepEqual(run("unsuccessful","QA-5"),["rejected"]);
  assert.deepEqual(run("active","QA-6"),["no_show"]); // Existing historical search behavior.
  assert.deepEqual(rows.map(b=>b.status),["pending","approved","completed","cancelled","rejected","no_show"]);
});
