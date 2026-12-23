"use strict";
// Server-local OCR: raw identity images are not sent to Gemini or written to disk.
const {spawn}=require("node:child_process");
const crypto=require("node:crypto");
const {detectImageMime}=require("../utils/accommodationMediaValidation");
const {claimError,birthKey,fingerprintIdentity}=require("../utils/entranceIdClaims");
const MAX_ID_IMAGE_BYTES=3*1024*1024;
const MAX_PIXELS=12_000_000;
const MAX_OUTPUT=256000; // Bounded TSV output with word confidence.
const MAX_TEXT=16000;
const ID_DIAGNOSTIC_CODES=new Set(["ID_IMAGE_INVALID","ID_PHOTO_UNREADABLE","ID_UNSUPPORTED_TYPE","ID_BACK_NOT_RECOGNIZED","ID_DETAILS_MISSING","ID_SIDES_MISMATCH","ID_OCR_UNAVAILABLE","ID_OCR_TIMEOUT","ID_OCR_BUSY"]);
function diagnosticError(message,code,side=null,status=400){
  return Object.assign(claimError(message,status),{idRecognitionCode:code,photoSide:side});
}
function publicIdDiagnostic(error){
  const code=error?.idRecognitionCode;
  if(!ID_DIAGNOSTIC_CODES.has(code))return {};
  return {error_code:code,...(["front","back"].includes(error.photoSide)?{photo_side:error.photoSide}:{})};
}
function sideLabel(side){return side==="front"?"Front":"Back";}
function unreadable(side){
  return diagnosticError(sideLabel(side)+" photo appears blurry or unreadable. Retake a clear, well-lit photo with all ID text visible.","ID_PHOTO_UNREADABLE",side);
}
function unavailable(){
  return diagnosticError("ID recognition service is currently unavailable. Try again later or continue without an online discount.","ID_OCR_UNAVAILABLE",null,503);
}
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
  for(const [side,buffer] of [["front",front],["back",back]]){
    try{validateImage(buffer);}
    catch(error){throw diagnosticError(sideLabel(side)+" photo is not a supported or readable JPG/PNG image. Upload a clear photo up to 3 MB, at least 150 × 100 pixels.","ID_IMAGE_INVALID",side);}
  }
  if(crypto.createHash("sha256").update(front).digest("hex")===crypto.createHash("sha256").update(back).digest("hex"))
    throw diagnosticError("Please upload separate pictures of the front and back of the same ID.","ID_SIDES_MISMATCH");
}
// Tesseract TSV word rows contain text, line coordinates and OCR confidence.
// The confidence is a readability signal, not proof of optical blur or authenticity.
function parseOcrTsv(tsv){
  const rows=String(tsv||"").replace(/\r/g,"").split("\n");
  if(!rows[0]?.startsWith("level	page_num	block_num	par_num	line_num	word_num	"))throw unavailable();
  const lines=new Map();
  let words=0,characters=0,weighted=0,strong=0;
  for(const row of rows.slice(1)){
    const cols=row.split("	");
    if(cols.length<12 || cols[0]!=="5")continue;
    const confidence=Number(cols[10]),word=cols.slice(11).join("	").trim();
    if(!word || !Number.isFinite(confidence) || confidence<0 || confidence>100)continue;
    const lineKey=cols.slice(1,5).join(":");
    if(!lines.has(lineKey))lines.set(lineKey,[]);
    lines.get(lineKey).push(word);
    const length=(word.match(/[\p{L}\p{N}]/gu)||[]).length;
    if(!length)continue;
    words++;characters+=length;weighted+=confidence*length;
    if(confidence>=60)strong+=length;
    if(characters>MAX_TEXT)throw diagnosticError("Photo contains too much text to identify an ID. Upload only the ID card.","ID_UNSUPPORTED_TYPE");
  }
  return {text:[...lines.values()].map(parts=>parts.join(" ")).join("\n"),wordCount:words,characters,confidence:characters?weighted/characters:0,reliableFraction:characters?strong/characters:0};
}
function readImageText(buffer){
  validateImage(buffer);
  if(running>=2)return Promise.reject(diagnosticError("ID recognition is busy. Please try again shortly.","ID_OCR_BUSY",null,503));
  running++;
  return new Promise((resolve,reject)=>{
    let child,timer,output="",stderr="",done=false;
    function finish(error,result){
      if(done)return;done=true;clearTimeout(timer);running--;
      if(error)reject(error);else resolve(result);
    }
    try{
      child=spawn(process.env.ID_OCR_BINARY||"tesseract",["stdin","stdout","-l","eng","--psm","6","tsv"],{shell:false,stdio:["pipe","pipe","pipe"],windowsHide:true});
    }catch{finish(unavailable());return;}
    timer=setTimeout(()=>{child.kill("SIGKILL");finish(diagnosticError("The ID scan timed out. Please retry with clearer, smaller photos.","ID_OCR_TIMEOUT",null,503));},18000);
    child.stdout.setEncoding("utf8");
    child.stdout.on("data",chunk=>{
      if(done)return;
      output+=chunk;
      if(output.length>MAX_OUTPUT){child.kill("SIGKILL");finish(diagnosticError("Photo contains too much text to identify an ID. Upload only the ID card.","ID_UNSUPPORTED_TYPE"));}
    });
    // Keep limited engine diagnostics in memory to distinguish decode failures
    // from a missing executable/language data. Never return or log stderr.
    child.stderr.setEncoding("utf8");
    child.stderr.on("data",chunk=>{if(stderr.length<2048)stderr=(stderr+chunk).slice(0,2048);});
    child.on("error",()=>finish(unavailable()));
    child.stdin.on("error",()=>{});
    child.on("close",code=>{
      if(done)return;
      if(code!==0){
        if(/error opening data file|failed loading language|could not initialize tesseract|failed to load any languages/i.test(stderr))finish(unavailable());
        else if(/pixRead|cannot read input|image file.*cannot|unsupported image|invalid image/i.test(stderr))finish(diagnosticError("Photo could not be decoded. Upload a new clear JPG/PNG image.","ID_IMAGE_INVALID"));
        else finish(unavailable());
        return;
      }
      try{finish(null,parseOcrTsv(output));}catch(error){finish(error);}
    });
    child.stdin.end(buffer);
  });
}
function readableOcrText(result,side){
  if(typeof result==="string"){
    if(result.replace(/\s/g,"").length<(side==="front"?20:12))throw unreadable(side);
    return result;
  }
  if(!result || typeof result.text!=="string" || !Number.isFinite(result.confidence) || !Number.isFinite(result.reliableFraction))throw unavailable();
  if(result.characters<(side==="front"?20:12) || result.wordCount<(side==="front"?3:2) ||
      result.confidence<55 || result.reliableFraction<0.35)throw unreadable(side);
  return result.text;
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
function recognizeFrontType(text){
  const front=String(text||"").normalize("NFKC");
  const senior=/\bSENIOR\s+CITIZENS?\b/i.test(front);
  const pwd=/\bPERSONS?\s+WITH\s+DISABILIT(?:Y|IES)\b|\bPWD\s*(?:ID\b|IDENTIFICATION\b|NO\b|CARD\b)/i.test(front);
  if(senior===pwd)throw diagnosticError("Front photo does not appear to be a supported Senior Citizen or PWD ID. Upload the correct ID card.","ID_UNSUPPORTED_TYPE","front");
  return senior?"senior":"pwd";
}
function extractIdentity(frontText,backText,key){
  const front=String(frontText||"").replace(/\r/g,"").normalize("NFKC");
  const back=String(backText||"").replace(/\r/g,"").normalize("NFKC");
  if(front.replace(/\s/g,"").length<20)throw unreadable("front");
  const kind=recognizeFrontType(front);
  if(back.replace(/\s/g,"").length<12)throw unreadable("back");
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
  const backName=field(back,labels.name);
  const backContext=/\b(?:OSCA|PDAO|PWD|SENIOR\s+CITIZEN|IDENTIFICATION\s+CARD|ID\s+CARD|CARD\s*HOLDER|THIS\s+CARD|CARD\s+IS|BEARER|IN\s+CASE\s+OF\s+EMERGENCY|EMERGENCY\s+CONTACT|IF\s+FOUND|VALID\s+UNTIL|ISSUED\s+BY|SIGNATURE\s+OF|SIGNATURE\s+OVER\s+PRINTED\s+NAME)\b/i.test(back);
  if(!backNumber && !backBirth && !backName && !backContext)
    throw diagnosticError("Back photo does not appear to contain recognizable ID-card information. Upload the actual back of the same ID.","ID_BACK_NOT_RECOGNIZED","back");
  let birthDate,identity;
  try{
    birthDate=normalizeDate(frontBirth||backBirth);
    identity=fingerprintIdentity({kind,fullName,birthDate,idNumber:number},key);
  }catch(error){
    if(error?.status===503)throw error;
    throw diagnosticError("Required ID details are missing or unreadable. Make sure the full name, ID number and birth date are visible on the two photos.","ID_DETAILS_MISSING");
  }
  const mismatch=()=>diagnosticError("Front and back ID details do not match. Upload both sides of the same ID.","ID_SIDES_MISMATCH");
  try{
    if(frontBirth&&backBirth&&normalizeDate(frontBirth)!==normalizeDate(backBirth))throw mismatch();
    if(frontNumber&&backNumber&&fingerprintIdentity({kind,fullName,birthDate,idNumber:backNumber},key).documentHash!==identity.documentHash)throw mismatch();
    if(backName&&fingerprintIdentity({kind,fullName:backName,birthDate,idNumber:number},key).personHash!==identity.personHash)throw mismatch();
  }catch(error){
    if(error?.idRecognitionCode||error?.status===503)throw error;
    throw diagnosticError("Matching ID details on the back photo are unreadable. Retake a clear photo of the back.","ID_PHOTO_UNREADABLE","back");
  }
  return identity;
}
async function recognizeIdPair(front,back,key,reader=readImageText){
  validatePair(front,back);
  async function readSide(buffer,side){
    try{return readableOcrText(await reader(buffer),side);}
    catch(error){
      if(error?.status===400 && error.idRecognitionCode && !error.photoSide)error.photoSide=side;
      throw error;
    }
  }
  const frontText=await readSide(front,"front");
  // If front text is clearly not a supported ID, don't OCR the back unnecessarily.
  recognizeFrontType(frontText);
  const backText=await readSide(back,"back");
  return extractIdentity(frontText,backText,key);
}
module.exports={MAX_ID_IMAGE_BYTES,validateImage,validatePair,parseOcrTsv,readImageText,extractIdentity,recognizeIdPair,publicIdDiagnostic};
