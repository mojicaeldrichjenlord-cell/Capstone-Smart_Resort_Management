"use strict";
// reserved_at is written with NOW(); compare using the same MySQL session clock.
// Scheduled check-in dates/times are Philippine local time, independent of DB timezone.
// Return zero for invalid/missing/future booking timestamps or invalid schedules.
function cancellationSecondsSql(alias) {
  if (!["r", "reservations"].includes(alias)) throw Error("Unexpected reservation alias");
  return `CASE WHEN ${alias}.reserved_at IS NULL OR ${alias}.reserved_at > NOW() THEN 0
    ELSE GREATEST(0, LEAST(
      86400 - TIMESTAMPDIFF(SECOND, ${alias}.reserved_at, NOW()),
      COALESCE((SELECT MIN(CASE WHEN ci.check_in_date IS NULL OR ci.check_in_time IS NULL
        THEN 0 ELSE TIMESTAMPDIFF(SECOND, DATE_ADD(UTC_TIMESTAMP(), INTERVAL 8 HOUR),
          TIMESTAMP(ci.check_in_date, ci.check_in_time)) END)
        FROM reservation_items ci WHERE ci.reservation_id = ${alias}.id), 0)
    )) END`;
}
function canCustomerCancel(row) {
  return ["pending", "approved"].includes(String(row?.reservation_status ?? row?.status ?? "").trim().toLowerCase()) &&
    Number(row?.is_checked_in) === 0 && !row?.checked_in_at &&
    Number.isFinite(Number(row?.cancellation_seconds_remaining)) &&
    Number(row.cancellation_seconds_remaining) > 0;
}
module.exports = { cancellationSecondsSql, canCustomerCancel };
