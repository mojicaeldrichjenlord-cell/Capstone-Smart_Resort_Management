"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const read=p=>fs.readFileSync(path.join(__dirname,"../..",p),"utf8");
const html=read("frontend/adminHTML/admin-walkin.html"),js=read("frontend/adminJS/admin-walkin.js"),css=read("frontend/frontdeskCSS/manual-reservation-ui149g.css");
test("UI-149G keeps one original form and all summary and payment guards",()=>{
 const form=html.match(/<form id="walkInForm">([\s\S]*?)<\/form>/)[1];
 for(const id of ["firstName","middleName","lastName","contactNo","guestCount","entranceType","customerNote","bookingItemsWrap","addItemBtn","summaryItemCount","accommodationTotal","estimatedEntranceFee","highlightRemainingBalance","requiredDownpayment","requiredPaymentLabel","previewAccommodationRow","previewBalanceRow","previewOtherNote","manualNextPaymentBtn","walkInMessage"]) assert.equal((form.match(new RegExp('id="'+id+'"','g'))||[]).length,1,id);
 assert.ok(form.indexOf("manual-main-column")<form.indexOf("manual-summary-column"));
 assert.match(form,/id="manualNextPaymentBtn" disabled/);assert.match(form,/id="previewBalanceRow" hidden/);assert.match(form,/id="previewAccommodationRow" hidden/);
 assert.match(js,/verifyManualSlotsBeforePayment\(cards\)/);assert.match(js,/validateManualReservationDates\(items, reservation_type\)/);
 assert.match(js,/const requiredPayment = isWalkIn \? accommodationTotal : requiredDownpayment/);
 assert.match(js,/id="manualReservationType" required/);
 assert.doesNotThrow(()=>new vm.Script(js));
});
test("UI-149G responsive layout and fixed capacity are scoped to manual reservation",()=>{
 assert.match(html,/data-manual-layout="ui149g"/);assert.match(html,/manual-reservation-ui149g\.css\?v=20261203-ui149g/);
 assert.match(css,/--manual-control-height: 44px/);assert.match(css,/width: 100% !important; max-width: 100% !important/);
 assert.match(css,/grid-template-columns: minmax\(0, 2\.15fr\) minmax\(0, 1fr\)/);
 assert.match(css,/position: sticky/);assert.match(css,/@media \(max-width: 1050px\)/);assert.match(css,/@media \(max-width: 480px\)/);
 assert.match(js,/class="capacity-display"[\s\S]{0,240}readonly disabled tabindex="-1"/);
 assert.match(js,/capacityDisplay\.value = accommodation\.max_capacity \|\| 0/);
 assert.match(css,/\.capacity-display:disabled\s*\{[\s\S]*?pointer-events: none/);
});
test("UI-149G add action hidden on current first card and shared by header and later cards",()=>{
 assert.match(css,/#bookingItemsWrap > \.booking-item-card:first-child > \.manual-item-footer\s*\{ display: none; \}/);
 assert.match(js,/<button type="button" class="manual-add-item-btn">/);
 assert.match(js,/addItemBtn\.addEventListener\("click", addManualItemFromAction\)/);
 assert.match(js,/card\.querySelector\("\.manual-add-item-btn"\)\?\.addEventListener\("click", addManualItemFromAction\)/);
 assert.match(js,/card\.remove\(\)/);
 const start=js.indexOf("function addManualItemFromAction("),end=js.indexOf("function setupManualForm(",start);
 assert.ok(start>=0&&end>start);
 const calls=[],cards=[],header={disabled:false};
 const ctx={manualPaymentChecking:false,document:{getElementById:()=>header,querySelectorAll:()=>cards},window:{matchMedia:()=>({matches:false})},addBookingItem:()=>{calls.push("add");cards.push({scrollIntoView:opts=>calls.push(opts.behavior)})}};
 vm.createContext(ctx);vm.runInContext(js.slice(start,end),ctx);
 ctx.addManualItemFromAction();assert.deepEqual(calls,["add","smooth"]);
 header.disabled=true;ctx.addManualItemFromAction();assert.equal(calls.length,2);
 header.disabled=false;ctx.manualPaymentChecking=true;ctx.addManualItemFromAction();assert.equal(calls.length,2);
 ctx.manualPaymentChecking=false;ctx.window.matchMedia=()=>({matches:true});ctx.addManualItemFromAction();assert.deepEqual(calls,["add","smooth","add","auto"]);
});
