-- UI-144: additive singleton map storage. Check SELECT DATABASE() before running.
-- No changes to map_markers, accommodations, bookings or payments.
CREATE TABLE IF NOT EXISTS resort_map_layout (
  id TINYINT UNSIGNED NOT NULL PRIMARY KEY,
  version INT UNSIGNED NOT NULL DEFAULT 0,
  current_mime VARCHAR(32) NULL,
  current_data MEDIUMBLOB NULL,
  previous_mime VARCHAR(32) NULL,
  previous_data MEDIUMBLOB NULL,
  previous_available TINYINT(1) NOT NULL DEFAULT 0,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
INSERT IGNORE INTO resort_map_layout (id, version) VALUES (1, 0);
SELECT id, version, current_mime, previous_available FROM resort_map_layout WHERE id = 1;
