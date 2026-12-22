"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const frontend = path.join(__dirname, "../../frontend");
const read = file => fs.readFileSync(path.join(frontend, file), "utf8");
const nav = html => html.match(/<nav\b[^>]*>[\s\S]*?<\/nav>/i)?.[0] || "";
const links = html => [...nav(html).matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/g)].map(match => match[1]).filter(href => href !== "#");

const roles = [
  {
    dir: "managerHTML", role: "manager", conversation: "managerConversations.html",
    pages: ["managerDashboard.html", "managerReservations.html", "managerAccommodations.html", "managerReports.html", "managerHousekeeping.html", "managerConversations.html"],
    targets: ["managerDashboard.html", "managerReservations.html", "managerAccommodations.html", "managerReports.html", "managerHousekeeping.html", "managerConversations.html"],
    theme: "operations-theme-ui143d.js",
  },
  {
    dir: "adminHTML", role: "admin", conversation: "admin-conversations.html",
    pages: ["admin.html", "admin-rooms.html", "admin-map-editor.html", "admin-reports.html", "admin-conversations.html", "admin-staff.html", "admin-profile.html", "admin-booking-receipt.html"],
    targets: ["admin.html", "admin-rooms.html", "admin-map-editor.html", "admin-reports.html", "admin-conversations.html", "admin-staff.html", "admin-profile.html"],
    theme: "admin-theme-ui153.js",
  },
  {
    dir: "frontdeskHTML", role: "frontdesk", conversation: "frontdeskConversations.html",
    pages: ["frontdeskDashboard.html", "frontdeskReservations.html", "frontdeskPayments.html", "frontdeskGuests.html", "frontdeskConversations.html", "frontdesk-booking-receipt.html"],
    targets: ["frontdeskDashboard.html", "frontdeskReservations.html", "frontdeskPayments.html", "frontdeskGuests.html", "frontdeskConversations.html", "../adminHTML/admin-walkin.html"],
    theme: "frontdesk-theme-toggle.js",
  },
];

for (const role of roles) {
  for (const page of role.pages) {
    test("REV02 consistent " + role.role + " navigation: " + page, () => {
      const html = read(role.dir + "/" + page);
      assert.deepEqual(links(html), role.targets);
      for (const href of links(html)) assert.ok(fs.existsSync(path.resolve(frontend, role.dir, href)), href);
      assert.match(nav(html), /id="logoutBtn"/);
      if (role.role === "manager") {
        assert.match(html, /class="manager-brand-logo" src="..\/images\/arvic-logo\.png"/);
        assert.match(nav(html), new RegExp('href="' + page.replace(".", "\\.") + '" aria-current="page"'));
      } else {
        assert.match(html, /<div class="logo">Arvic\s?Seaside(?: Admin)?<\/div>/);
        assert.ok(html.includes("../css/style.css"));
      }
    });
  }
  test("REV02 " + role.role + " inbox reuses existing role logo, theme and logout", () => {
    const html = read(role.dir + "/" + role.conversation);
    assert.ok(html.includes('data-role="' + role.role + '"'));
    assert.ok(html.includes(role.theme));
    assert.ok(html.includes("logout-confirm.js"));
    assert.ok(html.includes("ai-conversation-inbox.js"));
    assert.match(nav(html), /aria-current="page">Conversations<\/a>/);
    assert.match(html, /<main class="conversation-inbox"/);
    assert.doesNotMatch(html, />Back to Dashboard<\/a>/);
    if (role.role !== "manager") {
      assert.ok(html.includes("admin-mobile-nav.css"));
      assert.ok(html.includes("admin-mobile-nav.js"));
    }
  });
}

test("REV02 Front Desk mobile access, including Manual Reservation and receipt", () => {
  for (const page of [...roles[2].pages.map(page => "frontdeskHTML/" + page), "adminHTML/admin-walkin.html", "adminHTML/admin-walkin-payment.html"]) {
    const html = read(page);
    assert.ok(html.includes("admin-mobile-nav.css"), page);
    assert.ok(html.includes("admin-mobile-nav.js"), page);
  }
});
test("REV02 shared Front Desk manual pages show the full role navigation once", () => {
  const source = read("sharedJS/manualReservationRoleNav.js");
  for (const role of ["frontdesk", "staff"]) {
    const nodes = new Map(), inserted = [], hidden = [{ style: {} }], logo = {};
    const manualLink = { parentElement: { insertBefore(link, before) {
      assert.equal(before, manualLink);
      inserted.push(link); nodes.set(link.id, link);
    } } };
    nodes.set("manualRoleLogo", logo);
    nodes.set("manualRoleNav", {});
    const doc = {
      title: "Manual Reservation | ArvicSeaside Admin",
      addEventListener(_name, handler) { this.ready = handler; },
      getElementById(id) { return nodes.get(id); },
      querySelector() { return manualLink; },
      querySelectorAll(selector) { return selector === "[data-admin-only]" ? hidden : []; },
      createElement() { return {}; },
    };
    const ctx = vm.createContext({document: doc, localStorage: { getItem: () => JSON.stringify({role}) }, window: { location: { pathname: "/adminHTML/admin-walkin.html", replace() { assert.fail("Unexpected redirect"); } } }, console});
    vm.runInContext(source, ctx);
    doc.ready();
    doc.ready();
    assert.deepEqual(inserted.map(link => link.href), roles[2].targets.slice(0, -1).map(target => "../frontdeskHTML/" + target));
    assert.equal(logo.textContent, "Arvic Seaside");
    assert.equal(hidden[0].hidden, true);
  }
  for (const page of ["admin-walkin.html", "admin-walkin-payment.html"]) assert.match(read("adminHTML/" + page), /manualReservationRoleNav\.js\?v=20261223-nav/);
});
test("REV02 inbox styling cannot override existing navbar or ignore selected role theme", () => {
  const css = read("sharedCSS/ai-conversation-inbox.css");
  assert.doesNotMatch(css, /(?:^|\n)\s*(?:header|body|:root|\.navbar)\s*[{,]/);
  assert.doesNotMatch(css, /prefers-color-scheme/);
  for (const theme of ["ops", "admin", "frontdesk"]) assert.ok(css.includes('html[data-' + theme + '-theme="dark"] .conversation-inbox'));
  assert.match(read("css/style.css"), /background:\s*url\("\.\.\/images\/arvic-logo\.png"\)/);
});
test("REV02 preserve staff responder permissions and confirmed logout", () => {
  const js = read("sharedJS/ai-conversation-inbox.js");
  assert.match(js, /respond=role==="frontdesk"/);
  assert.match(js, /\$\("logoutBtn"\)\?\.addEventListener/);
  assert.match(js, /ArvicAccountSession\?\.signOut\(\)/);
  assert.match(js, /location\.replace\("\.\.\/authHTML\/login\.html"\)/);
  assert.doesNotMatch(read("housekeepingHTML/housekeepingDashboard.html"), /href="[^"]*[Cc]onversations\.html"/);
});
