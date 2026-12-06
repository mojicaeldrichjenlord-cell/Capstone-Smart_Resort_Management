"use strict";
const {detectImageMime}=require("./accommodationMediaValidation");
const MAX_MAP_BYTES=3*1024*1024;
const MAX_DIMENSION=6000, MAX_PIXELS=18000000;
function validDimensions(w,h){return Number.isInteger(w)&&Number.isInteger(h)&&w>=100&&h>=100&&w<=MAX_DIMENSION&&h<=MAX_DIMENSION&&w*h<=MAX_PIXELS;}
// PNG chunks include a CRC over type + payload; reject corrupt containers.
function crc32(buffer,start,end){
 let crc=0xffffffff;
 for(let i=start;i<end;i++){crc^=buffer[i];for(let bit=0;bit<8;bit++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);}
 return (crc^0xffffffff)>>>0;
}
function png(b){
 if(b.length<45)return null;
 let p=8,w,h,hasData=false;
 while(p+12<=b.length){
  const size=b.readUInt32BE(p), type=b.toString("ascii",p+4,p+8),end=p+12+size;
  if(end>b.length||crc32(b,p+4,end-4)!==b.readUInt32BE(end-4))return null;
  if(p===8){if(type!=="IHDR"||size!==13)return null;w=b.readUInt32BE(p+8);h=b.readUInt32BE(p+12);if(!validDimensions(w,h)||b[p+18]!==0||b[p+19]!==0||b[p+20]>1)return null;}
  if(type==="IDAT"&&size>0)hasData=true;
  if(type==="acTL")return null;
  if(type==="IEND")return size===0&&end===b.length&&hasData?[w,h]:null;
  p=end;
 }
 return null;
}
function jpeg(b){
 if(b.length<20||b[b.length-2]!==255||b[b.length-1]!==217)return null;
 let p=2,w,h;
 while(p+3<b.length){
  if(b[p++]!==255)return null;
  while(b[p]===255)p++;
  const marker=b[p++];
  if(marker===217)return null;
  if(p+2>b.length)return null;
  const size=b.readUInt16BE(p);
  if(size<2||p+size>b.length)return null;
  if([192,193,194,195,197,198,199,201,202,203,205,206,207].includes(marker)){
   if(size<8)return null;
   h=b.readUInt16BE(p+3);w=b.readUInt16BE(p+5);
  }
  if(marker===218)return w&&h&&p+size<b.length-2?[w,h]:null;
  p+=size;
 }
 return null;
}
function webp(b){
 if(b.length<20||b.readUInt32LE(4)+8!==b.length)return null;
 let p=12,canvas=null,frame=null;
 while(p+8<=b.length){
  const type=b.toString("ascii",p,p+4),size=b.readUInt32LE(p+4),d=p+8,end=d+size;
  if(end+(size%2)>b.length)return null;
  if(type==="ANIM"||type==="ANMF")return null;
  if(type==="VP8X"){
   if(size!==10||(b[d]&2))return null;
   canvas=[1+b.readUIntLE(d+4,3),1+b.readUIntLE(d+7,3)];
  }else if(type==="VP8 "){
   if(size<10||b[d]&1||b[d+3]!==157||b[d+4]!==1||b[d+5]!==42)return null;
   frame=[b.readUInt16LE(d+6)&16383,b.readUInt16LE(d+8)&16383];
  }else if(type==="VP8L"){
   if(size<5||b[d]!==47)return null;
   const bits=b.readUInt32LE(d+1);
   frame=[1+(bits&16383),1+((bits>>>14)&16383)];
  }
  p=end+(size%2);
 }
 if(p!==b.length||!frame||canvas&&(canvas[0]!==frame[0]||canvas[1]!==frame[1]))return null;
 return canvas||frame;
}
function validateMapImage(buffer){
 if(!Buffer.isBuffer(buffer)||buffer.length<100||buffer.length>MAX_MAP_BYTES)return null;
 const mime=detectImageMime(buffer);
 const dim=mime==="image/png"?png(buffer):mime==="image/jpeg"?jpeg(buffer):mime==="image/webp"?webp(buffer):null;
 return dim&&validDimensions(...dim)?{mime,width:dim[0],height:dim[1]}:null;
}
function parseVersion(value){
 if(typeof value!=="string"||! /^(0|[1-9]\d{0,9})$/.test(value))return null;
 const version=Number(value);return Number.isSafeInteger(version)&&version<=4294967294?version:null;
}
module.exports={MAX_MAP_BYTES,validateMapImage,parseVersion};
