"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const read = p => fs.readFileSync(path.join(__dirname,"../../frontend",p),"utf8");
const html = read("adminHTML/admin-map-editor.html");
const css = read("adminCSS/admin-map-workspace-ui148.css");
const js = read("adminJS/admin-map-workspace-ui148.js");
test("UI-148 Manage Map is collapsed by default, retains controls and visible status", () => {
 const start = html.indexOf('<details class="map-settings-disclosure">');
 const end = html.indexOf("</details>",start);
 assert.ok(start > 0 && end > start);
 assert.match(html.slice(start,end),/<summary>Manage Map<\/summary>/);
 for(const id of ["mapImageFile","mapImagePreview","publishMapImageBtn","discardMapImageBtn","restoreMapImageBtn"]) {
  assert.ok(html.slice(start,end).includes('id="'+id+'"'));
 }
 assert.ok(html.indexOf('id="mapLayoutStatus"') < start);
 for(const id of ["mapEditorWrap","resortMapImage","mapMarkersLayer","linkedAccommodation","markerName","markerType","markerColor","markerInfo","moveMarkerBtn","updateMarkerBtn","deleteMarkerBtn","markerList","saveLayoutBtn"]) {
  assert.equal(html.split('id="'+id+'"').length,2,id);
 }
 assert.ok(html.indexOf("admin-map-workspace-ui148.css") > html.indexOf("admin-compact-ui143b.css"));
});
test("UI-148 desktop fits available height, map and marker layer share canvas, mobile panning remains", () => {
 assert.match(css, /min-width:1051px\) and \(min-height:600px\)/);
 assert.match(css, /height:calc\(100dvh - 122px\)/);
 assert.match(css, /width:min\(100%,calc\(100cqh \* var\(--map-ratio,2\.08\)\)\)/);
 assert.match(css, /container-type:size/);
 assert.match(css, /marker-list \{flex:1 1 0;max-height:none/);
 assert.doesNotMatch(css, /#mapMarkersLayer\s*\{/);
 assert.match(read("adminCSS/admin-map-editor.css"), /width: 680px/);
 assert.match(css, /max-width:700px/);
 assert.doesNotMatch(css, /body[^{}]*\{[^{}]*overflow\s*:\s*hidden/);
});
test("UI-148 presentation tracks new image aspect ratios and filters only list entries after rerenders", () => {
 const handlers = {}, props = {};
 const map = {naturalWidth:2000,naturalHeight:1000,addEventListener:(n,cb)=>handlers[n]=cb};
 const viewport = {style:{setProperty:(k,v)=>props[k]=v}};
 const search = {value:"",addEventListener:(n,cb)=>handlers[n]=cb};
 const status = {};
 let items = [{textContent:"Small Shade 1 (Cottage)"},{textContent:"Family Room B"}];
 const list = {querySelectorAll:s=>{assert.equal(s,".marker-list-item[onclick]");return items;}};
 const document = {addEventListener:(_,cb)=>cb(),querySelector:()=>viewport,getElementById:id=>({resortMapImage:map,mapMarkerSearch:search,markerList:list,mapMarkerSearchStatus:status})[id]};
 const MutationObserver = function(cb){this.observe=(target,opts)=>{assert.equal(target,list);assert.equal(opts.childList,true);handlers.rerender=cb;};};
 vm.runInNewContext(js,{document,MutationObserver});
 assert.equal(props["--map-ratio"],"2");
 map.naturalWidth=800;map.naturalHeight=1600;handlers.load();
 assert.equal(props["--map-ratio"],"0.5");
 search.value=" cottage ";handlers.input();
 assert.equal(items[0].hidden,false);assert.equal(items[1].hidden,true);
 assert.equal(status.textContent,"1 of 2 markers");
 items=[{textContent:"Big Shade (Cottage)"},{textContent:"Pavilion"}];handlers.rerender();
 assert.equal(items[0].hidden,false);assert.equal(items[1].hidden,true);
 search.value="unmatched";handlers.input();assert.equal(status.textContent,"No matching markers");
 search.value="";handlers.input();assert.ok(items.every(item=>!item.hidden));
 assert.equal(status.textContent,"2 markers");
});

test("UI-148B styled file chooser keeps native accessible input, requirements, and validated filename", () => {
 assert.match(html, /<label class="map-upload-picker" for="mapImageFile">/);
 assert.match(html, /id="mapImageFile" accept="image\/jpeg,image\/png,image\/webp" aria-describedby="mapFileRequirements mapPreviewDetails" disabled/);
 assert.match(css, /\.map-upload-picker:focus-within/);
 assert.match(css, /\.map-upload-picker:has\(input:disabled\)/);
 assert.match(css, /\.map-upload-picker input\[type=file\] \{position:absolute;inset:0;width:100%;height:100%/);
 const upload = read("adminJS/admin-map-layout-ui144.js");
 assert.match(upload, /selected=\{\.\.\.info,file:info\.file,originalName:file\.name\}/);
 assert.match(upload, /details\.textContent=file\.name\+" · "\+info\.width/);
 assert.match(upload, /input\.value="";details\.textContent=""/);
 assert.match(upload, /window\.ArvicMapLayout\.inspectFile\(file\)/);
});
test("UI-148B landscape map uses wider desktop layout and intrinsic height rather than empty stretched card", () => {
 assert.match(css, /max-width:1900px/);
 assert.match(css, /grid-template-columns:minmax\(0,1fr\) clamp\(330px,26vw,480px\)/);
 assert.match(css, /\.editor-card \{display:flex;flex-direction:column;align-self:start;max-height:100%;min-height:0/);
 assert.match(css, /\.map-editor-viewport \{flex:0 1 auto;aspect-ratio:var\(--map-ratio,2\.08\)/);
 assert.match(css, /align-items:flex-start;justify-content:center;container-type:size/);
 assert.match(css, /\.map-editor-wrap img \{display:block;width:100%;height:auto/);
 assert.doesNotMatch(css, /object-fit:cover/);
});

test("UI-148C coordinate inputs and list labels are removed; movement remains available", () => {
 const editor = read("adminJS/admin-map-editor.js");
 assert.doesNotMatch(html, /id="marker[XY]"|X Position|Y Position/);
 assert.doesNotMatch(editor, /getElementById\("marker[XY]"\)|X \$\{Number\(marker\.x\)/);
 assert.match(html, /id="moveMarkerBtn" aria-pressed="false"/);
 assert.match(editor, /moveButton\.addEventListener\("keydown"/);
 assert.match(editor, /moveMarkerTo\(marker, getPercentPosition\(e, mapWrap\)\)/);
 assert.match(editor, /x: Number\(marker\.x \|\| 0\)/);
 assert.match(editor, /y: Number\(marker\.y \|\| 0\)/);
});
test("UI-148C marker movement clamps values, obeys locks and preserves non-position edits", () => {
 const editor = read("adminJS/admin-map-editor.js");
 const extract = (name,next) => editor.slice(editor.indexOf("function "+name+"("),editor.indexOf("function "+next+"("));
 const marker = {id:1,x:20.123,y:40.456,name:"Original",room_id:5};
 let locked=false, renders=0;
 const fields={markerName:{value:"Renamed"},markerType:{value:"shade"},markerColor:{value:"#000000"},markerInfo:{value:"Info"}};
 const ctx={markerEditorLocked:()=>locked,clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),renderMarkers:()=>renders++,fillFormFromSelectedMarker:()=>{},getSelectedMarker:()=>marker,getSelectedLinkedAccommodationId:()=>5,document:{getElementById:id=>fields[id]}};
 const move=vm.runInNewContext(extract("moveMarkerTo","startMarkerDrag")+"\nmoveMarkerTo;",ctx);
 const update=vm.runInNewContext(extract("updateSelectedMarker","handleLinkedAccommodationChange")+"\nupdateSelectedMarker;",ctx);
 update();
 assert.equal(marker.x,20.123);assert.equal(marker.y,40.456);assert.equal(marker.name,"Renamed");
 move(marker,{x:120,y:-5});assert.equal(marker.x,100);assert.equal(marker.y,0);
 locked=true;move(marker,{x:15,y:15});assert.equal(marker.x,100);assert.equal(marker.y,0);
 assert.equal(renders,2);
});

test("QA-156A replacing a map draft preserves the valid preview on cancel or validation failure", async () => {
 const nodes = new Map(), revoked = [], writes = [];
 function node(id){
  if(!nodes.has(id))nodes.set(id,{hidden:true,disabled:false,files:[],value:"",handlers:{},attrs:{},addEventListener(n,f){this.handlers[n]=f;},setAttribute(k,v){this.attrs[k]=v;},removeAttribute(k){delete this.attrs[k];if(k==="src")delete this.src;}});
  return nodes.get(id);
 }
 const window = {
  ArvicAccountSession:{tabInfo:()=>({identity:"admin:1"})},
  ArvicMapLayout:{load:async()=>({ready:true,version:0,custom:false,canRestore:false}),inspectFile:async f=>{
   if(f.invalid)throw Error("Choose a JPG, PNG or WebP map up to 3 MB.");
   return {url:"blob:"+f.name,width:200,height:150,file:f,originalSize:f.size,compressed:false};
  }},
  ArvicConfirm:{run:async()=>{writes.push("confirm");}},addEventListener(){}
 };
 const ctx={window,document:{getElementById:node,addEventListener:(_,fn)=>fn()},URL:{revokeObjectURL:u=>revoked.push(u)},markerSaving:false,mapImageVerified:false,mapImageChanging:false,syncMarkerEditor(){}};
 vm.runInNewContext(read("adminJS/admin-map-layout-ui144.js"),ctx);
 // Allow the cross-realm Promise returned by the mocked loader to settle.
 await new Promise(resolve=>setImmediate(resolve));
 const input=node("mapImageFile"),preview=node("mapImagePreview"),details=node("mapPreviewDetails"),publish=node("publishMapImageBtn");
 assert.equal(input.disabled,false);
 async function choose(file){input.files=file?[{size:500,type:"image/png",...file}]:[];await input.handlers.change();}
 await choose({name:"one.png"});
 assert.equal(preview.src,"blob:one.png");assert.equal(preview.hidden,false);assert.equal(publish.disabled,false);
 await choose(null);
 assert.equal(preview.src,"blob:one.png");assert.equal(publish.disabled,false);
 await choose({name:"too-big.png",invalid:true});
 assert.equal(preview.src,"blob:one.png");assert.equal(preview.hidden,false);assert.equal(publish.disabled,false);
 assert.match(details.textContent,/Previous preview retained: one.png/);assert.equal(revoked.length,0);
 await choose({name:"two.png"});
 assert.equal(preview.src,"blob:two.png");assert.equal(preview.hidden,false);assert.equal(publish.disabled,false);
 assert.match(details.textContent,/two.png.*preview only/);assert.deepEqual(revoked,["blob:one.png"]);
 node("discardMapImageBtn").handlers.click();
 assert.equal(preview.hidden,true);assert.equal(publish.disabled,true);assert.deepEqual(revoked,["blob:one.png","blob:two.png"]);
 assert.deepEqual(writes,[]);
});
