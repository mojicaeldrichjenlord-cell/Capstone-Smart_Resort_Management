// UI-138: native accessible consent dialogs. No acceptance is preselected.
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-open-terms]").forEach(button => {
    const dialog = document.getElementById(button.dataset.openTerms);
    if (dialog) button.addEventListener("click", () => dialog.showModal());
  });
});
