"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
test("Admin dashboard navigation uses the approved Dashboard label without changing routes or access attributes",()=>{
 for(const name of ["admin","admin-rooms","admin-map-editor","admin-reports","admin-staff","admin-profile","admin-booking-receipt","admin-walkin","admin-walkin-payment"]){
  const html=fs.readFileSync(path.resolve(__dirname,"../../frontend/adminHTML",name+".html"),"utf8");
  assert.match(html,/<a href="admin\.html"(?: data-admin-only)?>Dashboard<\/a>/,name);
  assert.doesNotMatch(html,/<a href="admin\.html"(?: data-admin-only)?>Bookings<\/a>/,name);
  if(name==="admin")assert.match(html,/<h1>Admin Dashboard<\/h1>/);
  if(name.startsWith("admin-walkin"))assert.match(html,/<a href="admin\.html" data-admin-only>Dashboard<\/a>/);
 }
});
