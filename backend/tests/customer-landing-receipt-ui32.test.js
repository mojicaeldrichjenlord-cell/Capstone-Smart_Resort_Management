"use strict";
/*
 * UI-32 public landing navigation + mobile booking-receipt regression.
 * No network, database, account, payment or booking modifications.
 */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "../..");
const read = relative => fs.readFileSync(path.join(root, relative), "utf8");
const landing = read("frontend/customerHTML/landing.html");
const receiptHtml = read("frontend/customerHTML/booking-receipt.html");
const receiptCss = read("frontend/customerCSS/booking-receipt.css");
const routes = JSON.parse(read("frontend/vercel.json"));

test("UI-32 public landing logo targets a real page on root-domain and local Live Server", () => {
  const matched = landing.match(/<a href="([^"]+)" class="landing-logo"/);
  assert.ok(matched, "Landing brand link missing");
  const href = matched[1];
  assert.equal(href, "../customerHTML/landing.html");
  for (const current of [
    "https://arvicseasideresort.com/",
    "https://arvicseasideresort.com/customerHTML/landing.html",
    "http://127.0.0.1:5500/frontend/customerHTML/landing.html",
  ]) {
    const url = new URL(href, current);
    const directory = new URL("./", current);
    const expectedPath = directory.pathname.startsWith("/frontend/")
      ? "/frontend/customerHTML/landing.html"
      : "/customerHTML/landing.html";
    assert.equal(url.pathname, expectedPath, current);
    assert.equal(url.origin, new URL(current).origin);
    assert.notEqual(url.pathname, "/landing.html", "Must not link to missing Vercel root file");
  }
  assert.match(landing, /class="landing-menu-toggle"/);
  assert.match(landing, /class="nav-login"/);
  assert.doesNotMatch(landing, /class="nav-register"|href="[^"]*register\.html"/i);
});

test("UI-32 Vercel preserves public root and supports historical /landing.html bookmarks", () => {
  assert.deepEqual(routes.rewrites, [
    { source: "/", destination: "/customerHTML/landing.html" },
    { source: "/landing.html", destination: "/customerHTML/landing.html" },
  ]);
  assert.doesNotMatch(landing, /href="landing\.html"\s+class="landing-logo"/);
});

test("UI-32 mobile receipt title does not use a 340px vertical flex basis", () => {
  assert.match(receiptCss, /\.receipt-title\s*\{[^}]*flex:\s*1 1 340px/s);
  const mobileBlock = receiptCss.match(/@media \(max-width: 480px\)\s*\{([\s\S]*?)\n\}\s*@media \(max-width: 345px\)/)?.[1];
  assert.ok(mobileBlock, "Missing mobile receipt breakpoint");
  assert.match(mobileBlock, /\.receipt-hero\s*\{[^}]*flex-direction:\s*column/s);
  const mobileTitle = mobileBlock.match(/\.receipt-hero \.receipt-title\s*\{([^}]*)\}/)?.[1] || "";
  assert.match(mobileTitle, /flex:\s*0 0 auto/);
  assert.match(mobileTitle, /width:\s*100%/);
  assert.match(mobileTitle, /min-height:\s*0/);
  const code = mobileBlock.match(/\.receipt-code-box\s*\{([^}]*)\}/)?.[1] || "";
  assert.match(code, /align-self:\s*stretch/);
  assert.match(code, /width:\s*100%/);
  assert.match(receiptHtml, /booking-receipt\.css\?v=20261215-release-ui/);
});

test("UI-32 receipt changes remain presentation-only and preserve amount breakdown", () => {
  const js = read("frontend/customerJS/booking-receipt.js");
  for (const label of [
    "Guest Name", "Guest Count", "Reserved At", "Reservation Code",
    "Accommodation Total", "Downpayment Paid", "Remaining Balance",
    "Entrance Fee Estimate", "Estimated Onsite Payment",
  ]) assert.ok(js.includes(label), "Missing receipt field: " + label);
  assert.match(js, /<div class="receipt-title">/);
  assert.match(js, /<div class="receipt-code-box">/);
  assert.match(receiptCss, /@media print/);
  assert.match(receiptCss, /\.payment-summary > \.amount-row:last-child/);
});


// UI-33: The public policy and actual secure checkout must describe the same
// currently implemented payment flow. These tests never capture money.
test("UI-33 landing policies describe both PayPal-only payment options and no proof upload", () => {
  const section = landing.match(/<section id="policies"[\s\S]*?<\/section>/)?.[0] || "";
  assert.ok(section, "Landing policies section missing");
  assert.match(section, /PayPal only: choose a 50% accommodation downpayment or 100% payment of accommodation and estimated initial entrance fees/i);
  assert.match(section, /Entrance fees are payable onsite with the 50% option; the 100% option includes the estimated initial entrance fee/i);
  assert.match(section, /successful payment capture/i);
  assert.match(section, /Reservations are automatically confirmed after successful payment capture/i);
  assert.match(section, /No payment proof upload is required/i);
  assert.match(section, /remaining accommodation balance must be paid in cash at the Front Desk/i);
  assert.doesNotMatch(section, /GCash and Maya proof of payment|verified by the admin/i);
  for (const safetyPolicy of [
    "extra guests",
    "damaged items",
    "other applicable charges assessed by authorized staff",
  ]) assert.ok(section.includes(safetyPolicy), "Missing unchanged policy: " + safetyPolicy);
});

test("UI-33 customer checkout and landing policy agree on PayPal capture, 50% and 100% options", () => {
  const checkout = read("frontend/customerHTML/booking-payment.html");
  assert.match(checkout, /id="paypalConsentPlaceholder"[^>]*disabled>Pay with PayPal<\/button>/);
  assert.match(checkout, /<option value="paypal" selected>PayPal<\/option>/);
  assert.match(checkout, /50% accommodation\s+downpayment/i);
  assert.match(checkout, /Any remaining accommodation or entrance balance and other charges must be settled at the resort/i);
  assert.match(checkout, /successful captured payment/i);
  assert.match(checkout, /50% accommodation downpayment or 100% accommodation and estimated entrance payment through PayPal/i);
  assert.doesNotMatch(checkout, /GCash and Maya proof of payment must be verified/i);
});


test("UI-130 every public navigation section uses a sticky-navbar scroll offset and fresh assets", () => {
  const css=read("frontend/customerCSS/landing.css");
  assert.match(css,/\.landing-section\[id\]\s*\{[^}]*scroll-margin-top:\s*calc\(var\(--landing-navbar-height,\s*82px\)\s*\+\s*12px\)/s);
  assert.match(css,/@media \(max-width: 992px\)[\s\S]*?scroll-margin-top:\s*calc\(var\(--landing-navbar-height,\s*76px\)\s*\+\s*12px\)/);
  assert.match(css,/@media \(prefers-reduced-motion: reduce\)[\s\S]*?scroll-behavior:\s*auto/);
  for(const id of ["about","facilities","policies","location"]){
    assert.match(landing,new RegExp('href="#'+id+'"'));
    assert.match(landing,new RegExp('<section id="'+id+'" class="landing-section'));
  }
  assert.match(landing,/landing\.css\?v=20261222-rev06/);
  assert.match(landing,/landing\.js\?v=20261222-rev06/);
});

test("UI-130 landing offset tracks actual navbar height on resize and layout changes",()=>{
  const vm=require("node:vm");
  const js=read("frontend/customerJS/landing.js");
  const helper=js.slice(js.indexOf("function setupLandingAnchorOffset()"),js.indexOf("const landingMenuToggle ="));
  let height=82, value, onResize, onObserve;
  const navbar={getBoundingClientRect:()=>({height})};
  vm.runInNewContext(helper,{
    document:{querySelector:()=>navbar,documentElement:{style:{setProperty(k,v){assert.equal(k,"--landing-navbar-height");value=v;}}}},
    window:{addEventListener(type,fn){assert.equal(type,"resize");onResize=fn;},ResizeObserver:class{constructor(fn){onObserve=fn;}observe(el){assert.equal(el,navbar);}}}
  });
  assert.equal(value,"82px");
  height=76.4;onResize();assert.equal(value,"77px");
  height=104;onObserve();assert.equal(value,"104px");
  height=0;onObserve();assert.equal(value,"104px");
});


test("UI-132B public Login CTA has a high-contrast filled style on desktop and mobile", () => {
  const css = read("frontend/customerCSS/landing.css");
  const rule = css.match(/\.landing-nav-links \.nav-login\s*\{([^}]+)\}/)?.[1] || "";
  assert.match(rule, /background:\s*linear-gradient\(135deg, #ffffff, #d8f7ee\)/);
  assert.match(rule, /color:\s*#0b514b/);
  assert.match(rule, /min-height:\s*44px/);
  assert.match(rule, /padding:\s*11px 26px/);
  assert.match(css, /\.landing-nav-links \.nav-login\s*\{\s*padding:\s*12px 18px;\s*width:\s*100%/);
  assert.match(css, /\.landing-nav-links \.nav-login:focus-visible\s*\{[^}]*outline:\s*3px solid #ffffff/);
  assert.match(landing, /href="\.\.\/authHTML\/login\.html" class="nav-login">Login<\/a>/);
});
