"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const read = p => fs.readFileSync(path.join(__dirname,"../..",p),"utf8");
const css = read("frontend/frontdeskCSS/frontdesk-operation-dark-final.css");
const html = read("frontend/frontdeskHTML/frontdeskGuests.html");
const scope = "html[data-frontdesk-theme=\"dark\"] body.frontdesk-manager-tone :is(#guestAdjustmentModal, #entranceAdjustmentModal, #addAccommodationModal, #extendStayModal, #extraBedModal, #additionalChargesModal, #unpaidChargesModal, #accommodationBalanceModal, #finalCheckoutModal)";
function lum(hex) {
  const rgb = hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255)
    .map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);
  return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];
}
test("operation modal patch is screen-only, dark-only and loaded after shared theme",()=>{
  assert.match(css, /@media screen/);
  const blocks = css.match(/[^{}]+\{[^{}]*\}/g);
  assert.ok(blocks.length>15);
  for(const block of blocks) assert.ok(block.trim().startsWith(scope),block.slice(0,200));
  const link = "frontdesk-operation-dark-final.css?v=20261207-fd-final";
  assert.ok(html.indexOf(link)>html.indexOf("frontdesk-dark-fd01.css"));
  assert.ok(html.indexOf(link)>html.indexOf("frontdesk-compact-ui143c.css"));
  assert.ok(html.includes("frontdeskCheckout.css?v=20261206-checkout-dark"));
  for(const id of ["guestAdjustmentModal","entranceAdjustmentModal","addAccommodationModal","extendStayModal","extraBedModal","additionalChargesModal","unpaidChargesModal","accommodationBalanceModal","finalCheckoutModal"]) assert.ok(scope.includes("#"+id),id);
});
test("every explicit semantic color pair meets 4.5:1",()=>{
  let count=0;
  for(const block of css.match(/[^{}]+\{[^{}]*\}/g)){
    const bg=block.match(/background: (#[0-9a-f]{6}) !important;/)?.[1];
    const fg=block.match(/(?:^|\n)\s*color: (#[0-9a-f]{6}) !important;/)?.[1];
    if(!bg||!fg)continue;
    count++;
    const a=lum(bg),b=lum(fg);
    assert.ok((Math.max(a,b)+.05)/(Math.min(a,b)+.05)>=4.5,block.slice(0,220));
  }
  assert.ok(count>=15);
});
test("reported contrast surfaces and state-specific styles are covered",()=>{
  for(const sel of [".guest-adjustment-charge-preview",".guest-adjustment-payment-row.due-row",".guest-adjustment-note",".entrance-adjustment-breakdown",".entrance-breakdown-row.final-fee",".entrance-breakdown-row.remaining-fee",".entrance-breakdown-row.overpaid-fee",".current-entrance-adjustment-box.empty",".stay-preview",".stay-financial-note",".stay-availability-status.unavailable",'#addAccommodationSlotStatus[data-state="ready"]',".extra-bed-breakdown-row.due",".extra-bed-status-note.invalid",".additional-charges-form",".additional-charge-row.paid",".additional-charge-row.unpaid",".unpaid-summary-item.due",".unpaid-charges-state.error",".unpaid-charges-status-note.settled",".accommodation-balance-status-note.due"])assert.ok(css.includes(sel),sel);
  assert.match(css,/color: inherit !important/);
  assert.doesNotMatch(css,/\b(?:display|position|height|width|pointer-events)\s*:/);
});
