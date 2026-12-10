-- Apply explicitly to the TESTING schema before testing REV-01. No production auto-migration.
CREATE TABLE IF NOT EXISTS reservation_cancellation_audit (
 reservation_id BIGINT UNSIGNED NOT NULL PRIMARY KEY,
 staff_id BIGINT UNSIGNED NOT NULL,
 staff_name VARCHAR(255) NOT NULL,
 staff_role VARCHAR(32) NOT NULL,
 previous_status VARCHAR(32) NOT NULL,
 reason VARCHAR(100) NOT NULL,
 detail VARCHAR(300) NULL,
 cancelled_at DATETIME NOT NULL,
 KEY idx_cancelled_staff (staff_id, cancelled_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
