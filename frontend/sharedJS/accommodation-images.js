// UI-134B: shared accommodation photo resolver and loading state.
(() => {
  "use strict";
  // Exact repository casing; generated from the checked-in accommodation assets.
  const staticPhotos = [
  "images/accommodations/Big-Nipa-Hut/Big-Nipa-Hut-10.jpg",
  "images/accommodations/Big-Nipa-Hut/Big-Nipa-Hut-11.jpg",
  "images/accommodations/Big-Nipa-Hut/Big-Nipa-Hut-12.jpg",
  "images/accommodations/Big-Nipa-Hut/Big-Nipa-Hut-13.jpg",
  "images/accommodations/Big-Nipa-Hut/Big-Nipa-Hut-14.jpg",
  "images/accommodations/Big-Nipa-Hut/Big-Nipa-Hut-15.jpg",
  "images/accommodations/Big-Nipa-Hut/Big-Nipa-Hut-16.jpg",
  "images/accommodations/Big-Nipa-Hut/Big-Nipa-Hut-2.jpg",
  "images/accommodations/Big-Nipa-Hut/Big-Nipa-Hut-3.jpg",
  "images/accommodations/Big-Nipa-Hut/Big-Nipa-Hut-4.jpg",
  "images/accommodations/Big-Nipa-Hut/Big-Nipa-Hut-5.jpg",
  "images/accommodations/Big-Shade/Big-Shade-2.jpg",
  "images/accommodations/Big-Shade/Big-Shade-4.jpg",
  "images/accommodations/Big-Shade/Big-Shade-6.jpg",
  "images/accommodations/Big-Shade/Big-Shade-7.jpg",
  "images/accommodations/Big-Shade/Big-Shade-8.jpg",
  "images/accommodations/Big-Shade/Big-Shade-9.jpg",
  "images/accommodations/Double-Room/Double-Room-1.jpg",
  "images/accommodations/Double-Room/Double-Room-2.jpg",
  "images/accommodations/Double-Room/Double-Room-3.jpg",
  "images/accommodations/Double-Room/Double-Room-4.jpg",
  "images/accommodations/Double-Room/Double-Room-Cover.jpg",
  "images/accommodations/Family-Room-A/family-room-a-1.jpg",
  "images/accommodations/Family-Room-A/family-room-a-2.jpg",
  "images/accommodations/Family-Room-A/family-room-a-3.jpg",
  "images/accommodations/Family-Room-A/family-room-a-4.jpg",
  "images/accommodations/Family-Room-A/family-room-a-5.jpg",
  "images/accommodations/Family-Room-A/family-room-a-6.jpg",
  "images/accommodations/Family-Room-A/family-room-a-cover.jpg",
  "images/accommodations/Family-Room-B/family-room-b-1.jpg",
  "images/accommodations/Family-Room-B/family-room-b-2.jpg",
  "images/accommodations/Family-Room-B/family-room-b-3.jpg",
  "images/accommodations/Family-Room-B/family-room-b-4.jpg",
  "images/accommodations/Family-Room-B/family-room-b-5.jpg",
  "images/accommodations/Family-Room-B/family-room-b-6.jpg",
  "images/accommodations/Family-Room-B/family-room-b-7.jpg",
  "images/accommodations/Family-Room-B/family-room-b-cover.jpg",
  "images/accommodations/Function-Area/Beach-Pavillion.jpg",
  "images/accommodations/Function-Area/Pool-Pavillion.jpg",
  "images/accommodations/Pool-Shade/Pool-Shade-A.jpg",
  "images/accommodations/Pool-Shade/Pool-Shade-C.jpg",
  "images/accommodations/Pool-Shade/Pool-Shade-D.jpg",
  "images/accommodations/Pool-Shade/Pool-Shade-E.jpg",
  "images/accommodations/Pool-Shade/Pool-Shade-G.jpg",
  "images/accommodations/Pool-Shade/Pool-Shade-H.jpg",
  "images/accommodations/Single-Room-Cottage/single-room-1.jpg",
  "images/accommodations/Single-Room-Cottage/single-room-2.jpg",
  "images/accommodations/Single-Room-Cottage/single-room-cottage-1.jpg",
  "images/accommodations/Single-Room-Cottage/single-room-cottage-2.jpg",
  "images/accommodations/Single-Room-Cottage/single-room-cottage-3.jpg",
  "images/accommodations/Single-Room-Cottage/single-room-cottage-4.jpg",
  "images/accommodations/Single-Room-Cottage/single-room-cottage-5.jpg",
  "images/accommodations/Single-Room-Cottage/single-room-cover.jpg",
  "images/accommodations/Single-Room-Poolside/Single-Room-Poolside-1.jpg",
  "images/accommodations/Single-Room-Poolside/Single-Room-Poolside-2.jpg",
  "images/accommodations/Single-Room-Poolside/Single-Room-Poolside-3.jpg",
  "images/accommodations/Single-Room-Poolside/Single-Room-Poolside-A.jpg",
  "images/accommodations/Single-Room-Poolside/Single-Room-Poolside-B.jpg",
  "images/accommodations/Single-Room-Poolside/Single-Room-Poolside-C.jpg",
  "images/accommodations/Single-Room-Poolside/Single-Room-Poolside-Cover.jpg",
  "images/accommodations/Single-Room-Poolside/Single-Room-Poolside-D.jpg",
  "images/accommodations/Single-Room-Poolside/Single-Room-Poolside-E.jpg",
  "images/accommodations/Single-Room-Poolside/Single-Room-Poolside-F.jpg",
  "images/accommodations/Small-Nipa-Hut/Small-Nipa-Hut-2.jpg",
  "images/accommodations/Small-Nipa-Hut/Small-Nipa-Hut-3.jpg",
  "images/accommodations/Small-Nipa-Hut/Small-Nipa-Hut-4.jpg",
  "images/accommodations/Small-Nipa-Hut/Small-Nipa-Hut-7.jpg",
  "images/accommodations/Small-Nipa-Hut/Small-Nipa-Hut-8.jpg",
  "images/accommodations/Small-Shade/Small-Shade-1.jpg",
  "images/accommodations/Small-Shade/Small-Shade-10.jpg",
  "images/accommodations/Small-Shade/Small-Shade-10A.jpg",
  "images/accommodations/Small-Shade/Small-Shade-11.jpg",
  "images/accommodations/Small-Shade/Small-Shade-11A.jpg",
  "images/accommodations/Small-Shade/Small-Shade-12.jpg",
  "images/accommodations/Small-Shade/Small-Shade-12A.jpg",
  "images/accommodations/Small-Shade/Small-Shade-13.jpg",
  "images/accommodations/Small-Shade/Small-Shade-13A.jpg",
  "images/accommodations/Small-Shade/Small-Shade-14.jpg",
  "images/accommodations/Small-Shade/Small-Shade-14A.jpg",
  "images/accommodations/Small-Shade/Small-Shade-1A.jpg",
  "images/accommodations/Small-Shade/Small-Shade-3.jpg",
  "images/accommodations/Small-Shade/Small-Shade-3A.jpg",
  "images/accommodations/Small-Shade/Small-Shade-5.jpg",
  "images/accommodations/Small-Shade/Small-Shade-5A.jpg"
];
  const canonical = new Map(staticPhotos.map(path => [path.toLowerCase(), path]));
  const fallback = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400"><rect width="640" height="400" fill="#e7efef"/><path d="M235 205l55-62 42 47 30-32 62 73H217z" fill="#82a8a3"/><circle cx="364" cy="130" r="22" fill="#82a8a3"/><text x="320" y="280" text-anchor="middle" font-family="Arial,sans-serif" font-size="22" fill="#334155">Image unavailable</text></svg>');
  const pending = new WeakMap();
  function resolve(value) {
    let raw = String(value || "").trim();
    if (!raw || /(?:^|\/)no-image\.jpg$/i.test(raw)) return fallback;
    if (/^(?:https?:\/\/|data:image\/|blob:)/i.test(raw)) return raw;
    raw = raw.replace(/\\/g, "/").replace(/^(?:(?:\.\.?\/)|\/)+/, "").replace(/^frontend\//i, "");
    if (/^api\/rooms\/media\/[1-9]\d*$/.test(raw) || /^uploads\//.test(raw)) {
      const backend = typeof API_BASE === "string" ? API_BASE.replace(/\/api\/?$/, "") : "";
      return backend + "/" + raw;
    }
    if (!/^images\//i.test(raw) || raw.split("/").includes("..")) return fallback;
    let decoded = raw;
    try { decoded = decodeURI(raw); } catch (_) {}
    const key = decoded.toLowerCase().replace(/(beach|pool)-pavilion\.jpg$/, "$1-pavillion.jpg");
    const exact = canonical.get(key) || decoded;
    const prefix = window.location.pathname.includes("/frontend/") ? "/frontend/" : "/";
    return prefix + encodeURI(exact);
  }
  function cancel(img) {
    pending.get(img)?.();
  }
  function load(img, raw) {
    if (!img) return;
    cancel(img);
    const target = resolve(raw);
    img.removeAttribute("onerror");
    img.onerror = null;
    let timer = null, observer = null;
    const cleanup = () => {
      clearTimeout(timer);
      observer?.disconnect();
      img.removeEventListener("load", loaded);
      img.removeEventListener("error", failed);
      img.removeAttribute("data-accommodation-loading");
      img.removeAttribute("aria-busy");
      pending.delete(img);
    };
    const matches = () => img.getAttribute("src") === target;
    const loaded = () => { cleanup(); };
    const failed = () => {
      const current = matches();
      cleanup();
      if (current && target !== fallback) img.src = fallback;
    };
    pending.set(img, cleanup);
    if (target === fallback) {
      cleanup(); img.src = fallback; return;
    }
    img.setAttribute("data-accommodation-loading", "true");
    img.setAttribute("aria-busy", "true");
    img.addEventListener("load", loaded);
    img.addEventListener("error", failed);
    if (!matches()) img.src = target;
    if (img.complete && img.naturalWidth > 0) { loaded(); return; }
    if (img.complete && !img.naturalWidth) { failed(); return; }
    const startTimeout = () => { if (timer === null) timer = setTimeout(failed, 45000); };
    // Lazy images outside the viewport are not timed out before they start loading.
    if (img.loading === "lazy" && typeof IntersectionObserver === "function") {
      observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) { observer.disconnect(); startTimeout(); }
      }, { rootMargin: "300px" });
      observer.observe(img);
    } else startTimeout();
  }
  function enhance(root) {
    root?.querySelectorAll("img[data-accommodation-src]").forEach(img => load(img, img.dataset.accommodationSrc));
  }
  window.ArvicAccommodationImages = Object.freeze({ resolve, load, cancel, enhance, fallback });
})();
