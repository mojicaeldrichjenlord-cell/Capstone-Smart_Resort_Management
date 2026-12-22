-- REV-01A: preserve historical entrance pricing and explicitly version new bookings.
-- Apply to an isolated restored/local database BEFORE starting the revision backend.
-- Never run automatically against production from tests; release migration is separate.
-- New booking code explicitly writes percent_20_v1. The default labels pre-existing
-- rows as legacy_fixed_50 without touching balances, paid amounts or discount rows.
ALTER TABLE reservations
  ADD COLUMN entrance_discount_policy ENUM('legacy_fixed_50','percent_20_v1')
    NOT NULL DEFAULT 'legacy_fixed_50';
