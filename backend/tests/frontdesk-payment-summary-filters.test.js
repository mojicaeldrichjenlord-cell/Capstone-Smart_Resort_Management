"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs"),path=require("node:path");
const read=p=>fs.readFileSync(path.join(__dirname,"../../frontend",p),"utf8");
const js=read("frontdeskJS/frontdeskPayments.js");
const records=[
 {id:1,status:"approved",payment_status:"partially_paid",remaining_balance:4000},
 {id:2,status:"approved",payment_status:"unpaid",remaining_balance:1500},
 {id:3,status:"pending",payment_status:"pending",remaining_balance:8000},
 {id:4,status:"cancelled",payment_status:"partially_paid",remaining_balance:500},
 {id:5,status:"completed",payment_status:"paid",remaining_balance:0},
 {id:6,status:"approved",payment_status:"paid",remaining_balance:0},
 {id:7,status:"no_show",payment_status:"partially_paid",remaining_balance:300},
 {id:8,status:"rejected",payment_status:"unpaid",remaining_balance:200}
];
function mount(){
 const values={paymentViewFilter:{value:"attention"},searchInput:{value:""},methodFilter:{value:""},sourceFilter:{value:""}};
 const cards=["attention","partially_paid","paid","remaining_balance"].map(v=>({dataset:{paymentSummaryView:v},setAttribute(k,val){this[k]=val}}));
 let filtered=[],stats={};
 const ctx={allFrontDeskPayments:records,getPaymentStatus:b=>b.payment_status,getReservationStatus:b=>b.status,toMoney:v=>Number(v||0),needsPaymentVerification:()=>false,formatMoney:v=>v,setText:(k,v)=>stats[k]=v,document:{getElementById:id=>values[id],querySelectorAll:()=>cards},window:{},renderPayments:r=>filtered=r,getBookingSource:()=>"",getPaymentMethod:()=>"",getGuestName:()=>"",getPaymentReference:()=>""};
 vm.runInNewContext(js.slice(js.indexOf("function isActiveConfirmedPayment("),js.indexOf("function setText(")) + js.slice(js.indexOf("function applyFilters("),js.indexOf("function renderPayments(")),ctx);
 return {ctx,values,cards,stats,filtered:()=>Array.from(filtered,r=>r.id)};
}
test("summary counts and amounts use same confirmed outstanding predicates as filter results",()=>{const m=mount();m.ctx.updateSummary();assert.equal(m.stats.partiallyPaidCount,1);assert.equal(m.stats.paidCount,2);assert.equal(m.stats.remainingBalanceTotal,"₱5500");m.values.paymentViewFilter.value="remaining_balance";m.ctx.applyFilters();assert.deepEqual(m.filtered(),[1,2]);});
test("summary shortcut clears additional filters and toggles selected card to all",()=>{const m=mount();m.values.searchInput.value="old";m.values.methodFilter.value="cash";m.values.sourceFilter.value="manual";m.ctx.selectPaymentSummaryView("partially_paid");assert.deepEqual(m.filtered(),[1]);assert.equal(m.values.searchInput.value,"");assert.equal(m.values.methodFilter.value,"");assert.equal(m.values.sourceFilter.value,"");assert.equal(m.cards[1]["aria-pressed"],"true");m.ctx.selectPaymentSummaryView("partially_paid");assert.equal(m.values.paymentViewFilter.value,"all");assert.equal(m.filtered().length,records.length);assert.ok(m.cards.every(c=>c["aria-pressed"]==="false"));});
test("dropdown and native summary buttons stay synchronized without payment mutations",()=>{const m=mount();m.values.paymentViewFilter.value="paid";m.ctx.applyFilters();assert.deepEqual(m.filtered(),[5,6]);assert.equal(m.cards[2]["aria-pressed"],"true");const h=read("frontdeskHTML/frontdeskPayments.html");assert.equal([...h.matchAll(/<button type="button" class="payment-summary-card[^"]*" data-payment-summary-view=/g)].length,4);assert.match(h,/value="remaining_balance"/);assert.match(h,/data-payment-filter-reset/);assert.doesNotThrow(()=>new vm.Script(js));});
