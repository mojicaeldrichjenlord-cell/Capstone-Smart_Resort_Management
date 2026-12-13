"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const read=p=>fs.readFileSync(path.join(__dirname,"../..",p),"utf8");
const html=read("frontend/customerHTML/booking.html"),js=read("frontend/customerJS/booking.js"),css=read("frontend/customerCSS/booking-layout-ui149f.css");
test("UI-149F single form preserves summary, availability, modal and submit contracts",()=>{
 const form=html.match(/<form id="bookingForm">([\s\S]*?)<\/form>/)[1];
 for(const id of ["firstName","middleName","lastName","contactNo","guestCount","entranceType","customerNote","bookingItemsWrap","addItemBtn","summaryItemCount","accommodationTotal","estimatedEntranceFee","highlightRemainingBalance","requiredDownpayment","bookingAvailabilitySummary","nextToPaymentBtn","bookingMessage"]) assert.equal((form.match(new RegExp('id="'+id+'"','g'))||[]).length,1,id);
 assert.ok(form.indexOf("booking-main-column")<form.indexOf("booking-summary-column"));
 assert.match(form,/type="submit" class="btn-primary full-btn" id="nextToPaymentBtn" disabled/);
 for(const id of ["openPricingGuideBtn","closePricingGuideBtn","pricingModal","cancelTransactionModal"]) assert.equal((html.match(new RegExp('id="'+id+'"','g'))||[]).length,1);
 assert.match(html,/aria-current="step"/);assert.match(html,/booking-layout-ui149f\.css\?v=20261202-ui149f/);
});
test("UI-149F capacity remains computed, disabled and excluded from keyboard interaction",()=>{
 assert.match(js,/class="capacity-display"[\s\S]{0,240}readonly disabled tabindex="-1"/);
 assert.match(js,/capacityDisplay\.value = accommodation\.max_capacity \|\| 0/);
 assert.match(css,/\.capacity-display:disabled\s*\{[\s\S]*?pointer-events: none/);
 assert.doesNotThrow(()=>new vm.Script(js));
});
test("UI-149F scoped responsive layout and equal controls",()=>{
 assert.match(css,/--booking-control-height: 44px/);
 assert.match(css,/width: 100% !important; max-width: 100% !important/);
 assert.match(css,/grid-template-columns: minmax\(0, 2\.15fr\) minmax\(0, 1fr\)/);
 assert.match(css,/position: sticky/);assert.match(css,/@media \(max-width: 1050px\)/);
 assert.match(css,/@media \(max-width: 480px\)/);
 assert.match(css,/var\(--customer-text-secondary\)/);
});

test("UI-149F.2 each generated card has a non-submit add button using the same action as the header",()=>{
 const start=js.indexOf("function addBookingItem("),end=js.indexOf("function scrollToLatestBookingItem(",start);
 assert.ok(start>=0&&end>start);
 const card=js.slice(start,end);
 assert.match(card,/<button type="button" class="booking-add-item-btn">/);
 assert.ok(card.indexOf("booking-add-item-btn")>card.indexOf("booking-availability-note"));
 assert.match(card,/card\.querySelector\("\.booking-add-item-btn"\)\?\.addEventListener\("click", addAnotherBookingItem\)/);
 assert.match(js,/addItemBtn\.addEventListener\("click", addAnotherBookingItem\)/);
 assert.match(css,/\.booking-add-item-btn:disabled/);
 assert.match(html,/booking\.js\?v=20261202-ui149f\.2/);
});
test("UI-149F.2 shared append action creates one item and scrolls once, but respects disabled or busy state",()=>{
 const start=js.indexOf("function addAnotherBookingItem("),end=js.indexOf("function setupBookingForm(",start);
 assert.ok(start>=0&&end>start);
 let calls=[];const ctx={customerBookingSubmissionChecking:false,addItemBtn:{disabled:false},addBookingItem:()=>calls.push("add"),scrollToLatestBookingItem:()=>calls.push("scroll")};
 vm.createContext(ctx);vm.runInContext(js.slice(start,end),ctx);
 ctx.addAnotherBookingItem();assert.deepEqual(calls,["add","scroll"]);
 ctx.addItemBtn.disabled=true;ctx.addAnotherBookingItem();assert.equal(calls.length,2);
 ctx.addItemBtn.disabled=false;ctx.customerBookingSubmissionChecking=true;ctx.addAnotherBookingItem();assert.equal(calls.length,2);
 ctx.customerBookingSubmissionChecking=false;ctx.addAnotherBookingItem();assert.deepEqual(calls,["add","scroll","add","scroll"]);
});

test("UI-149F.3 hides the entire add footer only on the current first booking item",()=>{
 assert.match(css,/#bookingItemsWrap > \.booking-item-card:first-child > \.booking-item-footer\s*\{\s*display: none;/);
 assert.match(css,/\.booking-item-footer\s*\{\s*display: flex;/);
 assert.match(html,/booking-layout-ui149f\.css\?v=20261202-ui149f\.3/);
 assert.match(html,/type="button" class="btn-primary" id="addItemBtn"/);
 assert.match(js,/bookingItemsWrap\.appendChild\(card\)/);
 assert.match(js,/card\.remove\(\)/);
});

test("Booking entrance highlights preserve existing amount and note, and compact layout is responsive",()=>{
 assert.match(html,/reservation-preview-row--entrance[\s\S]{0,150}id="estimatedEntranceFee"/);
 assert.match(html,/reservation-preview-note--entrance">Entrance fee is estimated and finalized at the front desk\./);
 assert.match(css,/\.reservation-preview-row--entrance\s*\{[\s\S]*?background: #fff3d6/);
 assert.match(css,/html\[data-customer-theme="dark"\][^\n]+reservation-preview-note--entrance/);
 assert.match(css,/\.booking-item-card > \.booking-form-grid\s*\{\s*grid-template-columns: repeat\(4, minmax\(0, 1fr\)\)/);
 assert.match(css,/\.booking-item-card > \.booking-form-grid\s*\{\s*grid-template-columns: repeat\(2, minmax\(0, 1fr\)\)/);
 assert.match(css,/\.booking-item-card > \.booking-form-grid\s*\{\s*grid-template-columns: minmax\(0, 1fr\)/);
});
