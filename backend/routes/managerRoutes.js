const express = require("express");
const router = express.Router();
const { requireManagerAuth } = require("../middleware/managerAuth");
const {
  getManagerMe, getManagerOverview,
} = require("../controllers/manager/managerOverviewController");
const { listManagerReservations, reviewManagerReservation } = require("../controllers/manager/managerReservationsController");
const { listManagerAccommodations, updateManagerAccommodationOperations } = require("../controllers/manager/managerAccommodationsController");
const { getManagerRevisionAnalytics } = require("../controllers/admin/revisionAnalyticsController");
const { getManagerReports } = require("../controllers/manager/managerReportsController");

// Every Manager route requires a signed Manager token with live role checks.
router.use(requireManagerAuth);
router.get("/me", getManagerMe);
router.get("/overview", getManagerOverview);
router.get("/reports", getManagerReports);
router.get("/reports/revision-analytics", getManagerRevisionAnalytics);
router.get("/reservations", listManagerReservations);
router.put("/reservations/:id/status", reviewManagerReservation);
router.get("/accommodations", listManagerAccommodations);
router.patch("/accommodations/:id/operations", updateManagerAccommodationOperations);
const {
  listManagerHousekeepingTasks, listHousekeepingStaff,
  listEligibleHousekeepingItems, createHousekeepingTask,
  reassignHousekeepingTask, setHousekeepingTaskPriority, verifyHousekeepingTask, requestCleaningProofForLegacyTask,
} = require("../controllers/housekeeping/housekeepingTasksController");
// Manager-only housekeeping endpoints are under the same signed Manager guard.
// They never expose guest contact or payment details.
router.get("/housekeeping/tasks", listManagerHousekeepingTasks);
// Assignment dropdown (active, verified Housekeeping users only).
router.get("/housekeeping/staff", listHousekeepingStaff);
// Available room/cottage candidates independent of checkout.
router.get("/housekeeping/eligible-items", listEligibleHousekeepingItems);
// Create task manually; unique active accommodation key blocks duplicates.
router.post("/housekeeping/tasks", createHousekeepingTask);
// Assign/reassign before cleaning starts, using a version check.
router.put("/housekeeping/tasks/:id/assign", reassignHousekeepingTask);
router.put("/housekeeping/tasks/:id/priority", setHousekeepingTaskPriority);
// Private image proof is never a public accommodation-gallery URL.
const { getManagerCleaningProof, reviewManagerCleaningProof } =
  require("../controllers/housekeeping/housekeepingProofController");
router.get("/housekeeping/tasks/:id/proof", getManagerCleaningProof);
router.post("/housekeeping/tasks/:id/proof/review", reviewManagerCleaningProof);
// Manager alone signs off a cleaned task, not room listing availability.
router.put("/housekeeping/tasks/:id/request-proof", requestCleaningProofForLegacyTask);
router.put("/housekeeping/tasks/:id/verify", verifyHousekeepingTask);

module.exports = router;
