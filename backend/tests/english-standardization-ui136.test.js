"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.resolve(__dirname, "../../frontend");
const read = file => fs.readFileSync(path.join(root, file), "utf8");

test("UI-136 guest and staff note placeholders are English without altering field IDs", () => {
  const fields = [
    ["customerHTML/booking.html", "customerNote", "Enter any requests or concerns. Please mention any children, senior citizens, or persons with disabilities (PWDs) for Front Desk verification."],
    ["adminHTML/admin-walkin.html", "customerNote", "Enter the guest's requests or concerns. Include any children, senior citizens, or persons with disabilities (PWDs) for Front Desk verification."],
    ["adminHTML/admin-walkin-payment.html", "paymentNote", "Enter any additional reservation details."],
    ["frontdeskHTML/frontdeskGuests.html", "entranceAdjustmentNoteInput", "Example: Verified the IDs of 1 senior citizen and 1 PWD, and confirmed that 1 child qualifies for the special entrance rate."],
    ["frontdeskHTML/frontdeskGuests.html", "entranceReconciliationNote", "Example: Refunded ₱200 to the guest after confirming that the guest count decreased from 5 to 4."],
    ["frontdeskHTML/frontdeskGuests.html", "additionalChargeNote", "Example: Front Desk confirmed that the glass table was broken."]
  ];
  for (const [file, id, expected] of fields) {
    const field = read(file).match(new RegExp('<textarea\\b[^>]*\\bid="' + id + '"[^>]*>'));
    assert.ok(field, file + ": " + id);
    assert.ok(field[0].includes('placeholder="' + expected + '"'), id);
  }
  assert.match(read("frontdeskHTML/frontdeskGuests.html"), /Use Collect Unpaid Charges to combine/);
});

test("UI-136 landing and customer starter questions display and submit English text", () => {
  const chat = read("js/ai-chat.js");
  const start = chat.indexOf("function appendAiStarterSuggestions(");
  const end = chat.indexOf("function appendAiConciergeActions(", start);
  assert.ok(start >= 0 && end > start);
  const expected = ["How much are the rooms and cottages?", "How do I book and pay online?", "What are your entrance fee and corkage policies?", "What is your exact location?"];
  const expectedLabels = ["Room & cottage rates", "Book & pay online", "Entrance & corkage", "Exact location"];
  for (const landing of [true, false]) {
    const buttons = [], sent = [], input = {value: ""};
    let busy = true, removed = false;
    const make = tag => ({
      appendChild() {}, setAttribute(key, value) {this[key] = value;},
      addEventListener(type, cb) {this.click = cb;},
      remove() {removed = true;}
    });
    const doc = {getElementById: id => id === "aiChatInput" ? input : null,
      createElement(tag) {const element = make(tag); if (tag === "button") buttons.push(element); return element;}};
    const context = {document: doc, AI_IS_PUBLIC_LANDING: landing,
      get aiMessageInFlight() {return busy;}, sendAiMessage() {sent.push(input.value);}};
    const render = vm.runInNewContext(chat.slice(start, end) + "\nappendAiStarterSuggestions;", context);
    render(make("div"));
    assert.deepEqual(buttons.map(b => b.textContent), expectedLabels);
    assert.deepEqual(buttons.map(b => b.title), expected);
    assert.deepEqual(buttons.map(b => b["aria-label"]), expected.map(q => "Ask: " + q));
    buttons[0].click();
    assert.equal(sent.length, 0);
    assert.equal(removed, false);
    busy = false;
    for (const button of buttons) button.click();
    assert.deepEqual(sent, expected);
    assert.equal(removed, true);
  }
});

test("UI-136 preserves user-entered multilingual concerns", () => {
  const {extractCustomerNote} = require("../utils/customerBookingNote");
  const note = "May kasamang senior citizen. 请问停车免费吗？";
  assert.equal(extractCustomerNote("Customer Note: " + note), note);
});
