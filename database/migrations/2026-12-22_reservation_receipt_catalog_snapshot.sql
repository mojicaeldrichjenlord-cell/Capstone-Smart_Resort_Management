-- REV-03: additive, apply after REV-01 migrations on the isolated database.
-- New reservation items preserve the server catalog as shown when booked.
-- NULL name identifies older items with no booking-time snapshot; do not
-- backfill from the current catalog and pretend it was known at booking.
ALTER TABLE reservation_items
  ADD COLUMN receipt_catalog_name VARCHAR(255) NULL,
  ADD COLUMN receipt_catalog_amenities TEXT NULL,
  ADD COLUMN receipt_catalog_description TEXT NULL;
