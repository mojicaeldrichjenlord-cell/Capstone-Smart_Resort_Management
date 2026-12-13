// ============================================================
// ARVICSEASIDE LOGIN SCRIPT - FULL REPLACEMENT
// Replace: frontend/authJS/login.js
//
// Final roles:
// customer, admin, frontdesk, manager, housekeeping
//
// Front Desk receives a signed, short-lived bearer token from the
// backend after successful authentication. The token is stored in
// sessionStorage, not in the user profile / localStorage.
// ============================================================

const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const rememberMeInput = document.getElementById("rememberMe");
// Only a Customer email may be remembered. Passwords and signed tokens are
// never written to persistent web storage by this feature.
const CUSTOMER_REMEMBER_EMAIL_KEY = "arvic_customer_remembered_email_v1";

// ============================================================
// SECTION 1: Password visibility
// ============================================================

setupPasswordToggle();

function setupPasswordToggle() {
  const toggleBtn = document.getElementById("togglePassword");
  const eyeIcon = document.getElementById("passwordEyeIcon");

  if (!toggleBtn || !passwordInput) return;

  toggleBtn.addEventListener("click", () => {
    if (toggleBtn.disabled || passwordInput.disabled) return;
    const isHidden = passwordInput.type === "password";

    passwordInput.type = isHidden ? "text" : "password";

    if (eyeIcon) {
      eyeIcon.textContent = isHidden ? "👁" : "⌣";
    }

    toggleBtn.setAttribute(
      "aria-label",
      isHidden ? "Hide password" : "Show password",
    );
  });
}

// ============================================================
// SECTION 2: Saved email helpers
// ============================================================

const savedRegisteredEmail = localStorage.getItem("registeredEmail");
const savedResetEmail = localStorage.getItem("resetEmail");

if (savedRegisteredEmail && emailInput) {
  emailInput.value = savedRegisteredEmail;
  localStorage.removeItem("registeredEmail");
}

if (savedResetEmail && emailInput) {
  emailInput.value = savedResetEmail;
  localStorage.removeItem("resetEmail");
}

// Initialize from the opt-in preference without overriding registration/reset
// email handoffs. Browsers control whether a saved password is autofilled.
function loadRememberedCustomerEmail() {
  try {
    const rememberedEmail = localStorage.getItem(CUSTOMER_REMEMBER_EMAIL_KEY);
    if (rememberedEmail && rememberMeInput) rememberMeInput.checked = true;
    if (rememberedEmail && !savedRegisteredEmail && !savedResetEmail && emailInput) {
      emailInput.value = rememberedEmail;
    }
  } catch (_) {
    // Storage can be unavailable in some private-browsing settings.
  }
}

function updateRememberedCustomerEmail(email) {
  try {
    if (rememberMeInput?.checked) {
      localStorage.setItem(CUSTOMER_REMEMBER_EMAIL_KEY, email);
    } else {
      localStorage.removeItem(CUSTOMER_REMEMBER_EMAIL_KEY);
    }
  } catch (_) {
    // A storage restriction must never block successful authentication.
  }
}

loadRememberedCustomerEmail();
rememberMeInput?.addEventListener("change", () => {
  // Unchecking must immediately forget a previously remembered Customer email.
  if (!rememberMeInput.checked) {
    try { localStorage.removeItem(CUSTOMER_REMEMBER_EMAIL_KEY); } catch (_) {}
  }
});

// ============================================================
// SECTION 3: Login
// ============================================================

if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (window.ArvicLoading.isBusy(loginForm)) return;

    const email = emailInput ? emailInput.value.trim() : "";
    const password = passwordInput ? passwordInput.value.trim() : "";

    clearMessage();

    if (!email || !password) {
      showMessage("Please enter your email and password.", "error");
      return;
    }

    const submitButton = loginForm.querySelector('button[type="submit"]');
    const finish = window.ArvicLoading.begin(loginForm, submitButton, "Logging in...");
    if (!finish) return;
    let redirecting = false;
    try {
      const { response, data } = await window.ArvicLoading.requestJson(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ email, password }),
      });


      if (!response.ok) {
        throw new Error(data.message || "Invalid email or password.");
      }

      if (!data.user) {
        throw new Error("Login response did not include a user account.");
      }

      if (
        String(data.user.account_status || "active").toLowerCase() ===
        "disabled"
      ) {
        throw new Error(
          "Your account has been disabled. Please contact the resort administrator.",
        );
      }

      const role = normalizeRole(data.user.role);
      const destination = getRoleRedirect(role);

      if (!destination) {
        throw new Error(
          "Your account role is not recognized. Please contact the resort administrator.",
        );
      }

      const tokens = {frontdesk:data.frontDeskToken,admin:data.adminToken,manager:data.managerToken,housekeeping:data.housekeepingToken,customer:data.customerToken};
      // Validate and commit under the profile-wide account guard before any storage mutation.
      await window.ArvicAccountSession.establish({...data.user,role},tokens[role]);

      // The login page is shared by all roles. Only successful Customer
      // authentication may save the opted-in email; never store passwords.
      if (role === "customer") updateRememberedCustomerEmail(email);

      showMessage("Login successful!", "success");

      redirecting = true;
      setTimeout(() => {
        window.location.href = role === "customer" ? aiBookingDestination(destination) : destination;
      }, 600);
    } catch (error) {
      if (error.code === "ACTIVE_ACCOUNT_CONFLICT") {
        if (await window.ArvicAccountSession.restoreAndRoute()) { redirecting = true; return; }
        showMessage(window.ArvicAccountSession.CONFLICT, "error");
        return;
      }
      console.error("login error:", error);

      showMessage(
        error.message || "Something went wrong. Please try again.",
        "error",
      );
    } finally {
      if (!redirecting) finish();
    }
  });
}

// ============================================================
// SECTION 4: Role routing
// ============================================================

function normalizeRole(role) {
  const value = String(role || "")
    .trim()
    .toLowerCase();

  // Legacy compatibility only.
  if (value === "staff") {
    return "frontdesk";
  }

  return value;
}

function getRoleRedirect(role) {
  const routes = {
    customer: "../customerHTML/index.html",
    admin: "../adminHTML/admin.html",
    frontdesk: "../frontdeskHTML/frontdeskDashboard.html",
    manager: "../managerHTML/managerDashboard.html",
    housekeeping: "../housekeepingHTML/housekeepingDashboard.html",
  };

  return routes[role] || null;
}

// ============================================================
// SECTION 5: Message helpers
// ============================================================

// Clear the old fallback message before each request.
function clearMessage() {
  if (!loginMessage) return;

  loginMessage.textContent = "";
  loginMessage.className = "message";
  loginMessage.hidden = true;
}

// Show one centered toast rather than duplicating the error on the page.
// Retain an inline fallback for cases where toast.js fails to load.
function showMessage(message, type = "success") {
  if (typeof showToast === "function") {
    showToast(message, type);
    clearMessage();
    return;
  }

  if (loginMessage) {
    loginMessage.textContent = message;
    loginMessage.className = `login-message ${type}`;
    loginMessage.hidden = false;
    return;
  }

  alert(message);
}


// AI-105: allow only known booking form parameters after Customer login.
// No arbitrary return URL, payment amount or reservation creation.
function aiBookingDestination(fallback) {
  const source=new URLSearchParams(window.location.search);
  const receiptId=Number(source.get("receipt_id"));
  if(Number.isSafeInteger(receiptId)&&receiptId>0)return "../customerHTML/booking-receipt.html?id="+receiptId;
  const id=Number(source.get("room_id"));
  if(!Number.isSafeInteger(id)||id<=0)return fallback;
  const params=new URLSearchParams({room_id:String(id)});
  const date=source.get("check_in"),slot=source.get("slot_type"),duration=Number(source.get("stay_duration")),guests=Number(source.get("guests"));
  if(/^\d{4}-\d{2}-\d{2}$/.test(date||""))params.set("check_in",date);
  if(["day_tour","night","day_extended","night_extended"].includes(slot))params.set("slot_type",slot);
  if(Number.isInteger(duration)&&duration>=1&&duration<=5)params.set("stay_duration",String(duration));
  if(Number.isSafeInteger(guests)&&guests>=1&&guests<=200)params.set("guests",String(guests));
  return "../customerHTML/booking.html?"+params;
}
