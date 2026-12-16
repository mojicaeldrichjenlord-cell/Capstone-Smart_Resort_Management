-- Batch E extension: apply only after validating the existing ledger and taking an approved backup.
-- Append the new enum value without reordering existing values.
ALTER TABLE reservation_email_notifications
  MODIFY COLUMN kind ENUM('confirmation','checkin_reminder','cancellation') NOT NULL;
-- No backfill. Only explicit, successfully committed cancellations receive a new UTC timestamp.
ALTER TABLE reservations
  ADD COLUMN explicit_cancelled_at_utc DATETIME NULL DEFAULT NULL;
