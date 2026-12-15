"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const {hasConsent,ACCOUNT_TERMS_VERSION,BOOKING_TERMS_VERSION}=require("../utils/termsConsent");
const read=p=>fs.readFileSync(path.join(__dirname,"../..",p),"utf8");
test("UI-138 requires true and exact version for each purpose",()=>{
  for(const v of [ACCOUNT_TERMS_VERSION,BOOKING_TERMS_VERSION]){
    assert.equal(hasConsent({terms_accepted:true,terms_version:v},v),true);
    for(const b of [{},{terms_accepted:"true",terms_version:v},{terms_accepted:true,terms_version:"old"}])assert.equal(hasConsent(b,v),false);
  }
  assert.notEqual(ACCOUNT_TERMS_VERSION,BOOKING_TERMS_VERSION);
});
test("UI-138 online reservation fails before DB work without consent",async()=>{
  const s=read("backend/controllers/shared/bookingController.js");
  const a=s.indexOf("async function createReservation("),b=s.indexOf("  const {",a);
  const fn=vm.runInNewContext(s.slice(a,b)+"return true; }\ncreateReservation",{hasConsent,BOOKING_TERMS_VERSION});
  await assert.rejects(fn({source:"online",body:{}}),e=>e.status===400);
  assert.equal(await fn({source:"manual",body:{}}),true);
  assert.equal(await fn({source:"online",body:{terms_accepted:true,terms_version:BOOKING_TERMS_VERSION}}),true);
  assert.ok(s.indexOf("UPDATE reservations SET booking_terms_version")<s.indexOf("await connection.commit()"));
});
test("UI-138 account checkbox and modal default unchecked",()=>{
  const h=read("frontend/authHTML/register.html"),j=read("frontend/authJS/register.js");
  assert.match(h,/id="accountTermsAccepted" required/);
  assert.doesNotMatch(h,/id="accountTermsAccepted"[^>]*\schecked/);
  assert.match(h,/id="registerSubmitBtn" disabled/);
  assert.match(j,/terms_version: "account-2026-11-30-v1"/);
  assert.match(h,/id="accountTermsDialog"/);
});
test("UI-138 migration additive and no retroactive acceptance",()=>{
 const s=read("backend/sql/terms_consent_ui138.sql");
 for(const c of ["account_terms_version","account_terms_accepted_at","booking_terms_version","booking_terms_accepted_at"])assert.match(s,new RegExp(c));
 assert.doesNotMatch(s,/UPDATE\s+(?:users|reservations)|DROP\s+TABLE|DELETE\s+FROM/i);
});

test("UI-138D cancellation window and manual refund instructions match versioned booking terms",()=>{
 const html=read("frontend/customerHTML/booking-payment.html"),js=read("frontend/customerJS/booking-payment.js");
 assert.ok(html.includes("Version: "+BOOKING_TERMS_VERSION));
 assert.ok(js.includes('const BOOKING_TERMS_VERSION = "'+BOOKING_TERMS_VERSION+'"'));
 assert.match(html,/within 24 hours of booking and before scheduled check-in begins/);
 assert.match(html,/After the cancellation window closes, the downpayment is non-refundable/);
 assert.match(html,/Guest no-shows are non-refundable/);
 assert.match(html,/Pending Refund record based on the verified payment/);
 assert.equal(hasConsent({terms_accepted:true,terms_version:"booking-2026-11-30-v2"},BOOKING_TERMS_VERSION),false);
 assert.match(html,/Refunds are not processed automatically upon cancellation/);
 assert.equal(hasConsent({terms_accepted:true,terms_version:"booking-2026-12-13-v3"},BOOKING_TERMS_VERSION),false);
 assert.match(html,/at least two calendar days/);
 assert.match(html,/must be paid in cash at the Front Desk/);
 assert.match(html,/Submitted reservations cannot be rescheduled online/);
 assert.match(html,/official Facebook page/);
 assert.match(html,/0956-912-5625/);
 assert.match(html,/0967-817-0662/);
 assert.equal(hasConsent({terms_accepted:true,terms_version:"booking-2026-11-30-v1"},BOOKING_TERMS_VERSION),false);
});

test("REV-19 only the current booking consent version is accepted",()=>{
 assert.equal(BOOKING_TERMS_VERSION,"booking-2026-12-15-v5");
 assert.equal(hasConsent({terms_accepted:true,terms_version:"booking-2026-12-13-v4"},BOOKING_TERMS_VERSION),false);
 assert.equal(hasConsent({terms_accepted:true,terms_version:"booking-2026-12-13-v3"},BOOKING_TERMS_VERSION),false);
 assert.equal(hasConsent({terms_accepted:true,terms_version:BOOKING_TERMS_VERSION},BOOKING_TERMS_VERSION),true);
});
