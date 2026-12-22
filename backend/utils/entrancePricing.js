"use strict";

// REV-01A: single server-side source for regular rates and entrance discounts.
// No I/O; callers must enforce authentication, eligibility and identity uniqueness.
const CURRENT_ENTRANCE_POLICY = "percent_20_v1";
const LEGACY_ENTRANCE_POLICY = "legacy_fixed_50";
const CURRENT_DISCOUNT_PERCENT = 20;

const REGULAR_RATES = Object.freeze({
  pool_beach: Object.freeze({ day: 250, overnight: 300 }),
  beach_only: Object.freeze({ day: 150, overnight: 200 }),
});

function storedEntrancePolicy(value) {
  // Pre-revision rows and old fixture rows are historical, not new quotes.
  if (value == null || value === LEGACY_ENTRANCE_POLICY) return LEGACY_ENTRANCE_POLICY;
  if (value === CURRENT_ENTRANCE_POLICY) return CURRENT_ENTRANCE_POLICY;
  throw new RangeError("Unrecognized entrance pricing policy");
}

function getEntranceRates(entranceType, hasOvernight, policy = CURRENT_ENTRANCE_POLICY) {
  const type = String(entranceType || "pool_beach").toLowerCase() === "beach_only"
    ? "beach_only" : "pool_beach";
  const period = hasOvernight ? "overnight" : "day";
  const adult = REGULAR_RATES[type][period];
  const resolvedPolicy = storedEntrancePolicy(policy);
  // Calculate in centavos so future fractional peso amounts don't drift.
  const adultCents = adult * 100;
  const discountCents = resolvedPolicy === CURRENT_ENTRANCE_POLICY
    ? Math.round(adultCents * CURRENT_DISCOUNT_PERCENT / 100)
    : Math.min(adultCents, 5000);
  return {
    policy: resolvedPolicy,
    entranceType: type,
    period,
    adult,
    special: (adultCents - discountCents) / 100,
    deductionPerPax: discountCents / 100,
    discountRate: discountCents / adultCents,
  };
}

function count(value, label) {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 0) {
    throw new RangeError(label + " must be a non-negative whole number");
  }
  return value;
}

// Includes complimentary accommodation admissions FIRST. A discount can only
// be claimed once for each remaining chargeable person; identity deduplication
// is performed by the online-claim/Front Desk layers before passing a count.
function calculateEntranceQuote({
  entranceType,
  hasOvernight,
  guestCount,
  includedFreeEntrancePax = 0,
  eligibleGuestCount = 0,
  policy = CURRENT_ENTRANCE_POLICY,
}) {
  const rates = getEntranceRates(entranceType, hasOvernight, policy);
  const guests = count(guestCount, "Guest count");
  const included = Math.min(guests, count(includedFreeEntrancePax, "Included entrance count"));
  const chargeable = guests - included;
  const eligible = count(eligibleGuestCount, "Eligible guest count");
  if (eligible > chargeable) throw new RangeError("Eligible guests cannot exceed chargeable entrance guests");
  const grossCents = Math.round(rates.adult * 100) * chargeable;
  const discountCents = Math.round(rates.deductionPerPax * 100) * eligible;
  if (!Number.isSafeInteger(grossCents) || !Number.isSafeInteger(discountCents)) {
    throw new RangeError("Entrance quote exceeds safe money precision");
  }
  return {
    ...rates,
    guestCount: guests,
    includedFreeEntrancePax: included,
    chargeableGuests: chargeable,
    eligibleGuestCount: eligible,
    grossEntranceFee: grossCents / 100,
    discountAmount: discountCents / 100,
    netEntranceFee: (grossCents - discountCents) / 100,
  };
}

module.exports = {
  CURRENT_ENTRANCE_POLICY,
  LEGACY_ENTRANCE_POLICY,
  CURRENT_DISCOUNT_PERCENT,
  REGULAR_RATES,
  storedEntrancePolicy,
  getEntranceRates,
  calculateEntranceQuote,
};
