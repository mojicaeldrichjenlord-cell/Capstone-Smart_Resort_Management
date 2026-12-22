"use strict";
// Server-local OCR: raw identity images are not sent to Gemini or written to disk.
const {spawn}=require("node:child_process");
const crypto=require("node:crypto");
const {detectImageMime}=require("../utils/accommodationMediaValidation");
const {claimError,RECOGNITION_ERROR,birthKey,fingerprintIdentity}=require("../utils/entranceIdClaims");
const MAX_ID_IMAGE_BYTES=3*1024*1024;
const MAX_PIXELS=12_000_000;
const MAX_OUTPUT=16000;
let running=0;

function imageDimensions(buffer,mime){
  if(mime==="image/png"){
    if(buffer.length<24||buffer.toString("ascii",12,16)!=="IHDR")return null;
    return {width:buffer.readUInt32BE(16),height:buffer.readUInt32BE(20)};
  }
  if(mime!=="image/jpeg")return null;
  let at=2;
  while(at+4<=buffer.length){
    if(buffer[at++]!==0xff)return null;
    while(at<buffer.length&&buffer[at]===0xff)at++;
    const marker=buffer[at++];
    if(marker===0xd9||marker===0xda)return null;
    if(marker>=0xd0&&marker<=0xd7||marker===0x01)continue;
    if(at+2>buffer.length)return null;
    const len=buffer.readUInt16BE(at);
    if(len<2||at+len>buffer.length)return null;
    if([0xc0,0xc1,0xc2,0xc3,0xc5,0xc6,0xc7,0xc9,0xca,0xcb,0xcd,0xce,0xcf].includes(marker)){
      if(len<8)return null;
      return {height:buffer.readUInt16BE(at+3),width:buffer.readUInt16BE(at+5)};
    }
    at+=len;
  }
  return null;
}
function validateImage(buffer){
  if(!Buffer.isBuffer(buffer)||buffer.length===0||buffer.length>MAX_ID_IMAGE_BYTES)
    throw claimError("Upload a JPG or PNG image of the front and back, up to 3 MB each.");
  const mime=detectImageMime(buffer);
  const size=imageDimensions(buffer,mime);
  if(!size||size.width<150||size.height<100||size.width*size.height>MAX_PIXELS)
    throw claimError("Upload clear JPG or PNG images, at least 150 × 100 pixels and up to 12 megapixels each.");
  return mime;
}
function validatePair(front,back){
  validateImage(front);validateImage(back);
  if(crypto.createHash("sha256").update(front).digest("hex")===crypto.createHash("sha256").update(back).digest("hex"))
    throw claimError("Please upload separate pictures of the front and back of the same ID.");
}
function readImageText(buffer){
  validateImage(buffer);
  if(running>=2)return Promise.reject(claimError("ID recognition is busy. Please try again shortly.",503));
  running++;
  return new Promise((resolve,reject)=>{
    let child,timer,output="",done=false;
    function finish(error,text){
      if(done)return;done=true;clearTimeout(timer);running--;
      if(error)reject(error);else resolve(text);
    }
    try{
      child=spawn(process.env.ID_OCR_BINARY||"tesseract",["stdin","stdout","-l","eng","--psm","6"],{shell:false,stdio:["pipe","pipe","pipe"],windowsHide:true});
    }catch{finish(claimError("ID recognition is temporarily unavailable. You may continue without a discount.",503));return;}
    timer=setTimeout(()=>{child.kill("SIGKILL");finish(claimError("The ID scan timed out. Please retry with clearer, smaller photos.",503));},18000);
    child.stdout.setEncoding("utf8");
    child.stdout.on("data",chunk=>{
      output+=chunk;
      if(output.length>MAX_OUTPUT){child.kill("SIGKILL");finish(claimError(RECOGNITION_ERROR));}
    });
    child.stderr.resume(); // Do not log OCR output or document data.
    child.on("error",()=>finish(claimError("ID recognition is temporarily unavailable. You may continue without an online discount.",503)));
    child.stdin.on("error",()=>{});
    child.on("close",code=>code===0?finish(null,output):finish(claimError(RECOGNITION_ERROR)));
    child.stdin.end(buffer);
  });
}
function field(text,labels){
  const pattern=new RegExp("^\\s*(?:"+labels+")\\s*(?::|#|\\.\\s*)?\\s*([^\\n]*)$","im");
  const match=pattern.exec(text);
  if(!match)return "";
  const same=match[1].trim();
  if(same)return same;
  return text.slice(match.index+match[0].length).split(/\r?\n/).map(x=>x.trim()).find(Boolean)||"";
}
function normalizeDate(value){
  const text=String(value||"").trim().replace(/\./g," ").replace(/\s+/g," ");
  const months=["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
  let year,month,day,m;
  if((m=/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/.exec(text))){[,year,month,day]=m;}
  else if((m=/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/.exec(text))){
    const a=Number(m[1]),b=Number(m[2]);year=m[3];month=a>12?b:a;day=a>12?a:b;
  }else if((m=/^([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})$/.exec(text))){
    month=months.indexOf(m[1].slice(0,3).toUpperCase())+1;day=m[2];year=m[3];
  }else if((m=/^(\d{1,2})\s+([A-Za-z]+),?\s+(\d{4})$/.exec(text))){
    day=m[1];month=months.indexOf(m[2].slice(0,3).toUpperCase())+1;year=m[3];
  }else throw claimError();
  return birthKey(String(year).padStart(4,"0")+"-"+String(month).padStart(2,"0")+"-"+String(day).padStart(2,"0"));
}
function extractIdentity(frontText,backText,key){
  const front=String(frontText||"").replace(/\r/g,"").normalize("NFKC");
  const back=String(backText||"").replace(/\r/g,"").normalize("NFKC");
  if(front.replace(/\s/g,"").length<20||back.replace(/\s/g,"").length<12)throw claimError();
  const senior=/\bSENIOR\s+CITIZENS?\b/i.test(front);
  const pwd=/\bPERSONS?\s+WITH\s+DISABILIT(?:Y|IES)\b|\bPWD\s*(?:ID\b|IDENTIFICATION\b|NO\b|CARD\b)/i.test(front);
  if(senior===pwd)throw claimError();
  const kind=senior?"senior":"pwd";
  const labels={
    name:"(?:FULL\\s+)?NAME(?:\\s+OF\\s+(?:CARD\\s*)?HOLDER)?\\b",
    birth:"DATE\\s+OF\\s+BIRTH\\b|BIRTH\\s*DATE\\b|DOB\\b",
    number:"(?:(?:PWD|OSCA|SENIOR\\s+CITIZEN)\\s+)?(?:ID|IDENTIFICATION|CARD|CONTROL|REGISTRATION)\\s*(?:NO\\.?|NUMBER|#)(?:\\s*[:#])?"
  };
  const first=field(front,"FIRST\\s+NAME\\b"),last=field(front,"(?:LAST\\s+NAME|SURNAME)\\b"),middle=field(front,"MIDDLE\\s+NAME\\b");
  const fullName=first&&last?[first,middle,last].filter(Boolean).join(" "):field(front,labels.name);
  const frontNumber=field(front,labels.number);
  const backNumber=field(back,labels.number);
  const number=frontNumber||backNumber;
  const frontBirth=field(front,labels.birth),backBirth=field(back,labels.birth);
  if(frontBirth&&backBirth&&normalizeDate(frontBirth)!==normalizeDate(backBirth))throw claimError();
  const birthDate=normalizeDate(frontBirth||backBirth);
  const identity=fingerprintIdentity({kind,fullName,birthDate,idNumber:number},key);
  if(frontNumber&&backNumber&&fingerprintIdentity({kind,fullName,birthDate,idNumber:backNumber},key).documentHash!==identity.documentHash)throw claimError();
  const backName=field(back,labels.name);
  if(backName&&fingerprintIdentity({kind,fullName:backName,birthDate,idNumber:number},key).personHash!==identity.personHash)throw claimError();
  return identity;
}
async function recognizeIdPair(front,back,key,reader=readImageText){
  validatePair(front,back);
  const frontText=await reader(front);
  const backText=await reader(back);
  return extractIdentity(frontText,backText,key);
}
module.exports={MAX_ID_IMAGE_BYTES,validateImage,validatePair,readImageText,extractIdentity,recognizeIdPair};
