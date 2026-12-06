"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const {isAccommodationSeedEnabled}=require("../middleware/accommodationSeedGuard");
const allowed={NODE_ENV:"test",ALLOW_ACCOMMODATION_SEED:"true",DB_NAME:"arvic_restore_test_20261020"};
test("UI156C3 normal Admin UI exposes no seed button or browser write action",()=>{
 const root=path.join(__dirname,"../../frontend");
 const html=fs.readFileSync(path.join(root,"adminHTML/admin-rooms.html"),"utf8");
 const js=fs.readFileSync(path.join(root,"adminJS/admin-rooms.js"),"utf8");
 assert.doesNotMatch(html,/seedDefaultsBtn|Seed Default Accommodations/i);
 assert.doesNotMatch(js,/seedDefaults|\/seed-defaults/);
});
test("UI156C3 seeding is denied by default and blocked on production even with opt-in",()=>{
 for(const env of [{},{...allowed,NODE_ENV:"production"},{...allowed,DB_NAME:"defaultdb"},{...allowed,RENDER:"true"},{...allowed,ALLOW_ACCOMMODATION_SEED:"false"},{...allowed,DB_NAME:""},{...allowed,NODE_ENV:"development"}]){
  assert.equal(isAccommodationSeedEnabled(env),false);
 }
});
test("UI156C3 only explicitly enabled designated test schema can seed",()=>{
 assert.equal(isAccommodationSeedEnabled(allowed),true);
});
