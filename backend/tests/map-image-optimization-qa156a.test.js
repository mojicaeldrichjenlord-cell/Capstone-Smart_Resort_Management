"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const js=fs.readFileSync(path.join(__dirname,"../../frontend/sharedJS/resort-map-layout-ui144.js"),"utf8");
const MB=1024*1024;
function boot({encodedSizes=[2*MB],failDecode=false}={}){
 const urls=new Map(),revoked=[],draws=[],qualities=[];
 let next=0,dimensions=[0,0];
 // Synthetic container signatures; browser decoding and encoding are mocked here.
 function makeFile(name,size,w,h,type="image/png",animated=false){
  const bytes=new Uint8Array(size);
  if(type==="image/png"){
   bytes.set([137,80,78,71,13,10,26,10]);
   bytes.set(Buffer.from(animated?"acTL":"IEND"),12);
  }else if(type==="image/webp"){
   bytes.set(Buffer.from("RIFF"),0);bytes.set(Buffer.from("WEBP"),8);
   bytes.set(Buffer.from("VP8 "),12);
   new DataView(bytes.buffer).setUint32(16,size-20,true);
  }
  return {name,size,type,w,h,arrayBuffer:async()=>bytes.buffer};
 }
 class Image{
  set src(url){
   const file=urls.get(url);
   if(!file||failDecode){this.onerror();return;}
   this.naturalWidth=file.w;this.naturalHeight=file.h;this.onload();
  }
 }
 const canvas={width:0,height:0,getContext(){return {drawImage:(_,x,y,w,h)=>{draws.push([x,y,w,h]);dimensions=[w,h];}};},
  toBlob(cb,type,q){qualities.push(q);const size=encodedSizes[Math.min(qualities.length-1,encodedSizes.length-1)];cb(makeFile("encoded",size,...dimensions,type));}};
 class File{
  constructor(parts,name,{type}){Object.assign(this,parts[0],{name,type});}
 }
 const window={};
 vm.runInNewContext(js,{window,Image,File,document:{createElement(tag){assert.equal(tag,"canvas");return canvas;}},
  URL:{createObjectURL(f){const u="blob:"+(++next);urls.set(u,f);return u;},revokeObjectURL(u){revoked.push(u);urls.delete(u);}},setTimeout,clearTimeout});
 return {api:window.ArvicMapLayout,makeFile,urls,revoked,draws,qualities,canvas};
}
test("QA-156A2 compliant originals remain byte-for-byte unchanged",async()=>{
 const h=boot(),file=h.makeFile("map.png",MB,2000,1000);
 const p=await h.api.inspectFile(file);
 assert.equal(p.file,file);assert.equal(p.compressed,false);assert.equal(p.originalSize,MB);assert.equal(h.draws.length,0);
});
test("QA-156A2 oversized maps compress with bounded dimensions, preserve ratio and preview the actual upload file",async()=>{
 const h=boot({encodedSizes:[4*MB,2*MB]}),file=h.makeFile("large.png",8*MB,8000,4000);
 const p=await h.api.inspectFile(file);
 assert.equal(p.compressed,true);assert.equal(p.originalSize,8*MB);assert.equal(p.file.size,2*MB);
 assert.equal(p.file.name,"large.webp");assert.equal(p.file.type,"image/webp");assert.equal(h.urls.get(p.url),p.file);
 assert.ok(p.width<=6000&&p.height<=6000&&p.width*p.height<=18000000);assert.ok(Math.abs(p.width/p.height-2)<.002);
 assert.deepEqual(h.qualities,[.94,.86]);assert.deepEqual(h.revoked,["blob:1"]);
 assert.equal(h.canvas.width,0);assert.equal(h.canvas.height,0);
});
test("QA-156A2 reduces resolution when quality alone cannot reach 3 MB",async()=>{
 const h=boot({encodedSizes:[4*MB,4*MB,4*MB,2*MB]});
 const p=await h.api.inspectFile(h.makeFile("map.png",6*MB,4000,2000));
 assert.equal(h.draws.length,2);assert.ok(p.width<4000);assert.equal(p.width/p.height,2);assert.equal(p.file.size,2*MB);
});
test("QA-156A2 rejects unsupported or animated inputs and unrecoverable compression without keeping temporary URLs",async()=>{
 const h=boot({encodedSizes:[4*MB]});
 await assert.rejects(h.api.inspectFile({size:26*MB}),/25 MB/);
 await assert.rejects(h.api.inspectFile(h.makeFile("bad.svg",200,200,200,"image/svg+xml")),/valid JPG/);
 await assert.rejects(h.api.inspectFile(h.makeFile("animated.png",200,200,200,"image/png",true)),/Animated/);
 await assert.rejects(h.api.inspectFile(h.makeFile("too-big.png",6*MB,4000,2000)),/Could not fit/);
 assert.equal(h.urls.size,0);assert.equal(h.canvas.width,0);
});
