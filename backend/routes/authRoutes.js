// ============================================================
// SMARTRESORT AUTH ROUTES
// Purpose:
// - Handles register, login, profile, password reset, and OTP routes
// ============================================================

const express = require("express");
const router = express.Router();
const { requireOwnProfileAuth } = require("../middleware/profileAuth");
const { protect } = require("../middleware/authAbuseGuard");

// ============================================================
// SECTION 1: Import controller functions
// These functions contain the backend logic.
// ============================================================

const {
  register,
  verifyRegistrationOtp,
  resendRegistrationOtp,
  login,
  requestPasswordResetOtp,
  resetPasswordWithOtp,
  getProfile,
  updateProfile,
  changePassword,
} = require("../controllers/auth/authController");

// ============================================================
// SECTION 2: Register and login routes
// Public routes used before login.
// ============================================================

router.post("/register", protect("register", register));
router.post("/register/verify-otp", protect("verifyRegistrationOtp", verifyRegistrationOtp));
router.post("/register/resend-otp", protect("resendRegistrationOtp", resendRegistrationOtp));
router.post("/login", protect("login", login));

// ============================================================
// SECTION 3: Forgot password routes
// Used when user forgot their password.
// ============================================================

router.post("/forgot-password/send-otp", protect("requestPasswordResetOtp", requestPasswordResetOtp));
router.post("/forgot-password/reset", protect("resetPasswordWithOtp", resetPasswordWithOtp));

// ============================================================
// SECTION 4: Profile routes
// Used after login.
// ============================================================

router.get("/profile/:id", requireOwnProfileAuth, getProfile);
router.put("/profile/:id", requireOwnProfileAuth, updateProfile);
router.put("/change-password/:id", requireOwnProfileAuth, changePassword);

// ============================================================
// SECTION 5: Export router
// server.js uses this under /api/auth.
// ============================================================

module.exports = router;
