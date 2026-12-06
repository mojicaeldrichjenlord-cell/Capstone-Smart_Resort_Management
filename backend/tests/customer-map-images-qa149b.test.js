"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs"),path=require("node:path");
const read=p=>fs.readFileSync(path.join(__dirname,"../../frontend",p),"utf8");
const html=read("customerHTML/resort-map.html"),source=read("customerJS/resort-map.js");
function mount(pathname,API_BASE){
 const attrs={},events={},timers=new Map();let serial=0;
 const img={complete:false,naturalWidth:0,loading:"eager",setAttribute(k,v){attrs[k]=v},getAttribute:k=>attrs[k]??null,removeAttribute(k){delete attrs[k]},addEventListener(k,v){events[k]=v},removeEventListener(k){delete events[k]},set src(v){attrs.src=v},get src(){return attrs.src}};
 const ctx=vm.createContext({window:{location:{pathname}},API_BASE,document:{addEventListener(){},getElementById:id=>id==="infoImage"?img:null},setTimeout(fn){timers.set(++serial,fn);return serial},clearTimeout(id){timers.delete(id)}});
 vm.runInContext(read("sharedJS/accommodation-images.js"),ctx);
 vm.runInContext(source,ctx);
 return {ctx,img,attrs,events,timers,api:ctx.window.ArvicAccommodationImages};
}
test("QA-149B shared image helper loads before map script and initial placeholder exists without HTTP request",()=>{
 assert.ok(html.indexOf("api-config.js")>0&&html.indexOf("accommodation-images.js")>html.indexOf("api-config.js")&&html.indexOf("customerJS/resort-map.js")>html.indexOf("accommodation-images.js"));
 assert.match(html,/accommodation-image-loading\.css/);
 const h=mount("/customerHTML/resort-map.html","https://smartresort-backend.onrender.com/api");
 assert.equal(html.match(/id="infoImage"[\s\S]*?src="([^"]+)"/)[1],h.api.fallback);
 assert.doesNotMatch(html+source,/no-image\.jpg|http:\/\/127\.0\.0\.1:5000/);
 assert.match(html,/id="customerResortMapImage"[\s\S]*?src="\.\.\/images\/resort-map-layout\.jpg"/);
});
test("QA-149B actual map photo setter resolves uploaded, media and static photos on domain and localhost",()=>{
 for(const [pathname,base,prefix] of [
 ["/customerHTML/resort-map.html","https://smartresort-backend.onrender.com/api","/"],
 ["/frontend/customerHTML/resort-map.html","http://127.0.0.1:5000/api","/frontend/"]]){
  const h=mount(pathname,base);
  h.ctx.setImage("infoImage","/uploads/room.jpg");assert.equal(h.img.src,base.replace(/\/api$/,"")+"/uploads/room.jpg");
  h.ctx.setImage("infoImage","/api/rooms/media/42");assert.equal(h.img.src,base+"/rooms/media/42");
  h.ctx.setImage("infoImage","images/accommodations/single-room-cottage/Single-Room-Cottage-1.jpg");
  assert.equal(h.img.src,prefix+"images/accommodations/Single-Room-Cottage/single-room-cottage-1.jpg");
  assert.equal(h.attrs["aria-busy"],"true");
  h.events.load();assert.equal(h.attrs["aria-busy"],undefined);assert.equal(h.timers.size,0);
 }
});
test("QA-149B rapid marker switches cancel previous loading timeout; missing or failed image falls back once",()=>{
 const h=mount("/customerHTML/resort-map.html","https://smartresort-backend.onrender.com/api");
 h.ctx.setImage("infoImage","/api/rooms/media/1");
 const first=[...h.timers.keys()][0];
 h.ctx.setImage("infoImage","/api/rooms/media/2");
 assert.equal(h.timers.has(first),false);assert.equal(h.timers.size,1);
 h.events.error();assert.equal(h.img.src,h.api.fallback);assert.equal(h.events.error,undefined);assert.equal(h.timers.size,0);
 h.ctx.setImage("infoImage","/api/rooms/media/3");
 h.ctx.setImage("infoImage","");
 assert.equal(h.img.src,h.api.fallback);assert.equal(h.attrs["aria-busy"],undefined);assert.equal(h.timers.size,0);
 assert.match(source,/setImage\("infoImage", room\.image \|\| ""\)/);
 assert.match(source,/function showMarkerOnlyDetails\(marker\) \{\s*setImage\("infoImage", ""\)/);
 assert.match(source,/booking\.html\?room_id=\$\{Number\(room\.id\)\}/);
 assert.match(source,/window\.ArvicMapLayout\.load\(document\.getElementById\("customerResortMapImage"\)\)/);
});
