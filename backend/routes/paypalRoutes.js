// ============================================================
// SMART RESORT BOOKING SYSTEM
// Phase 2 - PayPal Sandbox Routes
// Target file: backend/routes/paypalRoutes.js
//
// Scope:
// - Expose PayPal client config to the frontend.
// - Create/reuse a PayPal order for an existing reservation.
// - Capture an approved PayPal order and finalize the
//   reservation downpayment on the backend.
// ============================================================

const express = require("express");
const router = express.Router();
const { requireInitialPayPalAuthorization } = require("../middleware/initialPayPalAuth");

const {
  getPayPalClientConfig,
  createOrderForReservation,
  captureOrderForReservation,
  recoverPayment,
  handlePayPalWebhook,
} = require("../controllers/shared/paypalPaymentController");

// Public configuration needed by the PayPal JavaScript SDK.
// Important: the backend returns only the Client ID, never the Client Secret.
router.get("/config", getPayPalClientConfig);

// Create or reuse a PayPal order for the reservation's official
// 50% accommodation downpayment.
router.post(
  "/reservations/:reservationId/order",
  requireInitialPayPalAuthorization,
  createOrderForReservation,
);

// Capture the PayPal order after the customer approves it.
// The backend verifies the amount/currency before updating MySQL.
router.post(
  "/reservations/:reservationId/capture",
  requireInitialPayPalAuthorization,
  captureOrderForReservation,
);

// Customer-owned recovery does not create a new reservation or accept an amount.
router.post("/reservations/:reservationId/recover",requireInitialPayPalAuthorization,recoverPayment);
// Provider callback has independent signature verification, not a browser token.
router.post("/webhook",handlePayPalWebhook);
module.exports = router;
