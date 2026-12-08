/**
 * THE ROYAL HAVEN — EXECUTIVE ADMIN PORTAL
 * Authentication Controller (Backed by TRHStore Admin Accounts)
 */

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("admin-login-form")) {
    initAdminLogin();
  }
});

/* --------------------------------------------------------------------------
   ADMIN LOGIN PAGE CONTROLLER
   -------------------------------------------------------------------------- */
function initAdminLogin() {
  const form = document.getElementById("admin-login-form");
  const emailInput = document.getElementById("admin-email");
  const passwordInput = document.getElementById("admin-password");
  const rememberCheckbox = document.getElementById("admin-remember");
  const togglePassBtn = document.getElementById("toggle-password-btn");
  const eyeOpenIcon = document.getElementById("eye-open-icon");
  const eyeClosedIcon = document.getElementById("eye-closed-icon");
  const roleBtns = document.querySelectorAll(".admin-role-btn");
  const autofillBtn = document.getElementById("autofill-demo-btn");
  const demoEmailDisplay = document.getElementById("demo-cred-email");
  const demoPassDisplay = document.getElementById("demo-cred-pass");
  const submitBtn = document.getElementById("admin-submit-btn");

  const forgotBtn = document.getElementById("admin-forgot-btn");
  const forgotModal = document.getElementById("admin-forgot-modal");
  const closeForgotBtn = document.getElementById("close-forgot-modal");
  const forgotForm = document.getElementById("admin-forgot-form");

  let selectedRole = "executive";

  // Show quick resume banner if already signed in
  const activeSession = window.TRHStore?.getSession();
  if (activeSession && form) {
    const resumeBanner = document.createElement("div");
    resumeBanner.style.cssText =
      "display:flex;align-items:center;justify-content:space-between;gap:0.75rem;padding:0.75rem 1rem;margin-bottom:1.2rem;background:rgba(197,164,109,0.14);border:1px solid rgba(197,164,109,0.45);border-radius:4px;font-size:0.82rem;";
    resumeBanner.innerHTML = `
      <div>
        <strong style="color:var(--color-primary);display:block;">Signed in as ${activeSession.name}</strong>
        <span style="color:var(--color-charcoal-muted);">${activeSession.email}</span>
      </div>
      <a href="admin-dashboard.html" class="btn btn-primary btn-sm" style="white-space:nowrap;">Open Console</a>
    `;
    form.parentNode.insertBefore(resumeBanner, form);
  }

  // Pre-fill remembered email if saved
  const savedEmail = localStorage.getItem("trh_admin_remember_email");
  if (savedEmail && emailInput) {
    emailInput.value = savedEmail;
    if (rememberCheckbox) rememberCheckbox.checked = true;
  }

  function getDemoAccountForRole(role) {
    const users = window.TRHStore ? window.TRHStore.getAdminUsers() : [];
    return (
      users.find((u) => u.role === role && u.status !== "Suspended") ||
      users.find((u) => u.status !== "Suspended") ||
      {
        email: "admin@theroyalhaven.com",
        passcode: "RoyalHaven2026!",
        title: "General Manager"
      }
    );
  }

  function updateDemoHints(role) {
    const account = getDemoAccountForRole(role);
    if (demoEmailDisplay) demoEmailDisplay.textContent = account.email;
    if (demoPassDisplay) demoPassDisplay.textContent = account.passcode;
  }

  updateDemoHints(selectedRole);

  // Role Selector Tabs
  roleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      roleBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      selectedRole = btn.dataset.role || "executive";
      updateDemoHints(selectedRole);
    });
  });

  // One-click Demo Auto-Fill
  autofillBtn?.addEventListener("click", () => {
    const account = getDemoAccountForRole(selectedRole);
    if (emailInput) emailInput.value = account.email;
    if (passwordInput) passwordInput.value = account.passcode;
    document.querySelectorAll(".form-group").forEach((fg) => fg.classList.remove("has-error"));
    window.showToast(`Credentials loaded for ${account.title || account.name}.`, "success", 2800);
  });

  // Password Visibility Toggle
  togglePassBtn?.addEventListener("click", () => {
    if (!passwordInput) return;
    const isPassword = passwordInput.type === "password";
    passwordInput.type = isPassword ? "text" : "password";
    togglePassBtn.setAttribute("aria-label", isPassword ? "Hide passcode" : "Show passcode");
    if (eyeOpenIcon && eyeClosedIcon) {
      eyeOpenIcon.style.display = isPassword ? "none" : "block";
      eyeClosedIcon.style.display = isPassword ? "block" : "none";
    }
  });

  // Login Form Submission
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    form.querySelectorAll(".form-group").forEach((fg) => fg.classList.remove("has-error"));

    const email = emailInput.value.trim();
    const password = passwordInput.value;
    let hasError = false;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      const group = emailInput.closest(".form-group");
      group?.classList.add("has-error");
      hasError = true;
    }

    if (!password || password.length < 6) {
      const group = passwordInput.closest(".form-group");
      group?.classList.add("has-error");
      hasError = true;
    }

    if (hasError) {
      window.showToast("Please enter a valid admin email and passcode.", "error");
      return;
    }

    const authResult = window.TRHStore
      ? window.TRHStore.authenticateAdmin(email, password)
      : { ok: false, reason: "invalid" };

    if (!authResult.ok) {
      const group = passwordInput.closest(".form-group");
      if (group) {
        group.classList.add("has-error");
        const errEl = group.querySelector(".form-error-msg");
        if (errEl) {
          errEl.textContent =
            authResult.reason === "suspended"
              ? "This admin account is currently suspended. Contact an executive administrator."
              : "Invalid email or passcode. Check your credentials or use 'Fill Demo Credentials'.";
        }
      }
      window.showToast(
        authResult.reason === "suspended"
          ? "Account suspended. Access denied."
          : "Authentication failed. Verify your email and passcode.",
        "error"
      );
      return;
    }

    const matchedAccount = authResult.user;
    const remember = Boolean(rememberCheckbox?.checked);

    if (remember) {
      localStorage.setItem("trh_admin_remember_email", matchedAccount.email);
    } else {
      localStorage.removeItem("trh_admin_remember_email");
    }

    window.TRHStore.setSession(matchedAccount, remember);

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Verifying Credentials...";
    }

    window.showToast(`Welcome back, ${matchedAccount.name}. Entering Executive Portal...`, "success", 2500);

    setTimeout(() => {
      window.location.href = "admin-dashboard.html";
    }, 600);
  });

  // Forgot Passcode Modal Handlers
  forgotBtn?.addEventListener("click", () => {
    forgotModal?.classList.add("active");
    document.body.style.overflow = "hidden";
  });

  function closeForgotModal() {
    forgotModal?.classList.remove("active");
    document.body.style.overflow = "";
  }

  closeForgotBtn?.addEventListener("click", closeForgotModal);
  forgotModal?.addEventListener("click", (e) => {
    if (e.target === forgotModal) closeForgotModal();
  });

  forgotForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const resetEmail = document.getElementById("forgot-email")?.value.trim();
    if (!resetEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resetEmail)) {
      window.showToast("Please enter a valid admin email address.", "error");
      return;
    }
    const existing = window.TRHStore?.getAdminByEmail(resetEmail);
    closeForgotModal();
    if (existing) {
      window.showToast(
        `Recovery instructions dispatched to ${resetEmail}. (Current account active: ${existing.title})`,
        "success",
        5000
      );
    } else {
      window.showToast(
        `If ${resetEmail} is registered as an admin, recovery instructions have been sent.`,
        "success",
        4500
      );
    }
    forgotForm.reset();
  });
}
