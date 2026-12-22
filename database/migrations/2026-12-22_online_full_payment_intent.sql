-- REV-01B: apply only to the isolated local/restored DB, after REV-01A.
-- Historical bookings retain the original 50% PayPal plan.
-- All new values are owned by the backend, never client-calculated.
ALTER TABLE reservations
  ADD COLUMN online_payment_type ENUM('downpayment','full') NOT NULL DEFAULT 'downpayment',
  ADD COLUMN online_accommodation_amount DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  ADD COLUMN online_entrance_amount DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  ADD COLUMN online_demo_capture TINYINT(1) NOT NULL DEFAULT 0;
-- paid_amount remains accommodation-only; entrance_fee_collected is separate.
-- payment_transactions.amount remains the real provider capture amount.
