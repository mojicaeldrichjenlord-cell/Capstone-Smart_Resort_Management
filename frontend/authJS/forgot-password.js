// ============================================================
// ARVICSEASIDE FORGOT PASSWORD SCRIPT
// Purpose:
// - Send email OTP
// - Show OTP reset form
// - Reset password using OTP
// - Hide Send OTP after first successful send
// - Add resend OTP cooldown timer
// ============================================================


// ============================================================
// SECTION 1: Get page elements
// These elements are used for OTP and password reset.
// ============================================================

const forgotPasswordForm = document.getElementById("forgotPasswordForm");
const emailInput = document.getElementById("email");
const otpInput = document.getElementById("otp");
const newPasswordInput = document.getElementById("newPassword");
const confirmPasswordInput = document.getElementById("confirmPassword");
const otpSection = document.getElementById("otpSection");
const sendOtpBtn = document.getElementById("sendOtpBtn");
const resendOtpBtn = document.getElementById("resendOtpBtn");
const resetPasswordBtn = document.getElementById("resetPasswordBtn");
const forgotMessage = document.getElementById("forgotMessage");
const resendTimerText = document.getElementById("resendTimerText");

// ============================================================
// SECTION 2: Cooldown settings
// User must wait before requesting another OTP.
// ============================================================

let resendCooldownInterval = null;
let resendRemainingSeconds = 0;
const RESEND_COOLDOWN_SECONDS = 60;

// ============================================================
// SECTION 3: Send OTP button event
// First OTP request.
// ============================================================

if (sendOtpBtn) {
  sendOtpBtn.addEventListener("click", () => {
    sendOtpToEmail("send");
  });
}

// ============================================================
// SECTION 4: Resend OTP button event
// Reuses the same backend endpoint but starts cooldown again.
// ============================================================

if (resendOtpBtn) {
  resendOtpBtn.addEventListener("click", () => {
    sendOtpToEmail("resend");
  });
}

// ============================================================
// SECTION 5: Reset password form submit event
// Sends email, OTP, and new password to backend.
// ============================================================

if (forgotPasswordForm) {
  forgotPasswordForm.addEventListener("submit", resetPassword);
}

// ============================================================
// SECTION 6: Send OTP to email
// Calls POST /api/auth/forgot-password/send-otp.
// type can be "send" or "resend".
// ============================================================

async function sendOtpToEmail(type = "send") {
  if (window.ArvicLoading.isBusy(forgotPasswordForm)) return;
  if (type === "resend" && resendRemainingSeconds > 0) return;
  const email = emailInput.value.trim();

  if (!email) {
    showMessage("Please enter your registered email.", "error");
    return;
  }

  const isResend = type === "resend";
  const activeButton = isResend ? resendOtpBtn : sendOtpBtn;
  const finish = window.ArvicLoading.begin(forgotPasswordForm, activeButton, isResend ? "Resending..." : "Sending OTP...");
  if (!finish) return;
  let sent = false;
  try {
    const { response, data } = await window.ArvicLoading.requestJson(`${API_BASE}/auth/forgot-password/send-otp`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });


    if (!response.ok) {
      throw new Error(data.message || "Failed to send OTP.");
    }

    if (otpSection) {
      otpSection.classList.add("show");
    }

    if (sendOtpBtn) {
      sendOtpBtn.style.display = "none";
    }

    localStorage.setItem("resetEmail", email);

    showMessage(data.message || "OTP has been sent to your email.", "success");

    sent = true;
  } catch (error) {
    console.error("sendOtpToEmail error:", error);

    showMessage(error.message || "Failed to send OTP.", "error");

  } finally {
    finish();
    if (sent) startResendCooldown(RESEND_COOLDOWN_SECONDS);
    else syncResendButton();
  }
}

// ============================================================
// SECTION 7: Start resend OTP cooldown
// Disables Resend OTP button and shows countdown.
// ============================================================

function syncResendButton() {
  if (resendOtpBtn && !window.ArvicLoading.isBusy(forgotPasswordForm)) {
    resendOtpBtn.disabled = resendRemainingSeconds > 0;
    resendOtpBtn.textContent = resendRemainingSeconds > 0
      ? `Resend OTP (${resendRemainingSeconds}s)` : "Resend OTP";
  }
}

function startResendCooldown(seconds) {
  if (resendCooldownInterval) clearInterval(resendCooldownInterval);
  resendRemainingSeconds = seconds;
  syncResendButton();
  updateResendTimerText(resendRemainingSeconds);
  resendCooldownInterval = setInterval(() => {
    resendRemainingSeconds = Math.max(0, resendRemainingSeconds - 1);
    syncResendButton();
    if (resendRemainingSeconds > 0) updateResendTimerText(resendRemainingSeconds);
    else {
      clearInterval(resendCooldownInterval);
      resendCooldownInterval = null;
      if (resendTimerText) resendTimerText.textContent = "You can request a new OTP now.";
    }
  }, 1000);
}

// ============================================================
// SECTION 8: Update resend timer text
// Shows countdown below the Resend OTP button.
// ============================================================

function updateResendTimerText(seconds) {
  if (resendTimerText) {
    resendTimerText.textContent = `Please wait ${seconds} seconds before requesting another OTP.`;
  }
}

// ============================================================
// SECTION 9: Reset password using OTP
// Calls POST /api/auth/forgot-password/reset.
// ============================================================

async function resetPassword(e) {
  e.preventDefault();
  if (window.ArvicLoading.isBusy(forgotPasswordForm)) return;

  const email = emailInput.value.trim();
  const otp = otpInput.value.trim();
  const newPassword = newPasswordInput.value.trim();
  const confirmPassword = confirmPasswordInput.value.trim();

  if (!email || !otp || !newPassword || !confirmPassword) {
    showMessage("Please complete all OTP and password fields.", "error");
    return;
  }

  if (otp.length !== 6) {
    showMessage("OTP must be 6 digits.", "error");
    return;
  }

  if (newPassword.length < 8 || newPassword.length > 16) {
    showMessage("Password must be 8–16 characters long.", "error");
    return;
  }

  if (newPassword !== confirmPassword) {
    showMessage("Passwords do not match.", "error");
    return;
  }

  const finish = window.ArvicLoading.begin(forgotPasswordForm, resetPasswordBtn, "Resetting...");
  if (!finish) return;
  let redirecting = false;
  try {
    const { response, data } = await window.ArvicLoading.requestJson(`${API_BASE}/auth/forgot-password/reset`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        otp,
        newPassword,
      }),
    });


    if (!response.ok) {
      throw new Error(data.message || "Failed to reset password.");
    }

    localStorage.setItem("resetEmail", email);

    showMessage(data.message || "Password reset successful.", "success");

    redirecting = true;
    setTimeout(() => {
      window.location.href = "login.html";
    }, 1200);
  } catch (error) {
    console.error("resetPassword error:", error);

    showMessage(error.message || "Failed to reset password.", "error");
  } finally {
    if (!redirecting) { finish(); syncResendButton(); }
  }
}

// ============================================================
// SECTION 12: Message helper
// Shows message inside the forgot password card only.
// We do not call showToast here to avoid duplicate messages.
// ============================================================

function showMessage(message, type = "success") {
  if (forgotMessage) {
    forgotMessage.textContent = message;
    forgotMessage.style.color = type === "error" ? "#dc2626" : "#047857";
  }
}