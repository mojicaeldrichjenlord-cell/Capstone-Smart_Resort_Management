const { findOverlappingDraftItems } = require("../../utils/reservationOverlap");
const { extractCustomerNote } = require("../../utils/customerBookingNote");
const { hasValidNameParts, NAME_ERROR } = require("../../utils/guestInputValidation");
﻿// ============================================================
// COMMENTED VERSION
// This copy keeps the same logic and adds block comments so groupmates can follow the code easier.
// ============================================================

const db = require("../../config/db");
const { BOOKING_TERMS_VERSION, hasConsent } = require("../../utils/termsConsent");
const { cancellationSecondsSql, canCustomerCancel } = require("../../utils/customerCancellationWindow");
const { createPendingCustomerRefund, customerRefundView } = require("../../utils/reservationRefunds");
const { updateAdminBookingStatus } = require("../admin/adminBookingController");
const fs = require("fs");
const { getVerifiedImageMime, MAX_PROOF_BYTES } = require("../../utils/paymentProofAccess");

// ============================================================
// BLOCK: Normalize text
// Purpose: Handles the normalize text part of this file.
// ============================================================
function normalizeText(value) {
  return String(value || "").trim();
}

function normalizeNullableText(value) {
  const text = String(value || "").trim();
  return text ? text : null;
}

// ============================================================
// BLOCK: To number
// Purpose: Handles the to number part of this file.
// ============================================================
function toNumber(value, fallback = 0) {
  const num = Number(value);
  return Number.isFinite(num) ? num : fallback;
}

// ============================================================
// BLOCK: Normalize contact number
// Purpose: Handles the normalize contact number part of this file.
// ============================================================

function formatLocalDateOnly(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    return "";
  }

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function normalizeReferenceNumber(value) {
  // Preserve the submitted characters so validation can reject malformed input.
  return String(value ?? "");
}

function validateReferenceNumberByMethod(referenceNumber, paymentMethod) {
  const cleanMethod = String(paymentMethod || "").toLowerCase();
  const digits = normalizeReferenceNumber(referenceNumber);
  const digitsOnly = !/[^0-9]/.test(digits);

  if (cleanMethod === "gcash") {
    return {
      valid: digitsOnly && digits.length === 13,
      message: "GCash reference number must be exactly 13 digits.",
      digits,
    };
  }

  if (cleanMethod === "paymaya") {
    return {
      valid: !/[^A-Za-z0-9-]/.test(digits) && /[A-Za-z0-9]/.test(digits) && digits.length >= 6 && digits.length <= 36,
      message:
        "Maya reference must contain 6 to 36 characters: letters, numbers or hyphens, with at least one letter or number.",
      digits,
    };
  }

  return {
    valid: true,
    message: "",
    digits,
  };
}

function normalizeContactNumber(value) {
  return String(value || "")
    .replace(/\D/g, "")
    .trim();
}

function isValidPhilippineMobileNumber(value) {
  return /^09\d{9}$/.test(String(value || "").trim());
}

// ============================================================
// BLOCK: Get month abbrev
// Purpose: Handles the get month abbrev part of this file.
// ============================================================
function getMonthAbbrev(date = new Date()) {
  return date.toLocaleString("en-US", { month: "short" }).toUpperCase();
}

function parseRequestReservationBody(req) {
  let parsedBody = req.body || {};

  if (parsedBody.payload) {
    try {
      parsedBody = JSON.parse(parsedBody.payload);
    } catch (error) {
      throw {
        status: 400,
        message: "Invalid reservation payload format.",
      };
    }
  }

  const uploadedProofPath = req.file
    ? `/uploads/payment-proofs/${req.file.filename}`
    : null;

  /*
    Uploaded proof screenshots are already saved by multer inside:
    backend/uploads/payment-proofs

    Important:
    Do not convert uploaded proof files to Base64 here.
    Large screenshots can make the /walk-in request stay pending before the
    frontend receives the success response. The database will store the file
    path in proof_of_payment instead, which is enough for View Proof.
  */
  const proofImageData = normalizeNullableText(parsedBody.proof_image_data);

  // Never interpret a proof image path as a transaction reference.
  const legacyReference = String(parsedBody.proof_of_payment || "").trim();
  const referenceInput = parsedBody.proof_reference ??
    (/^\d[\d\s-]*$/.test(legacyReference) ? legacyReference : "");
  const proofReference = normalizeReferenceNumber(referenceInput) || null;

  return {
    ...parsedBody,
    proof_reference: proofReference,
    proof_of_payment: uploadedProofPath || proofReference,
    proof_image_data: proofImageData,
  };
}

// ============================================================
// BLOCK: Generate reservation code
// Purpose: Handles the generate reservation code part of this file.
// ============================================================
// Builds a readable reservation code using today's Manila date and the next stored sequence.
// Passes the current database connection so this lookup shares the caller's transaction.
async function generateReservationCode(connection) {
  const now = new Date(
    new Date().toLocaleString("en-US", { timeZone: "Asia/Manila" }),
  );

  const month = getMonthAbbrev(now);
  const day = String(now.getDate()).padStart(2, "0");
  const prefix = `${month}-${day}`;

  const [rows] = await connection.query(
    `
    SELECT reservation_code
    FROM reservations
    WHERE reservation_code LIKE ?
    ORDER BY CAST(SUBSTRING_INDEX(reservation_code, '-', -1) AS UNSIGNED) DESC
    LIMIT 1
    `,
    [`${prefix}-%`],
  );

  let nextNumber = 1;

  if (rows.length && rows[0].reservation_code) {
    const parts = String(rows[0].reservation_code).split("-");
    const lastPart = parts[parts.length - 1];
    const parsed = Number(lastPart);

    if (Number.isFinite(parsed)) {
      nextNumber = parsed + 1;
    }
  }

  let reservationCode = `${prefix}-${String(nextNumber).padStart(3, "0")}`;

  while (true) {
    const [existingRows] = await connection.query(
      `
      SELECT id
      FROM reservations
      WHERE reservation_code = ?
      LIMIT 1
      `,
      [reservationCode],
    );

    if (!existingRows.length) {
      break;
    }

    nextNumber += 1;
    reservationCode = `${prefix}-${String(nextNumber).padStart(3, "0")}`;
  }

  return reservationCode;
}

// ============================================================
// BLOCK: Get entrance rate
// Purpose: Handles the get entrance rate part of this file.
// ============================================================
function getEntranceRate(entranceType, hasOvernight) {
  const type = String(entranceType || "pool_beach").toLowerCase();

  if (type === "beach_only") {
    return hasOvernight ? 200 : 150;
  }

  return hasOvernight ? 300 : 250;
}


function getEntranceTypeFromReservationNote(note) {
  const text = String(note || "").toLowerCase();

  if (text.includes("entrance type: beach only")) {
    return "beach_only";
  }

  return "pool_beach";
}

function hasOvernightStyleFromReservationItems(items) {
  return (Array.isArray(items) ? items : []).some((item) => {
    const slotType = String(item.slot_type || "")
      .trim()
      .toLowerCase();

    const slotLabel = String(item.slot_label || "")
      .trim()
      .toLowerCase();

    // Same source-of-truth rule used by Front Desk entrance pricing:
    // day_tour / day_extended = DAY rate
    // night / night_extended  = OVERNIGHT rate
    if (slotType) {
      return (
        slotType === "night" ||
        slotType === "night_extended"
      );
    }

    // Legacy fallback only when slot_type is missing.
    return (
      slotLabel.includes("night") ||
      slotLabel.includes("overnight")
    );
  });
}

// ============================================================
// BLOCK: Get total free entrance pax from items
// Purpose: Handles the get total free entrance pax from items part of this file.
// ============================================================
function getTotalFreeEntrancePaxFromItems(items, accommodationMap, guestCount) {
  let totalFreePax = 0;

  for (const item of items) {
    const accommodationId = Number(item.accommodation_id);
    const accommodation = accommodationMap[accommodationId];

    if (!accommodation) continue;

    totalFreePax += Number(accommodation.free_entrance_pax || 0);
  }

  return Math.min(totalFreePax, Number(guestCount || 0));
}

// ============================================================
// BLOCK: Build slot config
// Purpose: Handles the build slot config part of this file.
// ============================================================
function buildSlotConfig(accommodation, slotType) {
  const categoryName = String(accommodation.category_name || "").toLowerCase();

  const isRoom = categoryName.includes("room");
  const isCottage =
    categoryName.includes("cottage") ||
    categoryName.includes("shade") ||
    categoryName.includes("hut");
  const isFunction =
    categoryName.includes("function") ||
    categoryName.includes("pavilion");

  let dayStart = "08:00:00";
  let dayEnd = "18:00:00";
  let nightStart = "20:00:00";
  let nightEnd = "06:00:00";
  let dayExtendedEnd = "06:00:00";
  let nightExtendedEnd = "18:00:00";
  let extendedLabel = "23 Hours";

  if (isRoom) {
    dayStart = "07:00:00";
    dayEnd = "17:00:00";
    nightStart = "19:00:00";
    nightEnd = "05:00:00";
    dayExtendedEnd = "05:00:00";
    nightExtendedEnd = "17:00:00";
    extendedLabel = "22 Hours";
  } else if (isCottage) {
    dayStart = "06:00:00";
    dayEnd = "17:00:00";
    nightStart = "18:00:00";
    nightEnd = "05:00:00";
    dayExtendedEnd = "05:00:00";
    nightExtendedEnd = "17:00:00";
    extendedLabel = "23 Hours";
  } else if (isFunction) {
    dayStart = "08:00:00";
    dayEnd = "18:00:00";
    nightStart = "20:00:00";
    nightEnd = "06:00:00";
    dayExtendedEnd = "06:00:00";
    nightExtendedEnd = "18:00:00";
    extendedLabel = "23 Hours";
  }

  if (slotType === "day_tour") {
    return {
      slot_label: "Day Tour",
      price: Number(accommodation.day_price || 0),
      start_time: dayStart,
      end_time: dayEnd,
    };
  }

  if (slotType === "night") {
    return {
      slot_label: "Night",
      price: Number(accommodation.overnight_price || 0),
      start_time: nightStart,
      end_time: nightEnd,
    };
  }

  if (slotType === "day_extended") {
    return {
      slot_label: `Day ${extendedLabel}`,
      price: Number(accommodation.extended_price || 0),
      start_time: dayStart,
      end_time: dayExtendedEnd,
    };
  }

  if (slotType === "night_extended") {
    return {
      slot_label: `Night ${extendedLabel}`,
      price: Number(accommodation.extended_price || 0),
      start_time: nightStart,
      end_time: nightExtendedEnd,
    };
  }

  return {
    slot_label: "Day Tour",
    price: Number(accommodation.day_price || 0),
    start_time: dayStart,
    end_time: dayEnd,
  };
}

// ============================================================
// BLOCK: Build check out date
// Purpose: Handles the build check out date part of this file.
// ============================================================
function buildCheckOutDate(checkInDate, startTime, endTime, stayDuration = 1) {
  const start = String(startTime || "");
  const end = String(endTime || "");

  const startParts = start.split(":");
  const endParts = end.split(":");

  if (startParts.length < 2 || endParts.length < 2) {
    return checkInDate;
  }

  const startMinutes = Number(startParts[0]) * 60 + Number(startParts[1]);
  const endMinutes = Number(endParts[0]) * 60 + Number(endParts[1]);

  if (!Number.isFinite(startMinutes) || !Number.isFinite(endMinutes)) {
    return checkInDate;
  }

  const cleanDuration = Math.max(
    1,
    Math.min(5, Math.floor(Number(stayDuration || 1))),
  );

  /*
    Final defense rule:
    - Day Tour and Night are fixed schedules before this function is called.
    - Day/Night 22 Hours or 23 Hours can use 1 to 5 days.
    - If the schedule ends earlier than it starts, it crosses midnight.
  */
  const daysToAdd =
    cleanDuration > 1 ? cleanDuration : endMinutes <= startMinutes ? 1 : 0;

  if (daysToAdd > 0) {
    const date = new Date(`${checkInDate}T00:00:00`);
    date.setDate(date.getDate() + daysToAdd);
    return formatLocalDateOnly(date);
  }

  return checkInDate;
}

function toDateOnlyString(value) {
  if (!value) return "";

  if (value instanceof Date) {
    return value.toISOString().slice(0, 10);
  }

  return String(value).slice(0, 10);
}

function addDaysToDateOnly(dateValue, daysToAdd = 0) {
  const cleanDate = toDateOnlyString(dateValue);

  if (!cleanDate) return "";

  const date = new Date(`${cleanDate}T00:00:00`);

  if (Number.isNaN(date.getTime())) return cleanDate;

  date.setDate(date.getDate() + Number(daysToAdd || 0));
  return formatLocalDateOnly(date);
}

function getDurationUnitLabel(slotType, amount = 1) {
  const cleanSlotType = String(slotType || "").toLowerCase();
  const isPlural = Number(amount || 0) !== 1;

  if (cleanSlotType === "overnight") {
    return isPlural ? "nights" : "night";
  }

  return isPlural ? "days" : "day";
}

function normalizeExtensionType(value) {
  const cleanType = normalizeText(value || "full_day").toLowerCase();

  if (cleanType === "overnight_half" || cleanType === "day_half") {
    return cleanType;
  }

  return "full_day";
}

function buildExtensionWindowFromItem(
  item,
  extensionDuration = 1,
  extensionType = "full_day",
) {
  const oldCheckOutDate = toDateOnlyString(item.check_out_date);
  const oldCheckOutTime = String(item.check_out_time || "00:00:00");
  const cleanExtensionType = normalizeExtensionType(extensionType);
  const cleanDuration = Math.max(
    1,
    Math.min(5, Math.floor(toNumber(extensionDuration, 1))),
  );

  if (!oldCheckOutDate) {
    return null;
  }

  if (cleanExtensionType === "overnight_half") {
    return {
      accommodation_id: item.accommodation_id,
      check_in_date: oldCheckOutDate,
      check_in_time: oldCheckOutTime,
      check_out_date: addDaysToDateOnly(oldCheckOutDate, 1),
      check_out_time: "05:00:00",
      extension_type: cleanExtensionType,
      extension_duration: 1,
    };
  }

  if (cleanExtensionType === "day_half") {
    return {
      accommodation_id: item.accommodation_id,
      check_in_date: oldCheckOutDate,
      check_in_time: oldCheckOutTime,
      check_out_date: oldCheckOutDate,
      check_out_time: "17:00:00",
      extension_type: cleanExtensionType,
      extension_duration: 1,
    };
  }

  return {
    accommodation_id: item.accommodation_id,
    check_in_date: oldCheckOutDate,
    check_in_time: oldCheckOutTime,
    check_out_date: addDaysToDateOnly(oldCheckOutDate, cleanDuration),
    check_out_time: oldCheckOutTime,
    extension_type: cleanExtensionType,
    extension_duration: cleanDuration,
  };
}

function getExtensionFeeFromItem(
  item,
  extensionDuration = 1,
  extensionType = "full_day",
) {
  const cleanExtensionType = normalizeExtensionType(extensionType);

  if (cleanExtensionType === "overnight_half") {
    return Number(item.overnight_price || 0);
  }

  if (cleanExtensionType === "day_half") {
    return Number(item.day_price || 0);
  }

  const fallbackUnitPrice =
    Number(item.item_price || 0) / Math.max(1, Number(item.stay_duration || 1));

  const slotConfig = buildSlotConfig(
    item,
    String(item.slot_type || "day_tour"),
  );
  const unitPrice = Number(slotConfig.price || 0) || fallbackUnitPrice || 0;

  return (
    unitPrice *
    Math.max(1, Math.min(5, Math.floor(toNumber(extensionDuration, 1))))
  );
}

function getExtensionUnitText(extensionType, amount = 1) {
  const cleanExtensionType = normalizeExtensionType(extensionType);

  if (cleanExtensionType === "overnight_half") {
    return "half-day / overnight";
  }

  if (cleanExtensionType === "day_half") {
    return "half-day / day extension";
  }

  return getDurationUnitLabel("day_extended", amount);
}

// ============================================================
// BLOCK: Philippine "now" helper for schedule validation
// Purpose: Blocks add-on bookings whose selected start date/time is already in the past.
// ============================================================
// QA-012: Use Manila calendar dates, not Render/localhost machine timezone,
// when enforcing the two-day customer online booking policy.
function getEarliestCustomerCheckInDateKey() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Manila",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const values = {};
  for (const part of parts) values[part.type] = part.value;
  return new Date(Date.UTC(
    Number(values.year),
    Number(values.month) - 1,
    Number(values.day) + 2,
  )).toISOString().slice(0, 10);
}

function getPhilippineNow() {
  return new Date(
    new Date().toLocaleString("en-US", { timeZone: "Asia/Manila" }),
  );
}

function buildLocalDateTime(dateValue, timeValue) {
  const cleanDate = normalizeText(dateValue);
  const cleanTime = normalizeText(timeValue || "00:00:00");

  if (!cleanDate || !cleanTime) return null;

  const dateTime = new Date(`${cleanDate}T${cleanTime}`);

  return Number.isNaN(dateTime.getTime()) ? null : dateTime;
}

function isScheduleStartInPast(dateValue, timeValue) {
  const startDateTime = buildLocalDateTime(dateValue, timeValue);

  if (!startDateTime) return true;

  return startDateTime < getPhilippineNow();
}

function isScheduleWindowAlreadyEnded(item) {
  if (!item) return true;

  const endDateTime = buildLocalDateTime(
    item.check_out_date,
    item.check_out_time,
  );

  if (!endDateTime) return true;

  /*
    Important business rule:
    - Do not block only because the start time already passed.
    - Staff may still allow late entry while the schedule window is still active.
    - Block only when the whole selected time frame has already ended.
  */
  return endDateTime <= getPhilippineNow();
}

function getScheduleEndedMessage(accommodationName = "Selected accommodation") {
  return `Time slot already ended for ${accommodationName}. Please choose another time slot or a future date.`;
}

// ============================================================
// BLOCK: Check reservation conflicts
// Purpose: Handles the check reservation conflicts part of this file.
// ============================================================
// Checks each selected accommodation for overlapping reservation schedules.
// For writes, locks accommodation rows in a consistent order to reduce double-booking races.
// This check must run on the server; client date selection alone cannot guarantee availability.
async function checkReservationConflicts(
  connection,
  reservationItems,
  ignoreReservationId = null,
  lockForWrite = true,
) {
  // The database has not stored the new items yet, so a SQL lookup cannot
  // detect two conflicting rooms in the same submitted booking draft.
  const selfConflict = findOverlappingDraftItems(reservationItems);
  if (selfConflict) {
    throw {
      status: 409,
      message: "The same accommodation has overlapping date/time selections in this reservation. Please remove or change one of them.",
    };
  }

  if (lockForWrite) {
    // Serialize all writers for the same accommodation BEFORE checking overlap.
    // Always lock IDs in ascending order to reduce multi-room deadlock risk.
    const accommodationIds = [...new Set(
      reservationItems.map((item) => Number(item.accommodation_id)),
    )].sort((left, right) => left - right);

    for (const accommodationId of accommodationIds) {
      const [rows] = await connection.query(
        "SELECT id FROM accommodations WHERE id = ? FOR UPDATE",
        [accommodationId],
      );
      if (!rows.length) {
        throw {
          status: 404,
          message: "Selected accommodation was not found.",
        };
      }
    }
  }

  for (const item of reservationItems) {
    const params = [
      item.accommodation_id,
      item.check_out_date,
      item.check_out_time,
      item.check_in_date,
      item.check_in_time,
    ];

    let ignoreClause = "";

    if (ignoreReservationId) {
      ignoreClause = "AND r.id != ?";
      params.push(ignoreReservationId);
    }

    const [conflictRows] = await connection.query(
      `
      SELECT
        r.id,
        r.reservation_code,
        r.reservation_status,
        r.payment_status,
        ri.check_in_date,
        ri.check_in_time,
        ri.check_out_date,
        ri.check_out_time,
        a.name AS accommodation_name
      FROM reservation_items ri
      INNER JOIN reservations r ON ri.reservation_id = r.id
      INNER JOIN accommodations a ON ri.accommodation_id = a.id
      WHERE ri.accommodation_id = ?
        AND LOWER(COALESCE(r.reservation_status, 'pending')) NOT IN ('cancelled', 'rejected', 'completed', 'no_show')
        AND LOWER(COALESCE(r.payment_status, 'pending')) NOT IN ('rejected', 'refunded')
        AND TIMESTAMP(ri.check_in_date, ri.check_in_time) < TIMESTAMP(?, ?)
        AND TIMESTAMP(?, ?) < TIMESTAMP(ri.check_out_date, ri.check_out_time)
        ${ignoreClause}
      LIMIT 1 ${lockForWrite ? "FOR UPDATE" : ""}
      `,
      params,
    );

    if (conflictRows.length) {
      const conflict = conflictRows[0];

      throw {
        status: 409,
        message: `${conflict.accommodation_name} is already booked for this date and time slot. Please choose another available time slot, date, or accommodation.`,
      };
    }
  }
}

// ============================================================
// BLOCK: Get accommodations map by ids
// Purpose: Handles the get accommodations map by ids part of this file.
// ============================================================
async function getAccommodationsMapByIds(ids) {
  const uniqueIds = [...new Set(ids.map((id) => Number(id)).filter(Boolean))];

  if (!uniqueIds.length) return {};

  const placeholders = uniqueIds.map(() => "?").join(",");

  const [rows] = await db.promise().query(
    `
    SELECT
      a.id,
      a.category_id,
      c.name AS category_name,
      a.name,
      a.description,
      a.max_capacity,
      a.free_entrance_pax,
      a.image,
      a.map_label,
      a.status,
      a.day_price,
      a.overnight_price,
      a.extended_price,
      a.day_start_time,
      a.day_end_time,
      a.overnight_start_time,
      a.overnight_end_time,
      a.extended_start_time,
      a.extended_end_time
    FROM accommodations a
    INNER JOIN accommodation_categories c ON a.category_id = c.id
    WHERE a.id IN (${placeholders})
    `,
    uniqueIds,
  );

  const map = {};

  rows.forEach((row) => {
    map[row.id] = row;
  });

  return map;
}

// ============================================================
// BLOCK: Get reservation items
// Purpose: Handles the get reservation items part of this file.
// ============================================================
async function getReservationItems(reservationId) {
  const [rows] = await db.promise().query(
    `
    SELECT
      ri.id,
      ri.reservation_id,
      ri.accommodation_id,
      ri.slot_type,
      ri.slot_label,
      ri.check_in_date,
      ri.check_in_time,
      ri.check_out_date,
      ri.check_out_time,
      ri.item_price,
      COALESCE(ri.stay_duration, 1) AS stay_duration,
      a.name AS accommodation_name,
      a.image,
      a.map_label,
      a.max_capacity,
      a.free_entrance_pax,
      c.name AS category_name
    FROM reservation_items ri
    INNER JOIN accommodations a ON ri.accommodation_id = a.id
    INNER JOIN accommodation_categories c ON a.category_id = c.id
    WHERE ri.reservation_id = ?
    ORDER BY ri.id ASC
    `,
    [reservationId],
  );

  return rows;
}


// ============================================================
// BLOCK: Validate manual reservation creator
// Purpose:
// - Manual reservations must be traceable to the logged-in employee.
// - Only active Administrator or Front Desk accounts may be recorded.
// - Online customer reservations do not use created_by.
// ============================================================
async function validateManualReservationCreator(createdBy) {
  const creatorId = Number(createdBy);

  if (!creatorId) {
    throw {
      status: 400,
      message:
        "Logged-in Front Desk or Administrator account is required for manual reservations.",
    };
  }

  const [rows] = await db.promise().query(
    `
    SELECT
      id,
      role,
      COALESCE(account_status, 'active') AS account_status
    FROM users
    WHERE id = ?
    LIMIT 1
    `,
    [creatorId],
  );

  if (!rows.length) {
    throw {
      status: 404,
      message: "Staff account used to create this reservation was not found.",
    };
  }

  const creator = rows[0];
  const role = String(creator.role || "").toLowerCase();
  const accountStatus = String(
    creator.account_status || "active",
  ).toLowerCase();

  if (!["admin", "frontdesk"].includes(role)) {
    throw {
      status: 403,
      message:
        "Only Front Desk Staff or Administrator accounts can create manual reservations.",
    };
  }

  if (accountStatus !== "active") {
    throw {
      status: 403,
      message:
        "This staff account is disabled and cannot create manual reservations.",
    };
  }

  return creatorId;
}

// ============================================================
// BLOCK: Create reservation
// Purpose: Handles the create reservation part of this file.
// ============================================================
// Shared reservation creator for Customer online bookings and staff-entered reservations.
// Validates the submitted guest, schedule, payment and accommodation data before saving.
// The source and approval settings determine whether this is an online or manual workflow.
async function createReservation({
  source = "online",
  user_id = null,
  created_by = null,
  body,
  autoApprove = false,
  // Server-derived upload bytes; never accept these from untrusted JSON fields.
  paymentProofUpload = null,
}) {
  if (source === "online" && !hasConsent(body, BOOKING_TERMS_VERSION)) {
    throw { status: 400, message: "Please accept the current booking terms and resort policies." };
  }
  const {
    first_name,
    middle_name,
    last_name,
    contact_no,
    guest_count,
    entrance_type,
    note,
    payment_method,
    payment_type,
    reservation_type,
    manual_reservation_type,
    proof_of_payment,
    proof_image_data,
    proof_reference,
    items,
  } = body;

  if (!hasValidNameParts(first_name, middle_name, last_name)) {
    throw { status: 400, message: NAME_ERROR };
  }

  const cleanFirstName = normalizeText(first_name);
  const cleanMiddleName = normalizeNullableText(middle_name);
  const cleanLastName = normalizeText(last_name);
  const cleanContactNo = normalizeContactNumber(contact_no);
  const cleanEntranceType = normalizeText(entrance_type || "pool_beach");
  const cleanNote = normalizeNullableText(note);

  const isManualReservation = source === "manual";
  const databaseBookingSource =
    isManualReservation ? "manual" : "online";

  // Manual reservations must identify the employee who encoded them.
  // Online customer and automated-payment reservations keep this NULL.
  const manualCreatorId = isManualReservation
    ? await validateManualReservationCreator(created_by)
    : null;

  // Final payment-source rule:
  // - Customer online booking: PayPal only.
  // - Front Desk manual booking: method is selected by staff and validated
  //   below according to Walk-in vs Facebook/Messenger rules.
  const cleanPaymentMethod = normalizeText(
    payment_method || (isManualReservation ? "cash" : "paypal"),
  );

  const cleanProof = normalizeNullableText(proof_of_payment);
  const cleanProofImageData = normalizeNullableText(proof_image_data);
  const cleanProofReference = normalizeReferenceNumber(proof_reference);
  const proofReferenceValidation = validateReferenceNumberByMethod(
    cleanProofReference,
    cleanPaymentMethod,
  );
  const cleanPaymentType = normalizeText(payment_type || "downpayment");
  const totalGuests = toNumber(guest_count, 0);
  if (!Number.isSafeInteger(totalGuests) || totalGuests < 1) throw { status: 400, message: "Guest count must be a positive whole number." };
  const rawManualReservationType = normalizeText(
    reservation_type || manual_reservation_type || "",
  ).toLowerCase();
  const manualReservationType = isManualReservation
    ? rawManualReservationType === "facebook"
      ? "facebook"
      : "walkin"
    : null;
  const isWalkInManualReservation =
    isManualReservation && manualReservationType === "walkin";
  const isFacebookManualReservation =
    isManualReservation && manualReservationType === "facebook";

  if (!cleanFirstName || !cleanLastName || !cleanContactNo || !totalGuests) {
    throw {
      status: 400,
      message: "Please fill in all required guest information fields.",
    };
  }

  if (!isValidPhilippineMobileNumber(cleanContactNo)) {
    throw {
      status: 400,
      message: "Contact number must be exactly 11 digits and start with 09.",
    };
  }

  if (!Array.isArray(items) || !items.length) {
    throw {
      status: 400,
      message: "Please add at least one accommodation item.",
    };
  }

  if (!isManualReservation) {
    if (cleanPaymentType !== "downpayment") throw { status: 400, message: "Online reservations require a 50% accommodation downpayment." };
    const onlinePaymentMethod = cleanPaymentMethod.toLowerCase();

    /*
      FINAL CUSTOMER ONLINE PAYMENT RULE:
      - Customer-account reservations use PayPal ONLY.
      - GCash/Maya proof-upload checkout is no longer accepted for customer
        online reservations, even if someone bypasses the frontend and calls
        this API directly.
      - PayPal starts with no manual reference/proof. The separate PayPal
        order + capture endpoints verify and record the payment.
    */
    if (onlinePaymentMethod !== "paypal") {
      throw {
        status: 400,
        message:
          "Customer online reservations accept PayPal only.",
      };
    }
  }

  if (isWalkInManualReservation) {
    if (
      !["cash", "gcash", "paymaya"].includes(
        cleanPaymentMethod.toLowerCase(),
      )
    ) {
      throw {
        status: 400,
        message:
          "Walk-in manual reservations only accept Cash, GCash or Maya.",
      };
    }

    if (cleanPaymentType !== "full") {
      throw {
        status: 400,
        message:
          "Walk-in manual reservations must be full payment only.",
      };
    }

    const isWalkInEWallet = ["gcash", "paymaya"].includes(
      cleanPaymentMethod.toLowerCase(),
    );

    /*
      Screenshot rule:
      - Cash does not need proof.
      - GCash/Maya must have an actual screenshot.
      - A reference number alone does NOT satisfy the proof requirement.
    */
    const hasWalkInProofScreenshot =
      Boolean(cleanProofImageData) ||
      Boolean(
        cleanProof &&
          (
            cleanProof.startsWith("/uploads/") ||
            cleanProof.startsWith("uploads/") ||
            cleanProof.startsWith("data:image/")
          )
      );

    if (isWalkInEWallet && !hasWalkInProofScreenshot) {
      throw {
        status: 400,
        message:
          "Proof screenshot is required for Walk-in GCash or Maya payments.",
      };
    }

    // Both independent payment evidence fields are required.
    if (isWalkInEWallet && !cleanProofReference) {
      throw { status: 400, message: "Transaction reference number is required for GCash or Maya payments." };
    }
    if (isWalkInEWallet && !proofReferenceValidation.valid) {
      throw {
        status: 400,
        message: proofReferenceValidation.message,
      };
    }
  }

  if (isFacebookManualReservation) {
    if (
      !["gcash", "paymaya"].includes(
        cleanPaymentMethod.toLowerCase(),
      )
    ) {
      throw {
        status: 400,
        message:
          "Facebook/Messenger manual reservations must use GCash or Maya.",
      };
    }

    if (!["downpayment", "full"].includes(cleanPaymentType)) {
      throw { status: 400, message: "Facebook/Messenger reservations require 50% downpayment or full payment." };
    }

    const isFacebookManualWallet = ["gcash", "paymaya"].includes(
      cleanPaymentMethod.toLowerCase(),
    );

    /*
      Facebook/Messenger payment evidence rule:
      - GCash/Maya: screenshot and transaction reference are both required.
      - New manual PayPal reservations are not accepted. Existing PayPal
        orders are handled separately by the recovery/capture controller.
    */
    const hasFacebookProofScreenshot =
      Boolean(cleanProofImageData) ||
      Boolean(
        cleanProof &&
          (
            cleanProof.startsWith("/uploads/") ||
            cleanProof.startsWith("uploads/") ||
            cleanProof.startsWith("data:image/")
          )
      );

    if (isFacebookManualWallet && !hasFacebookProofScreenshot) {
      throw {
        status: 400,
        message:
          "Proof screenshot is required for Facebook/Messenger GCash or Maya payments.",
      };
    }

    if (isFacebookManualWallet && !cleanProofReference) {
      throw { status: 400, message: "Transaction reference number is required for GCash or Maya payments." };
    }
    if (isFacebookManualWallet && !proofReferenceValidation.valid) {
      throw {
        status: 400,
        message: proofReferenceValidation.message,
      };
    }
  }

  const accommodationMap = await getAccommodationsMapByIds(
    items.map((item) => item.accommodation_id),
  );

  const reservationItems = [];
  let accommodationTotal = 0;
  let hasOvernightStyle = false;
  // Never trust only the browser's date input: enforce before any DB write.
  const earliestCustomerCheckIn = isManualReservation
    ? null
    : getEarliestCustomerCheckInDateKey();

  for (const rawItem of items) {
    const accommodationId = Number(rawItem.accommodation_id);
    const slotType = normalizeText(rawItem.slot_type || "day_tour");
    const checkInDate = normalizeText(rawItem.check_in_date);
    if (earliestCustomerCheckIn && (
      !/^\d{4}-\d{2}-\d{2}$/.test(checkInDate) ||
      checkInDate < earliestCustomerCheckIn
    )) {
      throw {
        status: 400,
        message: `Customer reservations must be booked at least 2 days ahead. Earliest check-in date is ${earliestCustomerCheckIn}.`,
      };
    }
    const requestedStayDuration = Math.max(
      1,
      Math.min(5, Math.floor(toNumber(rawItem.stay_duration, 1))),
    );

    if (
      !accommodationId ||
      !checkInDate ||
      !["day_tour", "night", "day_extended", "night_extended"].includes(slotType)
    ) {
      throw {
        status: 400,
        message:
          "Each accommodation item must have a valid accommodation, slot type, and date.",
      };
    }

    const accommodation = accommodationMap[accommodationId];

    if (!accommodation) {
      throw {
        status: 404,
        message: "One of the selected accommodations was not found.",
      };
    }

    if (String(accommodation.status || "").toLowerCase() !== "available") {
      throw {
        status: 400,
        message: `${accommodation.name} is currently unavailable.`,
      };
    }

    const slotConfig = buildSlotConfig(accommodation, slotType);

    const stayDuration = ["day_extended", "night_extended"].includes(slotType)
      ? requestedStayDuration
      : 1;

    if (["day_tour", "night"].includes(slotType) && requestedStayDuration > 1) {
      throw {
        status: 400,
        message:
          "Day Tour and Night reservations are fixed schedules only. Use Day/Night 22 Hours or 23 Hours for multi-day stays.",
      };
    }

    const checkOutDate = buildCheckOutDate(
      checkInDate,
      slotConfig.start_time,
      slotConfig.end_time,
      stayDuration,
    );

    const newReservationItem = {
      accommodation_id: accommodation.id,
      slot_type: slotType,
      slot_label: slotConfig.slot_label,
      check_in_date: checkInDate,
      check_in_time: slotConfig.start_time,
      check_out_date: checkOutDate,
      check_out_time: slotConfig.end_time,
      stay_duration: stayDuration,
      item_price: slotConfig.price * stayDuration,
    };

    if (isScheduleWindowAlreadyEnded(newReservationItem)) {
      throw {
        status: 400,
        message: getScheduleEndedMessage(accommodation.name),
      };
    }

    reservationItems.push(newReservationItem);

    accommodationTotal += slotConfig.price * stayDuration;

    // Entrance fee follows the selected DAY/NIGHT schedule family.
    // Day 22/23 Hours remains a DAY entrance rate even if the stay crosses midnight.
    // Only Night and Night 22/23 Hours use the overnight entrance rate.
    if (slotType === "night" || slotType === "night_extended") {
      hasOvernightStyle = true;
    }
  }

  // REV-05: use authoritative database capacity, not browser-supplied limits.
  // Repeated schedules for the same physical room do not increase capacity.
  const capacityIds = new Set(reservationItems.map(item => Number(item.accommodation_id)));
  let combinedCapacity = 0;
  for (const id of capacityIds) {
    const capacity = Number(accommodationMap[id]?.max_capacity);
    if (!Number.isSafeInteger(capacity) || capacity <= 0) throw { status: 400, message: "Selected accommodation capacity is unavailable." };
    combinedCapacity += capacity;
  }
  if (totalGuests > combinedCapacity) throw { status: 400, message: `Guest count cannot exceed the combined accommodation capacity of ${combinedCapacity} guests.` };

  const totalFreeEntrancePax = getTotalFreeEntrancePaxFromItems(
    items,
    accommodationMap,
    totalGuests,
  );

  const chargeableEntranceGuests = Math.max(
    totalGuests - totalFreeEntrancePax,
    0,
  );

  const estimatedEntranceFee =
    getEntranceRate(cleanEntranceType, hasOvernightStyle) *
    chargeableEntranceGuests;

  const requiredDownpayment = accommodationTotal * 0.5;

  // Payment-state rules:
  // - Customer online: PayPal only; stays pending until automated capture.
  // - Front Desk Walk-in Cash/GCash/Maya: full payment, auto checked-in.
  // - Front Desk Facebook GCash/Maya: staff-recorded payment, approved.
  // - Any Front Desk PayPal reservation: NEVER mark paid/approved/check-in
  //   before PayPal capture. It stays pending for the automated PayPal step.
  let paidAmount = 0;
  let remainingBalance = accommodationTotal;
  let reservationStatus = "pending";
  let paymentStatus = "pending";
  let isCheckedIn = 0;
  let checkedInAtSql = null;
  let entranceFeePaid = 0;
  let entranceFeeCollected = 0;

  const isManualPayPal =
    isManualReservation && cleanPaymentMethod.toLowerCase() === "paypal";

  if (isWalkInManualReservation && !isManualPayPal) {
    /*
      Front Desk Walk-in Cash/GCash/Maya rule:
      - Collect the full ACCOMMODATION amount during manual reservation.
      - Automatically check the guest in because the guest is already onsite.
      - Do NOT collect the entrance fee yet.
      - The entrance fee remains estimated until Guest Adjustment and
        Entrance Adjustment are completed after check-in.
    */
    paidAmount = accommodationTotal;
    remainingBalance = 0;
    reservationStatus = "approved";
    paymentStatus = "paid";
    isCheckedIn = 1;
    checkedInAtSql = new Date();
    entranceFeePaid = 0;
    entranceFeeCollected = 0;
  } else if (isFacebookManualReservation && !isManualPayPal) {
    reservationStatus = "approved";

    if (cleanPaymentType === "full") {
      paidAmount = accommodationTotal;
      remainingBalance = 0;
      paymentStatus = "paid";
    } else {
      paidAmount = requiredDownpayment;
      remainingBalance = accommodationTotal - paidAmount;
      paymentStatus = "partially_paid";
    }
  } else if (isManualPayPal) {
    // PayPal is automated. Never trust a manual reservation form to claim
    // that PayPal money was received. The PayPal capture controller will
    // update these fields after PayPal reports a successful capture.
    paidAmount = 0;
    remainingBalance = accommodationTotal;
    reservationStatus = "pending";
    paymentStatus = "pending";
    isCheckedIn = 0;
    checkedInAtSql = null;
    entranceFeePaid = 0;
    entranceFeeCollected = 0;
  }

  const noteParts = [];

  noteParts.push(
    `Entrance Type: ${
      cleanEntranceType === "beach_only" ? "Beach Only" : "Pool & Beach"
    }`,
  );

  noteParts.push(`Free Entrance Included: ${totalFreeEntrancePax} pax`);
  noteParts.push(`Chargeable Entrance Guests: ${chargeableEntranceGuests}`);
  noteParts.push(
    "Discount reminder: Senior/PWD/Kids discount will be verified at the front desk.",
  );

  if (isManualReservation) {
    noteParts.push(
      `Manual Reservation Type: ${
        isWalkInManualReservation
          ? "Walk-in Guest"
          : "Facebook / Messenger Reservation"
      }`,
    );

    const manualPaymentMethodLabel =
      cleanPaymentMethod.toLowerCase() === "gcash"
        ? "GCash"
        : cleanPaymentMethod.toLowerCase() === "paymaya"
          ? "Maya / PayMaya"
          : cleanPaymentMethod.toLowerCase() === "paypal"
            ? "PayPal"
            : "Cash";

    if (isManualPayPal) {
      const intendedPayPalPayment =
        isWalkInManualReservation || cleanPaymentType === "full"
          ? "Full Payment"
          : "50% Down Payment";

      noteParts.push(
        `Manual Reservation Payment Method: ${manualPaymentMethodLabel}`,
      );
      noteParts.push(
        `PayPal Intended Payment Type: ${intendedPayPalPayment}`,
      );
      noteParts.push(
        "Manual PayPal Payment Status: Pending PayPal approval and capture.",
      );

      if (isWalkInManualReservation) {
        noteParts.push(
          "Walk-in PayPal guest will be checked in only after successful PayPal capture.",
        );
      }
    } else if (isWalkInManualReservation) {
      noteParts.push(
        `Manual Reservation Payment Type: Full ${manualPaymentMethodLabel} Payment`,
      );
      noteParts.push(
        "Walk-in guest automatically checked in after manual reservation creation.",
      );
      noteParts.push(
        "Walk-in entrance fee is estimated only and will be finalized and collected after Guest Adjustment and Entrance Adjustment.",
      );
    } else if (cleanPaymentType === "full") {
      noteParts.push(
        `Manual Reservation Payment Type: Full ${manualPaymentMethodLabel} Payment`,
      );
    } else {
      noteParts.push(
        `Manual Reservation Payment Type: 50% ${manualPaymentMethodLabel} Down Payment`,
      );
    }

    if (cleanProofReference && !isManualPayPal) {
      noteParts.push(`Reference Number: ${cleanProofReference}`);
    }
  } else {
    // Customer online checkout is PayPal-only.
    noteParts.push("Online Payment Method: PayPal");
    noteParts.push(
      `PayPal Required Downpayment: ₱${requiredDownpayment.toFixed(2)} (50% of accommodation total)`,
    );
    noteParts.push(
      "Online Reservation Payment Status: Pending PayPal approval and capture.",
    );
    noteParts.push(
      "Entrance fee is excluded from the PayPal downpayment and will be finalized onsite.",
    );
  }

  if (cleanNote) {
    noteParts.push(`Customer Note: ${cleanNote}`);
  }

  const finalNote = noteParts.join(" | ");

  const connection = await db.promise().getConnection();

  try {
    await connection.beginTransaction();

    await checkReservationConflicts(connection, reservationItems);

    const reservationCode = await generateReservationCode(connection);

    const [reservationResult] = await connection.query(
      `
      INSERT INTO reservations (
        reservation_code,
        user_id,
        created_by,
        booking_source,
        first_name,
        middle_name,
        last_name,
        contact_no,
        guest_count,
        estimated_entrance_fee,
        accommodation_total,
        required_downpayment,
        paid_amount,
        remaining_balance,
        note,
        payment_method,
        payment_status,
        reservation_status,
        proof_of_payment,
        proof_image_data,
        is_checked_in,
        checked_in_at,
        entrance_fee_paid,
        entrance_fee_collected,
        reserved_at
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())
      `,
      [
        reservationCode,
        user_id,
        manualCreatorId,
        databaseBookingSource,
        cleanFirstName,
        cleanMiddleName,
        cleanLastName,
        cleanContactNo,
        totalGuests,
        estimatedEntranceFee,
        accommodationTotal,
        requiredDownpayment,
        paidAmount,
        remainingBalance,
        finalNote,
        cleanPaymentMethod,
        paymentStatus,
        reservationStatus,
        cleanProof,
        cleanProofImageData,
        isCheckedIn,
        checkedInAtSql,
        entranceFeePaid,
        entranceFeeCollected,
      ],
    );

    const reservationId = reservationResult.insertId;
    if (source === "online") {
      await connection.query("UPDATE reservations SET booking_terms_version = ?, booking_terms_accepted_at = UTC_TIMESTAMP() WHERE id = ?", [BOOKING_TERMS_VERSION, reservationId]);
    }

    // QA-008: Keep valid Front Desk payment-proof bytes in durable, private
    // MySQL storage in the SAME transaction as the reservation creation.
    // Render's ephemeral uploads folder must not be the only copy.
    if (paymentProofUpload) {
      if (!Buffer.isBuffer(paymentProofUpload.buffer) ||
          !paymentProofUpload.buffer.length ||
          paymentProofUpload.buffer.length > MAX_PROOF_BYTES ||
          !getVerifiedImageMime(paymentProofUpload.buffer)) {
        throw { status: 415, message: "Invalid payment proof image." };
      }
      await connection.query(
        "INSERT INTO reservation_payment_proofs (reservation_id, mime_type, image_data) VALUES (?, ?, ?)",
        [reservationId, getVerifiedImageMime(paymentProofUpload.buffer), paymentProofUpload.buffer],
      );
    }

    for (const item of reservationItems) {
      await connection.query(
        `
        INSERT INTO reservation_items (
          reservation_id,
          accommodation_id,
          slot_type,
          slot_label,
          stay_duration,
          check_in_date,
          check_in_time,
          check_out_date,
          check_out_time,
          item_price
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `,
        [
          reservationId,
          item.accommodation_id,
          item.slot_type,
          item.slot_label,
          item.stay_duration,
          item.check_in_date,
          item.check_in_time,
          item.check_out_date,
          item.check_out_time,
          item.item_price,
        ],
      );
    }


    await connection.commit();

    return {
      reservationId,
      reservationCode,
      createdBy: manualCreatorId,
      requiredDownpayment,
      estimatedEntranceFee,
      accommodationTotal,
      totalFreeEntrancePax,
      chargeableEntranceGuests,
      isCheckedIn: Boolean(isCheckedIn),
      paymentMethod: cleanPaymentMethod.toLowerCase(),
      message: isManualReservation
        ? isManualPayPal
          ? "Manual reservation created successfully. Continue to PayPal before recording the reservation as paid or checked in."
          : "Manual reservation created successfully."
        : "Reservation created successfully. Continue to PayPal to pay the required 50% accommodation downpayment.",
    };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

// ============================================================
// BACKEND/API HANDLER: Create booking
// Purpose: Handles the create booking part of this file.
// ============================================================
// Customer-facing booking endpoint: ownership comes from the verified Customer session.
// The user_id supplied by the browser is not trusted for authorization.
exports.createBooking = async (req, res) => {
  try {
    const parsedBody = parseRequestReservationBody(req);
    // Signed Customer session, not a forged browser user_id, owns the booking.
    const user_id = Number(req.customerUser?.id);
    if (!Number.isSafeInteger(user_id) || user_id <= 0) {
      return res.status(401).json({
        message: "Please log in to your Customer account again.",
      });
    }

    const result = await createReservation({
      source: "online",
      user_id,
      body: { ...parsedBody, user_id },
      autoApprove: false,
    });

    return res.status(201).json({
      message: result.message,
      bookingId: result.reservationId,
      reservationCode: result.reservationCode,
      paymentMethod: result.paymentMethod,
      requiredDownpayment: result.requiredDownpayment,
      accommodationTotal: result.accommodationTotal,
      estimatedEntranceFee: result.estimatedEntranceFee,
      proofPath: parsedBody.proof_of_payment || null,
      proofImageDataSaved: Boolean(parsedBody.proof_image_data),
      isCheckedIn: Boolean(result.isCheckedIn),
    });
  } catch (error) {
    console.error("createBooking error:", error);

    return res.status(error.status || 500).json({
      message: error.message || "Failed to create reservation.",
      error: error.message,
    });
  }
};

// ============================================================
// BACKEND/API HANDLER: Create walk in booking
// Purpose: Handles the create walk in booking part of this file.
// ============================================================
// Staff-facing manual reservation endpoint; records the staff creator for accountability.
// Manual reservations use a separate source and approval workflow from Customer bookings.
exports.createWalkInBooking = async (req, res) => {
  try {
    const parsedBody = parseRequestReservationBody(req);
    // Read the already-validated upload from the private temporary file.
    // The binary is stored in Aiven/MySQL before the booking is committed.
    const uploadedBytes = req.file?.path
      ? await fs.promises.readFile(req.file.path)
      : null;
    const created_by = Number(parsedBody.created_by);

    if (!created_by) {
      return res.status(400).json({
        message:
          "Logged-in staff account is required for manual reservations.",
      });
    }

    const result = await createReservation({
      source: "manual",
      user_id: null,
      created_by,
      body: parsedBody,
      autoApprove: true,
      paymentProofUpload: uploadedBytes ? { buffer: uploadedBytes } : null,
    });

    return res.status(201).json({
      message: result.message,
      bookingId: result.reservationId,
      reservationCode: result.reservationCode,
      createdBy: result.createdBy,
      proofPath: parsedBody.proof_of_payment || null,
      proofImageDataSaved: Boolean(uploadedBytes || parsedBody.proof_image_data),
      isCheckedIn: Boolean(result.isCheckedIn),
    });
  } catch (error) {
    console.error("createWalkInBooking error:", error);
    if (error.code === "ER_NO_SUCH_TABLE") {
      return res.status(503).json({
        message: "Secure payment proof storage is not initialized. Apply reservation_payment_proofs.sql before accepting e-wallet reservations.",
      });
    }
    return res.status(error.status || 500).json({
      message: error.message || "Failed to create manual reservation.",
    });
  } finally {
    // The permanent copy is in MySQL. Remove the temporary upload on BOTH
    // success and failure; never leave confidential payment files in Render.
    if (req.file?.path) {
      await fs.promises.unlink(req.file.path).catch(() => {});
    }
  }
};

// ============================================================
// BACKEND/API HANDLER: Get user bookings
// Purpose: Handles the get user bookings part of this file.
// ============================================================
exports.getUserBookings = async (req, res) => {
  try {
    const { userId } = req.params;

    const [rows] = await db.promise().query(
      `
      SELECT
        r.id,
        r.reservation_code,
        r.user_id,
        r.booking_source,
        r.first_name,
        r.middle_name,
        r.last_name,
        r.contact_no,
        r.guest_count,
        r.actual_guest_count,
        r.estimated_entrance_fee,
        r.accommodation_total,
        r.required_downpayment,
        r.paid_amount,
        r.remaining_balance,
        r.is_checked_in,
        r.checked_in_at,
        r.entrance_fee_paid,
        r.entrance_fee_collected,
        r.extra_bed_count,
        r.extra_bed_fee,
        r.extra_bed_paid,
        r.extra_bed_paid_at,
        r.note,
        r.payment_method,
        r.payment_status,
        r.reservation_status AS status,
        r.proof_of_payment,
        r.proof_image_data,
        r.reserved_at,
        r.created_at,
        (${cancellationSecondsSql("r")}) AS cancellation_seconds_remaining,
        DATE_FORMAT(TIMESTAMPADD(SECOND,TIMESTAMPDIFF(SECOND,NOW(),UTC_TIMESTAMP()),r.reserved_at),'%Y-%m-%dT%H:%i:%sZ') AS booking_time_iso,
        CASE WHEN r.reserved_at IS NOT NULL AND r.reserved_at<=NOW() AND
          NOT EXISTS(SELECT 1 FROM reservation_items ci WHERE ci.reservation_id=r.id AND (ci.check_in_date IS NULL OR ci.check_in_time IS NULL))
        THEN DATE_FORMAT(LEAST(
          TIMESTAMPADD(SECOND,TIMESTAMPDIFF(SECOND,NOW(),UTC_TIMESTAMP())+86400,r.reserved_at),
          (SELECT MIN(TIMESTAMP(ci.check_in_date,ci.check_in_time))-INTERVAL 8 HOUR FROM reservation_items ci WHERE ci.reservation_id=r.id)
        ),'%Y-%m-%dT%H:%i:%sZ') ELSE NULL END AS cancellation_deadline_iso,
        rf.status AS refund_status,
        rf.amount AS refund_amount,
        rf.refunded_at_utc,
        CASE WHEN r.booking_source = 'online' THEN (
          SELECT CASE WHEN COUNT(*) = 1 THEN MAX(p.amount) ELSE NULL END
          FROM payment_transactions p WHERE p.reservation_id=r.id AND p.provider='paypal'
            AND p.payment_purpose='reservation_payment' AND p.status='paid' AND p.currency='PHP'
            AND p.paypal_capture_status='COMPLETED' AND NULLIF(TRIM(p.paypal_capture_id),'') IS NOT NULL
            AND p.paid_at IS NOT NULL
        ) ELSE NULL END AS verified_downpayment_amount,
        (SELECT COUNT(*) FROM payment_transactions p WHERE p.reservation_id=r.id AND p.provider='paypal'
          AND p.payment_purpose='reservation_payment' AND p.status='paid' AND p.currency='PHP'
          AND p.paypal_capture_status='COMPLETED' AND NULLIF(TRIM(p.paypal_capture_id),'') IS NOT NULL AND p.paid_at IS NOT NULL) AS verified_payment_count,
        EXISTS(SELECT 1 FROM payment_transactions p WHERE p.reservation_id=r.id AND p.provider='paypal'
          AND LOWER(COALESCE(p.paypal_order_status,'')) <> 'voided' AND p.status <> 'paid') AS unresolved_paypal_payment,

        first_item.slot_label,
        first_item.check_in_date,
        first_item.check_in_time,
        first_item.check_out_date,
        first_item.check_out_time,
        first_item.item_price,
        COALESCE(first_item.stay_duration, 1) AS stay_duration,

        a.name AS room_name,
        a.image,

        item_counts.total_items,
        acc_list.accommodation_list
      FROM reservations r
      LEFT JOIN reservation_refunds rf ON rf.reservation_id=r.id
      LEFT JOIN (
        SELECT
          reservation_id,
          MIN(id) AS first_item_id
        FROM reservation_items
        GROUP BY reservation_id
      ) first_ref ON r.id = first_ref.reservation_id
      LEFT JOIN reservation_items first_item ON first_ref.first_item_id = first_item.id
      LEFT JOIN accommodations a ON first_item.accommodation_id = a.id
      LEFT JOIN (
        SELECT reservation_id, COUNT(*) AS total_items
        FROM reservation_items
        GROUP BY reservation_id
      ) item_counts ON r.id = item_counts.reservation_id
      LEFT JOIN (
        SELECT
          ri.reservation_id,
          GROUP_CONCAT(a2.name ORDER BY ri.id ASC SEPARATOR ', ') AS accommodation_list
        FROM reservation_items ri
        INNER JOIN accommodations a2 ON ri.accommodation_id = a2.id
        GROUP BY ri.reservation_id
      ) acc_list ON r.id = acc_list.reservation_id
      WHERE r.user_id = ?
      ORDER BY r.created_at DESC
      `,
      [userId],
    );

    const bookings = rows.map((row) => ({
      ...row,
      check_in: row.check_in_date,
      check_out: row.check_out_date,
      check_in_time: row.check_in_time,
      check_out_time: row.check_out_time,
      guests: Number(row.actual_guest_count ?? row.guest_count ?? 0),
      can_cancel: row.booking_source === "online" && canCustomerCancel(row),
      ...customerRefundView(row,row.booking_source === "online" && canCustomerCancel(row)),
      cancellation_seconds_remaining: Number(row.cancellation_seconds_remaining || 0),
      booked_guests: Number(row.guest_count || 0),
      actual_guests: Number(row.actual_guest_count ?? row.guest_count ?? 0),
      room_name: row.accommodation_list || row.room_name || "N/A",
    }));

    return res.status(200).json({
      bookings,
    });
  } catch (error) {
    console.error("getUserBookings error:", error);

    return res.status(500).json({
      message: "Failed to fetch user reservations.",
      error: error.message,
    });
  }
};

// ============================================================
// BACKEND/API HANDLER: Cancel booking
// Purpose: Handles the cancel booking part of this file.
// ============================================================
exports.cancelBooking = async (req, res) => {
  const reservationId = Number(req.params.id);
  const customerId = Number(req.customerUser?.id);
  if (!Number.isSafeInteger(reservationId) || reservationId <= 0 ||
      !Number.isSafeInteger(customerId) || customerId <= 0) {
    return res.status(400).json({ message: "Invalid reservation or Customer session." });
  }
  let connection;
  try {
    // Same reservation lock used by PayPal capture and staff cancellation.
    connection = await db.promise().getConnection();
    await connection.beginTransaction();
    const reject = async (code, message) => {
      await connection.rollback();
      return res.status(code).json({message});
    };
    const [rows] = await connection.query(
      "SELECT r.id, r.user_id, r.booking_source, r.paid_amount, r.required_downpayment, r.note, " +
      "r.reservation_status, COALESCE(r.is_checked_in, 0) AS is_checked_in, r.checked_in_at, " +
      "(" + cancellationSecondsSql("r") + ") AS cancellation_seconds_remaining " +
      "FROM reservations r WHERE r.id = ? AND r.user_id = ? LIMIT 1 FOR UPDATE",
      [reservationId, customerId],
    );
    if (!rows.length) return await reject(404,"Reservation not found.");
    const reservation = rows[0];
    const status = String(reservation.reservation_status || "").trim().toLowerCase();
    if (Number(reservation.is_checked_in) !== 0 || reservation.checked_in_at)
      return await reject(409,"Checked-in reservations must be handled by Front Desk.");
    if (!["pending", "approved"].includes(status))
      return await reject(400,"This reservation can no longer be cancelled.");
    if (!canCustomerCancel(reservation))
      return await reject(400,"Cancellation is allowed only within 24 hours of booking and before check-in begins. After the deadline, the downpayment is non-refundable.");

    // Check payment evidence and insert pending refund in the SAME transaction.
    // If the cutoff expires or the status update fails, rollback both.
    const refund = await createPendingCustomerRefund(connection,reservation,customerId);
    const [result] = await connection.query(
      "UPDATE reservations SET reservation_status = 'cancelled' " +
      "WHERE id = ? AND user_id = ? AND COALESCE(is_checked_in, 0) = 0 " +
      "AND checked_in_at IS NULL AND reservation_status = ? " +
      "AND (" + cancellationSecondsSql("reservations") + ") > 0",
      [reservationId, customerId, reservation.reservation_status],
    );
    if (result.affectedRows !== 1)
      return await reject(409,"Reservation changed or the cancellation window has closed. Please refresh your bookings.");
    await connection.commit();
    return res.status(200).json({
      message: refund
        ? "Reservation cancelled. Your refund is recorded as Pending Refund. Refunds are processed manually; contact the official resort Facebook page or call 0956-912-5625 / 0967-817-0662."
        : "Reservation cancelled successfully. No payment was received, so no refund is due.",
      refund_status: refund?.status || null,
      refund_amount: refund?.amount || 0,
    });
  } catch (error) {
    if(connection) await connection.rollback().catch(()=>{});
    if(error.status===409) return res.status(409).json({message:error.message});
    console.error("cancelBooking error:", error.code || error.name);
    return res.status(error.code==="ER_NO_SUCH_TABLE"?503:500).json({
      message:"Unable to cancel safely. Your reservation and payment records have not been changed. Please contact the resort."
    });
  } finally { connection?.release(); }
};

// ============================================================
// BACKEND/API HANDLER: Get booking receipt
// Purpose:
// - Loads reservation receipt
// - Includes reserved accommodation items
// - Includes additional charges from booking_charges table
// ============================================================
// ============================================================
// BACKEND/API HANDLER: Get booking receipt
// Purpose:
// - Loads reservation receipt
// - Includes reserved accommodation items
// - Includes additional charges from booking_charges table
// - Separates total charges, paid charges, and unpaid charges
// ============================================================
exports.getBookingReceipt = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await db.promise().query(
      `
      SELECT
        r.id,
        r.reservation_code,
        r.user_id,
        r.booking_source,
        r.first_name,
        r.middle_name,
        r.last_name,
        r.contact_no,
        r.guest_count,
        r.actual_guest_count,
        r.estimated_entrance_fee,
        r.accommodation_total,
        r.required_downpayment,
        r.paid_amount,
        r.remaining_balance,
        r.is_checked_in,
        r.checked_in_at,
        r.entrance_fee_paid,
        r.entrance_fee_collected,
        r.extra_bed_count,
        r.extra_bed_fee,
        r.extra_bed_paid,
        r.extra_bed_paid_at,
        r.note,
        r.payment_method,
        r.payment_status,
        r.reservation_status AS status,
        r.proof_of_payment,
        r.proof_image_data,
        r.reserved_at,
        r.created_at,
        u.email,
        rf.status AS refund_status, rf.amount AS refund_amount,
        DATE_FORMAT(rf.refunded_at_utc,'%Y-%m-%dT%H:%i:%sZ') AS refund_completed_iso,
        (${cancellationSecondsSql("r")} ) AS cancellation_seconds_remaining,
        CASE WHEN r.booking_source = 'online' THEN (
          SELECT CASE WHEN COUNT(*) = 1 THEN MAX(p.amount) ELSE NULL END
          FROM payment_transactions p WHERE p.reservation_id=r.id AND p.provider='paypal'
            AND p.payment_purpose='reservation_payment' AND p.status='paid' AND p.currency='PHP'
            AND p.paypal_capture_status='COMPLETED' AND NULLIF(TRIM(p.paypal_capture_id),'') IS NOT NULL
            AND p.paid_at IS NOT NULL
        ) ELSE NULL END AS verified_downpayment_amount,
        (SELECT COUNT(*) FROM payment_transactions p WHERE p.reservation_id=r.id AND p.provider='paypal'
          AND p.payment_purpose='reservation_payment' AND p.status='paid' AND p.currency='PHP'
          AND p.paypal_capture_status='COMPLETED' AND NULLIF(TRIM(p.paypal_capture_id),'') IS NOT NULL AND p.paid_at IS NOT NULL) AS verified_payment_count,
        EXISTS(SELECT 1 FROM payment_transactions p WHERE p.reservation_id=r.id AND p.provider='paypal'
          AND LOWER(COALESCE(p.paypal_order_status,'')) <> 'voided' AND p.status <> 'paid') AS unresolved_paypal_payment,

        first_item.slot_label,
        first_item.check_in_date,
        first_item.check_in_time,
        first_item.check_out_date,
        first_item.check_out_time,
        COALESCE(first_item.stay_duration, 1) AS stay_duration,

        a.name AS room_name,
        a.image,

        item_counts.total_items,
        acc_list.accommodation_list
      FROM reservations r
      LEFT JOIN users u ON r.user_id = u.id
      LEFT JOIN reservation_refunds rf ON rf.reservation_id=r.id
      LEFT JOIN (
        SELECT reservation_id, MIN(id) AS first_item_id
        FROM reservation_items
        GROUP BY reservation_id
      ) first_ref ON r.id = first_ref.reservation_id
      LEFT JOIN reservation_items first_item ON first_ref.first_item_id = first_item.id
      LEFT JOIN accommodations a ON first_item.accommodation_id = a.id
      LEFT JOIN (
        SELECT reservation_id, COUNT(*) AS total_items
        FROM reservation_items
        GROUP BY reservation_id
      ) item_counts ON r.id = item_counts.reservation_id
      LEFT JOIN (
        SELECT
          ri.reservation_id,
          GROUP_CONCAT(a2.name ORDER BY ri.id ASC SEPARATOR ', ') AS accommodation_list
        FROM reservation_items ri
        INNER JOIN accommodations a2 ON ri.accommodation_id = a2.id
        GROUP BY ri.reservation_id
      ) acc_list ON r.id = acc_list.reservation_id
      WHERE r.id = ?
      LIMIT 1
      `,
      [id],
    );

    if (!rows.length) {
      return res.status(404).json({
        message: "Reservation receipt not found.",
      });
    }

    const booking = rows[0];

    // Customer receipts are private: never retrieve charge, guest or payment
    // details unless the signed customer session owns this reservation.
    // Verified Admin and Front Desk sessions may read operational receipts.
    const receiptViewer = req.receiptViewer;
    if (!receiptViewer || !["customer", "admin", "frontdesk"].includes(receiptViewer.role)) {
      return res.status(401).json({ message: "Receipt authorization required." });
    }
    if (
      receiptViewer.role === "customer" &&
      Number(booking.user_id) !== Number(receiptViewer.id)
    ) {
      return res.status(404).json({ message: "Reservation receipt not found." });
    }

    Object.assign(booking,customerRefundView(booking,canCustomerCancel(booking)));
    const items = await getReservationItems(id);

    /* ======================================================
       ONSITE BOOKING CHARGES
    ====================================================== */
    const [chargeRows] = await db.promise().query(
      `
      SELECT
        id,
        booking_id,
        charge_name,
        charge_amount,
        charge_note,
        COALESCE(is_paid, 0) AS is_paid,
        paid_at,
        created_at
      FROM booking_charges
      WHERE booking_id = ?
      ORDER BY created_at ASC, id ASC
      `,
      [id],
    );

    /* ======================================================
       ENTRANCE SPECIAL-RATE ADJUSTMENTS

       Do not LIMIT to one row. Senior, PWD, and Kid can coexist.
    ====================================================== */
    const [discountRows] = await db.promise().query(
      `
      SELECT
        id,
        booking_id,
        discount_type,
        qualified_pax,
        discount_amount,
        discount_note,
        created_at,
        updated_at
      FROM booking_discounts
      WHERE booking_id = ?
      ORDER BY
        FIELD(discount_type, 'senior', 'pwd', 'kid_free'),
        id ASC
      `,
      [id],
    );

    /* ======================================================
       ENTRANCE OVERPAYMENT RECONCILIATION AUDIT

       reservations.entrance_fee_collected stays as the original
       lifetime amount physically collected. Refund/correction rows
       reduce the effective/net entrance money without deleting that
       original financial history.
    ====================================================== */
    const [reconciliationRows] = await db.promise().query(
      `
      SELECT
        id,
        booking_id,
        reconciliation_type,
        amount,
        note,
        created_at
      FROM entrance_fee_reconciliations
      WHERE booking_id = ?
      ORDER BY created_at ASC, id ASC
      `,
      [id],
    );

    const additionalChargesTotal = chargeRows.reduce(
      (sum, charge) => sum + Number(charge.charge_amount || 0),
      0,
    );

    const unpaidAdditionalChargesTotal = chargeRows.reduce(
      (sum, charge) =>
        Number(charge.is_paid || 0) === 1
          ? sum
          : sum + Number(charge.charge_amount || 0),
      0,
    );

    const paidAdditionalChargesTotal = Math.max(
      additionalChargesTotal - unpaidAdditionalChargesTotal,
      0,
    );

    const actualGuestCount = Math.max(
      0,
      Number(
        booking.actual_guest_count ??
          booking.guest_count ??
          0,
      ),
    );

    const totalFreeEntrancePax = Math.min(
      items.reduce(
        (sum, item) =>
          sum + Number(item.free_entrance_pax || 0),
        0,
      ),
      actualGuestCount,
    );

    const chargeableEntranceGuests = Math.max(
      actualGuestCount - totalFreeEntrancePax,
      0,
    );

    const entranceType =
      getEntranceTypeFromReservationNote(
        booking.note,
      );

    const hasOvernightStyle =
      hasOvernightStyleFromReservationItems(
        items,
      );

    const adultEntranceRate = getEntranceRate(
      entranceType,
      hasOvernightStyle,
    );

    const grossEntranceFee =
      adultEntranceRate *
      chargeableEntranceGuests;

    const discountTotal = discountRows.reduce(
      (sum, discount) =>
        sum + Number(discount.discount_amount || 0),
      0,
    );

    const finalEntranceFee = Math.max(
      grossEntranceFee - discountTotal,
      0,
    );

    const entranceCollectedGross = Math.max(
      0,
      Number(
        booking.entrance_fee_collected ||
          0,
      ),
    );

    const entranceReconciledOut =
      reconciliationRows.reduce(
        (sum, row) =>
          sum + Math.max(0, Number(row.amount || 0)),
        0,
      );

    const entranceCollectedNet = Math.max(
      entranceCollectedGross -
        entranceReconciledOut,
      0,
    );

    const entranceFeeRemaining = Math.max(
      finalEntranceFee -
        entranceCollectedNet,
      0,
    );

    const entranceFeeOverpaid = Math.max(
      entranceCollectedNet -
        finalEntranceFee,
      0,
    );

    const entranceRefundTotal =
      reconciliationRows
        .filter(
          (row) =>
            String(
              row.reconciliation_type || "",
            ).toLowerCase() === "refund",
        )
        .reduce(
          (sum, row) =>
            sum + Math.max(0, Number(row.amount || 0)),
          0,
        );

    const entranceCorrectionTotal =
      reconciliationRows
        .filter(
          (row) =>
            String(
              row.reconciliation_type || "",
            ).toLowerCase() === "correction",
        )
        .reduce(
          (sum, row) =>
            sum + Math.max(0, Number(row.amount || 0)),
          0,
        );

    booking.fullname = [
      booking.first_name,
      booking.middle_name,
      booking.last_name,
    ]
      .filter(Boolean)
      .join(" ");

    booking.phone = booking.contact_no || "-";
    booking.address = "-";
    booking.check_in = booking.check_in_date;
    booking.check_out = booking.check_out_date;
    booking.check_in_time = booking.check_in_time;
    booking.check_out_time = booking.check_out_time;
    booking.booked_guests = Number(
      booking.guest_count || 0,
    );
    booking.actual_guests = actualGuestCount;
    booking.guests = actualGuestCount;
    booking.free_entrance_pax = totalFreeEntrancePax;
    booking.chargeable_entrance_guests =
      chargeableEntranceGuests;

    booking.room_name =
      booking.accommodation_list ||
      booking.room_name ||
      "N/A";

    booking.items = items;

    // Backward-compatible fields.
    booking.discount =
      discountRows[0] || null;
    booking.discount_total = discountTotal;
    booking.front_desk_discount_total =
      discountTotal;

    // Full structured entrance-adjustment data.
    booking.discounts = discountRows;
    booking.entrance_adjustments =
      discountRows;
    booking.entrance_adjustment_total =
      discountTotal;

    // Authoritative CURRENT entrance calculation.
    booking.entrance_type = entranceType;
    booking.has_overnight_style =
      hasOvernightStyle;
    booking.adult_entrance_rate_per_pax =
      adultEntranceRate;
    booking.gross_entrance_fee =
      grossEntranceFee;
    booking.final_entrance_fee =
      finalEntranceFee;

    // Audit-safe collection/reconciliation fields.
    booking.entrance_fee_collected_gross =
      entranceCollectedGross;
    booking.entrance_reconciliations =
      reconciliationRows;
    booking.entrance_reconciliation_total =
      entranceReconciledOut;
    booking.entrance_fee_reconciled_out =
      entranceReconciledOut;
    booking.entrance_refund_total =
      entranceRefundTotal;
    booking.entrance_correction_total =
      entranceCorrectionTotal;
    booking.entrance_fee_collected_net =
      entranceCollectedNet;
    booking.entrance_fee_remaining =
      entranceFeeRemaining;
    booking.entrance_fee_overpaid =
      entranceFeeOverpaid;

    booking.additional_charges = chargeRows;
    booking.additional_charges_total =
      additionalChargesTotal;
    booking.unpaid_additional_charges_total =
      unpaidAdditionalChargesTotal;
    booking.paid_additional_charges_total =
      paidAdditionalChargesTotal;
    booking.additional_charges_paid =
      chargeRows.length > 0 &&
      unpaidAdditionalChargesTotal <= 0
        ? 1
        : 0;

    return res.status(200).json({
      booking,
    });
  } catch (error) {
    console.error("getBookingReceipt error:", error);

    return res.status(500).json({
      message: "Failed to load reservation receipt.",
      error: error.message,
    });
  }
};

// ============================================================
// BACKEND/API HANDLER: Get all bookings
// Purpose: Handles the get all bookings part of this file.
// ============================================================
exports.getAllBookings = async (req, res) => {
  try {
    const scope = String(req.query.scope || "today").toLowerCase();
    const startDate = String(req.query.startDate || "").trim();
    const endDate = String(req.query.endDate || "").trim();

    let dateWhereClause = "";
    const dateParams = [];

    /*
      Default behavior:
      - If no query is passed, load TODAY only.
      - Uses +08:00 for Philippines date consistency.
      - scope=all is still available only when intentionally requested.
    */
    if (startDate && endDate) {
      dateWhereClause = `
        WHERE (
          DATE(CONVERT_TZ(r.created_at, '+00:00', '+08:00')) BETWEEN ? AND ?
          OR DATE(CONVERT_TZ(r.checked_in_at, '+00:00', '+08:00')) BETWEEN ? AND ?
          OR DATE(CONVERT_TZ(r.extra_bed_paid_at, '+00:00', '+08:00')) BETWEEN ? AND ?
          OR EXISTS (
            SELECT 1
            FROM reservation_items ri_active
            WHERE ri_active.reservation_id = r.id
              AND ri_active.check_in_date <= ?
              AND ri_active.check_out_date >= ?
          )
        )
      `;
      dateParams.push(
        startDate,
        endDate,
        startDate,
        endDate,
        startDate,
        endDate,
        endDate,
        startDate,
      );
    } else if (scope === "dashboard_today") {
      dateWhereClause = `
        WHERE (
          DATE(CONVERT_TZ(r.created_at, '+00:00', '+08:00')) =
            DATE(CONVERT_TZ(UTC_TIMESTAMP(), '+00:00', '+08:00'))
          OR DATE(CONVERT_TZ(r.checked_in_at, '+00:00', '+08:00')) =
            DATE(CONVERT_TZ(UTC_TIMESTAMP(), '+00:00', '+08:00'))
          OR DATE(CONVERT_TZ(r.extra_bed_paid_at, '+00:00', '+08:00')) =
            DATE(CONVERT_TZ(UTC_TIMESTAMP(), '+00:00', '+08:00'))
          OR EXISTS (
            SELECT 1
            FROM reservation_items ri_active
            WHERE ri_active.reservation_id = r.id
              AND ri_active.check_in_date <= DATE(CONVERT_TZ(UTC_TIMESTAMP(), '+00:00', '+08:00'))
              AND ri_active.check_out_date >= DATE(CONVERT_TZ(UTC_TIMESTAMP(), '+00:00', '+08:00'))
          )
        )
      `;
    } else if (scope === "all") {
      dateWhereClause = "";
    } else if (scope === "month") {
      dateWhereClause = `
        WHERE YEAR(CONVERT_TZ(r.created_at, '+00:00', '+08:00')) =
              YEAR(CONVERT_TZ(UTC_TIMESTAMP(), '+00:00', '+08:00'))
          AND MONTH(CONVERT_TZ(r.created_at, '+00:00', '+08:00')) =
              MONTH(CONVERT_TZ(UTC_TIMESTAMP(), '+00:00', '+08:00'))
      `;
    } else if (scope === "year") {
      dateWhereClause = `
        WHERE YEAR(CONVERT_TZ(r.created_at, '+00:00', '+08:00')) =
              YEAR(CONVERT_TZ(UTC_TIMESTAMP(), '+00:00', '+08:00'))
      `;
    } else {
      dateWhereClause = `
        WHERE (
          DATE(CONVERT_TZ(r.created_at, '+00:00', '+08:00')) =
            DATE(CONVERT_TZ(UTC_TIMESTAMP(), '+00:00', '+08:00'))
          OR DATE(CONVERT_TZ(r.checked_in_at, '+00:00', '+08:00')) =
            DATE(CONVERT_TZ(UTC_TIMESTAMP(), '+00:00', '+08:00'))
          OR DATE(CONVERT_TZ(r.extra_bed_paid_at, '+00:00', '+08:00')) =
            DATE(CONVERT_TZ(UTC_TIMESTAMP(), '+00:00', '+08:00'))
          OR EXISTS (
            SELECT 1
            FROM reservation_items ri_active
            WHERE ri_active.reservation_id = r.id
              AND ri_active.check_in_date <= DATE(CONVERT_TZ(UTC_TIMESTAMP(), '+00:00', '+08:00'))
              AND ri_active.check_out_date >= DATE(CONVERT_TZ(UTC_TIMESTAMP(), '+00:00', '+08:00'))
          )
        )
      `;
    }

    const [rows] = await db.promise().query(
      `
      SELECT
        r.id,
        r.reservation_code,
        r.user_id,
        r.booking_source,
        r.first_name,
        r.middle_name,
        r.last_name,
        r.contact_no,
        r.guest_count,
        r.actual_guest_count,
        r.estimated_entrance_fee,
        r.accommodation_total,
        r.required_downpayment,
        r.paid_amount,
        r.remaining_balance,
        r.is_checked_in,
        r.checked_in_at,
        r.entrance_fee_paid,
        r.entrance_fee_collected,
        r.extra_bed_count,
        r.extra_bed_fee,
        r.extra_bed_paid,
        r.extra_bed_paid_at,
        r.note,
        r.payment_method,
        r.payment_status,
        r.reservation_status AS status,
        r.proof_of_payment,
        r.proof_image_data,
        r.reserved_at,
        r.created_at,
        u.email,

        first_item.slot_label,
        first_item.check_in_date,
        first_item.check_in_time,
        first_item.check_out_date,
        first_item.check_out_time,
        COALESCE(first_item.stay_duration, 1) AS stay_duration,

        a.name AS room_name,
        a.image,

        item_counts.total_items,
        item_counts.latest_checkout,
        item_counts.earliest_checkin,
        COALESCE(item_counts.total_items, 0) AS total_checkout_items,
        COALESCE(item_counts.incomplete_checkout_items, 0) AS incomplete_checkout_items,
        COALESCE(item_counts.incomplete_checkin_items, 0) AS incomplete_checkin_items,
        acc_list.accommodation_list
      FROM reservations r
      LEFT JOIN users u ON r.user_id = u.id
      LEFT JOIN (
        SELECT reservation_id, MIN(id) AS first_item_id
        FROM reservation_items
        GROUP BY reservation_id
      ) first_ref ON r.id = first_ref.reservation_id
      LEFT JOIN reservation_items first_item ON first_ref.first_item_id = first_item.id
      LEFT JOIN accommodations a ON first_item.accommodation_id = a.id
      LEFT JOIN (
        SELECT reservation_id, COUNT(*) AS total_items,
          DATE_FORMAT(MAX(TIMESTAMP(check_out_date, check_out_time)),
                      '%Y-%m-%d %H:%i:%s') AS latest_checkout,
          DATE_FORMAT(MIN(TIMESTAMP(check_in_date, check_in_time)),
                      '%Y-%m-%d %H:%i:%s') AS earliest_checkin,
          SUM(CASE WHEN check_out_date IS NULL OR check_out_time IS NULL
                   THEN 1 ELSE 0 END) AS incomplete_checkout_items,
          SUM(CASE WHEN check_in_date IS NULL OR check_in_time IS NULL
                   THEN 1 ELSE 0 END) AS incomplete_checkin_items
        FROM reservation_items
        GROUP BY reservation_id
      ) item_counts ON r.id = item_counts.reservation_id
      LEFT JOIN (
        SELECT
          ri.reservation_id,
          GROUP_CONCAT(a2.name ORDER BY ri.id ASC SEPARATOR ', ') AS accommodation_list
        FROM reservation_items ri
        INNER JOIN accommodations a2 ON ri.accommodation_id = a2.id
        GROUP BY ri.reservation_id
      ) acc_list ON r.id = acc_list.reservation_id
      ${dateWhereClause}
      ORDER BY r.created_at DESC
      `,
      dateParams,
    );

    const bookings = rows.map((row) => ({
      ...row,
      fullname: [row.first_name, row.middle_name, row.last_name]
        .filter(Boolean)
        .join(" "),
      phone: row.contact_no || "-",
      check_in: row.check_in_date,
      check_out: row.check_out_date,
      check_in_time: row.check_in_time,
      check_out_time: row.check_out_time,
      guests: Number(row.actual_guest_count ?? row.guest_count ?? 0),
      booked_guests: Number(row.guest_count || 0),
      actual_guests: Number(row.actual_guest_count ?? row.guest_count ?? 0),
      room_name: row.accommodation_list || row.room_name || "N/A",
      customer_note: extractCustomerNote(row.note),
      items: [],
    }));

    /*
      Detailed reservation items for admin pages:
      - Needed by Guests Inside so added accommodations show their own schedule.
      - Example: main room has Overnight 2 nights, added shade has Day Tour 1 day.
      - The table can now display each accommodation with check-in/out date and time.
    */
    const reservationIds = bookings
      .map((booking) => Number(booking.id))
      .filter(Boolean);

    if (reservationIds.length) {
      const placeholders = reservationIds.map(() => "?").join(",");

      const [itemRows] = await db.promise().query(
        `
        SELECT
          ri.id,
          ri.reservation_id,
          ri.accommodation_id,
          ri.slot_type,
          ri.slot_label,
          COALESCE(ri.stay_duration, 1) AS stay_duration,
          ri.check_in_date,
          ri.check_in_time,
          ri.check_out_date,
          ri.check_out_time,
          ri.item_price,
          a.name AS accommodation_name,
          c.name AS category_name
        FROM reservation_items ri
        INNER JOIN accommodations a ON ri.accommodation_id = a.id
        INNER JOIN accommodation_categories c ON a.category_id = c.id
        WHERE ri.reservation_id IN (${placeholders})
        ORDER BY ri.reservation_id ASC, ri.id ASC
        `,
        reservationIds,
      );

      const itemsByReservationId = {};

      itemRows.forEach((item) => {
        const reservationId = Number(item.reservation_id);

        if (!itemsByReservationId[reservationId]) {
          itemsByReservationId[reservationId] = [];
        }

        itemsByReservationId[reservationId].push(item);
      });

      bookings.forEach((booking) => {
        booking.items = itemsByReservationId[Number(booking.id)] || [];
      });
    }

    return res.status(200).json({
      scope,
      startDate: startDate || null,
      endDate: endDate || null,
      bookings,
    });
  } catch (error) {
    console.error("getAllBookings error:", error);

    return res.status(500).json({
      message: "Failed to fetch all reservations.",
      error: error.message,
    });
  }
};

// ============================================================
// BACKEND/API HANDLER: Update booking status
// Purpose: Handles the update booking status part of this file.
// ============================================================
// Both Admin status URLs share the same rules. In particular, neither URL
// may complete checkout or overwrite an already checked-in reservation.
exports.updateBookingStatus = updateAdminBookingStatus;

// ============================================================
// BACKEND/API HANDLER: Update payment status
// Purpose: Handles the update payment status part of this file.
// ============================================================
exports.updatePaymentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { payment_status } = req.body;

    const normalizedPaymentStatus = String(payment_status || "").toLowerCase();

    const allowedPaymentStatuses = [
      "unpaid",
      "pending",
      "paid",
      "partially_paid",
      "rejected",
    ];

    if (!allowedPaymentStatuses.includes(normalizedPaymentStatus)) {
      return res.status(400).json({
        message: "Invalid payment status.",
      });
    }

    const [rows] = await db.promise().query(
      `
      SELECT
        id,
        accommodation_total,
        required_downpayment,
        reservation_status
      FROM reservations
      WHERE id = ?
      LIMIT 1
      `,
      [id],
    );

    if (!rows.length) {
      return res.status(404).json({
        message: "Reservation not found.",
      });
    }

    const reservation = rows[0];
    // A terminal No-Show cannot be revived through a payment-status route.
    // Reconciliation of recorded payments requires a separate audited process.
    if (["no_show", "completed", "cancelled", "rejected"].includes(
      String(reservation.reservation_status || "").toLowerCase()
    )) {
      return res.status(409).json({
        message: "This reservation is closed. Payment history cannot be reset through status review.",
      });
    }
    const accommodationTotal = Number(reservation.accommodation_total || 0);
    const requiredDownpayment = Number(
      reservation.required_downpayment || accommodationTotal * 0.5,
    );

    let paidAmount = 0;
    let remainingBalance = accommodationTotal;
    let nextReservationStatus = String(
      reservation.reservation_status || "pending",
    ).toLowerCase();

    if (normalizedPaymentStatus === "paid") {
      paidAmount = accommodationTotal;
      remainingBalance = 0;
      nextReservationStatus = "approved";
    } else if (normalizedPaymentStatus === "partially_paid") {
      paidAmount = requiredDownpayment;
      remainingBalance = Math.max(accommodationTotal - paidAmount, 0);
      nextReservationStatus = "approved";
    } else if (normalizedPaymentStatus === "rejected") {
      paidAmount = 0;
      remainingBalance = accommodationTotal;
      nextReservationStatus = "rejected";
    } else if (normalizedPaymentStatus === "pending") {
      paidAmount = 0;
      remainingBalance = accommodationTotal;
      nextReservationStatus = "pending";
    } else if (normalizedPaymentStatus === "unpaid") {
      paidAmount = 0;
      remainingBalance = accommodationTotal;

      if (
        !["cancelled", "completed", "rejected", "no_show"].includes(nextReservationStatus)
      ) {
        nextReservationStatus = "pending";
      }
    }

    await db.promise().query(
      `
      UPDATE reservations
      SET
        payment_status = ?,
        paid_amount = ?,
        remaining_balance = ?,
        reservation_status = ?
      WHERE id = ?
      `,
      [
        normalizedPaymentStatus,
        paidAmount,
        remainingBalance,
        nextReservationStatus,
        id,
      ],
    );

    return res.status(200).json({
      message: "Payment status updated successfully.",
      payment_status: normalizedPaymentStatus,
      reservation_status: nextReservationStatus,
      paid_amount: paidAmount,
      remaining_balance: remainingBalance,
    });
  } catch (error) {
    console.error("updatePaymentStatus error:", error);

    return res.status(500).json({
      message: "Failed to update payment status.",
      error: error.message,
    });
  }
};

// ============================================================
// BACKEND/API HANDLER: Check in booking
// Purpose: Handles the check in booking part of this file.
// ============================================================
exports.checkInBooking = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await db.promise().query(
      `
      SELECT
        id,
        reservation_status,
        payment_status,
        accommodation_total,
        estimated_entrance_fee,
        is_checked_in
      FROM reservations
      WHERE id = ?
      LIMIT 1
      `,
      [id],
    );

    if (!rows.length) {
      return res.status(404).json({
        message: "Reservation not found.",
      });
    }

    const reservation = rows[0];
    const status = String(reservation.reservation_status || "").toLowerCase();

    if (["cancelled", "rejected", "completed", "no_show"].includes(status)) {
      return res.status(400).json({
        message: "This reservation can no longer be checked in.",
      });
    }

    if (status !== "approved") {
      return res.status(400).json({
        message:
          "This reservation must be approved after payment verification before check-in.",
      });
    }

    const paymentStatus = String(
      reservation.payment_status || "",
    ).toLowerCase();

    if (!["partially_paid", "paid"].includes(paymentStatus)) {
      return res.status(400).json({
        message:
          "Payment proof must be verified before this reservation can be checked in.",
      });
    }

    if (Number(reservation.is_checked_in || 0) === 1) {
      return res.status(400).json({
        message: "This reservation is already checked in.",
      });
    }

    const accommodationTotal = Number(reservation.accommodation_total || 0);
    const entranceFee = Number(reservation.estimated_entrance_fee || 0);

    await db.promise().query(
      `
      UPDATE reservations
      SET
        reservation_status = 'approved',
        payment_status = 'paid',
        paid_amount = ?,
        remaining_balance = 0,
        entrance_fee_paid = 1,
        entrance_fee_collected = ?,
        is_checked_in = 1,
        checked_in_at = NOW()
      WHERE id = ?
      `,
      [accommodationTotal, entranceFee, id],
    );

    return res.status(200).json({
      message: "Guest checked in successfully.",
      payment_status: "paid",
      paid_amount: accommodationTotal,
      remaining_balance: 0,
      entrance_fee_paid: 1,
      entrance_fee_collected: entranceFee,
      is_checked_in: 1,
    });
  } catch (error) {
    console.error("checkInBooking error:", error);

    return res.status(500).json({
      message: "Failed to check in reservation.",
      error: error.message,
    });
  }
};

// ============================================================
// BACKEND/API HANDLER: Check item availability
// Purpose:
// - Used by Guests Inside modals before saving Add Accommodation / Extend Stay.
// - Add Accommodation checks the selected accommodation/date/slot/duration.
// - Extend Stay checks the extension window from current checkout to new checkout.
// ============================================================
// Checks a proposed extra accommodation or stay extension before applying changes.
// Extending a stay checks the additional time window rather than creating a new booking.
exports.checkItemAvailability = async (req, res) => {
  try {
    const mode = normalizeText(req.body.mode || "add").toLowerCase();
    const reservationId = Number(
      req.body.reservation_id || req.body.booking_id || 0,
    );

    let availabilityItem = null;
    let ignoreReservationId = null;
    let accommodationName = "Selected accommodation";

    if (mode === "extend") {
      const reservationItemId = Number(
        req.body.reservation_item_id || req.body.item_id || 0,
      );
      const extensionDuration = Math.max(
        1,
        Math.min(
          5,
          Math.floor(
            toNumber(req.body.extension_duration || req.body.stay_duration, 1),
          ),
        ),
      );

      if (!reservationId || !reservationItemId) {
        return res.status(400).json({
          available: false,
          message: "Reservation and accommodation item are required.",
        });
      }

      const [rows] = await db.promise().query(
        `
        SELECT
          r.id AS reservation_id,
          r.reservation_status,
          r.is_checked_in,
          ri.id AS reservation_item_id,
          ri.accommodation_id,
          ri.slot_type,
          ri.slot_label,
          ri.check_out_date,
          ri.check_out_time,
          a.name AS accommodation_name,
          a.day_price,
          a.overnight_price,
          a.extended_price,
          a.day_start_time,
          a.day_end_time,
          a.overnight_start_time,
          a.overnight_end_time,
          a.extended_start_time,
          a.extended_end_time,
          c.name AS category_name
        FROM reservation_items ri
        INNER JOIN reservations r ON ri.reservation_id = r.id
        INNER JOIN accommodations a ON ri.accommodation_id = a.id
        INNER JOIN accommodation_categories c ON a.category_id = c.id
        WHERE r.id = ? AND ri.id = ?
        LIMIT 1
        `,
        [reservationId, reservationItemId],
      );

      if (!rows.length) {
        return res.status(404).json({
          available: false,
          message: "Selected accommodation item was not found.",
        });
      }

      const item = rows[0];
      const extensionType = normalizeExtensionType(req.body.extension_type);
      const extensionWindow = buildExtensionWindowFromItem(
        item,
        extensionDuration,
        extensionType,
      );

      if (!extensionWindow) {
        return res.status(400).json({
          available: false,
          message: "This item has no valid checkout date to extend.",
        });
      }

      availabilityItem = {
        accommodation_id: extensionWindow.accommodation_id,
        check_in_date: extensionWindow.check_in_date,
        check_in_time: extensionWindow.check_in_time,
        check_out_date: extensionWindow.check_out_date,
        check_out_time: extensionWindow.check_out_time,
      };

      // Do not ignore the whole reservation; another item under the same
      // reservation may still conflict with this extension window.
      ignoreReservationId = null;
      accommodationName = item.accommodation_name || accommodationName;
    } else {
      const accommodationId = Number(req.body.accommodation_id || 0);
      const slotType = normalizeText(req.body.slot_type || "day_tour");
      const checkInDate = normalizeText(req.body.check_in_date);
      const requestedStayDuration = Math.max(
        1,
        Math.min(5, Math.floor(toNumber(req.body.stay_duration, 1))),
      );

      if (
        !accommodationId ||
        !checkInDate ||
        !["day_tour", "night", "day_extended", "night_extended"].includes(slotType)
      ) {
        return res.status(400).json({
          available: false,
          message: "Please select accommodation, slot, date, and duration.",
        });
      }

      const stayDuration = ["day_extended", "night_extended"].includes(slotType)
        ? requestedStayDuration
        : 1;

      if (["day_tour", "night"].includes(slotType) && requestedStayDuration > 1) {
        return res.status(400).json({
          available: false,
          message: "Day Tour add-ons are limited to 1 day only.",
        });
      }

      const accommodationMap = await getAccommodationsMapByIds([
        accommodationId,
      ]);
      const accommodation = accommodationMap[accommodationId];

      if (!accommodation) {
        return res.status(404).json({
          available: false,
          message: "Selected accommodation was not found.",
        });
      }

      if (String(accommodation.status || "").toLowerCase() !== "available") {
        return res.status(400).json({
          available: false,
          message: `${accommodation.name} is currently unavailable.`,
        });
      }

      const slotConfig = buildSlotConfig(accommodation, slotType);

      const checkOutDate = buildCheckOutDate(
        checkInDate,
        slotConfig.start_time,
        slotConfig.end_time,
        stayDuration,
      );

      availabilityItem = {
        accommodation_id: accommodation.id,
        check_in_date: checkInDate,
        check_in_time: slotConfig.start_time,
        check_out_date: checkOutDate,
        check_out_time: slotConfig.end_time,
      };

      accommodationName = accommodation.name || accommodationName;
    }

    if (isScheduleWindowAlreadyEnded(availabilityItem)) {
      return res.status(200).json({
        available: false,
        message: getScheduleEndedMessage(accommodationName),
        schedule: availabilityItem,
      });
    }

    const connection = await db.promise().getConnection();

    try {
      await checkReservationConflicts(
        connection,
        [availabilityItem],
        ignoreReservationId,
        false, // Preview-only check: don't take transactional writer locks.
      );
    } finally {
      connection.release();
    }

    return res.status(200).json({
      available: true,
      message: `${accommodationName} is available for the selected schedule.`,
      schedule: availabilityItem,
    });
  } catch (error) {
    if (Number(error.status) === 409) {
      return res.status(200).json({
        available: false,
        message: error.message || "Selected accommodation is not available.",
      });
    }

    console.error("checkItemAvailability error:", error);

    return res.status(error.status || 500).json({
      available: false,
      message: error.message || "Failed to check availability.",
      error: error.message,
    });
  }
};

// ============================================================
// BACKEND/API HANDLER: Add accommodation to reservation
// Purpose: Handles the add accommodation to reservation part of this file.
// ============================================================
exports.addAccommodationToReservation = async (req, res) => {
  const connection = await db.promise().getConnection();

  try {
    const reservationId = Number(req.params.id);
    const accommodationId = Number(req.body.accommodation_id);
    const slotType = normalizeText(req.body.slot_type || "day_tour");
    const checkInDate = normalizeText(req.body.check_in_date);
    const requestedStayDuration = Math.max(
      1,
      Math.min(5, Math.floor(toNumber(req.body.stay_duration, 1))),
    );

    if (!reservationId) {
      throw {
        status: 400,
        message: "Reservation ID is required.",
      };
    }

    if (
      !accommodationId ||
      !checkInDate ||
      !["day_tour", "night", "day_extended", "night_extended"].includes(slotType)
    ) {
      throw {
        status: 400,
        message:
          "Please select a valid accommodation, slot type, and reservation date.",
      };
    }

    const stayDuration = ["day_extended", "night_extended"].includes(slotType)
      ? requestedStayDuration
      : 1;

    if (["day_tour", "night"].includes(slotType) && requestedStayDuration > 1) {
      throw {
        status: 400,
        message:
          "Day Tour and Night add-ons are fixed schedules only. Use Day/Night 22 Hours or 23 Hours for multi-day add-ons.",
      };
    }

    await connection.beginTransaction();

    const [reservationRows] = await connection.query(
      `
      SELECT
        id,
        reservation_code,
        reservation_status,
        payment_status,
        is_checked_in,
        accommodation_total,
        required_downpayment,
        paid_amount,
        remaining_balance,
        note
      FROM reservations
      WHERE id = ?
      LIMIT 1
      FOR UPDATE
      `,
      [reservationId],
    );

    if (!reservationRows.length) {
      throw {
        status: 404,
        message: "Reservation not found.",
      };
    }

    const reservation = reservationRows[0];
    const reservationStatus = String(
      reservation.reservation_status || "",
    ).toLowerCase();

    if (["cancelled", "rejected", "completed", "no_show"].includes(reservationStatus)) {
      throw {
        status: 400,
        message:
          "Cannot add accommodation to a cancelled, rejected, or completed reservation.",
      };
    }

    if (reservationStatus !== "approved") {
      throw {
        status: 400,
        message: "Only approved reservations can receive onsite add-ons.",
      };
    }

    if (Number(reservation.is_checked_in || 0) !== 1) {
      throw {
        status: 400,
        message:
          "Guest must be checked in before adding an onsite accommodation.",
      };
    }

    const accommodationMap = await getAccommodationsMapByIds([accommodationId]);
    const accommodation = accommodationMap[accommodationId];

    if (!accommodation) {
      throw {
        status: 404,
        message: "Selected accommodation was not found.",
      };
    }

    if (String(accommodation.status || "").toLowerCase() !== "available") {
      throw {
        status: 400,
        message: `${accommodation.name} is currently unavailable.`,
      };
    }

    const slotConfig = buildSlotConfig(accommodation, slotType);
    const checkOutDate = buildCheckOutDate(
      checkInDate,
      slotConfig.start_time,
      slotConfig.end_time,
      stayDuration,
    );

    const newItem = {
      accommodation_id: accommodation.id,
      slot_type: slotType,
      slot_label: slotConfig.slot_label,
      stay_duration: stayDuration,
      check_in_date: checkInDate,
      check_in_time: slotConfig.start_time,
      check_out_date: checkOutDate,
      check_out_time: slotConfig.end_time,
      item_price: Number(slotConfig.price || 0) * stayDuration,
    };

    if (isScheduleWindowAlreadyEnded(newItem)) {
      throw {
        status: 400,
        message: getScheduleEndedMessage(accommodation.name),
      };
    }

    /*
      Do not ignore the guest's current reservation here.
      If the same accommodation is already reserved by this reservation for an
      overlapping schedule, the new add-on must also be blocked.
    */
    await checkReservationConflicts(connection, [newItem]);

    await connection.query(
      `
      INSERT INTO reservation_items (
        reservation_id,
        accommodation_id,
        slot_type,
        slot_label,
        stay_duration,
        check_in_date,
        check_in_time,
        check_out_date,
        check_out_time,
        item_price
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
      [
        reservationId,
        newItem.accommodation_id,
        newItem.slot_type,
        newItem.slot_label,
        newItem.stay_duration,
        newItem.check_in_date,
        newItem.check_in_time,
        newItem.check_out_date,
        newItem.check_out_time,
        newItem.item_price,
      ],
    );

    const oldAccommodationTotal = Number(reservation.accommodation_total || 0);
    const oldPaidAmount = Number(reservation.paid_amount || 0);

    /*
      STEP 3F-F financial rule:
      - Adding another accommodation does NOT mean payment was collected.
      - paid_amount stays unchanged.
      - The add-on increases accommodation_total and remaining_balance.
      - required_downpayment is preserved because it represents the original
        pre-arrival booking requirement, not an onsite add-on requirement.
    */
    const newAccommodationTotal = oldAccommodationTotal + newItem.item_price;
    const newPaidAmount = oldPaidAmount;
    const newRemainingBalance = Math.max(
      newAccommodationTotal - newPaidAmount,
      0,
    );
    const newPaymentStatus =
      newRemainingBalance <= 0
        ? "paid"
        : newPaidAmount > 0
          ? "partially_paid"
          : "unpaid";

    const durationUnit = ["night", "night_extended"].includes(newItem.slot_type)
      ? "night(s)"
      : "day(s)";

    const addOnNote =
      `Onsite accommodation add-on (UNPAID): ${accommodation.name} - ${newItem.slot_label}` +
      ` (${newItem.check_in_date} ${newItem.check_in_time} to ${newItem.check_out_date} ${newItem.check_out_time})` +
      `, Stay Duration: ${newItem.stay_duration} ${durationUnit}` +
      `, Accommodation Balance Added: ₱${newItem.item_price.toFixed(2)}`;

    const updatedNote = [reservation.note, addOnNote]
      .filter(Boolean)
      .join(" | ");

    await connection.query(
      `
      UPDATE reservations
      SET
        accommodation_total = ?,
        paid_amount = ?,
        remaining_balance = ?,
        payment_status = ?,
        note = ?
      WHERE id = ?
      `,
      [
        newAccommodationTotal,
        newPaidAmount,
        newRemainingBalance,
        newPaymentStatus,
        updatedNote,
        reservationId,
      ],
    );

    await connection.commit();

    return res.status(201).json({
      message:
        "Accommodation added successfully. Its price was added to the unpaid accommodation balance.",
      reservationId,
      accommodation_name: accommodation.name,
      slot_label: newItem.slot_label,
      stay_duration: newItem.stay_duration,
      check_in_date: newItem.check_in_date,
      check_in_time: newItem.check_in_time,
      check_out_date: newItem.check_out_date,
      check_out_time: newItem.check_out_time,
      item_price: newItem.item_price,
      accommodation_balance_added: newItem.item_price,
      accommodation_total: newAccommodationTotal,
      paid_amount: newPaidAmount,
      remaining_balance: newRemainingBalance,
      payment_status: newPaymentStatus,
      payment_collected: false,
    });
  } catch (error) {
    await connection.rollback();

    console.error("addAccommodationToReservation error:", error);

    return res.status(error.status || 500).json({
      message: error.message || "Failed to add accommodation.",
      error: error.message,
    });
  } finally {
    connection.release();
  }
};

// ============================================================
// BACKEND/API HANDLER: Extend reservation item
// Purpose:
// - Allows front desk to extend the same accommodation if no conflict exists
// - Extension is recorded as onsite cash paid
// - Updates receipt/reports through reservation_items and reservation totals
// ============================================================
exports.extendReservationItem = async (req, res) => {
  const connection = await db.promise().getConnection();

  try {
    const reservationId = Number(req.params.id);
    const reservationItemId = Number(
      req.body.reservation_item_id || req.body.item_id || 0,
    );
    const extensionType = normalizeExtensionType(req.body.extension_type);
    const extensionDuration = Math.max(
      1,
      Math.min(
        5,
        Math.floor(
          toNumber(req.body.extension_duration || req.body.stay_duration, 1),
        ),
      ),
    );

    if (!reservationId) {
      throw {
        status: 400,
        message: "Reservation ID is required.",
      };
    }

    if (!reservationItemId) {
      throw {
        status: 400,
        message: "Please select the accommodation item to extend.",
      };
    }

    await connection.beginTransaction();

    const [rows] = await connection.query(
      `
      SELECT
        r.id AS reservation_id,
        r.reservation_code,
        r.reservation_status,
        r.payment_status,
        r.is_checked_in,
        r.accommodation_total,
        r.required_downpayment,
        r.paid_amount,
        r.remaining_balance,
        r.note,

        ri.id AS reservation_item_id,
        ri.accommodation_id,
        ri.slot_type,
        ri.slot_label,
        COALESCE(ri.stay_duration, 1) AS stay_duration,
        ri.check_in_date,
        ri.check_in_time,
        ri.check_out_date,
        ri.check_out_time,
        ri.item_price,

        a.name AS accommodation_name,
        a.status AS accommodation_status,
        a.day_price,
        a.overnight_price,
        a.extended_price,
        a.day_start_time,
        a.day_end_time,
        a.overnight_start_time,
        a.overnight_end_time,
        a.extended_start_time,
        a.extended_end_time,
        c.name AS category_name
      FROM reservation_items ri
      INNER JOIN reservations r ON ri.reservation_id = r.id
      INNER JOIN accommodations a ON ri.accommodation_id = a.id
      INNER JOIN accommodation_categories c ON a.category_id = c.id
      WHERE r.id = ? AND ri.id = ?
      LIMIT 1
      FOR UPDATE
      `,
      [reservationId, reservationItemId],
    );

    if (!rows.length) {
      throw {
        status: 404,
        message:
          "Selected accommodation item was not found for this reservation.",
      };
    }

    const item = rows[0];
    const reservationStatus = String(
      item.reservation_status || "",
    ).toLowerCase();

    if (["cancelled", "completed", "rejected", "no_show"].includes(reservationStatus)) {
      throw {
        status: 400,
        message: "This reservation can no longer be extended.",
      };
    }

    if (reservationStatus !== "approved") {
      throw {
        status: 400,
        message: "Only approved reservations can be extended.",
      };
    }

    if (Number(item.is_checked_in || 0) !== 1) {
      throw {
        status: 400,
        message: "Guest must be checked in before extending stay.",
      };
    }

    const paymentStatus = String(item.payment_status || "").toLowerCase();

    if (!["partially_paid", "paid"].includes(paymentStatus)) {
      throw {
        status: 400,
        message: "Reservation payment must be verified before extending stay.",
      };
    }

    const oldCheckOutDate = toDateOnlyString(item.check_out_date);
    const oldCheckOutTime = String(item.check_out_time || "00:00:00");
    const extensionWindowDetails = buildExtensionWindowFromItem(
      item,
      extensionDuration,
      extensionType,
    );

    if (!extensionWindowDetails) {
      throw {
        status: 400,
        message: "This reservation item has no valid checkout date to extend.",
      };
    }

    const newCheckOutDate = extensionWindowDetails.check_out_date;
    const newCheckOutTime = extensionWindowDetails.check_out_time;

    // Half-day choices are only valid when they extend the current checkout.
    // For example, "day_half" must not charge a guest whose checkout is
    // already 17:00, because that would create a zero-length stay window.
    const extensionStart = buildLocalDateTime(oldCheckOutDate, oldCheckOutTime);
    const extensionEnd = buildLocalDateTime(newCheckOutDate, newCheckOutTime);
    if (!extensionStart || !extensionEnd || extensionEnd <= extensionStart) {
      throw {
        status: 400,
        message: "Extension must end after the current checkout date and time.",
      };
    }

    const extensionWindow = {
      accommodation_id: extensionWindowDetails.accommodation_id,
      check_in_date: extensionWindowDetails.check_in_date,
      check_in_time: extensionWindowDetails.check_in_time,
      check_out_date: extensionWindowDetails.check_out_date,
      check_out_time: extensionWindowDetails.check_out_time,
    };

    if (isScheduleWindowAlreadyEnded(extensionWindow)) {
      throw {
        status: 400,
        message: getScheduleEndedMessage(item.accommodation_name),
      };
    }

    /*
      The extension starts exactly at this item's current checkout, so the
      current item does not overlap the extension window under the strict
      conflict comparison. Do not ignore the whole reservation: another item
      under the same reservation must still be able to block an overlap.
    */
    await checkReservationConflicts(connection, [extensionWindow]);

    const extensionFee = getExtensionFeeFromItem(
      item,
      extensionWindowDetails.extension_duration,
      extensionWindowDetails.extension_type,
    );

    const oldStayDuration = Math.max(1, Number(item.stay_duration || 1));
    const addedStayDuration = ["overnight_half", "day_half"].includes(
      normalizeExtensionType(extensionType),
    )
      ? 1
      : extensionDuration;
    const newStayDuration = oldStayDuration + addedStayDuration;
    const newItemPrice = Number(item.item_price || 0) + extensionFee;

    const oldAccommodationTotal = Number(item.accommodation_total || 0);
    const oldPaidAmount = Number(item.paid_amount || 0);

    /*
      STEP 3F-F financial rule:
      - Extending the stay does NOT mean payment was collected.
      - paid_amount stays unchanged.
      - The extension increases accommodation_total and remaining_balance.
      - required_downpayment stays as the original booking requirement.
    */
    const newAccommodationTotal = oldAccommodationTotal + extensionFee;
    const newPaidAmount = oldPaidAmount;
    const newRemainingBalance = Math.max(
      newAccommodationTotal - newPaidAmount,
      0,
    );
    const newPaymentStatus =
      newRemainingBalance <= 0
        ? "paid"
        : newPaidAmount > 0
          ? "partially_paid"
          : "unpaid";

    await connection.query(
      `
      UPDATE reservation_items
      SET
        stay_duration = ?,
        check_out_date = ?,
        check_out_time = ?,
        item_price = ?
      WHERE id = ? AND reservation_id = ?
      `,
      [
        newStayDuration,
        newCheckOutDate,
        newCheckOutTime,
        newItemPrice,
        reservationItemId,
        reservationId,
      ],
    );

    const unitLabel = getExtensionUnitText(extensionType, addedStayDuration);
    const extensionNote =
      `Onsite stay extension (UNPAID): ${item.accommodation_name} - ${item.slot_label}` +
      `, Added ${addedStayDuration} ${unitLabel}` +
      ` (${oldCheckOutDate} ${oldCheckOutTime} to ${newCheckOutDate} ${newCheckOutTime})` +
      `, Accommodation Balance Added: ₱${extensionFee.toFixed(2)}`;

    const updatedNote = [item.note, extensionNote].filter(Boolean).join(" | ");

    await connection.query(
      `
      UPDATE reservations
      SET
        accommodation_total = ?,
        paid_amount = ?,
        remaining_balance = ?,
        payment_status = ?,
        note = ?
      WHERE id = ?
      `,
      [
        newAccommodationTotal,
        newPaidAmount,
        newRemainingBalance,
        newPaymentStatus,
        updatedNote,
        reservationId,
      ],
    );

    await connection.commit();

    return res.status(200).json({
      message:
        "Stay extended successfully. The extension fee was added to the unpaid accommodation balance.",
      reservationId,
      reservation_item_id: reservationItemId,
      accommodation_name: item.accommodation_name,
      slot_label: item.slot_label,
      extension_type: extensionType,
      extension_duration: addedStayDuration,
      added_unit: unitLabel,
      old_check_out_date: oldCheckOutDate,
      old_check_out_time: oldCheckOutTime,
      new_check_out_date: newCheckOutDate,
      new_check_out_time: newCheckOutTime,
      extension_fee: extensionFee,
      accommodation_balance_added: extensionFee,
      accommodation_total: newAccommodationTotal,
      paid_amount: newPaidAmount,
      remaining_balance: newRemainingBalance,
      payment_status: newPaymentStatus,
      payment_collected: false,
    });
  } catch (error) {
    await connection.rollback();

    console.error("extendReservationItem error:", error);

    return res.status(error.status || 500).json({
      message: error.message || "Failed to extend stay.",
      error: error.message,
    });
  } finally {
    connection.release();
  }
};

// ============================================================
// BACKEND/API HANDLER: Request booking modification
// Purpose: Handles the request booking modification part of this file.
// ============================================================
exports.requestBookingModification = async (req, res) => {
  const connection = await db.promise().getConnection();

  try {
    const { id } = req.params;

    const {
      requested_check_in_date,
      requested_slot_type,
      requested_guest_count,
      requested_note,
    } = req.body || {};

    // Never trust user_id from request JSON: authenticate the session.
    const cleanUserId = Number(req.customerUser?.id);
    const reservationId = Number(id);
    const cleanRequestedDate = requested_check_in_date || null;
    const cleanRequestedSlot = requested_slot_type || null;
    const cleanRequestedGuestCount = requested_guest_count
      ? Number(requested_guest_count)
      : null;
    const cleanRequestedNote = String(requested_note || "").trim();

    if (!reservationId) {
      return res.status(400).json({
        message: "Reservation ID is required.",
      });
    }

    if (!cleanUserId) {
      return res.status(400).json({
        message: "User ID is required.",
      });
    }

    if (
      !cleanRequestedDate &&
      !cleanRequestedSlot &&
      !cleanRequestedGuestCount &&
      !cleanRequestedNote
    ) {
      return res.status(400).json({
        message: "Please enter at least one requested change.",
      });
    }

    if (
      cleanRequestedSlot &&
      !["day_tour", "night", "day_extended", "night_extended"].includes(cleanRequestedSlot)
    ) {
      return res.status(400).json({
        message: "Invalid requested slot type.",
      });
    }

    if (
      cleanRequestedGuestCount !== null &&
      (!Number.isFinite(cleanRequestedGuestCount) ||
        cleanRequestedGuestCount < 1)
    ) {
      return res.status(400).json({
        message: "Guest count must be at least 1.",
      });
    }

    await connection.beginTransaction();

    const [reservationRows] = await connection.query(
      `
      SELECT
        r.id,
        r.user_id,
        r.guest_count,
        r.accommodation_total,
        r.required_downpayment,
        r.paid_amount,
        r.remaining_balance,
        r.reservation_status,
        r.note,
        MIN(ri.check_in_date) AS check_in_date
      FROM reservations r
      LEFT JOIN reservation_items ri ON r.id = ri.reservation_id
      WHERE r.id = ?
        AND r.user_id = ?
      GROUP BY r.id
      LIMIT 1
      `,
      [reservationId, cleanUserId],
    );

    if (!reservationRows.length) {
      throw {
        status: 404,
        message: "Reservation not found.",
      };
    }

    const reservation = reservationRows[0];
    const status = String(reservation.reservation_status || "").toLowerCase();

    if (["cancelled", "rejected", "completed", "no_show"].includes(status)) {
      throw {
        status: 400,
        message: "This reservation can no longer be modified.",
      };
    }

    if (!reservation.check_in_date) {
      throw {
        status: 400,
        message: "This reservation has no valid check-in date.",
      };
    }

    const checkInDate = new Date(reservation.check_in_date);
    const today = new Date();

    checkInDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    const daysBeforeCheckIn = Math.floor(
      (checkInDate.getTime() - today.getTime()) / (24 * 60 * 60 * 1000),
    );

    if (daysBeforeCheckIn < 1) {
      throw {
        status: 400,
        message: "Modification is only allowed at least 1 day before check-in.",
      };
    }

    const [currentItems] = await connection.query(
      `
      SELECT
        ri.id,
        ri.reservation_id,
        ri.accommodation_id,
        ri.slot_type,
        COALESCE(ri.stay_duration, 1) AS stay_duration,
        ri.check_in_date,
        a.category_id,
        c.name AS category_name,
        a.name,
        a.description,
        a.max_capacity,
        a.free_entrance_pax,
        a.image,
        a.map_label,
        a.status,
        a.day_price,
        a.overnight_price,
        a.extended_price,
        a.day_start_time,
        a.day_end_time,
        a.overnight_start_time,
        a.overnight_end_time,
        a.extended_start_time,
        a.extended_end_time
      FROM reservation_items ri
      INNER JOIN accommodations a ON ri.accommodation_id = a.id
      INNER JOIN accommodation_categories c ON a.category_id = c.id
      WHERE ri.reservation_id = ?
      ORDER BY ri.id ASC
      `,
      [reservationId],
    );

    if (!currentItems.length) {
      throw {
        status: 400,
        message: "This reservation has no accommodation items to update.",
      };
    }

    const updatedItems = [];
    let accommodationTotal = 0;

    for (const currentItem of currentItems) {
      const slotType = cleanRequestedSlot || currentItem.slot_type;
      const checkInDateValue = cleanRequestedDate || currentItem.check_in_date;
      const stayDuration = ["day_extended", "night_extended"].includes(slotType)
        ? Math.max(1, Math.min(5, Number(currentItem.stay_duration || 1)))
        : 1;
      const slotConfig = buildSlotConfig(currentItem, slotType);
      const checkOutDate = buildCheckOutDate(
        checkInDateValue,
        slotConfig.start_time,
        slotConfig.end_time,
        stayDuration,
      );

      updatedItems.push({
        item_id: currentItem.id,
        accommodation_id: currentItem.accommodation_id,
        slot_type: slotType,
        slot_label: slotConfig.slot_label,
        stay_duration: stayDuration,
        check_in_date: checkInDateValue,
        check_in_time: slotConfig.start_time,
        check_out_date: checkOutDate,
        check_out_time: slotConfig.end_time,
        item_price: slotConfig.price * stayDuration,
      });

      accommodationTotal += slotConfig.price * stayDuration;
    }

    await checkReservationConflicts(connection, updatedItems, reservationId);

    for (const item of updatedItems) {
      await connection.query(
        `
        UPDATE reservation_items
        SET
          slot_type = ?,
          slot_label = ?,
          stay_duration = ?,
          check_in_date = ?,
          check_in_time = ?,
          check_out_date = ?,
          check_out_time = ?,
          item_price = ?
        WHERE id = ?
          AND reservation_id = ?
        `,
        [
          item.slot_type,
          item.slot_label,
          item.stay_duration,
          item.check_in_date,
          item.check_in_time,
          item.check_out_date,
          item.check_out_time,
          item.item_price,
          item.item_id,
          reservationId,
        ],
      );
    }

    const paidAmount = Number(reservation.paid_amount || 0);
    const requiredDownpayment = accommodationTotal * 0.5;
    const remainingBalance = Math.max(accommodationTotal - paidAmount, 0);

    const noteParts = [];

    if (reservation.note) {
      noteParts.push(reservation.note);
    }

    if (cleanRequestedNote) {
      noteParts.push(`Customer Modification Note: ${cleanRequestedNote}`);
    }

    noteParts.push(
      `Modification applied by customer on ${new Date().toLocaleString("en-US")}`,
    );

    await connection.query(
      `
      UPDATE reservations
      SET
        guest_count = ?,
        accommodation_total = ?,
        required_downpayment = ?,
        remaining_balance = ?,
        note = ?
      WHERE id = ?
        AND user_id = ?
      `,
      [
        cleanRequestedGuestCount || reservation.guest_count,
        accommodationTotal,
        requiredDownpayment,
        remainingBalance,
        noteParts.join(" | "),
        reservationId,
        cleanUserId,
      ],
    );

    await connection.commit();

    return res.status(200).json({
      message: "Reservation updated successfully.",
    });
  } catch (error) {
    await connection.rollback();

    console.error("requestBookingModification error:", error);

    return res.status(error.status || 500).json({
      message: error.message || "Failed to update reservation.",
      error: error.message,
    });
  } finally {
    connection.release();
  }
};

