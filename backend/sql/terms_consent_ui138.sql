-- UI-138: additive consent metadata. Run ONLY on the explicitly selected target schema.
-- No backfill: existing accounts/reservations retain NULL, never imply historical acceptance.
-- Idempotent for MySQL 8. Run SELECT DATABASE() and verify before executing.
SELECT DATABASE() AS target_schema;
SET @ddl = IF(EXISTS(SELECT 1 FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'users' AND COLUMN_NAME = 'account_terms_version'), 'SELECT 1', 'ALTER TABLE users ADD COLUMN account_terms_version VARCHAR(64) NULL');
PREPARE consent_stmt FROM @ddl;
EXECUTE consent_stmt;
DEALLOCATE PREPARE consent_stmt;

SET @ddl = IF(EXISTS(SELECT 1 FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'users' AND COLUMN_NAME = 'account_terms_accepted_at'), 'SELECT 1', 'ALTER TABLE users ADD COLUMN account_terms_accepted_at DATETIME NULL');
PREPARE consent_stmt FROM @ddl;
EXECUTE consent_stmt;
DEALLOCATE PREPARE consent_stmt;

SET @ddl = IF(EXISTS(SELECT 1 FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'reservations' AND COLUMN_NAME = 'booking_terms_version'), 'SELECT 1', 'ALTER TABLE reservations ADD COLUMN booking_terms_version VARCHAR(64) NULL');
PREPARE consent_stmt FROM @ddl;
EXECUTE consent_stmt;
DEALLOCATE PREPARE consent_stmt;

SET @ddl = IF(EXISTS(SELECT 1 FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'reservations' AND COLUMN_NAME = 'booking_terms_accepted_at'), 'SELECT 1', 'ALTER TABLE reservations ADD COLUMN booking_terms_accepted_at DATETIME NULL');
PREPARE consent_stmt FROM @ddl;
EXECUTE consent_stmt;
DEALLOCATE PREPARE consent_stmt;
SELECT TABLE_NAME,COLUMN_NAME FROM information_schema.COLUMNS WHERE TABLE_SCHEMA=DATABASE() AND COLUMN_NAME IN ('account_terms_version','account_terms_accepted_at','booking_terms_version','booking_terms_accepted_at');
