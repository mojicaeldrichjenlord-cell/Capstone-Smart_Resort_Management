"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs"),path=require("node:path");
const root=path.join(__dirname,"../.."),read=p=>fs.readFileSync(path.join(root,p),"utf8");
function mount(pathname="/adminHTML/admin-rooms.html",API_BASE="https://smartresort-backend.onrender.com/api"){
  const timers=[];const ctx={window:{location:{pathname}},API_BASE,setTimeout(fn){timers.push(fn);return timers.length},clearTimeout(){}};
  vm.runInNewContext(read("frontend/sharedJS/accommodation-images.js"),ctx);
  const attrs={},events={};const img={complete:false,naturalWidth:0,loading:"eager",setAttribute(k,v){attrs[k]=v},getAttribute:k=>attrs[k]||null,removeAttribute(k){delete attrs[k]},addEventListener(k,v){events[k]=v},removeEventListener(k){delete events[k]},set src(v){attrs.src=v},get src(){return attrs.src}};
  return {api:ctx.window.ArvicAccommodationImages,img,attrs,events,timers};
}
test("UI-134B canonical static paths resolve case and spelling on Vercel",()=>{
  const {api}=mount();
  assert.equal(api.resolve("frontend/images/accommodations/function-area/Beach-pavilion.jpg"),"/images/accommodations/Function-Area/Beach-Pavillion.jpg");
  assert.equal(api.resolve("images/accommodations/single-room-poolside/single-room-poolside-a.jpg"),"/images/accommodations/Single-Room-Poolside/Single-Room-Poolside-A.jpg");
  assert.equal(api.resolve("../images/accommodations/family-room-a/FAMILY-ROOM-A-COVER.JPG"),"/images/accommodations/Family-Room-A/family-room-a-cover.jpg");
  assert.equal(api.resolve("images/no-image.jpg"),api.fallback);
});
test("UI-134B local frontend prefix, backend media and blob previews are preserved",()=>{
  const {api}=mount("/frontend/adminHTML/admin-rooms.html","http://127.0.0.1:5000/api");
  assert.equal(api.resolve("images/accommodations/double-room/double-room-cover.jpg"),"/frontend/images/accommodations/Double-Room/Double-Room-Cover.jpg");
  assert.equal(api.resolve("api/rooms/media/42"),"http://127.0.0.1:5000/api/rooms/media/42");
  assert.equal(api.resolve("/uploads/photo.jpg"),"http://127.0.0.1:5000/uploads/photo.jpg");
  assert.equal(api.resolve("blob:test"),"blob:test");
});
test("UI-134B spinner clears on load, error, timeout and cached image",()=>{
  const h=mount();h.api.load(h.img,"/api/rooms/media/42");assert.equal(h.attrs["aria-busy"],"true");h.events.load();assert.equal(h.attrs["aria-busy"],undefined);
  h.api.load(h.img,"/api/rooms/media/43");h.events.error();assert.equal(h.img.src,h.api.fallback);assert.equal(h.attrs["aria-busy"],undefined);
  h.api.load(h.img,"/api/rooms/media/44");h.timers.at(-1)();assert.equal(h.img.src,h.api.fallback);assert.equal(h.attrs["aria-busy"],undefined);
  h.img.complete=true;h.img.naturalWidth=100;h.api.load(h.img,"/api/rooms/media/45");assert.equal(h.attrs["aria-busy"],undefined);
});
test("UI-134B every manifest path exists with exact case",()=>{
  const src=read("frontend/sharedJS/accommodation-images.js"),paths=JSON.parse(src.match(/const staticPhotos = (\[[\s\S]*?\]);/)[1]);
  assert.ok(paths.length>70);for(const p of paths)assert.ok(fs.existsSync(path.join(root,"frontend",p)),p);
});
test("UI-134B Admin and Customer catalog pages load shared helper and remove broken fallback",()=>{
  for(const p of ["adminHTML/admin-rooms.html","customerHTML/rooms.html","customerHTML/accommodation-details.html"]){const html=read("frontend/"+p);assert.match(html,/sharedJS\/accommodation-images\.js/);assert.match(html,/sharedCSS\/accommodation-image-loading\.css/);}
  assert.doesNotMatch(read("frontend/adminJS/admin-rooms.js"),/no-image\.jpg/);
  assert.match(read("frontend/customerJS/rooms-image-mobile-fix.js"),/ArvicAccommodationImages\.load/);
});
