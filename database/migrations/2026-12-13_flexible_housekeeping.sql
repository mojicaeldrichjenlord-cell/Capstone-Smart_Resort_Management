-- REV-17: testing-only until production migration is separately approved.
-- Existing checkout task links and proof rows stay intact; NULL means routine cleaning.
-- Multiple completed tasks allowed; at most one unfinished task per accommodation.
ALTER TABLE housekeeping_tasks
  MODIFY COLUMN reservation_item_id INT NULL,
  ADD COLUMN active_accommodation_id INT GENERATED ALWAYS AS
    (CASE WHEN status <> 'verified_ready' THEN accommodation_id ELSE NULL END) STORED,
  ADD UNIQUE KEY uq_housekeeping_active_accommodation (active_accommodation_id);
