const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "../..");
const html = fs.readFileSync(path.join(root, "frontend/customerHTML/landing.html"), "utf8");
const css = fs.readFileSync(path.join(root, "frontend/customerCSS/landing.css"), "utf8");
const js = fs.readFileSync(path.join(root, "frontend/customerJS/landing.js"), "utf8");

function target(initialAttributes = {}) {
  const attributes = new Map(Object.entries(initialAttributes));
  const listeners = new Map();
  const classes = new Set();
  return {
    attributes, style: {}, dataset: {}, focused: false, textContent: "",
    classList: {
      contains: c => classes.has(c),
      add: c => classes.add(c),
      remove: c => classes.delete(c),
      toggle(c, force = !classes.has(c)) {
        force ? classes.add(c) : classes.delete(c);
        return force;
      },
    },
    addEventListener(type, callback) {
      const list = listeners.get(type) || [];
      list.push(callback);
      listeners.set(type, list);
    },
    dispatch(type, properties = {}) {
      const event = { defaultPrevented: false, preventDefault() { this.defaultPrevented = true; }, ...properties };
      for (const listener of listeners.get(type) || []) listener(event);
      return event;
    },
    setAttribute(key, value) { attributes.set(key, value); },
    focus() { this.focused = true; },
    pause() { this.paused = true; },
    load() { this.loaded = true; },
  };
}

function fixture() {
  const ids = Object.fromEntries(Array.from(html.matchAll(/\bid="([^"]+)"/g), m => [m[1], target()]));
  const nav = ids.landingNavLinks;
  const toggle = ids.landingMenuToggle;
  toggle.setAttribute("aria-expanded", "false");
  const links = Array.from(html.match(/<nav id="landingNavLinks"[^>]*>([\s\S]*?)<\/nav>/)[1].matchAll(/href="([^"]+)"/g), m => target({ href: m[1] }));
  nav.querySelectorAll = selector => selector === "a" ? links : [];
  const gallerySection = html.match(/<section id="resort-gallery"[\s\S]*?<\/section>/)[0];
  const cards = Array.from(gallerySection.matchAll(/<article\b[^>]*class="[^"]*js-gallery-card[^"]*"[^>]*>/g), m => {
    const c = target();
    for (const a of m[0].matchAll(/data-gallery-([a-z]+)="([^"]*)"/g)) {
      const key = "gallery" + a[1][0].toUpperCase() + a[1].slice(1);
      c.dataset[key] = a[2];
    }
    return c;
  });
  const navbar = target();
  let navHeight = 76;
  navbar.getBoundingClientRect = () => ({ height: navHeight });
  const doc = target();
  const styles = new Map();
  doc.documentElement = { style: { setProperty: (key, value) => styles.set(key, value) } };
  doc.body = target();
  doc.getElementById = id => ids[id] || null;
  doc.querySelector = selector => selector === ".landing-navbar" ? navbar : null;
  const backdrop = target();
  doc.querySelectorAll = selector => selector === ".js-gallery-card" ? cards : selector === "[data-gallery-close]" ? [backdrop] : [];
  const mq = target();
  const win = target();
  win.matchMedia = query => {
    assert.equal(query, "(max-width: 992px)");
    return mq;
  };
  let onResize;
  win.ResizeObserver = class {
    constructor(cb) { onResize = cb; }
    observe(element) { assert.equal(element, navbar); }
  };
  vm.runInNewContext(js, { window: win, document: doc });
  return { ids, nav, toggle, links, cards, doc, win, mq, backdrop, styles, resize(h) { navHeight = h; onResize(); } };
}

test("REV06 public navbar links directly to the unique existing gallery section", () => {
  const nav = html.match(/<nav id="landingNavLinks"[^>]*>([\s\S]*?)<\/nav>/)[1];
  assert.match(nav, /<a href="#resort-gallery">Resort Gallery<\/a>/);
  assert.equal((html.match(/\bid="resort-gallery"/g) || []).length, 1);
  for (const [, hash] of nav.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(html.includes('id="' + hash + '"'), "Broken target: " + hash);
  }
  assert.match(html, /id="resort-gallery"[^>]+showcase-section[^>]+aria-labelledby="resortGalleryHeading"[^>]+tabindex="-1"/);
  assert.match(html, /<h2 id="resortGalleryHeading">/);
  assert.match(html, /landing\.css\?v=20261222-rev06/);
  assert.match(html, /landing\.js\?v=20261222-rev06/);
});

test("REV06 gallery remains the original media-card section, not a duplicate or a modal navigation target", () => {
  const f = fixture();
  assert.ok(f.cards.length >= 5);
  assert.ok(f.cards.some(c => c.dataset.galleryType === "video" && c.dataset.galleryVideo));
  assert.ok(f.cards.filter(c => c.dataset.galleryImages).length >= 4);
  assert.ok(f.links.some(l => l.attributes.get("href") === "../authHTML/login.html"));
  assert.ok(!f.links.some(l => l.attributes.get("href") === "#galleryModal"));
});

test("REV06 menu opens and selecting Gallery closes it without preventing native hash navigation", () => {
  const { nav, toggle, links, ids } = fixture();
  assert.match(html, /id="landingMenuToggle"[\s\S]*?aria-controls="landingNavLinks"[\s\S]*?aria-expanded="false"/);
  toggle.dispatch("click");
  assert.equal(nav.classList.contains("show"), true);
  assert.equal(toggle.attributes.get("aria-expanded"), "true");
  assert.equal(toggle.attributes.get("aria-label"), "Close navigation menu");
  const selected = links.find(l => l.attributes.get("href") === "#resort-gallery");
  assert.equal(selected.dispatch("click").defaultPrevented, false);
  assert.equal(nav.classList.contains("show"), false);
  assert.equal(toggle.attributes.get("aria-expanded"), "false");
  assert.equal(toggle.attributes.get("aria-label"), "Open navigation menu");
  assert.equal(ids.galleryModal.classList.contains("show"), false);
});

test("REV06 Escape restores menu focus; exiting tablet width clears stale menu state", () => {
  const { doc, mq, nav, toggle } = fixture();
  toggle.dispatch("click");
  doc.dispatch("keydown", { key: "Escape" });
  assert.equal(nav.classList.contains("show"), false);
  assert.equal(toggle.focused, true);
  toggle.dispatch("click");
  mq.dispatch("change", { matches: false });
  assert.equal(nav.classList.contains("show"), false);
  assert.equal(toggle.attributes.get("aria-expanded"), "false");
});

test("REV06 sticky header offset is measured initially and remeasured on resize", () => {
  const f = fixture();
  assert.equal(f.styles.get("--landing-navbar-height"), "76px");
  f.resize(90.2);
  assert.equal(f.styles.get("--landing-navbar-height"), "91px");
  assert.match(css, /\.landing-section\[id\]\s*\{\s*scroll-margin-top:\s*calc\(var\(--landing-navbar-height/);
});

test("REV06 tablet menu has viewport bounds, scroll support and keyboard/reduced-motion styling", () => {
  assert.match(css, /@media \(max-width: 992px\)\s*\{\s*\.landing-navbar\s*\{\s*position:\s*sticky/);
  assert.match(css, /top:\s*calc\(100% \+ 6px\)/);
  assert.match(css, /width:\s*min\(240px, calc\(100vw - 24px\)\)/);
  assert.match(css, /max-height:\s*calc\(100dvh - var\(--landing-navbar-height, 76px\) - 18px\);\s*overflow-y:\s*auto/);
  assert.match(css, /\.landing-nav-links a:focus-visible,/);
  assert.match(css, /@media \(min-width: 993px\)[\s\S]*?white-space:\s*nowrap/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)\s*\{\s*\.landing-section:target\s*\{\s*animation:\s*none/);
});

test("REV06 existing image viewer still opens, advances, wraps, switches categories and closes", () => {
  const f = fixture();
  const images = f.cards.filter(c => c.dataset.galleryImages);
  const [first, second] = images;
  const a = first.dataset.galleryImages.split("|");
  const b = second.dataset.galleryImages.split("|");
  first.dispatch("click");
  assert.equal(f.ids.galleryModal.attributes.get("aria-hidden"), "false");
  assert.equal(f.ids.galleryTitle.textContent, first.dataset.galleryTitle);
  assert.equal(f.ids.galleryImage.src, a[0]);
  assert.equal(f.doc.body.style.overflow, "hidden");
  f.ids.galleryPrevBtn.dispatch("click");
  assert.equal(f.ids.galleryImage.src, a[a.length - 1]);
  f.doc.dispatch("keydown", { key: "ArrowRight" });
  assert.equal(f.ids.galleryImage.src, a[0]);
  assert.equal(second.dispatch("keydown", { key: "Enter" }).defaultPrevented, true);
  assert.equal(f.ids.galleryImage.src, b[0]);
  f.doc.dispatch("keydown", { key: "Escape" });
  assert.equal(f.ids.galleryModal.attributes.get("aria-hidden"), "true");
  assert.equal(f.doc.body.style.overflow, "");
});

test("REV06 drone video still opens independently and closes through backdrop", () => {
  const f = fixture();
  const video = f.cards.find(c => c.dataset.galleryType === "video");
  video.dispatch("click");
  assert.equal(f.ids.galleryVideoSource.src, video.dataset.galleryVideo);
  assert.equal(f.ids.galleryCounter.textContent, "Video");
  assert.equal(f.ids.galleryNextBtn.style.display, "none");
  assert.equal(f.ids.galleryPrevBtn.style.display, "none");
  assert.equal(f.ids.galleryVideo.loaded, true);
  f.backdrop.dispatch("click");
  assert.equal(f.ids.galleryVideo.paused, true);
  assert.equal(f.ids.galleryModal.attributes.get("aria-hidden"), "true");
});
