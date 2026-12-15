// Static UI safety checks: no browser, network or database connection is needed.
// These checks protect basic accessibility and action-button behavior.
"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

function page(relativePath) {
  return fs.readFileSync(path.join(__dirname, "..", "..", "frontend", relativePath), "utf8");
}

test("Admin and Customer action buttons declare explicit types; only the refund forms submit", () => {
  // Explicit types prevent an accidental form submit if the layout is later refactored.
  const pages = [
    "adminHTML/admin-reports.html",
    "adminHTML/admin.html",
    "customerHTML/index.html",
    "customerHTML/rooms.html",
  ];
  for (const file of pages) {
    const html = page(file);
    const buttons = [...html.matchAll(/<button\b[^>]*>/gi)].map(match => match[0]);
    assert.ok(buttons.length > 0, file + " should contain action buttons");
    for (const button of buttons) {
      if(file==="adminHTML/admin-reports.html" && /\bid="refundRecordSubmit"/.test(button)){
        assert.match(button,/\btype="submit"/);
        assert.match(html,/<form id="refundRecordForm"[^>]*>[\s\S]*?<button type="submit"[^>]*id="refundRecordSubmit"[\s\S]*?<\/form>/);
        const js=page("adminJS/admin-reports.js");
        assert.match(js,/form\.addEventListener\("submit",async event=>\{\s*event\.preventDefault\(\)/);
      }else if(file==="adminHTML/admin-reports.html" && /\bdata-refund-review-submit\b/.test(button)){
        assert.match(button,/\btype="submit"/);
        assert.match(html,/<form data-refund-review-form[^>]*>[\s\S]*?<button type="submit" data-refund-review-submit[\s\S]*?<\/form>/);
        assert.match(page("adminJS/admin-reports.js"),/review\.addEventListener\("submit",async event=>\{event\.preventDefault\(\)/);
      }else assert.match(button, /\btype="button"/i, file + ": " + button);
    }
  }
});

test("Customer photo viewer buttons have readable screen-reader labels", () => {
  // Arrow icons and a multiplication sign alone do not explain an image action.
  const html = page("customerHTML/rooms.html");
  const labels = [
    ["imageViewerClose", "Close image viewer"],
    ["imageViewerPrev", "Previous photo"],
    ["imageViewerNext", "Next photo"],
  ];
  for (const [id, label] of labels) {
    const tag = [...html.matchAll(/<button\b[^>]*>/gi)]
      .map(match => match[0])
      .find(button => button.includes('id="' + id + '"'));
    assert.ok(tag, "Missing photo control: " + id);
    assert.ok(tag.includes('aria-label="' + label + '"'), id + " needs a useful label");
  }
});
