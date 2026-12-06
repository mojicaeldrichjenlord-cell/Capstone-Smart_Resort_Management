"use strict";
// UI-95 replaced the old inline accordion with compact catalog previews and
// a dedicated full detail page. Exercise the real render, filter and navigation
// functions in both page modes, without live DB or payment calls.
const test=require("node:test"), assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.resolve(__dirname,"../.."), read=p=>fs.readFileSync(path.join(root,p),"utf8");
const js=read("frontend/customerJS/rooms.js"), css=read("frontend/customerCSS/catalog-ui95.css");
const html=read("frontend/customerHTML/rooms.html"), detail=read("frontend/customerHTML/accommodation-details.html");
const images=read("frontend/customerJS/rooms-image-mobile-fix.js");
const room={id:97,name:"Double Room 1",category_name:"Room",image:"cover.jpg",description:"For 3-7 pax",status:"available",max_capacity:7,amenities:"Private CR",day_price:4000,overnight_price:4000,extended_price:7000,gallery_images:["other.jpg"]};
const other={...room,id:98,name:"Nipa Hut 2",category_name:"Cottage",max_capacity:3};
function page(isDetail=false,search="",mobile=true) {
 const container={innerHTML:"",setAttribute(){},removeAttribute(){}},title={},back={},calls=[],listeners={};
 const loc={search,hostname:"localhost",pathname:"/frontend/customerHTML/rooms.html",replace:v=>calls.push(["redirect",v])};
 const document={body:{classList:{contains:n=>n==="catalog-detail-page"&&isDetail}},addEventListener:(e,f)=>listeners[e]=f,querySelectorAll:()=>[],getElementById:id=>({roomsContainer:container,catalogDetailTitle:title,catalogBack:back}[id]||null)};
 const window={ArvicLoading:{requestJson:async()=>({response:{ok:true},data:[room,other]})},location:loc,matchMedia:()=>({matches:mobile}),askAiAboutAccommodation:r=>calls.push(["ask",r.id,r.name])};
 const context={document,window,location:loc,URLSearchParams,API_BASE:"http://localhost:5000/api",localStorage:{getItem:()=>JSON.stringify({role:"customer"})},fetch:async()=>({ok:true,json:async()=>[room,other]}),console};
 const api=vm.runInNewContext(js+"\n({renderRooms,loadRooms,getFilteredRooms,catalogUrl,openAiForRoom,set:(rows,category,pax)=>{allRooms=rows;currentFilter=category;currentPax=pax;}})",context);
 api.set([room,other],"all","");
 return {...api,container,title,back,calls,listeners};
}
test("UI-95 catalog and details load their shared valid scripts and responsive CSS",()=>{
 assert.doesNotThrow(()=>new vm.Script(js));
 for(const markup of [html,detail]){
  assert.match(markup,/customerJS\/rooms\.js\?v=20261130-ui134d/);
  assert.match(markup,/catalog-ui95\.css\?v=20261126-ui97/);
 }
 assert.match(detail,/catalog-detail-page/);
 assert.match(css,/\.catalog-preview-link:focus-visible/);
 assert.match(css,/@media\(max-width:720px\)/);
});
test("UI-95 preview cards have one accessible link to details, image, capacity and positive rates",()=>{
 const p=page();p.renderRooms([room]);
 const m=p.container.innerHTML;
 assert.match(m,/catalog-preview/);assert.match(m,/accommodation-details\.html\?room_id=97/);
 assert.match(m,/aria-label="View details for Double Room 1"/);assert.match(m,/Up to 7 pax/);
 assert.match(m,/₱4,000\.00/);assert.doesNotMatch(m,/Reserve This|Ask AI About This|room-accordion-toggle/);
 p.renderRooms([{...room,day_price:0,overnight_price:null,extended_price:-1},{...room,id:0}]);
 assert.match(p.container.innerHTML,/Ask for rates/);assert.doesNotMatch(p.container.innerHTML,/room-card-0|₱0/);
});
test("UI-95 category and exact guest filter keep only fitting rooms",()=>{
 const p=page();p.set([room,other],"rooms","4");
 assert.equal(p.getFilteredRooms().length,1);assert.equal(p.getFilteredRooms()[0].id,97);
 p.set([room,other],"cottages","4");assert.equal(p.getFilteredRooms().length,0);
 p.renderRooms([]);assert.match(p.container.innerHTML,/No accommodations match/);
});
test("UI-95 old AI deep link redirects to the correct detail page with filters",()=>{
 const p=page(false,"?room_id=98&category=cottages&pax=3");p.listeners.DOMContentLoaded();
 assert.deepEqual(p.calls,[["redirect","accommodation-details.html?room_id=98&category=cottages&pax=3"]]);
});
test("UI-95 details render full information and original booking/AI actions on desktop and mobile",()=>{
 for(const mobile of [true,false]){
  const p=page(true,"?room_id=97",mobile);p.renderRooms([room]);const m=p.container.innerHTML;
  for(const re of [/aria-expanded="true"/,/room-gallery-strip/,/Amenities \/ Inclusions/,/Private CR/,/Rates &amp; Schedule/,/₱7,000\.00/,/booking\.html\?room_id=97/,/Reserve This/,/Ask AI About This/,/openImageViewerFromRoom/])assert.match(m,re);
  assert.doesNotMatch(m,/role="region" hidden/);
 }
 assert.match(css,/\.catalog-detail-page #roomsContainer \.room-accordion-toggle \{display:none\}/);
});
test("UI-95 details fetch and render only selected accommodation; missing IDs show an error",async()=>{
 const p=page(true,"?room_id=98");await p.loadRooms();
 assert.equal(p.title.textContent,"Nipa Hut 2");assert.match(p.container.innerHTML,/room-card-98/);assert.doesNotMatch(p.container.innerHTML,/room-card-97/);
 const absent=page(true,"?room_id=999");await absent.loadRooms();
 assert.match(absent.container.innerHTML,/This accommodation is unavailable/);
});
test("UI-95 Ask AI passes selected ID/name, retains return filters and gallery enhancer",()=>{
 const p=page(true,"?room_id=97");p.set([room,other],"rooms","4");p.openAiForRoom(97);p.openAiForRoom(999);
 assert.deepEqual(p.calls,[["ask",97,"Double Room 1"]]);
 assert.equal(p.catalogUrl("rooms.html",97),"rooms.html?return_room=97&category=rooms&pax=4");
 assert.match(images,/const originalRenderRooms = window\.renderRooms/);assert.match(images,/enhanceRenderedAccommodationImages\(rooms\)/);
});
