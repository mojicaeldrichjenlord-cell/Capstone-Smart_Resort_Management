"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const {
  CURRENT_ENTRANCE_POLICY, LEGACY_ENTRANCE_POLICY, storedEntrancePolicy,
  getEntranceRates, calculateEntranceQuote,
} = require("../utils/entrancePricing");

const rateCases = [
  ["pool_beach", false, 250, 50, 200],
  ["pool_beach", true, 300, 60, 240],
  ["beach_only", false, 150, 30, 120],
  ["beach_only", true, 200, 40, 160],
];
for (const [entranceType, hasOvernight, adult, deduction, special] of rateCases) {
  test(`Current policy: ${entranceType} ${hasOvernight ? "night" : "day"}`, () => {
    const r = getEntranceRates(entranceType, hasOvernight);
    assert.equal(r.policy, CURRENT_ENTRANCE_POLICY);
    assert.equal(r.adult, adult);
    assert.equal(r.deductionPerPax, deduction);
    assert.equal(r.special, special);
    assert.equal(r.discountRate, 0.2);
    const q = calculateEntranceQuote({ entranceType, hasOvernight, guestCount: 5,
      includedFreeEntrancePax: 2, eligibleGuestCount: 2 });
    assert.equal(q.chargeableGuests, 3);
    assert.equal(q.grossEntranceFee, adult * 3);
    assert.equal(q.discountAmount, deduction * 2);
    assert.equal(q.netEntranceFee, adult + special * 2);
  });
  test(`Legacy policy preserved: ${entranceType} ${hasOvernight ? "night" : "day"}`, () => {
    const r = getEntranceRates(entranceType, hasOvernight, LEGACY_ENTRANCE_POLICY);
    assert.equal(r.adult, adult);
    assert.equal(r.special, adult - 50);
    assert.equal(r.deductionPerPax, 50);
  });
}
test("No claim leaves original regular fee unchanged", () => {
  const q = calculateEntranceQuote({ entranceType: "pool_beach", hasOvernight: true, guestCount: 4, includedFreeEntrancePax: 1 });
  assert.equal(q.grossEntranceFee, 900);
  assert.equal(q.netEntranceFee, 900);
  assert.equal(q.discountAmount, 0);
});
test("Complimentary guests cannot be discounted again, or produce a negative fee", () => {
  const q = calculateEntranceQuote({ entranceType: "beach_only", guestCount: 2, includedFreeEntrancePax: 8 });
  assert.equal(q.chargeableGuests, 0);
  assert.equal(q.netEntranceFee, 0);
  assert.throws(() => calculateEntranceQuote({ entranceType: "beach_only", guestCount: 2, includedFreeEntrancePax: 2, eligibleGuestCount: 1 }), /chargeable/);
});
test("Reject excess/negative/fractional/non-numeric or unrepresentable input", () => {
  for (const eligibleGuestCount of [3,-1,1.5,NaN,Infinity,"1"]) {
    assert.throws(() => calculateEntranceQuote({ guestCount: 2, eligibleGuestCount }));
  }
  for (const guestCount of [-1,1.5,Infinity,"3",Number.MAX_SAFE_INTEGER]) {
    assert.throws(() => calculateEntranceQuote({ guestCount }));
  }
  assert.throws(() => calculateEntranceQuote({ guestCount: 3, includedFreeEntrancePax: -1 }));
});
test("Unknown stored policy fails closed; old rows remain legacy", () => {
  assert.equal(storedEntrancePolicy(undefined), LEGACY_ENTRANCE_POLICY);
  assert.equal(storedEntrancePolicy(null), LEGACY_ENTRANCE_POLICY);
  assert.throws(() => storedEntrancePolicy("unknown"), /Unrecognized/);
});
test("Migration is additive, versioned creation is explicit, history is not overwritten", () => {
  const migration = fs.readFileSync(path.join(__dirname,"../../database/migrations/2026-12-22_version_entrance_discount_policy.sql"),"utf8");
  const source = fs.readFileSync(path.join(__dirname,"../controllers/shared/bookingController.js"),"utf8");
  assert.match(migration,/ADD COLUMN entrance_discount_policy ENUM\('legacy_fixed_50','percent_20_v1'\)/);
  assert.match(migration,/DEFAULT 'legacy_fixed_50'/);
  assert.doesNotMatch(migration,/^\s*(UPDATE|DELETE|DROP|TRUNCATE)\s/im);
  const insert = source.slice(source.indexOf("INSERT INTO reservations ("),source.indexOf("const reservationId = reservationResult.insertId;"));
  assert.match(insert,/entrance_discount_policy,/);
  assert.match(insert,/entranceFeeCollected,\s*CURRENT_ENTRANCE_POLICY,\s*onlinePaymentType,\s*onlineAccommodationAmount,\s*onlineEntranceAmount,/);
  const bound = insert.match(/VALUES \(([^\n]+)\)/)[1];
  assert.equal((bound.match(/\?/g) || []).length,29);
  assert.match(source,/const entranceQuote = calculateEntranceQuote\(/);
});

// Load the REAL Front Desk controller, substituting a deterministic database.
// This exercises the actual API read, save, historical money and pax guard
// without connecting to MySQL or modifying any booking.
function makeDiscountHarness({policy = CURRENT_ENTRANCE_POLICY, night = true, beach = true,
  paid = 0, discounts = []} = {}) {
  const rows = discounts.map(d => ({...d}));
  const writes = [];
  const state = {committed: false, rolledBack: false};
  const reservation = {id: 101, reservation_code: "LOCAL-101", guest_count: 5, actual_guest_count: 5,
    estimated_entrance_fee: 600, entrance_fee_paid: 0, entrance_fee_collected: paid,
    entrance_discount_policy: policy, payment_status: "paid", remaining_balance: 0,
    reservation_status: "approved", is_checked_in: 1, note: beach ? "Entrance Type: Beach Only" : "Entrance Type: Pool & Beach"};
  const queryable = {
    async query(sql, args) {
      const q = String(sql).replace(/\s+/g," ").trim();
      if (/^SELECT .* FROM reservations WHERE id = \?/i.test(q)) return [[{...reservation}]];
      if (/^SELECT .* FROM reservation_items ri INNER JOIN accommodations/i.test(q)) return [[{id: 1, slot_type: night ? "night_extended" : "day_extended", slot_label: "", free_entrance_pax: 2}]];
      if (/^SELECT .* FROM booking_discounts/i.test(q)) return [rows.map(d=>({...d}))];
      if (/^SELECT .* FROM entrance_fee_reconciliations/i.test(q)) return [[]];
      writes.push({q,args});
      if (q.startsWith("INSERT INTO booking_discounts")) {
        const [,discount_type,qualified_pax,discount_amount,discount_note] = args;
        const i = rows.findIndex(d=>d.discount_type===discount_type);
        const row={discount_type,qualified_pax,discount_amount,discount_note};
        if(i<0)rows.push(row);else rows[i]=row;
      } else if (q.startsWith("DELETE FROM booking_discounts")) {
        const i=rows.findIndex(d=>d.discount_type===args[1]);if(i>=0)rows.splice(i,1);
      } else if (!q.startsWith("UPDATE reservations SET entrance_fee_paid")) {
        throw Error("Unexpected mock query: "+q);
      }
      return [{affectedRows:1}];
    },
    async beginTransaction() {}, async commit(){state.committed=true;},
    async rollback(){state.rolledBack=true;}, release(){},
  };
  queryable.getConnection = async()=>queryable;
  const filename=path.join(__dirname,"../controllers/shared/bookingDiscountController.js");
  const mod = new Module(filename,module);
  mod.filename=filename;
  mod.paths=module.paths;
  const originalRequire=mod.require.bind(mod);
  mod.require=(name)=>name==="../../config/db"?{promise:()=>queryable}:originalRequire(name);
  mod._compile(fs.readFileSync(filename,"utf8"),filename);
  function response(){return {statusCode:0,payload:null,status(n){this.statusCode=n;return this;},json(body){this.payload=body;return this;}};}
  return {controller:mod.exports,response,writes,state,rows};
}
test("Front Desk API quotes 20% on new night Beach Only booking", async()=>{
  const h=makeDiscountHarness(),res=h.response();
  await h.controller.getBookingDiscount({params:{id:101}},res);
  assert.equal(res.statusCode,200);
  assert.equal(res.payload.meta.entrance_discount_policy,CURRENT_ENTRANCE_POLICY);
  assert.equal(res.payload.meta.special_entrance_rate_per_pax,160);
  assert.equal(res.payload.meta.senior_pwd_discount_rate,0.2);
  assert.equal(res.payload.meta.chargeable_entrance_guests,3);
  assert.equal(res.payload.meta.final_entrance_fee,600);
  assert.equal(h.writes.length,0);
});
test("Front Desk API applies 20% to senior, PWD and child at new rate", async()=>{
  const h=makeDiscountHarness(),res=h.response();
  await h.controller.upsertBookingDiscount({params:{id:101},body:{senior_pax:1,pwd_pax:1,kid_pax:1,discount_note:"LOCAL TEST"}},res);
  assert.equal(res.statusCode,200);
  assert.equal(res.payload.total,120);
  assert.equal(res.payload.meta.final_entrance_fee,480);
  assert.equal(res.payload.meta.entrance_fee_remaining,480);
  assert.equal(h.rows.length,3);
  assert.ok(h.rows.every(d=>d.discount_amount===40));
  assert.equal(h.state.committed,true);
});
test("Front Desk API keeps original legacy rate and saved paid amounts on read",async()=>{
  const h=makeDiscountHarness({policy:LEGACY_ENTRANCE_POLICY,paid:550,discounts:[{discount_type:"senior",qualified_pax:1,discount_amount:50}]}),res=h.response();
  await h.controller.getBookingDiscount({params:{id:101}},res);
  assert.equal(res.statusCode,200);
  assert.equal(res.payload.meta.special_entrance_rate_per_pax,150);
  assert.equal(res.payload.total,50);
  assert.equal(res.payload.meta.final_entrance_fee,550);
  assert.equal(res.payload.meta.entrance_fee_remaining,0);
  assert.equal(h.writes.length,0);
});
test("Front Desk API rejects excess qualified claims before writes",async()=>{
  const h=makeDiscountHarness(),res=h.response();
  await h.controller.upsertBookingDiscount({params:{id:101},body:{senior_pax:2,pwd_pax:2,kid_pax:0,discount_note:"LOCAL TEST"}},res);
  assert.equal(res.statusCode,400);
  assert.equal(h.state.rolledBack,true);
  assert.equal(h.writes.length,0);
});
test("New rate adjustment treats a paid entrance overage as reconciliation, not automatic refund",async()=>{
  const h=makeDiscountHarness({paid:600}),res=h.response();
  await h.controller.upsertBookingDiscount({params:{id:101},body:{senior_pax:1,pwd_pax:0,kid_pax:0,discount_note:"LOCAL TEST"}},res);
  assert.equal(res.statusCode,200);
  assert.equal(res.payload.meta.entrance_fee_collected_gross,600);
  assert.equal(res.payload.meta.entrance_fee_overpaid,40);
  assert.equal(res.payload.meta.entrance_reconciliation_required,true);
  assert.equal(res.payload.meta.entrance_fee_paid,0);
  assert.ok(h.writes.every(w=>!w.q.includes("SET entrance_fee_collected")));
});
