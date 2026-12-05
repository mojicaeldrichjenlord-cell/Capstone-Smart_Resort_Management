const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const root=path.join(__dirname,"../../frontend");
const html=fs.readFileSync(path.join(root,"adminHTML/admin-rooms.html"),"utf8");
const css=fs.readFileSync(path.join(root,"adminCSS/admin-rooms-ui143.css"),"utf8");
test("UI-143A maintains each existing accommodation form control exactly once",()=>{
 for(const id of ["addCategoryBtn","adminCategoryFilter","adminPaxFilter","adminRoomDetails","adminRoomDetailsClose","adminRoomDetailsContent","adminRoomSearch","adminRoomsContainer","adminStatusFilter","categoryDescription","categoryId","categoryName","clearFormBtn","searchRoomBtn","coverPhotoFile","dayEndTime","dayStartTime","extendedEndTime","extendedPrice","extendedStartTime","formTitle","galleryImages","galleryPhotoFiles","galleryPreview","galleryPreviewText","imagePreview","imagePreviewText","logoutBtn","mapLabel","overnightEndTime","overnightPrice","overnightStartTime","photoUploadStatus","removeCoverPhotoBtn","roomAmenities","roomCapacity","roomDescription","roomForm","roomId","roomImage","roomName","roomPrice","roomSearchResultText","roomStatus","roomsCountBadge","saveRoomBtn","seedDefaultsBtn"]){
  assert.equal((html.match(new RegExp('id="'+id+'"','g'))||[]).length,1,id);
 }
 assert.match(html,/<form id="roomForm">/);
 assert.match(html,/<button type="submit" class="btn-main" id="saveRoomBtn">/);
 assert.match(html,/id="galleryPhotoFiles"[\s\S]*?multiple/);
 assert.match(html,/id="roomCapacity" min="0" required/);
});
test("UI-143A scoped groups and responsive styling preserve form workflow",()=>{
 for(const id of ["roomInfoHeading","roomPricingHeading","roomScheduleHeading","roomContentHeading","roomPhotosHeading"])assert.match(html,new RegExp('aria-labelledby="'+id+'"'));
 assert.match(html,/admin-rooms-ui143\.css/);
 assert.match(css,/grid-template-columns:repeat\(6,minmax\(0,1fr\)\)/);
 assert.match(css,/@media\(max-width:600px\)/);
 assert.match(css,/max-width:230px/);
 assert.match(css,/max-height:300px; overflow:auto/);
 assert.doesNotMatch(css,/display:none\s*!important/);
});

test("UI-156C form starts collapsed, all filters remain outside independently scrollable cards",()=>{
 const disclosure=html.match(/<details class="room-form-box room-form-disclosure" id="roomFormDisclosure">([\s\S]*?)<\/details>/)[1];
 assert.match(disclosure,/<summary id="roomFormSummary">/);
 assert.match(disclosure,/<form id="roomForm">/);
 assert.match(disclosure,/id="addCategoryBtn"/);
 assert.match(disclosure,/id="closeRoomFormBtn"/);
 const region=html.match(/<div id="roomInventoryScroll"[^>]*>\s*<div class="room-list-grid" id="adminRoomsContainer"><\/div>\s*<\/div>/);
 assert.ok(region);
 for(const id of ["adminRoomSearch","adminCategoryFilter","adminPaxFilter","adminStatusFilter","roomSearchResultText"])assert.ok(html.indexOf('id="'+id+'"')<region.index,id);
 assert.match(css,/\.room-inventory-scroll\s*\{[^}]*overflow-y:auto/);
 assert.match(css,/\.room-form-disclosure\[open\]/);
 assert.match(css,/html\[data-admin-theme="dark"\][^{}]*\.room-disclosure-icon/);
});
test("UI-156C native disclosure expands for editing, collapses after successful save and retains drafts on ordinary toggle",()=>{
 const vm=require("node:vm");
 const js=fs.readFileSync(path.join(root,"adminJS/admin-rooms.js"),"utf8");
 let scrolled=0,focused=0;
 const disclosure={open:false,scrollIntoView(){scrolled++;}};
 const summary={focus(){focused++;}};
 const ctx={document:{addEventListener(){},getElementById:id=>id==="roomFormDisclosure"?disclosure:id==="roomFormSummary"?summary:null},window:{}};
 vm.runInNewContext(js,ctx);
 ctx.setRoomFormExpanded(true,true);
 assert.equal(disclosure.open,true);assert.equal(scrolled,1);assert.equal(focused,1);
 ctx.setRoomFormExpanded(false);assert.equal(disclosure.open,false);assert.equal(scrolled,1);
 assert.match(js,/loaded=true;\s*setRoomFormExpanded\(true, true\)/);
 assert.match(js,/clearForm\(\);\s*setRoomFormExpanded\(false, true\);\s*await loadRooms\(\)/);
 assert.doesNotMatch(js,/addEventListener\("toggle",\s*clearForm/);
 assert.match(js,/inventoryScroll\.scrollTop = 0/);
});

test("UI-156C2 Search button and Enter apply filters without clearing input or other selections",()=>{
 const vm=require("node:vm");
 const js=fs.readFileSync(path.join(root,"adminJS/admin-rooms.js"),"utf8");
 const make=value=>({value,disabled:false,handlers:{},addEventListener(type,handler){this.handlers[type]=handler;}});
 const nodes={adminRoomSearch:make("Family"),adminCategoryFilter:make("Room"),adminStatusFilter:make("available"),adminPaxFilter:make("7"),searchRoomBtn:make("")};
 const ctx={document:{addEventListener(){},getElementById:id=>nodes[id]||null},window:{}};
 vm.runInNewContext(js,ctx);
 const results=[];
 ctx.applyRoomFilters=()=>results.push([nodes.adminRoomSearch.value,nodes.adminCategoryFilter.value,nodes.adminStatusFilter.value,nodes.adminPaxFilter.value]);
 ctx.setupRoomSearch();
 nodes.searchRoomBtn.handlers.click();
 let prevented=false;
 nodes.adminRoomSearch.handlers.keydown({key:"Enter",preventDefault(){prevented=true;}});
 assert.equal(prevented,true);
 nodes.adminRoomSearch.handlers.input();
 assert.deepEqual(results,Array(3).fill(["Family","Room","available","7"]));
 nodes.adminRoomSearch.handlers.keydown({key:"Enter",isComposing:true,preventDefault(){assert.fail("IME input must not be interrupted");}});
 assert.equal(results.length,3);
 assert.match(html,/<button type="button" id="searchRoomBtn">\s*Search\s*<\/button>/);
 assert.doesNotMatch(html,/id="clearRoomSearchBtn"/);
 assert.match(js,/"adminRoomSearch","searchRoomBtn","adminCategoryFilter"/);
});
