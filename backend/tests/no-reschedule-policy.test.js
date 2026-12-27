const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const repo = path.resolve(__dirname, "../..");
const read = (p) => fs.readFileSync(path.join(repo,p), "utf8");
const { hasConsent, BOOKING_TERMS_VERSION } = require("../utils/termsConsent");
const { matchGeneralPolicyQuestion, getPolicyReply, policyPromptLines } = require("../controllers/ai/resortPolicyKnowledge");

test("reservation warning appears before Next to Payment", () => {
  const html = read("frontend/customerHTML/booking.html");
  assert.ok(html.indexOf("NO RESCHEDULE POLICY") >= 0);
  assert.ok(html.indexOf("NO RESCHEDULE POLICY") < html.indexOf('id="nextToPaymentBtn"'));
});
test("payment warning precedes mandatory consent; terms match the server and public policies", () => {
  const html = read("frontend/customerHTML/booking-payment.html");
  assert.ok(html.indexOf("NO RESCHEDULE POLICY") >= 0);
  assert.ok(html.indexOf("NO RESCHEDULE POLICY") < html.indexOf('id="bookingTermsAccepted"'));
  assert.match(html, /including the No Reschedule Policy/);
  assert.match(html, /<h3>No Reschedule Policy<\/h3>/);
  assert.ok(html.includes("Version: "+BOOKING_TERMS_VERSION));
  assert.ok(read("frontend/customerJS/booking-payment.js").includes('const BOOKING_TERMS_VERSION = "'+BOOKING_TERMS_VERSION+'"'));
  assert.match(read("frontend/customerHTML/landing.html"), /<strong>No Reschedule Policy:/);
  assert.equal(hasConsent({terms_accepted:true,terms_version:BOOKING_TERMS_VERSION},BOOKING_TERMS_VERSION),true);
  assert.equal(hasConsent({terms_accepted:true,terms_version:"booking-2026-12-16-hold-v1"},BOOKING_TERMS_VERSION),false);
});
test("legacy customer modification handler rejects requests without touching bookings", async () => {
  const source = read("backend/controllers/shared/bookingController.js");
  const start = source.indexOf("exports.requestBookingModification =");
  assert.ok(start>=0);
  const context = {exports:{},db:new Proxy({}, {get(){throw Error("Unexpected DB access");}})};
  vm.runInNewContext(source.slice(start),context);
  for(const body of [{requested_check_in_date:"2026-12-25"},{requested_slot_type:"night"},{requested_guest_count:3},{requested_note:"new note"},{user_id:999}]) {
    const result = await context.exports.requestBookingModification({params:{id:101},customerUser:{id:1},body},{status(code){assert.equal(code,403);return this;},json(payload){return payload;}});
    assert.match(result.message,/No Reschedule Policy/);
  }
  const route=read("backend/routes/bookingRoutes.js");
  assert.match(route,/modification-request[\s\S]{0,250}requireCustomerAuth[\s\S]{0,250}requestBookingModification/);
  assert.match(route,/extend-stay[\s\S]{0,250}requireFrontDeskAuth/);
});
test("AI policy guidance agrees in all supported languages", () => {
  for(const question of ["Can I reschedule my booking?","Pwede po ba i-reschedule ang booking?","Can I change my reservation date?"]) assert.equal(matchGeneralPolicyQuestion(question),"rescheduling");
  assert.match(policyPromptLines(),/No rescheduling is allowed/);
  for(const locale of ["english","tagalog","taglish","spanish","mandarin"]) assert.ok(getPolicyReply("rescheduling",locale));
  const source=read("frontend/js/ai-chat.js");
  const start=source.indexOf("function offlineCancellationReply("),end=source.indexOf("function getEnglishFallbackReply(",start);
  const fn=vm.runInNewContext(source.slice(start,end)+"\nofflineCancellationReply");
  for(const locale of ["english","tagalog","taglish"]) assert.match(fn("can i reschedule my booking?",{},locale).reply,/reschedul/i);
});

test("public resort policies state the implemented booking and onsite rules", () => {
  const page=read("frontend/customerHTML/landing.html");
  const start=page.indexOf('<section id="policies"'),end=page.indexOf('</section>',start);
  assert.ok(start>=0 && end>start);
  const policies=page.slice(start,end);
  for(const pattern of [
    /at least two calendar days in advance/i,
    /fixed; extended 22- or 23-hour slots/i,
    /combined capacity of the selected accommodations/i,
    /PayPal only: choose a 50% accommodation downpayment or 100% payment of accommodation and estimated initial entrance fees/i,
    /30-minute payment hold/i,
    /No Reschedule Policy/i,
    /within 24 hours of making the booking.*scheduled check-in has not begun/i,
    /Refunds are not automatic or guaranteed/i,
    /Any remaining accommodation balance must be paid in cash/i,
    /Walk-in reservations are for same-day stays/i,
    /valid transaction reference and proof of payment/i,
    /all outstanding accommodation balances, entrance fees, and other charges must be settled before checkout/i,
  ]) assert.match(policies,pattern);
});
