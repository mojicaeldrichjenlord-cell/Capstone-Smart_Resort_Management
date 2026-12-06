const {test} = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.join(__dirname,"../../frontend");
const read = name => fs.readFileSync(path.join(root,name),"utf8");
test("UI-140B Admin staff and map actions use shared confirmation before write", () => {
  for (const [html,js] of [["admin-staff","admin-staff"],["admin-map-editor","admin-map-editor"]]) {
    const page = read("adminHTML/"+html+".html");
    const source = read("adminJS/"+js+".js");
    assert.ok(page.indexOf("action-confirm.js") >= 0);
    assert.ok(page.indexOf("action-confirm.js") < page.indexOf(js+".js"));
    assert.match(page,/action-confirm\.css/);
    assert.doesNotMatch(source,/\b(?:window\.)?confirm\s*\(/);
    assert.equal((source.match(/ArvicConfirm\.run\(/g)||[]).length,js==="admin-staff"?2:3);
    new vm.Script(source);
  }
});
test("UI-140B confirmation executes callback once, locks controls, and does not replay failures", async () => {
  function node() {
    return {events:{},disabled:false,hidden:false,isConnected:true,
      setAttribute(){},removeAttribute(){},focus(){},remove(){},
      addEventListener(name, fn){this.events[name]=fn;},
      replaceChildren(){},showModal(){},close(){this.events.close();}};
  }
  const dialog=node(),cancel=node(),accept=node(),error=node(),heading=node(),message=node();
  dialog.querySelector=s=>s==="h2"?heading:s==="#arvic-confirm-message"?message:error;
  dialog.querySelectorAll=()=>[cancel,accept];
  const window={};
  const document={activeElement:node(),body:{appendChild(){}},createElement:t=>t==="dialog"?dialog:node(),createTextNode:s=>s};
  vm.runInNewContext(read("sharedJS/action-confirm.js"),{window,document});
  let calls=0,release;
  const params={title:"Test?",message:"Test",confirmLabel:"Confirm",action:()=>{calls++;return new Promise(r=>{release=r;});}};
  let done=window.ArvicConfirm.run(params);
  assert.equal(calls,0);
  cancel.events.click();
  assert.equal(await done,false);
  done=window.ArvicConfirm.run(params);
  const click=accept.events.click();
  assert.equal(calls,1);
  assert.equal(cancel.disabled,true);
  assert.equal(accept.disabled,true);
  await accept.events.click();
  cancel.events.click();
  assert.equal(calls,1);
  let prevented=false;
  dialog.events.cancel({preventDefault(){prevented=true;}});
  assert.equal(prevented,true);
  release();await click;
  assert.equal(await done,true);
  done=window.ArvicConfirm.run({...params,action:async()=>{calls++;throw Error("Test error");}});
  await accept.events.click();
  assert.equal(error.hidden,false);
  assert.match(error.textContent,/Test error/);
  assert.equal(cancel.disabled,false);
  assert.equal(accept.disabled,true);
  await accept.events.click();
  assert.equal(calls,2);
  cancel.events.click();
  assert.equal(await done,false);
});

test("UI-140B2 active reservation, accommodation, payment and guest actions load shared confirmation", () => {
  for (const [html,js,count] of [
    ["adminHTML/admin","adminJS/admin",2],
    ["adminHTML/admin-rooms","adminJS/admin-rooms",1],
    ["frontdeskHTML/frontdeskGuests","frontdeskJS/frontdeskGuests",3],
    ["frontdeskHTML/frontdeskGuests","frontdeskJS/frontdeskCheckout",1],
    ["frontdeskHTML/frontdeskPayments","frontdeskJS/frontdeskPayments",1]
  ]) {
    const page=read(html+".html"),source=read(js+".js");
    assert.ok(page.indexOf("action-confirm.js") >= 0);
    assert.ok(page.indexOf("action-confirm.js") < page.indexOf(js+".js"));
    assert.match(page,/action-confirm\.css/);
    assert.doesNotMatch(source,/\b(?:window\.)?confirm\s*\(/);
    assert.equal((source.match(/ArvicConfirm\.run\(/g)||[]).length,count);
    new vm.Script(source);
  }
});

test("UI-140B3 active financial and housekeeping actions use the shared confirmation", () => {
  for (const [html,js,count] of [
    ["frontdeskHTML/frontdeskGuests","frontdeskJS/frontdeskAdditionalCharges",1],
    ["frontdeskHTML/frontdeskGuests","frontdeskJS/frontdeskAccommodationBalance",1],
    ["frontdeskHTML/frontdeskGuests","frontdeskJS/frontdeskEntranceCollection",1],
    ["frontdeskHTML/frontdeskGuests","frontdeskJS/frontdeskStay",2],
    ["frontdeskHTML/frontdeskGuests","frontdeskJS/frontdeskExtraBed",1],
    ["frontdeskHTML/frontdeskGuests","frontdeskJS/frontdeskUnpaidCharges",1],
    ["managerHTML/managerHousekeeping","managerJS/managerHousekeeping",3],
    ["housekeepingHTML/housekeepingDashboard","housekeepingJS/housekeepingTasks",1],
    ["managerHTML/managerAccommodations","managerJS/managerAccommodations",1],
    ["managerHTML/managerReservations","managerJS/managerReservations",1]
  ]) {
    const page=read(html+".html"),source=read(js+".js");
    assert.ok(page.indexOf("action-confirm.js") >= 0);
    assert.ok(page.indexOf("action-confirm.js") < page.indexOf(js+".js"));
    assert.match(page,/action-confirm\.css/);
    assert.doesNotMatch(source,/\b(?:window\.)?confirm\s*\(/);
    assert.equal((source.match(/ArvicConfirm\.run\(/g)||[]).length,count);
    new vm.Script(source);
  }
});

test("UI156C3 removed seed UI while accommodation deletion still requires confirmation", () => {
  const page=read("adminHTML/admin-rooms.html"), source=read("adminJS/admin-rooms.js");
  assert.doesNotMatch(page,/seedDefaultsBtn|Seed Default Accommodations/);
  assert.doesNotMatch(source,/seedDefaults|\/rooms\/seed-defaults/);
  const start=source.indexOf("async function deleteRoom(");
  assert.ok(start>=0);
  const end=source.indexOf("async function ",start+1);
  const deletion=source.slice(start,end<0?undefined:end);
  assert.match(deletion,/ArvicConfirm\.run\(\{/);
  assert.match(deletion,/confirmLabel: "Delete Accommodation"/);
  assert.ok(deletion.indexOf("ArvicConfirm.run(")<deletion.indexOf('method: "DELETE"'));
});
