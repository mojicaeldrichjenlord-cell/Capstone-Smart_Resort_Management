-- Explicitly apply to the approved database. No automatic production migration.
CREATE TABLE IF NOT EXISTS reservation_refunds (
  reservation_id INT NOT NULL PRIMARY KEY,
  payment_transaction_id INT NOT NULL,
  requested_by_customer_id INT NOT NULL,
  amount DECIMAL(12,2) NOT NULL,
  status ENUM('pending','refunded') NOT NULL DEFAULT 'pending',
  requested_at_utc DATETIME NOT NULL,
  refunded_at_utc DATETIME NULL,
  refunded_by_admin_id INT NULL,
  refunded_by_admin_name VARCHAR(255) NULL,
  refund_method ENUM('paypal','cash','other') NULL,
  refund_reference VARCHAR(120) NULL,
  UNIQUE KEY uq_refund_payment (payment_transaction_id),
  UNIQUE KEY uq_refund_reference (refund_reference),
  KEY idx_refund_status_date (status, requested_at_utc),
  KEY idx_refunded_date (refunded_at_utc),
  CONSTRAINT fk_refund_reservation FOREIGN KEY (reservation_id) REFERENCES reservations(id) ON DELETE RESTRICT,
  CONSTRAINT fk_refund_payment FOREIGN KEY (payment_transaction_id) REFERENCES payment_transactions(id) ON DELETE RESTRICT,
  CONSTRAINT chk_refund_positive CHECK (amount > 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
