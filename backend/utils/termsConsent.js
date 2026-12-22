"use strict";
const ACCOUNT_TERMS_VERSION = "account-2026-11-30-v1";
const BOOKING_TERMS_VERSION = "booking-2026-12-22-two-payment-options-v1";
function hasConsent(body, version) {
  return body?.terms_accepted === true && body?.terms_version === version;
}
module.exports = { ACCOUNT_TERMS_VERSION, BOOKING_TERMS_VERSION, hasConsent };
