"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const read = p => fs.readFileSync(path.join(__dirname, "../..", p), "utf8");
const scope = 'html[data-frontdesk-theme="dark"] body.frontdesk-manager-tone #finalCheckoutModal ';
function luminance(hex) {
  const rgb = hex.slice(1).match(/../g).map(x => parseInt(x,16)/255)
    .map(x => x <= .04045 ? x/12.92 : ((x+.055)/1.055)**2.4);
  return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];
}
test("Final Checkout dark-mode surfaces retain readable foregrounds", () => {
  const css = read("frontend/frontdeskCSS/frontdeskCheckout.css");
  const patch = css.slice(css.indexOf("/* Final Checkout dark-mode contrast:"));
  assert.match(patch, /@media screen/);
  for (const selector of [".final-checkout-summary-item",".final-checkout-summary-item.total",".final-checkout-blockers",".final-checkout-blockers.ready",".final-checkout-blockers.blocked",".final-checkout-blocker-item",".final-checkout-policy-note",".final-checkout-warning",".final-checkout-complete-btn:disabled"]) {
    const start = patch.indexOf(scope + selector);
    assert.ok(start >= 0, selector);
    const body = patch.slice(patch.indexOf("{",start),patch.indexOf("}",start));
    const bg = body.match(/background: (#[0-9a-f]{6}) !important/)?.[1];
    const fg = body.match(/color: (#[0-9a-f]{6}) !important;/g)?.at(-1)?.match(/#[0-9a-f]{6}/)?.[0];
    assert.ok(bg && fg, selector);
    const a = luminance(bg), b = luminance(fg);
    assert.ok((Math.max(a,b)+.05)/(Math.min(a,b)+.05)>=4.5, selector);
  }
  for (const selector of [".final-checkout-blockers > strong",".final-checkout-blocker-item > strong",".final-checkout-policy-note strong",".final-checkout-warning strong"]) {
    const start = patch.indexOf(scope+selector);
    assert.ok(start >= 0, selector);
    assert.match(patch.slice(start,patch.indexOf("}",start)),/color: inherit !important/);
  }
  const html = read("frontend/frontdeskHTML/frontdeskGuests.html");
  assert.ok(html.includes('href="../frontdeskCSS/frontdeskCheckout.css?v=20261206-checkout-dark"'));
});
