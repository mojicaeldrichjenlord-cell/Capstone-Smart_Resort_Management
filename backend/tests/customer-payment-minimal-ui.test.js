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
  assert.match(html, /booking-payment\.js\?v=20261209-checkout-fix1/);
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
  assert.match(script, /formatMoney\(remaining \+ entranceFee\)/);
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
  assert.match(css, /\.customer-payment-page \.payment-row:nth-child\(2\)/);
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

test("UI-138 terms are unchecked and PayPal is gated without changing amounts",()=>{assert.match(html,/id="bookingTermsAccepted"/);assert.doesNotMatch(html,/id="bookingTermsAccepted"[^>]*\schecked/);assert.match(html,/id="bookingTermsDialog"/);assert.match(script,/if \(isSubmittingReservation \|\| !bookingTermsAccepted\(\)\)/);assert.match(script,/terms_version: BOOKING_TERMS_VERSION/);assert.match(script,/button.hidden = !paypalReady \|\| !bookingTermsAccepted\(\)/);});


test("UI-137B only accommodation items scroll when the list exceeds its compact height", () => {
  assert.match(html, /id="reservationSummaryList"[^>]*role="region"[^>]*aria-labelledby="accommodationSummaryHeading"[^>]*tabindex="0"/);
  assert.match(html, /booking-payment-minimal\.css\?v=20261130-ui137b/);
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
