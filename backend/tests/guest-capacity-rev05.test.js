"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
for(const name of ["customerJS/booking.js","adminJS/admin-walkin.js"]){
 const source=fs.readFileSync(path.resolve(__dirname,"../../frontend",name),"utf8");
 test("REV05 "+name+" clamps and updates existing guest input for add/remove/change",()=>{
  let ids=[1];const field={value:"25",max:"",removeAttribute(k){delete this[k];}};
  const document={getElementById:()=>field,querySelectorAll:()=>ids.map(id=>({querySelector:()=>({value:String(id)})}))};
  const sync=new Function("document","getAccommodationById",source.slice(source.indexOf("function getSelectedGuestCapacity()"),source.indexOf("function updateSummary()"))+"return syncGuestCapacityLimit;")(document,id=>({max_capacity:{1:20,2:7,3:25}[id]}));
  assert.equal(sync(),20);assert.equal(field.value,"20");assert.equal(field.max,"20");
  ids=[1,2];field.value="27";assert.equal(sync(),27);assert.equal(field.value,"27");
  ids=[1,3];field.value="45";assert.equal(sync(),45);assert.equal(field.value,"45");
  ids=[2];assert.equal(sync(),7);assert.equal(field.value,"7");
  ids=[1,1];field.value="40";assert.equal(sync(),20);assert.equal(field.value,"20");
  field.value="";sync();assert.equal(field.value,"");
  ids=[];sync();assert.equal(field.max,undefined);
 });
 test("REV05 "+name+" restores draft count after rebuilding all items",()=>{
  const restore=source.slice(source.indexOf("function restoreDraftIfAny()"),source.indexOf('console.error("restoreDraftIfAny error:'));
  assert.ok(restore.indexOf("draft.items.forEach")<restore.indexOf('if (draft.guest_count)'));assert.match(source,/guest_count > getSelectedGuestCapacity\(\)/);
 });
}
test("REV05 server validates actual combined capacity, independent of client",()=>{
 const s=fs.readFileSync(path.resolve(__dirname,"../controllers/shared/bookingController.js"),"utf8");
 const check=new Function("reservationItems","accommodationMap","totalGuests",s.slice(s.indexOf("  const capacityIds = new Set("),s.indexOf("  const totalFreeEntrancePax = getTotalFreeEntrancePaxFromItems("))+"return combinedCapacity;");
 const items=[{accommodation_id:1},{accommodation_id:2}],map={1:{max_capacity:20},2:{max_capacity:7}};
 assert.equal(check(items,map,27),27);assert.throws(()=>check(items,map,28),e=>e.status===400);assert.throws(()=>check([items[0],items[0]],map,21),e=>e.status===400);
 assert.match(s,/!Number\.isSafeInteger\(totalGuests\)/);
});
