/* UI-143D: presentation preference only, isolated by role. */
(() => {
  "use strict";
  const role = document.currentScript?.dataset.opsRole;
  if (!["manager","housekeeping"].includes(role)) return;
  const key = "arvic_" + role + "_theme_v1";
  const root = document.documentElement;
  const read = () => {
    try { return window.localStorage.getItem(key) === "dark" ? "dark" : "light"; }
    catch (_) { return "light"; }
  };
  const apply = (theme, persist = false) => {
    const dark = theme === "dark";
    root.setAttribute("data-ops-theme", dark ? "dark" : "light");
    if (persist) {
      try { window.localStorage.setItem(key, dark ? "dark" : "light"); } catch (_) {}
    }
    const button = document.getElementById("operationsThemeToggle");
    if (button) {
      const knob = button.querySelector(".operations-theme-knob");
      if (knob) knob.textContent = dark ? "☾" : "☀";
      button.title = dark ? "Switch to light mode" : "Switch to dark mode";
      button.setAttribute("aria-pressed", String(dark));
      button.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    }
  };
  apply(read()); // Apply before first paint.
  const init = () => {
    if (document.body?.dataset.opsUi143d !== role || document.getElementById("operationsThemeToggle")) return;
    const nav = document.querySelector(role === "manager" ? ".manager-nav" : ".hk-navbar");
    const logout = document.getElementById("logoutBtn");
    if (!nav || !logout || logout.parentNode !== nav) return;
    const button = document.createElement("button");
    button.id = "operationsThemeToggle";
    button.type = "button";
    button.className = "operations-theme-toggle";
    const knob = document.createElement("span");
    knob.className = "operations-theme-knob";
    knob.setAttribute("aria-hidden","true");
    button.appendChild(knob);
    nav.insertBefore(button,logout);
    button.addEventListener("click", () => apply(root.getAttribute("data-ops-theme") === "dark" ? "light" : "dark",true));
    apply(root.getAttribute("data-ops-theme"));
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded",init,{once:true});
  else init();
  window.addEventListener("storage",event => {
    if (event.key === key || event.key === null) apply(read());
  });
})();
