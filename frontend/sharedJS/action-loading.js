// UI-134A: Shared opt-in loading state for async form actions.
(() => {
  const active = new WeakSet();
  function begin(form, button, label) {
    if (!form || active.has(form)) return null;
    active.add(form);
    const controls = Array.from(form.elements || []);
    if (button && !controls.includes(button)) controls.push(button);
    const states = controls.map(control => [control, control.disabled]);
    const original = button?.textContent;
    form.setAttribute("aria-busy", "true");
    for (const [control] of states) control.disabled = true;
    if (button) {
      button.textContent = label;
      button.setAttribute("aria-busy", "true");
    }
    return () => {
      if (!active.has(form)) return;
      active.delete(form);
      for (const [control, disabled] of states) control.disabled = disabled;
      form.removeAttribute("aria-busy");
      if (button) {
        button.textContent = original;
        button.removeAttribute("aria-busy");
      }
    };
  }
  async function requestJson(url, options, timeoutMs = 90000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(url, { ...options, signal: controller.signal });
      return { response, data: await response.json() };
    } catch (error) {
      if (controller.signal.aborted) {
        throw new Error("The request timed out. Please check your connection and try again.");
      }
      throw error;
    } finally {
      clearTimeout(timer);
    }
  }
  window.ArvicLoading = Object.freeze({ begin, isBusy: form => !!form && active.has(form), requestJson });
})();
