-- REV-01C: apply after REV-01A and REV-01B, isolated test DB only.
ALTER TABLE reservations
  ADD COLUMN online_discount_amount DECIMAL(10,2) NOT NULL DEFAULT 0.00;

-- Identity images, names, dates and ID numbers are not stored.
-- A claim is used once, and each person/document can be claimed once per booking.
CREATE TABLE reservation_online_discount_claims (
  claim_id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  reservation_id INT NOT NULL,
  discount_type ENUM('senior','pwd') NOT NULL,
  person_hash CHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  document_hash CHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (claim_id),
  UNIQUE KEY uq_online_claim_person (reservation_id, person_hash),
  UNIQUE KEY uq_online_claim_document (reservation_id, document_hash),
  CONSTRAINT fk_online_discount_reservation FOREIGN KEY (reservation_id) REFERENCES reservations(id) ON DELETE CASCADE
) ENGINE=InnoDB;
