/* UI-153: Admin-only presentation preference, independent of other roles. */
(() => {
  "use strict";
  const KEY = "arvic_admin_theme_v1";
  const root = document.documentElement;
  function read() {
    try { return window.localStorage.getItem(KEY) === "dark" ? "dark" : "light"; }
    catch (_) { return "light"; }
  }
  function apply(value, save = false) {
    const dark = value === "dark";
    const theme = dark ? "dark" : "light";
    root.setAttribute("data-admin-theme", theme);
    if (save) { try { window.localStorage.setItem(KEY, theme); } catch (_) {} }
    const button = document.getElementById("adminThemeToggle");
    if (!button) return;
    const action = dark ? "Switch to light mode" : "Switch to dark mode";
    button.setAttribute("aria-pressed", String(dark));
    button.setAttribute("aria-label", action);
    button.title = action;
    const knob = button.querySelector(".admin-theme-knob");
    if (knob) knob.textContent = dark ? "☾" : "☀";
  }
  apply(read());
  function init() {
    if (!document.body?.classList.contains("admin-manager-tone")) return;
    const nav = document.querySelector("body.admin-manager-tone > header.navbar nav");
    const logout = nav?.querySelector("#logoutBtn");
    if (!nav || document.getElementById("adminThemeToggle")) return;
    const button = document.createElement("button");
    button.type = "button";
    button.id = "adminThemeToggle";
    button.className = "admin-theme-toggle";
    const knob = document.createElement("span");
    knob.className = "admin-theme-knob";
    knob.setAttribute("aria-hidden", "true");
    button.appendChild(knob);
    if (logout) nav.insertBefore(button, logout);
    else nav.appendChild(button);
    button.addEventListener("click", () => apply(root.getAttribute("data-admin-theme") === "dark" ? "light" : "dark", true));
    apply(root.getAttribute("data-admin-theme"));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, {once:true});
  else init();
  window.addEventListener("storage", event => {
    if (event.key === KEY || event.key === null) apply(read());
  });
})();
