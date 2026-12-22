-- REV-05, apply on isolated/restored database before the new API/frontend.
-- Existing tasks (including any legacy overlap) are preserved as Normal.
-- Staff workload is serialized using the assigned users row and a locking
-- read of outstanding tasks in the application transaction. Existing unique
-- active_accommodation_id protection remains unchanged.
ALTER TABLE housekeeping_tasks
  ADD COLUMN priority ENUM('normal','urgent') NOT NULL DEFAULT 'normal',
  ADD INDEX ix_rev05_hk_staff_workload (assigned_to,status,id);
