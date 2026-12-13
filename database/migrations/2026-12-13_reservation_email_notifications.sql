-- REV-18: durable notification ledger. Apply only after approved backup.
CREATE TABLE IF NOT EXISTS reservation_email_notifications (
 id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
 reservation_id INT NOT NULL,
 kind ENUM('confirmation','checkin_reminder') NOT NULL,
 status ENUM('pending','sending','sent','skipped','review') NOT NULL DEFAULT 'pending',
 created_at_utc DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 claimed_at_utc DATETIME NULL,
 sent_at_utc DATETIME NULL,
 provider_message_id VARCHAR(255) NULL,
 result_code VARCHAR(80) NULL,
 UNIQUE KEY uq_reservation_email_kind (reservation_id,kind),
 KEY idx_reservation_email_queue (status,id),
 CONSTRAINT fk_reservation_email_reservation FOREIGN KEY (reservation_id) REFERENCES reservations(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
