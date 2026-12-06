// UI-140B: opt-in asynchronous confirmation. Never executes an action on dismissal.
(() => {
  "use strict";
  let active = false;
  function run({title, message, confirmLabel, danger = false, action}) {
    if (active) return Promise.resolve(false);
    if (typeof action !== "function") return Promise.reject(new TypeError("Missing confirmation action."));
    active = true;
    const previous = document.activeElement;
    const dialog = document.createElement("dialog");
    dialog.className = "action-confirm-dialog";
    dialog.setAttribute("aria-labelledby", "arvic-confirm-title");
    dialog.setAttribute("aria-describedby", "arvic-confirm-message");
    // All caller-controlled text is assigned through textContent.
    dialog.innerHTML = '<h2 id="arvic-confirm-title"></h2><p id="arvic-confirm-message"></p><p class="action-confirm-error" role="alert" hidden></p><div class="action-confirm-actions"><button type="button" class="action-confirm-keep">Cancel</button><button type="button"></button></div>';
    dialog.querySelector("h2").textContent = title;
    dialog.querySelector("#arvic-confirm-message").textContent = message;
    const error = dialog.querySelector(".action-confirm-error");
    const [cancel, accept] = dialog.querySelectorAll("button");
    accept.className = danger ? "action-confirm-danger" : "action-confirm-primary";
    accept.textContent = confirmLabel;
    let busy = false, attempted = false, success = false;
    return new Promise(resolve => {
      function finish() {
        dialog.remove();
        active = false;
        if (previous?.isConnected) previous.focus();
        resolve(success);
      }
      dialog.addEventListener("close", finish, {once:true});
      dialog.addEventListener("cancel", event => {
        if (busy) event.preventDefault();
      });
      cancel.addEventListener("click", () => {
        if (!busy) dialog.close();
      });
      accept.addEventListener("click", async () => {
        if (busy || attempted) return;
        busy = true;
        attempted = true;
        cancel.disabled = accept.disabled = true;
        dialog.setAttribute("aria-busy", "true");
        const spinner = document.createElement("span");
        spinner.className = "action-confirm-spinner";
        spinner.setAttribute("aria-hidden", "true");
        accept.replaceChildren(spinner, document.createTextNode("Processing…"));
        try {
          await action();
          success = true;
          dialog.close();
        } catch (err) {
          error.textContent = (err?.message || "The action could not be completed.") + " Review the current state before trying again.";
          error.hidden = false;
          accept.textContent = confirmLabel;
          cancel.textContent = "Close";
          cancel.disabled = false;
          // An ambiguous network failure may already have committed a write.
          // Do not replay it inside the same dialog.
          cancel.focus();
        } finally {
          busy = false;
          dialog.removeAttribute("aria-busy");
        }
      });
      try {
        document.body.appendChild(dialog);
        dialog.showModal();
        cancel.focus();
      } catch (err) {
        dialog.remove();
        active = false;
        if (previous?.isConnected) previous.focus();
        resolve(false);
      }
    });
  }
  window.ArvicConfirm = Object.freeze({run});
})();
