"use strict";
// Stage Payment-18: UI-only checkout regression guard.
// No PayPal sandbox call, network call, booking write, or Aiven access.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "../../frontend");
const html = fs.readFileSync(path.join(root, "customerHTML/booking-payment.html"), "utf8");
const css = fs.readFileSync(path.join(root, "customerCSS/booking-payment-minimal.css"), "utf8");
const script = fs.readFileSync(path.join(root, "customerJS/booking-payment.js"), "utf8");

function occurrences(input, literal) {
  return input.split(literal).length - 1;
}

test("payment page loads scoped minimalist stylesheet and preserves PayPal SDK element", () => {
  assert.match(html, /<body class="customer-payment-page(?: customer-manager-tone)?" data-customer-compact="booking-payment">/);
  assert.match(html, /booking-payment-minimal\.css/);
  assert.ok(html.indexOf("booking-payment-minimal.css") > html.indexOf("booking-payment.css"));
  assert.match(html, /<paypal-button\s+id="paypalButton"\s+type="pay"\s+hidden/);
  assert.match(html, /<option value="paypal" selected>PayPal<\/option>/);
  assert.match(html, /booking-payment\.js\?v=20261227-free-entrance/);
});

test("all payment and transaction IDs used by existing JS remain exactly once", () => {
  for (const id of [
    "reservationSummaryList", "paymentMethod", "paymentReminderNote",
    "paypalPaymentSection", "paypalDownpaymentAmount", "paypalSdkStatus",
    "paypalButton", "paymentMessage", "paymentAccommodationTotal",
    "paymentDownpayment", "paymentRemaining", "paymentEntranceFee",
    "paymentFrontDeskReminder", "policyPaymentStatusText", "paymentPageIntro",
    "cancelTransactionModal", "continueBookingBtn", "confirmCancelTransactionBtn"
  ]) {
    assert.equal(occurrences(html, 'id="' + id + '"'), 1, "ID lost/duplicated: " + id);
  }
  assert.match(script, /currentDownpaymentAmount\s*=\s*downpayment/);
  assert.match(script, /const downpayment = accommodationTotal \* 0\.5/);
  assert.match(script, /formatMoney\(remaining \+ onsiteEntrance\)/);
  assert.match(script, /paypalButton\.addEventListener\("click"/);
});

test("UI-137 booking summary combines accommodation and totals before PayPal in responsive grid", () => {
  assert.match(html, /class="payment-grid"/);
  const summaryStart = html.indexOf('class="section-box payment-reservation"');
  const summaryEnd = html.indexOf("</section>", summaryStart);
  const summary = html.slice(summaryStart, summaryEnd);
  assert.match(summary, />Booking Summary<\/h2>/);
  assert.match(summary, /id="reservationSummaryList"/);
  assert.match(summary, /class="payment-totals"/);
  assert.match(summary, /id="paymentDownpayment"/);
  assert.match(summary, /id="paymentFrontDeskReminder"/);
  assert.match(summary, /class="payment-note"/);
  assert.doesNotMatch(html, /<h2>(?:Reservation Summary|Payment Breakdown)<\/h2>/);
  assert.doesNotMatch(html, /class="section-box payment-totals"/);
  assert.ok(summaryEnd < html.indexOf('class="section-box payment-checkout"'));
  assert.ok(html.indexOf('class="section-box payment-checkout"') < html.indexOf('id="bookingTermsDialog"'));
  assert.match(css, /grid-template-areas:\s*"summary checkout"/);
  assert.match(css, /grid-template-areas:\s*"summary"\s*"checkout"/);
  assert.match(css, /@media \(max-width: 680px\)/);
  assert.match(css, /booking-summary-grid\s*\{[^}]*grid-template-columns:\s*minmax\(0, 1fr\)/);
  assert.match(html, /placeholder="Enter any additional notes about your payment or reservation\."/);
  assert.doesNotMatch(html, /Kung may nais/);
});

test("breakdown emphasizes pay-now, distinguishes onsite and retains estimates", () => {
  assert.match(html, /Downpayment due now \(50%\)/);
  assert.match(html, /Remaining balance at resort/);
  assert.match(html, /Estimated entrance fee \(onsite\)/);
  assert.match(html, /Estimated total due at resort/);
  assert.match(html, /Down payment is based on the accommodation total only/);
  assert.match(html, /only an estimate for the first day/);
  assert.match(css, /\.customer-payment-page \.payment-due-row/);
  assert.match(css, /--checkout-teal:\s*#0f766e/);
  assert.match(css, /--checkout-page:\s*#f8fafc/);
  assert.match(css, /--checkout-border:\s*#e2e8f0/);
});

test("all six resort policies remain visible; no cancellation flow removed", () => {
  for (const num of ["01","02","03","04","05","06"]) {
    assert.match(html, new RegExp("<span>" + num + "</span>"));
  }
  assert.match(html, /online reservations are confirmed automatically/i);
  assert.match(html, /Guests are responsible for damaged items/);
  assert.match(html, /Additional charges may be added by admin\/staff/);
  assert.match(html, /additional entrance fee of ₱100/);
  assert.match(html, /By continuing with PayPal, you agree/);
  assert.match(html, /pendingExitUrl/);
  assert.match(html, /confirmCancelTransactionBtn/);
});

test("neutral styles are scoped; legacy QR code and JS stay untouched", () => {
  assert.match(css, /\.customer-payment-page \.payment-breakdown/);
  assert.match(css, /\.customer-payment-page \.resort-policy-reminder/);
  assert.match(css, /\.customer-payment-page \.paypal-payment-section/);
  assert.match(css, /\.customer-payment-page \.policy-item/);
  assert.match(css, /\.customer-payment-page #paypalButton/);
  assert.match(script, /getSignedCheckoutAuthorization/);
  assert.match(script, /setupQrModal\(\)/);
  assert.match(script, /setupPaymentForm\(\)/);
});

test("UI-138 terms are unchecked and PayPal is gated without changing amounts",()=>{assert.match(html,/id="bookingTermsAccepted"/);assert.doesNotMatch(html,/id="bookingTermsAccepted"[^>]*\schecked/);assert.match(html,/id="bookingTermsDialog"/);assert.match(script,/if \(isSubmittingReservation \|\| !bookingTermsAccepted\(\)\)/);assert.match(script,/terms_version: BOOKING_TERMS_VERSION/);assert.match(script,/button.hidden = idScanBusy \|\| hasUnrecognizedIdPhotos\(\) \|\| !paypalReady \|\| !bookingTermsAccepted\(\)/);});


test("UI-137B only accommodation items scroll when the list exceeds its compact height", () => {
  assert.match(html, /id="reservationSummaryList"[^>]*role="region"[^>]*aria-labelledby="accommodationSummaryHeading"[^>]*tabindex="0"/);
  assert.match(html, /booking-payment-minimal\.css\?v=20261223-rev01e/);
  const rule = css.match(/\.customer-payment-page \.booking-summary-details #reservationSummaryList\s*\{([^}]+)\}/)?.[1] || "";
  assert.match(rule, /max-height:\s*224px/);
  assert.match(rule, /overflow-y:\s*auto/);
  assert.match(rule, /overflow-x:\s*hidden/);
  assert.match(css, /#reservationSummaryList:focus-visible/);
  assert.match(css, /max-height:\s*min\(248px, 45dvh\)/);
  assert.doesNotMatch(css, /\.customer-payment-page \.payment-totals\s*\{[^}]*overflow-y:\s*(?:auto|scroll)/);
});

test("Checkout currency amounts never split across lines",()=>{
 assert.match(css,/\.customer-payment-page :is\(\.payment-row,\.paypal-amount-row\) > strong\s*\{[^}]*flex: 0 0 auto;[^}]*white-space: nowrap;[^}]*overflow-wrap: normal;/);
});

test("REV-01B both payment options are visible and only a full booking includes the estimate",()=>{
 assert.match(html,/id="onlinePaymentType"/);assert.match(html,/<option value="downpayment" selected>/);
 assert.match(html,/<option value="full">/);assert.match(script,/currentCheckoutAmount = isFull \? accommodationTotal \+ netEntranceFee : downpayment/);
 assert.match(script,/const onsiteEntrance = isFull \? 0 : entranceFee/);
 assert.match(script,/payment_type: getOnlinePaymentType\(\)/);
 assert.match(script,/getPendingDraftPaymentType\(\)/);
 assert.match(script,/data\.demoPayment/);
});

test("REV-01B live UI calculation switches between 50% and full without double-counting entrance",()=>{
 const vm=require("node:vm");
 const nodes=new Map(), store=new Map();
 const node=id=>{if(!nodes.has(id))nodes.set(id,{value:"",textContent:"",innerHTML:"",disabled:false,checked:true,style:{},setAttribute(){},appendChild(){}});return nodes.get(id);};
 const sandbox={document:{addEventListener(){},getElementById:node,createElement(){return {setAttribute(){},addEventListener(){},appendChild(){}}}},sessionStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)}};
 vm.createContext(sandbox);vm.runInContext(script,sandbox);
 vm.runInContext(`
  bookingDraft={user_id:9,guest_count:2,entrance_type:"pool_beach",items:[{accommodation_id:1,slot_type:"night",check_in_date:"2026-12-28"}]};
  getAccommodationById=()=>({name:"Fixture",category_name:"Room",max_capacity:4,free_entrance_pax:1});
  getSlotOptions=()=>[{value:"night",price:1000,label:"Night",start:"19:00:00",end:"05:00:00"}];
  updateQrPlaceholder=()=>{};
 `,sandbox);
 node("onlinePaymentType").value="downpayment";
 vm.runInContext("renderDraftSummary()",sandbox);
 assert.equal(node("paymentDownpayment").textContent,"₱500.00");
 assert.equal(node("paymentFrontDeskReminder").textContent,"₱800.00");
 node("onlinePaymentType").value="full";
 vm.runInContext("renderDraftSummary()",sandbox);
 assert.equal(node("paymentDownpayment").textContent,"₱1,300.00");
 assert.equal(node("paymentRemaining").textContent,"₱0.00");
 assert.equal(node("paymentFrontDeskReminder").textContent,"₱0.00");
 assert.match(node("paymentEntranceLabel").textContent,/before ID discount.*1 chargeable guest/);
 assert.equal(node("paymentEntranceGross").textContent,"₱600.00");
 assert.equal(node("paymentFreeEntranceAmount").textContent,"−₱300.00");
 assert.match(node("paymentFreeEntranceLabel").textContent,/1 guest/);
 vm.runInContext('onlineIdClaims=[{kind:"senior",token:"synthetic",expiresAt:Date.now()+60000}]; renderDraftSummary()',sandbox);
 assert.equal(node("paymentDownpayment").textContent,"₱1,240.00");
 assert.equal(node("paymentDiscountAmount").textContent,"−₱60.00");
 node("onlinePaymentType").value="downpayment";
 vm.runInContext("renderDraftSummary()",sandbox);
 assert.equal(node("paymentDownpayment").textContent,"₱500.00");
 assert.equal(node("paymentDiscountRow").hidden,true);
 const sig=vm.runInContext('getPayPalDraftSignature("full")',sandbox);
 store.set("smartresort_paypal_pending_v1",JSON.stringify({bookingId:17,draftSignature:sig}));
 node("onlinePaymentType").value="downpayment";
 vm.runInContext("restorePendingPaymentType(); syncBookingConsent()",sandbox);
 assert.equal(node("onlinePaymentType").value,"full");
 assert.equal(node("onlinePaymentType").disabled,true);
});


test("REV-01D camera and file input choices remain optional and reuse secure ID scan",()=>{
 assert.match(html,/id="captureDiscountIdFront"/);
 assert.match(html,/id="captureDiscountIdBack"/);
 assert.match(html,/capture="environment"/);
 assert.match(html,/id="discountIdCameraPreview" autoplay playsinline muted/);
 assert.match(script,/navigator\.mediaDevices\.getUserMedia\(\{audio:false,video:/);
 assert.match(script,/track\.stop\(\)/);
 assert.match(script,/form\.append\("front", draft\.front\)/);
 assert.match(script,/form\.append\("back", draft\.back\)/);
 assert.match(script,/window\.addEventListener\("pagehide"/);
});
test("REV-01D camera canceled during permission request immediately stops late stream",async()=>{
 const vm=require("node:vm");let stops=0,resolveStream;
 const elements=new Map();
 const el=id=>{if(!elements.has(id))elements.set(id,{value:"",style:{},open:false,showModal(){this.open=true},close(){this.open=false},play:async()=>{}});return elements.get(id);};
 const sandbox={document:{addEventListener(){},getElementById:el},sessionStorage:{getItem:()=>null},navigator:{mediaDevices:{getUserMedia:()=>new Promise(r=>resolveStream=r)}}};
 vm.createContext(sandbox);vm.runInContext(script,sandbox);
 vm.runInContext('checkoutInitializing=false; bookingDraft={};',sandbox);
 el("onlinePaymentType").value="full";
 const promise=vm.runInContext('openIdCamera("front")',sandbox);
 vm.runInContext('stopIdCamera()',sandbox);
 resolveStream({getTracks:()=>[{stop(){stops++}}]});
 await promise;
 assert.equal(stops,1);assert.equal(el("discountIdCameraDialog").open,false);
});
