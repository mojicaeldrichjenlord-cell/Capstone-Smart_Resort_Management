"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),Module=require("node:module");
const {validateMapImage,parseVersion,MAX_MAP_BYTES}=require("../utils/resortMapValidation");
const root=path.resolve(__dirname,"../..");
const read=p=>fs.readFileSync(path.join(root,p),"utf8");
function png(w=200,h=150){
 const chunk=(type,data)=>{const b=Buffer.alloc(12+data.length);b.writeUInt32BE(data.length);b.write(type,4);data.copy(b,8);let crc=0xffffffff;for(const c of b.subarray(4,b.length-4)){crc^=c;for(let n=0;n<8;n++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);}b.writeUInt32BE((crc^0xffffffff)>>>0,b.length-4);return b;};
 const header=Buffer.alloc(13);header.writeUInt32BE(w);header.writeUInt32BE(h,4);header[8]=8;header[9]=2;
 return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk("IHDR",header),chunk("IDAT",require("node:zlib").deflateSync(Buffer.alloc(w>600||h>600?20000:(w*3+1)*h))),chunk("IEND",Buffer.alloc(0))]);
}
test("UI-144 binary map validator rejects spoofed, truncated, oversized and excessive dimension files",()=>{
 assert.deepEqual(validateMapImage(png()),{mime:"image/png",width:200,height:150});
 for(const x of [Buffer.from("<svg>fake</svg>"),Buffer.alloc(MAX_MAP_BYTES+1),png(6001,200),png(6000,6000),png(99,200),png().subarray(0,105),Buffer.concat([png(),Buffer.from("extra")])])assert.equal(validateMapImage(x),null);
 for(const x of ["-1","01","1.5","abc","4294967295",undefined])assert.equal(parseVersion(x),null);
 const jpeg=Buffer.from("/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCACWAMgDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAb/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCDAUEMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//2Q==","base64");
 const webp=Buffer.from("UklGRoQAAABXRUJQVlA4IHgAAABQCgCdASrIAJYAPm02mUmkIqKhIEgAgA2JaW7hdqlwAAC0ty16KuEGQQ1VJrttFwgyCGqpNdtouEGQQ1VJrttFwgyCGqpNdtouEGQQ1VJrttFwgyCGqpNdtmgAAP7/e9f/yKRYyt//4DdfFs5pI9IxwAAAAAAAAAA=","base64");
 assert.deepEqual(validateMapImage(jpeg),{mime:"image/jpeg",width:200,height:150});
 assert.deepEqual(validateMapImage(webp),{mime:"image/webp",width:200,height:150});
 assert.equal(validateMapImage(jpeg.subarray(0,-2)),null);
 assert.equal(validateMapImage(webp.subarray(0,-1)),null);
 const corrupt=png();corrupt[42]^=1;assert.equal(validateMapImage(corrupt),null);
 assert.equal(parseVersion("0"),0);assert.equal(parseVersion("15"),15);
});
let row,missing=false,account={id:1,role:"admin",account_status:"active",is_verified:1},queries=[];
const dbPath=require.resolve("../config/db");
const fake=new Module(dbPath);fake.loaded=true;fake.exports={promise:()=>({query:async(sql,params=[])=>{
 queries.push(sql);
 if(/FROM users/.test(sql))return [[account]];
 if(missing){const e=Error("missing");e.code="ER_NO_SUCH_TABLE";throw e;}
 if(sql.startsWith("SELECT version"))return [[{version:row.version,current_mime:row.mime,previous_available:row.canRestore?1:0}]];
 if(sql.startsWith("SELECT current_mime"))return [row.version===params[0]&&row.data?[{current_mime:row.mime,current_data:row.data}]:[]];
 if(sql.startsWith("UPDATE")&&sql.includes("previous_available=1,current_mime")){
  if(row.version!==params[2])return [{affectedRows:0}];
  row={version:row.version+1,mime:params[0],data:params[1],previousMime:row.mime,previousData:row.data,canRestore:true};return [{affectedRows:1}];
 }
 if(sql.startsWith("UPDATE")&&sql.includes("previous_available=0")){
  if(row.version!==params[0]||!row.canRestore)return [{affectedRows:0}];
  row={version:row.version+1,mime:row.previousMime,data:row.previousData,canRestore:false};return [{affectedRows:1}];
 }
 throw Error("Unexpected SQL "+sql);
}})};require.cache[dbPath]=fake;
process.env.FRONTDESK_TOKEN_SECRET="ui144-test-secret-abcdefghijklmnopqrstuvwxyz";
const {issueAdminToken}=require("../middleware/adminAuth");
const express=require("express"),app=express();
app.use("/api/map-markers",require("../routes/mapMarkerRoutes"));
let server,base;
test.before(async()=>{server=await new Promise(r=>{const s=app.listen(0,"127.0.0.1",()=>r(s));});base="http://127.0.0.1:"+server.address().port+"/api/map-markers/layout";});
test.after(async()=>{server.closeAllConnections();await new Promise(r=>server.close(r));});
test.beforeEach(()=>{row={version:0,mime:null,data:null,canRestore:false};missing=false;queries=[];account={id:1,role:"admin",account_status:"active",is_verified:1};});
const token=issueAdminToken(1);
function upload(version,auth=token,bytes=png()){
 const form=new FormData();form.append("image",new Blob([bytes],{type:"image/png"}),"map.png");
 return fetch(base,{method:"POST",headers:{"X-Map-Version":String(version),...(auth?{Authorization:"Bearer "+auth}:{})},body:form});
}
function restore(version,auth=token){return fetch(base+"/restore",{method:"POST",headers:{"X-Map-Version":String(version),...(auth?{Authorization:"Bearer "+auth}:{})}});}
test("UI-144 public metadata defaults safely when migration is missing, writes remain Admin-only",async()=>{
 missing=true;assert.deepEqual(await (await fetch(base)).json(),{ready:false,version:0,custom:false,canRestore:false});
 queries=[];assert.equal((await upload(0,null)).status,401);assert.equal((await restore(0,"adm1.fake.token")).status,401);assert.equal(queries.length,0);
 account.role="manager";assert.equal((await upload(0)).status,403);account.role="admin";
 assert.equal((await upload(0)).status,503);
});
test("UI-144 publish stores bytes, stale version rejected, restore original and prior custom image without marker writes",async()=>{
 const bad=new FormData();bad.append("image",new Blob([png()]),"one.png");bad.append("image",new Blob([png()]),"two.png");
 assert.equal((await fetch(base,{method:"POST",headers:{"X-Map-Version":"0",Authorization:"Bearer "+token},body:bad})).status,400);
 const extra=new FormData();extra.append("image",new Blob([png()]),"map.png");extra.append("extra","not allowed");
 assert.equal((await fetch(base,{method:"POST",headers:{"X-Map-Version":"0",Authorization:"Bearer "+token},body:extra})).status,400);
 assert.equal((await upload(0)).status,200);
 assert.deepEqual(await (await fetch(base)).json(),{ready:true,version:1,custom:true,canRestore:true});
 const image=await fetch(base+"/image/1");assert.equal(image.status,200);assert.equal(image.headers.get("content-type"),"image/png");assert.equal(image.headers.get("cache-control"),"no-store");assert.deepEqual(Buffer.from(await image.arrayBuffer()),png());
 assert.equal((await upload(0)).status,409);assert.equal((await fetch(base+"/image/0")).status,404);
 assert.equal((await upload(1,token,png(300,200))).status,200);
 assert.equal((await restore(2)).status,200);assert.deepEqual(row.data,png());assert.equal(row.canRestore,false);
 assert.equal((await restore(3)).status,409);
 assert.equal((await upload(3,token,Buffer.alloc(200))).status,415);assert.equal(row.version,3);
 row={version:0,mime:null,data:null,canRestore:false};assert.equal((await upload(0)).status,200);assert.equal((await restore(1)).status,200);assert.equal(row.data,null);
 assert.ok(queries.every(s=>!/\bmap_markers\b/i.test(s)));
});
test("UI-144 browser uses versioned shared loader, safe preview and existing marker geometry",()=>{
 const shared=read("frontend/sharedJS/resort-map-layout-ui144.js"),admin=read("frontend/adminJS/admin-map-layout-ui144.js"),customer=read("frontend/customerJS/resort-map.js");
 for(const js of [shared,admin,customer])assert.doesNotThrow(()=>new vm.Script(js));
 assert.match(shared,/layout\/image\/.*data.version/);assert.match(shared,/cache:"no-store"/);
 assert.doesNotMatch(shared+admin,/localStorage\.setItem|sessionStorage\.setItem/);
 assert.match(admin,/ArvicConfirm.run/);assert.match(admin,/adminMapHeaders\(false\)/);assert.match(admin,/X-Map-Version/);
 assert.match(customer,/await window.ArvicMapLayout.load/);assert.match(customer,/mapMarkers=\[\]/);
 assert.match(read("frontend/adminJS/admin-map-editor.js"),/getPercentPosition\(event, container\)/);
 assert.match(read("frontend/adminHTML/admin-map-editor.html"),/id="mapImagePreview"[^>]*hidden/);
});
