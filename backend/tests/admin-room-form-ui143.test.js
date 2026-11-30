const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const root=path.join(__dirname,"../../frontend");
const html=fs.readFileSync(path.join(root,"adminHTML/admin-rooms.html"),"utf8");
const css=fs.readFileSync(path.join(root,"adminCSS/admin-rooms-ui143.css"),"utf8");
test("UI-143A maintains each existing accommodation form control exactly once",()=>{
 for(const id of ["addCategoryBtn","adminCategoryFilter","adminPaxFilter","adminRoomDetails","adminRoomDetailsClose","adminRoomDetailsContent","adminRoomSearch","adminRoomsContainer","adminStatusFilter","categoryDescription","categoryId","categoryName","clearFormBtn","clearRoomSearchBtn","coverPhotoFile","dayEndTime","dayStartTime","extendedEndTime","extendedPrice","extendedStartTime","formTitle","galleryImages","galleryPhotoFiles","galleryPreview","galleryPreviewText","imagePreview","imagePreviewText","logoutBtn","mapLabel","overnightEndTime","overnightPrice","overnightStartTime","photoUploadStatus","removeCoverPhotoBtn","roomAmenities","roomCapacity","roomDescription","roomForm","roomId","roomImage","roomName","roomPrice","roomSearchResultText","roomStatus","roomsCountBadge","saveRoomBtn","seedDefaultsBtn"]){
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
