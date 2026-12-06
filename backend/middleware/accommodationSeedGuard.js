"use strict";

// Fail closed: setup samples are permitted only in the designated test schema
// with an explicit, server-side opt-in. Never enable on the live deployment.
function isAccommodationSeedEnabled(env) {
  return env.NODE_ENV === "test" &&
    env.ALLOW_ACCOMMODATION_SEED === "true" &&
    env.DB_NAME === "arvic_restore_test_20261020" &&
    !env.RENDER;
}

function requireAccommodationSeedEnabled(req, res, next) {
  if (!isAccommodationSeedEnabled(process.env)) {
    return res.status(403).json({
      success: false,
      message: "Accommodation seeding is disabled outside the explicitly enabled test environment.",
    });
  }
  return next();
}

module.exports = { isAccommodationSeedEnabled, requireAccommodationSeedEnabled };
